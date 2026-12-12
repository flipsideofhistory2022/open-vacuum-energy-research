// Replay: node mira_iii_026_rm2_peak_identifiability_20261212.js Perf-1.0.csv Perf-1.0-b.csv
function analyze(a,b){
 let checks=0;function ck(v){if(!v)throw Error("check "+checks);checks++}
 function parse(s){let [h,...ls]=s.trim().split(/\r?\n/);let k=h.split(",");return ls.map(l=>{let v=l.split(",");ck(v.length===k.length);let r=Object.fromEntries(k.map((x,i)=>[x,v[i]===""?NaN:Number(v[i])]));ck(["tsr_nom","mean_tsr","mean_cp","exp_unc_cp","mean_tow_speed","n_revs","t1","t2"].every(x=>Number.isFinite(r[x]))&&r.exp_unc_cp>=0&&r.tow_speed_nom===1&&r.t2>r.t1);return r})}
 let A=parse(a),B=parse(b);ck(A.length===23&&B.length===23&&A.every((r,i)=>r.tsr_nom===B[i].tsr_nom&&(i===0||r.tsr_nom>A[i-1].tsr_nom)));
 let pairs=A.map((r,i)=>{let s=B[i],l=Math.max(r.mean_cp-r.exp_unc_cp,s.mean_cp-s.exp_unc_cp),u=Math.min(r.mean_cp+r.exp_unc_cp,s.mean_cp+s.exp_unc_cp);return {tsr:r.tsr_nom,a:r.mean_cp,b:s.mean_cp,ua:r.exp_unc_cp,ub:s.exp_unc_cp,diff:s.mean_cp-r.mean_cp,ratio:Math.abs(s.mean_cp-r.mean_cp)/(r.exp_unc_cp+s.exp_unc_cp),intersection_lo:l,intersection_hi:u}});
 let maxlo=Math.max(...pairs.map(r=>r.intersection_lo));let possible=pairs.filter(r=>r.intersection_hi>=maxlo).map(r=>r.tsr);let peak=pairs.find(r=>r.tsr===3.1);ck(pairs.every(r=>r.intersection_lo<=r.intersection_hi));ck(peak.a===Math.max(...pairs.map(r=>r.a))&&peak.b===Math.max(...pairs.map(r=>r.b)));ck(possible.includes(3.1));return {pairs,overlap_count:pairs.filter(r=>r.intersection_lo<=r.intersection_hi).length,max_abs_diff:Math.max(...pairs.map(r=>Math.abs(r.diff))),max_ratio:Math.max(...pairs.map(r=>r.ratio)),peak,common_curve_conditional_max_lower:maxlo,possible_discrete_maximizers:possible,checks}
}
if(require.main===module){const fs=require("node:fs");console.log(JSON.stringify(analyze(fs.readFileSync(process.argv[2],"utf8"),fs.readFileSync(process.argv[3],"utf8")),null,2));}
module.exports={analyze};
