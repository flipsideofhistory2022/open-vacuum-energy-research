function audit(s,a){
let checks=0,maxerr=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m)},near=(x,y)=>{const e=Math.abs(x-y)/Math.max(1,Math.abs(y));maxerr=Math.max(maxerr,e);ck(e<1e-10,"archive mismatch")};
const sig=5.670374419e-8,lines=s.trimEnd().split(/\r?\n/),rows=lines.slice(2).map((l,i)=>{let x=l.trim().split(/\s+/).map(Number);ck(x.length===48&&x.every(Number.isFinite),"row");ck(x[0]===2016&&x[1]===1&&x[2]===1&&x[3]===1&&60*x[4]+x[5]===i,"date");ck(x[9]===0&&x[17]===0&&x[39]===0&&x[16]>0&&x[38]>-100,"QC");return {i,z:x[7],T:x[38]+273.15,L:x[16],solar:x[8]}});ck(rows.length===1440,"count");
const sum=x=>x.reduce((s,v)=>s+v,0),avg=x=>sum(x)/x.length;let groups=[rows,rows.filter(x=>x.z>=90),rows.filter(x=>x.z>=96)];for(let j=0;j<3;j++){const g=groups[j],b=a.groups[j];near(g.length,b.minutes);near(avg(g.map(x=>x.T-273.15)),b.air_C.mean);near(avg(g.map(x=>x.L)),b.downwelling_IR_W_m2.mean);for(const d of [0,5,10]){const q=g.map(x=>sig*(x.T-d)**4-x.L),z=b.offsets.find(v=>v.offset_K===d);near(avg(q),z.flux_W_m2.mean);near(sum(q)/60,z.signed_Wh_m2);near(q.filter(v=>v>0).length,z.positive_minutes);near(sum(q.map(v=>Math.max(0,v)))/60,z.positive_only_Wh_m2);}}
const g=groups[2];
// Heat engine between air at T and isothermal radiator C=T-d. Carnot Qc relation.
// Parasitic heat leak U*d goes directly from air to radiator; no solar absorbed.
function power(x,d,U){const C=x.T-d;return Math.max(0,sig*C**4-x.L-U*d)*d/C;}
function opt(x,U){let lo=0,hi=x.T-(x.L/sig)**.25; // positive feasible subambient depth, radiation zero upper
// derivative P = sigma*(T-C)*C^3 - (L+U*(T-C))*(T-C)/C.
// dP/dd = [T*q + d*(T-d)*q']/C². sign numerator decreases? use golden search with checked derivative via alternate grid.
const q=d=>sig*(x.T-d)**4-x.L-U*d;
for(let k=0;k<50;k++){const m=(lo+hi)/2;if(q(m)>0)lo=m;else hi=m}const end=lo;
lo=0;hi=end;for(let k=0;k<50;k++){const m=(lo+hi)/2,C=x.T-m,der=x.T*q(m)+m*C*(-4*sig*C**3-U);if(der>0)lo=m;else hi=m}const d=(lo+hi)/2,p=power(x,d,U);ck(p>=0&&p+1e-10>=power(x,Math.min(5,end),U)&&p+1e-10>=power(x,Math.min(10,end),U),"opt control");return {d,p}}
function stats(p){const wh=sum(p)/60;return {mean_W_m2:avg(p),minimum_W_m2:Math.min(...p),maximum_W_m2:Math.max(...p),positive_minutes:p.filter(v=>v>0).length,night_Wh_m2:wh,area_for_100W_night_mean_m2:100/avg(p),area_for_2400Wh_m2:2400/wh,area_for_100W_every_selected_minute_m2:Math.min(...p)>0?100/Math.min(...p):null}}
const results=[0,2,5].map(U=>{let fixed=[5,10].map(d=>({d,...stats(g.map(x=>power(x,d,U)))}));const o=g.map(x=>opt(x,U));return {U_W_m2_K:U,fixed,adaptive:{...stats(o.map(x=>x.p)),mean_offset_K:avg(o.map(x=>x.d))}}});
return {status:"PASS_SCOPED",checks,max_scaled_archive_error:maxerr,source_rows:rows.length,night_minutes:g.length,night_utc_minutes:[g[0].i,g.at(-1).i],results,physical_status:"HOLD",scope:"ideal air-to-blackbody-radiator reversible heat engine; zero solar absorption, fixed or freely adapted radiator temperature, stipulated parasitic conductance, no real electrical or storage performance"};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(audit(fs.readFileSync(process.argv[2],"utf8"),JSON.parse(fs.readFileSync(process.argv[3],"utf8"))),null,2))}
