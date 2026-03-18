(function(){
	"use strict";
	function ready(fn){ if(document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }

	function particles(){
		const canvas = document.getElementById('heroFx');
		if(!canvas) return;
		const ctx = canvas.getContext('2d');
		let w = canvas.width = canvas.offsetWidth || 1200;
		let h = canvas.height = 400;
		const nodes = Array.from({length: 40}, ()=>({ x: Math.random()*w, y: Math.random()*h, vx: (Math.random()-.5)*.6, vy: (Math.random()-.5)*.6 }));
		function step(){
			ctx.clearRect(0,0,w,h);
			nodes.forEach(n=>{ n.x+=n.vx; n.y+=n.vy; if(n.x<0||n.x>w) n.vx*=-1; if(n.y<0||n.y>h) n.vy*=-1; });
			for(let i=0;i<nodes.length;i++){
				for(let j=i+1;j<nodes.length;j++){
					const a=nodes[i], b=nodes[j];
					const dx=a.x-b.x, dy=a.y-b.y; const d=Math.hypot(dx,dy);
					if(d<140){ ctx.strokeStyle = `rgba(108,140,255,${1-d/140})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); }
				}
			}
			req = requestAnimationFrame(step);
		}
		let req = requestAnimationFrame(step);
		window.addEventListener('resize', ()=>{ w = canvas.width = canvas.offsetWidth || 1200; h = canvas.height = 400; });
	}

	function parallax(){
		const shapes = document.querySelectorAll('[data-parallax]');
		if(!shapes.length) return;
		document.addEventListener('mousemove', (e)=>{
			const { innerWidth:iw, innerHeight:ih } = window;
			const rx = (e.clientX/iw - .5), ry = (e.clientY/ih - .5);
			shapes.forEach((el, i)=>{
				const depth = (i+1)*8;
				el.style.transform = `translate(${rx*depth}px, ${ry*depth}px)`;
			});
		});
	}

	function tiltCards(){
		document.querySelectorAll('.feature').forEach(card => {
			card.addEventListener('mousemove', (e)=>{
				const r = card.getBoundingClientRect();
				const x = (e.clientX - r.left) / r.width - .5;
				const y = (e.clientY - r.top) / r.height - .5;
				card.style.transform = `perspective(700px) rotateX(${(-y*6)}deg) rotateY(${x*8}deg) translateY(-4px)`;
			});
			card.addEventListener('mouseleave', ()=>{ card.style.transform = ''; });
		});
	}

	function reveal(){
		const els = Array.from(document.querySelectorAll('.card, .feature')).filter(Boolean);
		const io = new IntersectionObserver((entries)=>{
			entries.forEach(ent=>{ if(ent.isIntersecting){ ent.target.classList.add('float-in'); io.unobserve(ent.target); } });
		},{ rootMargin: '0px 0px -10% 0px' });
		els.forEach(el=> io.observe(el));
	}

	ready(()=>{ particles(); parallax(); tiltCards(); reveal(); });
})(); 