// MIRA-III-021, replay: node mira_iii_021_bsrn_dew_joint_20261212.js /path/bsrn-lr0100-pay0616.dat
function analyze(s){
 let lines=s.split(/\r?\n/),start=lines.findIndex(l=>l==="*U0100"),checks=0;function check(x){if(!x)throw Error("check "+checks);checks++}
 check(start>=0);const rows=[];
 for(let i=0;i<43200;i++){let a=lines[start+1+2*i],b=lines[start+2+2*i];let r={day:Number(a.slice(0,3)),minute:Number(a.slice(4,9)),ghi:Number(a.slice(10,16)),L:Number(b.slice(32,39)),T:Number(b.slice(55,64)),RH:Number(b.slice(64,70))};check(r.day===Math.floor(i/1440)+1&&r.minute===i%1440&&Object.values(r).every(Number.isFinite));if((r.day<=29&&r.minute>=1320)||(r.day>=2&&r.minute<120)){check(r.L>0&&r.L<650&&r.T>-100&&r.T<65&&r.ghi>=-20&&r.ghi<1400);r.window=r.minute>=1320?r.day:r.day-1;rows.push(r)}}
 check(rows.length===6960);const es=t=>Math.exp(17.625*t/(243.04+t));const rhOK=r=>r.RH>0&&r.RH<=100;
 let out=[];
 for(const d of [0,5,10]){
 let pos=0,positiveDry=0,positiveRisk=0,positiveUnknown=0,validRisk=0,subzero=0,maxDryRun=0,run=0,lastWindow=-1,windows=Array.from({length:29},()=>({dry:0,risk:0,unknown:0,nonpositive:0}));
 for(const r of rows){let q=5.670374419e-8*(r.T+273.15-d)**4-r.L,ok=rhOK(r),threshold=es(r.T-d)/es(r.T),risk=ok&&r.RH/100>=threshold;
 if(r.T-d<=0)subzero++;
 if(risk)validRisk++;
 if(lastWindow!==r.window){run=0;lastWindow=r.window}
 let w=windows[r.window-1];if(q>0){pos++;if(!ok){positiveUnknown++;w.unknown++;run=0}else if(risk){positiveRisk++;w.risk++;run=0}else{positiveDry++;w.dry++;run++;maxDryRun=Math.max(run,maxDryRun)}}else{w.nonpositive++;run=0}}
 check(pos===positiveDry+positiveRisk+positiveUnknown);check(windows.every(w=>Object.values(w).reduce((a,b)=>a+b,0)===240));out.push({d_K:d,positive:pos,positive_nominal_below_saturation:positiveDry,positive_nominal_at_or_above_saturation:positiveRisk,positive_RH_unqualified:positiveUnknown,valid_RH_at_or_above_saturation:validRisk,nominal_below_saturation_longest_run:maxDryRun,all_240_positive_below_saturation_windows:windows.filter(w=>w.dry===240).length,all_240_possible_positive_below_saturation_windows:windows.filter(w=>w.dry+w.unknown===240).length,subzero,windows})}
 return {n:rows.length,valid_RH:rows.filter(rhOK).length,above_100:rows.filter(r=>r.RH>100).length,RH_min:Math.min(...rows.map(r=>r.RH)),RH_max:Math.max(...rows.map(r=>r.RH)),checks,out}
}
if(require.main===module){console.log(JSON.stringify(analyze(require("node:fs").readFileSync(process.argv[2],"utf8")),null,2))}
module.exports={analyze};
