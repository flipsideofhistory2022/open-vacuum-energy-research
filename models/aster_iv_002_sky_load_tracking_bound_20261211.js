"use strict";
function experiment(){
 const check=(v,msg)=>{if(!v)throw Error(msg)}, frac=k=>4*Math.sqrt(k)/(1+Math.sqrt(k))**2;
 const rows=[1,1.1,1.25,1.5,2,3,4,10].map(k=>({k,fixed_floor:frac(k),max_relative_gain:1/frac(k)-1,max_avoidable_loss_uW_at_50uW_ideal:50*(1-frac(k)),max_gain_uW_at_50uW_fixed:50*(1/frac(k)-1)}));
 let seed=20261211;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 let maxIdentity=0,minimumSlack=1,caseCount=0;
 for(let j=0;j<1000;j++){
  const lo=.2+10*rnd(),k=1+9*rnd(),hi=lo*k,L=Math.sqrt(lo*hi);let a=0,f=0;
  for(let i=0;i<20;i++){
   const R=i===0?lo:i===1?hi:lo+(hi-lo)*rnd(),V=2*rnd()-1,dt=.1+10*rnd();
   const ideal=V*V/(4*R),P=V*V*L/(R+L)**2,ratio=4*R*L/(R+L)**2;
   maxIdentity=Math.max(maxIdentity,Math.abs(P-ideal*ratio));check(ratio>=frac(k)-1e-14&&ratio<=1+1e-14,"pointwise");
   a+=dt*ideal;f+=dt*P;
  }
  minimumSlack=Math.min(minimumSlack,f/a-frac(k));check(f>=a*frac(k)-1e-12&&f<=a+1e-12,"integrated");caseCount++;
 }
 const k=2,lo=1,hi=k,L=Math.sqrt(k),e1=4*lo*L/(lo+L)**2,e2=4*hi*L/(hi+L)**2;
 check(Math.abs(e1-frac(k))<1e-14&&Math.abs(e2-frac(k))<1e-14,"endpoint equality");
 const g=.1,threshold=(1+2*g+2*Math.sqrt(g*(1+g)))**2;
 check(Math.abs(1/frac(threshold)-1-g)<1e-14,"threshold");check(frac(1)===1,"constant resistance");
 let maxThermalResidual=0,maxEntropyViolation=0;
 for(let i=0;i<100;i++){
  const alpha=.01+.1*rnd(),R=1+5*rnd(),K=.1+rnd(),rt=2*rnd(),T=280+40*rnd(),D=2*rnd(),L=1+10*rnd();
  const d=1+rt*K,V0=alpha*D/d,Re=R+alpha*alpha*T*rt/d,I=V0/(Re+L),delta=(D-rt*alpha*T*I)/d,Q=K*delta+alpha*T*I;
  const Qh=Q+I*I*L/2,Qc=Q-I*I*L/2;
  const err=Math.max(Math.abs(D-delta-rt*Q),Math.abs(alpha*delta-R*I-L*I),Math.abs(Qh-Qc-I*I*L));
  maxThermalResidual=Math.max(maxThermalResidual,err);maxEntropyViolation=Math.max(maxEntropyViolation,-(K*delta*delta/(T*T)+R*I*I/T+rt*Q*Q/(T*T)));check(err<1e-12&&delta>=0,"thermal ledger");
 }
 return {status:"PASS",seed:20261211,random_trace_cases:caseCount,thermal_cases:100,rows,necessary_span_for_10_percent_gain:threshold,maxIdentity,minimumSlack,maxThermalResidual,maxEntropyViolation};
}
console.log(JSON.stringify(experiment(),null,2));
