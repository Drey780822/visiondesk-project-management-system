(function(window){
	"use strict";
	const { $, $$, on, emit } = window.Core || {};

	function ready(fn){ if(document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }

	function initSidebarToggle(){
		const toggle = $("[data-sidebar-toggle]");
		if(!toggle) return;
		toggle.addEventListener("click", () => {
			const sidebar = $(".sidebar");
			if(!sidebar) return;
			sidebar.classList.toggle("hidden");
		});
	}

	function initDropdowns(){
		$$('.dropdown [data-dropdown-toggle]').forEach(btn => {
			btn.addEventListener('click', (e)=>{
				e.preventDefault(); e.stopPropagation();
				const menu = btn.closest('.dropdown').querySelector('.dropdown-menu');
				const open = getComputedStyle(menu).display !== 'none';
				$$('.dropdown-menu').forEach(m => m.style.display = 'none');
				menu.style.display = open ? 'none' : 'block';
			});
		});
		document.addEventListener('click', ()=> $$('.dropdown-menu').forEach(m => m.style.display = 'none'));
	}

	function initModals(){
		$$('[data-modal-open]').forEach(btn => {
			btn.addEventListener('click', ()=> openModal(btn.getAttribute('data-modal-open')));
		});
		$$('[data-modal-close]').forEach(btn => {
			btn.addEventListener('click', ()=> closeModal(btn.getAttribute('data-modal-close')));
		});
	}
	function openModal(id){
		const backdrop = document.getElementById(id);
		if(!backdrop) return;
		backdrop.style.display = 'flex';
		setTimeout(()=> backdrop.querySelector('.modal')?.classList.add('open'));
	}
	function closeModal(id){
		const backdrop = document.getElementById(id);
		if(!backdrop) return;
		backdrop.querySelector('.modal')?.classList.remove('open');
		setTimeout(()=> backdrop.style.display = 'none', 180);
	}

	function initTabs(){
		$$('.tabs').forEach(tabs => {
			const tabBtns = $$('.tab', tabs);
			const panels = tabBtns.map(btn => document.getElementById(btn.getAttribute('data-tab')));
			tabBtns.forEach((btn, i)=>{
				btn.addEventListener('click', ()=>{
					tabBtns.forEach(b => b.classList.remove('active'));
					panels.forEach(p => p?.classList.remove('active'));
					btn.classList.add('active');
					panels[i]?.classList.add('active');
				});
			});
		});
	}

	const toastStack = (() => {
		const el = document.createElement('div');
		el.className = 'toast-stack';
		document.body.appendChild(el);
		return el;
	})();
	function toast(message, type = "info", timeout = 4000){
		const el = document.createElement('div');
		el.className = `toast ${type}`;
		el.innerHTML = `<div>${message}</div>`;
		toastStack.appendChild(el);
		setTimeout(()=> el.remove(), timeout);
	}

	on('notify', ({ message, type }) => toast(message, type));

	ready(()=>{
		initSidebarToggle();
		initDropdowns();
		initModals();
		initTabs();
	});

	window.UI = { openModal, closeModal, toast };
})(window); 