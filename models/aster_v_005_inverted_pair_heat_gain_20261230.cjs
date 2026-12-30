"use strict";
function run(){
 let checks=0,maxResidual=0;const ck=(x,s)=>{if(!x)throw Error(s);checks++},eq=(a,b,s)=>{maxResidual=Math.max(maxResidual,Math.abs(a-b));ck(Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(a),Math.abs(b)),s)};
 const h=p=>p<=0||p>=1?0:-p*Math.log(p)-(1-p)*Math.log1p(-p);
 const entropy=p=>p.reduce((s,v)=>s+(v>0?-v*Math.log(v):0),0);
 const f=x=>Math.exp(-x)/(1+Math.exp(-x));
 const kl=(p,q)=> (p===0?0:p*Math.log(p/q))+(p===1?0:(1-p)*Math.log((1-p)/(1-q)));
 const perms=a=>a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(t=>[x,...t]));
 let rows=[];
 for(const [label,e,d,r,u] of [
  ["ordinary_equal_T",1,2,1-f(1),1],["threshold",1,2,f(2),1],["inverted_but_insufficient",1,3,.1,1],
  ["inverted_full",1,1.0986122886681098,.1,1],["inverted_partial",1,1.0986122886681098,.1,.35],
  ["pure_inverted",1,1.2784645427610738,0,1],["high_ratio_low_gap",.01,.99,.01,1],
  ["no_stroke",1,2,.01,0]
 ]){
  const p=1-r,t=f(d),C=t-r,z=u*C;
  const initial=[r*(1-t),r*t,p*(1-t),p*t],energies=[0,d,e,e+d];
  const final=[initial[0]+z,initial[1],initial[2],initial[3]-z],off=Math.sqrt(u*(1-u))*C;
  ck(final.every(x=>x>=-1e-12),"positive diagonal");
  const l1=(final[0]+final[3]+Math.hypot(final[0]-final[3],2*off))/2,l2=(final[0]+final[3]-Math.hypot(final[0]-final[3],2*off))/2;
  const ev=[l1,l2,final[1],final[2]].sort((a,b)=>b-a);
  const eig0=[...initial].sort((a,b)=>b-a);
  for(let i=0;i<4;i++)eq(ev[i],eig0[i],"unitary eigenvalues");
  const sum=p=>p.reduce((s,x)=>s+x,0);eq(sum(final),1,"trace");
  const p2=final[2]+final[3],t2=final[1]+final[3];
  eq(p2,p-z,"marginal I");eq(t2,t-z,"marginal A");
  const W=z*(e+d),QI=z*e,QA=z*d;
  eq(sum(initial.map((x,i)=>(x-final[i])*energies[i])),W,"endpoint signed work");
  eq(W,QI+QA,"full energy ledger");
  const SI=h(p2)-h(p),SA=h(t2)-h(t),I=h(p2)+h(t2)-entropy(initial),D=kl(t2,t);
  const spentFreeEnergy=QI+SI;
  eq(I,SI+SA,"correlation entropy");
  eq(D,-QA-SA,"relative entropy");
  eq(spentFreeEnergy-W,I+D,"ambient-reference restoration gap");
  ck(I>=-1e-12&&D>=-1e-12&&spentFreeEnergy>=W-1e-12,"free energy comparator");
  const maxWork=Math.max(...perms(initial).map(a=>sum(initial.map((x,i)=>(x-a[i])*energies[i]))));
  ck(maxWork>=W-1e-12,"optimized direct state sorting");
  const optimumPair=(e+d)*Math.max(0,C);
  ck(optimumPair>=W-1e-12,"optimal one-stroke control");
  if(r>=t)ck(W<=1e-12,"insufficient inversion null/nonpositive");
  rows.push({label,eps:e,delta:d,invertedGround:r,ambientExcited:t,fraction:u,transferredPopulation:z,QI,QA,W,apparentRatio:W>0&&QI>0?W/QI:null,freeEnergySpent:spentFreeEnergy,mutualInformation:I,ambientRelativeEntropy:D,optimalPairWork:optimumPair,globalSortingWork:maxWork,restoredNetUpper:W-spentFreeEnergy});
 }
 let lo=1,hi=2;for(let i=0;i<70;i++){const x=(lo+hi)/2;if((x-1)*Math.exp(x)>1)hi=x;else lo=x}
 const x=(lo+hi)/2,heat=x*f(x);
 eq(heat,x-1,"analytic max ambient heat");
 ck(x>1&&x<2,"unique maximum bracket");for(let j=0;j<=1000;j++){let z=j*.01;ck(z*f(z)<=heat+1e-12,"global mesh upper benchmark")}
 const high=[];
 for(const e of [1,.1,.01])for(const R of [2,10,100]){const d=e*(R-1),t=f(d),maxW=R*e*t;ck(maxW>=0&&d*t<=heat+1e-12,"gain heat ceiling");high.push({eps:e,R,delta:d,excitationCeiling:t,idealWorkCeiling:maxW,ambientHeatCeiling:d*t})}
 return {units:"energies normalized by k_B T_ambient; entropies nats",checks,maxResidual,rows,ratioCeilings:high,maxAmbientHeat:{gap:x,heat},note:"large ratio ceilings evaluated directly with stable positive logistic, no subtractive endpoint energy at exponentially small occupations"};
}
if(require.main===module)console.log(JSON.stringify(run(),null,2));
module.exports={run};
