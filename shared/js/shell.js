(function(window){
	"use strict";
	const { $, $$ } = window.Core || {};
	const { getSession, requireRole, logout, ROLES } = window.Auth || {};

	const NAV = {
		admin: [
			{ href: "/admin/dashboard.html", label: "Dashboard" },
			{ href: "/admin/tasks.html", label: "Tasks" },
			{ href: "/admin/users.html", label: "Users" },
			{ href: "/admin/projects.html", label: "Projects" },
			{ href: "/admin/requests.html", label: "Requests" },
			{ href: "/admin/reports.html", label: "Reports" },
			{ href: "/admin/workload.html", label: "Workload" },
			{ href: "/admin/notifications.html", label: "Notifications" },
			{ href: "/admin/access.html", label: "Access Control" },
			{ href: "/admin/audit.html", label: "Audit Logs" }
		],
		developer: [
			{ href: "/developer/dashboard.html", label: "Dashboard" },
			{ href: "/developer/tasks.html", label: "My Tasks" },
			{ href: "/developer/deliverables.html", label: "Deliverables" },
			{ href: "/developer/collaboration.html", label: "Collaboration" },
			{ href: "/developer/clarifications.html", label: "Clarifications" },
			{ href: "/developer/performance.html", label: "Performance" },
			{ href: "/developer/project-visibility.html", label: "Project Visibility" }
		],
		client: [
			{ href: "/client/dashboard.html", label: "Dashboard" },
			{ href: "/client/requests.html", label: "Requests" },
			{ href: "/client/reports.html", label: "Reports" },
			{ href: "/client/feedback.html", label: "Feedback" }
		],
		manager: [
			{ href: "/manager/dashboard.html", label: "Dashboard" },
			{ href: "/manager/projects.html", label: "Projects" },
			{ href: "/manager/tasks.html", label: "Tasks" },
			{ href: "/manager/approvals.html", label: "Approvals" },
			{ href: "/manager/team.html", label: "Team" },
			{ href: "/manager/performance.html", label: "Performance" },
			{ href: "/manager/reports.html", label: "Reports" }
		]
	};

	function buildShell(role){
		const session = getSession();
		if(!session){ return; }
		const sidebar = document.querySelector('.sidebar');
		if(sidebar){
			sidebar.innerHTML = `
				<div class="section">${role} Menu</div>
				<ul class="nav-list">
					${NAV[role].map(i=>`<li><a href="${i.href}">${i.label}</a></li>`).join('')}
				</ul>
			`;
			const here = location.pathname;
			sidebar.querySelectorAll('a').forEach(a=>{ if(a.getAttribute('href')===here) a.classList.add('active'); });
		}
		const actions = document.querySelector('.navbar .actions');
		if(actions){
			actions.innerHTML = `
				<div class="dropdown">
					<button class="btn icon" data-dropdown-toggle>☰</button>
					<div class="dropdown-menu">
						<div class="text-muted" style="padding:6px 10px">Signed in as ${session.user?.name||'User'}</div>
						<a href="#" id="logoutBtn">Sign out</a>
					</div>
				</div>
			`;
			actions.querySelector('#logoutBtn')?.addEventListener('click',(e)=>{ e.preventDefault(); logout(); location.href = `/${role}/login.html`; });
		}
	}

	function initRolePage(requiredRole){
		requireRole(requiredRole);
		buildShell(requiredRole);
	}

	window.Shell = { initRolePage };
})(window); 