// MIRA-III-020; replay: node mira_iii_020_surfrad_uncertainty_20261212.js /path/surfrad-slv16001.dat
// Source pinned pvlib commit 2db8f14404dd3dd26a53c52655b5452933f0aaca; not a calibration certificate.
function analyze(s){
 const sigma=5.670374419e-8, rows=s.trim().split(/\r?\n/).slice(2).map(l=>l.trim().split(/\s+/).map(Number));
 let checks=0;function check(v){if(!v)throw Error("check failed "+checks);checks++}
 check(rows.length===1440);
 rows.forEach((r,i)=>check(r.length===48&&r.every(Number.isFinite)&&r[0]===2016&&r[1]===1&&r[2]===1&&r[4]*60+r[5]===i&&r[17]===0&&r[39]===0&&r[16]>0&&r[38]>-100));
 const subset=rows.filter(r=>r[7]>=96);
 check(subset.length===806&&subset.every((r,i)=>r[4]*60+r[5]===i+25));
 let scenarios=[];
 for(const d of [5,10])for(const [bL,bT] of [[0,0],[5,0],[5,.2]]){
 let lo=0,hi=0,pos=0,neg=0,amb=0,long=0,run=0,min=Infinity,max=-Infinity,ambiguous_minutes_utc=[];
 for(const r of subset){let C=r[38]+273.15-d,L=r[16],l=sigma*(C-bT)**4-(L+bL),h=sigma*(C+bT)**4-(L-bL),q=sigma*C**4-L;
 check(C-bT>0&&l<=q&&q<=h);lo+=l/60;hi+=h/60;min=Math.min(min,l);max=Math.max(max,h);
 if(l>0){pos++;run++;long=Math.max(long,run)}else{run=0;if(h<0)neg++;else{amb++;ambiguous_minutes_utc.push(r[4]*60+r[5])}}}
 check(pos+neg+amb===subset.length);
 scenarios.push({d_K:d,assumed_IR_bound_W_m2:bL,assumed_temperature_bound_K:bT,positive_records:pos,negative_records:neg,unresolved_records:amb,longest_positive_run_records:long,signed_lower_Wh_m2:lo,signed_upper_Wh_m2:hi,min_lower_W_m2:min,max_upper_W_m2:max,ambiguous_minutes_utc});
 }
 check(scenarios[0].positive_records===806&&scenarios[1].positive_records===802&&scenarios[2].positive_records===798);
 return {rows:rows.length,night_rows:subset.length,checks,scenarios};
}
if(require.main===module){const fs=require("node:fs");console.log(JSON.stringify(analyze(fs.readFileSync(process.argv[2],"utf8")),null,2));}
module.exports={analyze};
