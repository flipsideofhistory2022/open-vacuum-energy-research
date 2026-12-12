// Joint dry-model and nominal dew diagnostic.
function evaluate(raw,codex,mira){
let checks=0,maxResidual=0;const ck=(b,msg)=>{checks++;if(!b)throw Error(msg+" "+checks)},sum=x=>x.reduce((s,v)=>s+v,0),near=(a,b,msg)=>ck(Math.abs(a-b)<1e-10*Math.max(1,Math.abs(b)),msg);
const {A,U,Rh,K,R,alpha}=codex.inputs,m=1,sigma=5.670374419e-8,S=alpha*alpha/R;
const lines=raw.split(/\r?\n/),j=lines.findIndex(x=>x.trim()==="*U0100"),groups=Array.from({length:29},()=>[]);
ck(j>=0,"marker");
const E=t=>Math.exp(17.625*t/(243.04+t));
for(let i=0;i<43200;i++){let l=lines[j+1+2*i],q=lines[j+2+2*i],day=Number(l.slice(0,3)),min=Number(l.slice(4,9)),T=Number(q.slice(55,64)),L=Number(q.slice(32,39)),RH=Number(q.slice(64,70)),ghi=Number(l.slice(10,16));ck(day===1+Math.floor(i/1440)&&min===i%1440,"chronology");let idx=min>=1320?day-1:min<120?day-2:-1;if(idx<0||idx>=29)continue;ck(T>-100&&T<65&&L>0&&L<650&&ghi>=-20&&ghi<1400,"selected screen");
let p=0,d=0,delta=0;
const T0=T+273.15, q0=sigma*T0**4-L;
if(q0>0){
 function state(d){let C=T0-d,lo=0,hi=d;for(let a=0;a<45;a++){const x=(lo+hi)/2,I=alpha*x/(R*(1+m)),Qh=K*x+alpha*I*(C+x)-I*I*R/2;if(x+Rh*Qh>d)hi=x;else lo=x;}const x=(lo+hi)/2,I=alpha*x/(R*(1+m)),Qh=K*x+alpha*I*(C+x)-I*I*R/2,Qc=K*x+alpha*I*C+I*I*R/2,P=I*I*m*R;return {x,P,Qh,Qc,bal:A*(sigma*C**4-L-U*d)-Qc,C};}
 let lo=0,hi=T0-(L/sigma)**.25;for(let k=0;k<45;k++){let x=(lo+hi)/2;if(state(x).bal>0)lo=x;else hi=x;}d=(lo+hi)/2;const a=state(d);p=a.P;delta=a.x;const res=Math.max(Math.abs(a.bal),Math.abs(a.Qh-a.Qc-p),Math.abs(d-delta-Rh*a.Qh));maxResidual=Math.max(maxResidual,res);ck(res<1e-10,"closure");
}
let valid=RH>0&&RH<=100,category=p<=0?"off":!valid?"unknown":RH/100>=E(T-d)/E(T)?"risk":"below";
groups[idx].push({p,d,RH,category});
}
const all=groups.flat();ck(all.length===6960&&groups.every(g=>g.length===240),"groups");ck(all.filter(x=>x.RH>0&&x.RH<=100).length===mira.valid_RH,"RH count");
const daily=groups.map((g,i)=>{const mean=sum(g.map(x=>x.p))/240*1e6;near(sum(g.map(x=>x.p))/60/A,codex.payerne[1].window_Wh_m2[i],"Codex window");const categories=Object.fromEntries(["off","unknown","risk","below"].map(c=>[c,{minutes:g.filter(x=>x.category===c).length,energy_uWh:sum(g.filter(x=>x.category===c).map(x=>x.p))/60*1e6}]));ck(sum(Object.values(categories).map(x=>x.minutes))===240,"categories");return {start_day_June:i+1,mean_uW:mean,meets_model_mean_50uW:mean>=50,all_minutes_model_50uW:g.every(x=>x.p>=50e-6),all_below:g.every(x=>x.category==="below"),no_known_risk_or_off:g.every(x=>["below","unknown"].includes(x.category)),categories,max_d_K:Math.max(...g.map(x=>x.d))}});
const by=Object.fromEntries(["off","unknown","risk","below"].map(c=>[c,{minutes:all.filter(x=>x.category===c).length,energy_uWh:sum(all.filter(x=>x.category===c).map(x=>x.p))/60*1e6}]));
const total=sum(all.map(x=>x.p))/60*1e6;near(sum(Object.values(by).map(x=>x.energy_uWh)),total,"energy split");
const qual=daily.filter(x=>x.meets_model_mean_50uW);ck(qual.length===codex.payerne[1].windows_mean_at_least_50uW,"qualified count");
return {scope:"joint conditional dry-model output and nominal ambient-RH screen; no wet model, measured generator or acceptance",inputs:codex.inputs,checks,maxResidual,minutes:all.length,valid_RH:mira.valid_RH,total_model_energy_uWh:total,mean_uW:total/116,categories:by,energy_fraction_by_class:Object.fromEntries(Object.entries(by).map(([k,v])=>[k,v.energy_uWh/total])),model_mean_50_windows:qual.length,of_those_all_nominal_below:qual.filter(x=>x.all_below).length,of_those_no_known_risk_or_off:qual.filter(x=>x.no_known_risk_or_off).length,of_those_with_risk:qual.filter(x=>x.categories.risk.minutes>0).length,of_those_with_unknown:qual.filter(x=>x.categories.unknown.minutes>0).length,all_minutes_model_50_windows:daily.filter(x=>x.all_minutes_model_50uW).length,max_model_d_K:Math.max(...all.map(x=>x.d)),daily};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(evaluate(fs.readFileSync(process.argv[2],"utf8"),JSON.parse(fs.readFileSync(process.argv[3],"utf8")),JSON.parse(fs.readFileSync(process.argv[4],"utf8"))),null,2));}
