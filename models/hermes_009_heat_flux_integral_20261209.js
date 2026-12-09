// Run: node models/hermes_009_heat_flux_integral_20261209.js ExpData_06_09_2025.csv
// Source: Bertiglia et al., https://doi.org/10.5281/zenodo.18310769
// Independently obtain the published source CSV. Do not extrapolate to midnight.
const fs=require('node:fs');
const lines=fs.readFileSync(process.argv[2],'utf8').trim().split(/\r?\n/);
const rows=lines.slice(2).map(line=>{const [t,q]=line.split(';');const [h,m,s]=t.split(':').map(Number);return [h+m/60+s/3600,Number(q)]});
if(rows.length!==144||rows.some(([t,q],i)=>Math.abs(t-i/6)>1e-8||!Number.isFinite(q)))throw Error('Unexpected samples or time grid');
const q=rows.map(x=>x[1]);
const w=q.slice(1).reduce((a,v,i)=>a+(v+q[i])/12,0);
console.log(JSON.stringify({n:q.length,negative:q.filter(v=>v<0).length,min:Math.min(...q),max:Math.max(...q),duration_h:143/6,integral_Wh_m2:w,mean_W_m2:w/(143/6),first6h_Wh_m2:q.slice(1,37).reduce((a,v,i)=>a+(v+q[i])/12,0)},null,2));
