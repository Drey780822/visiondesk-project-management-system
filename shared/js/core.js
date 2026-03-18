(function(window){
	"use strict";

	const listeners = new Map();
	const on = (event, handler) => {
		if(!listeners.has(event)) listeners.set(event, new Set());
		listeners.get(event).add(handler);
		return () => off(event, handler);
	};
	const off = (event, handler) => {
		listeners.get(event)?.delete(handler);
	};
	const emit = (event, detail) => {
		listeners.get(event)?.forEach(h => {
			try { h(detail); } catch(err){ console.error("Event handler error", err); }
		});
	};

	const $ = (sel, root=document) => root.querySelector(sel);
	const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

	const storage = {
		get(key, fallback){
			try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
		},
		set(key, value){
			try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
		},
		remove(key){ try { localStorage.removeItem(key); } catch {} },
	};

	window.Core = { on, off, emit, $, $$, storage };
})(window); 