(function(window){
	"use strict";
	function draw(ctx, fn){ ctx.clearRect(0,0,ctx.canvas.width, ctx.canvas.height); fn(); }
	function barChart(canvas, data){
		const ctx = canvas.getContext('2d');
		const w = canvas.width, h = canvas.height;
		const max = Math.max(...data.map(d=>d.value), 1);
		draw(ctx, ()=>{
			const pad = 24; const bw = (w - pad*2) / data.length - 10; let x = pad;
			data.forEach(d => {
				const bh = (h - pad*2) * (d.value / max);
				ctx.fillStyle = '#6c8cff';
				ctx.fillRect(x, h-pad-bh, bw, bh);
				x += bw + 10;
			});
		});
	}
	function pieChart(canvas, data){
		const ctx = canvas.getContext('2d'); const w=canvas.width, h=canvas.height; const r=Math.min(w,h)/2 - 8; const cx=w/2, cy=h/2;
		const sum = data.reduce((a,b)=>a+b.value,0) || 1; let start=0;
		draw(ctx, ()=>{
			data.forEach((d,i)=>{
				const angle = (d.value/sum)*Math.PI*2; const end = start + angle;
				ctx.beginPath(); ctx.moveTo(cx,cy); ctx.fillStyle = ['#6c8cff','#22d1ee','#3bd671','#ffcc66','#ff6b6b'][i%5];
				ctx.arc(cx,cy,r,start,end); ctx.closePath(); ctx.fill(); start=end;
			});
		});
	}
	function lineChart(canvas, data){
		const ctx = canvas.getContext('2d'); const w=canvas.width, h=canvas.height; const pad=24;
		const max = Math.max(...data.map(d=>d.value), 1);
		draw(ctx, ()=>{
			ctx.strokeStyle = 'rgba(255,255,255,.2)';
			ctx.beginPath(); ctx.moveTo(pad, h-pad); ctx.lineTo(w-pad, h-pad); ctx.stroke();
			ctx.strokeStyle = '#22d1ee'; ctx.lineWidth = 2; ctx.beginPath();
			data.forEach((d,i)=>{
				const x = pad + i * ((w - pad*2) / Math.max(data.length-1,1));
				const y = h - pad - (d.value/max)*(h-pad*2);
				if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
			});
			ctx.stroke();
		});
	}
	window.Charts = { barChart, pieChart, lineChart };
})(window); 