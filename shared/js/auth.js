(function(window){
	"use strict";
	const { storage, emit } = window.Core || {};

	const ROLES = { admin: "admin", developer: "developer", client: "client", manager: "manager" };
	const AUTH_KEY = "ttvd.auth";

	function login(role, user){
		const payload = { role, user, ts: Date.now(), token: "dev-token" };
		storage.set(AUTH_KEY, payload);
		emit("auth:login", payload);
		return payload;
	}
	function logout(){
		storage.remove(AUTH_KEY);
		emit("auth:logout");
	}
	function getSession(){ return storage.get(AUTH_KEY, null); }
	function requireRole(required){
		const session = getSession();
		if(!session || session.role !== required){
			window.location.href = `/${required}/login.html`;
		}
	}
	function redirectToRoleHome(){
		const session = getSession();
		if(!session) return;
		switch(session.role){
			case ROLES.admin: window.location.href = "/admin/dashboard.html"; break;
			case ROLES.developer: window.location.href = "/developer/dashboard.html"; break;
			case ROLES.client: window.location.href = "/client/dashboard.html"; break;
			case ROLES.manager: window.location.href = "/manager/dashboard.html"; break;
		}
	}

	window.Auth = { ROLES, login, logout, getSession, requireRole, redirectToRoleHome };
})(window); 