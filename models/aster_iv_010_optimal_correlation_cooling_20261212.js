"use strict";
function run(){
 const h=p=>p===0?0:-p*Math.log(p),H=p=>h(p)+h(1-p),D=(p,b)=> (p===0?0:p*Math.log(p/b))+(p===1?0:(1-p)*Math.log((1-p)/(1-b)));
 let checks=0,maxErr=0,minI=Infinity,examples=[];
 function test(q,lambda,M){
  const b=q/(1+q),x=-Math.log(q),p=n=>(1-q)*q**n,prob=(i,j)=>(1-lambda)*p(i)*p(j)+(i===j?lambda*p(i):0),delta=lambda*b*(1-q**M),low=b-delta,high=b+delta;
  let shellLo=b,shellHi=b;
  for(let k=1;k<=2*M;k++){
   let c1=[],c0=[];for(let c=0;c<2;c++)for(let i=0;i<=k-c;i++)(c?c1:c0).push(prob(i,k-c-i)*(c?b:1-b));
   let all=[...c0,...c1].sort((a,b)=>a-b),initial=c1.reduce((a,v)=>a+v,0);shellLo+=all.slice(0,k).reduce((a,v)=>a+v,0)-initial;shellHi+=all.slice(-k).reduce((a,v)=>a+v,0)-initial;checks++;
  }
  function ledger(cool){
   let dr=0,ds=0;
   for(let n=cool?0:1;n<(cool?M:M+1);n++){
    let a=prob(n,n),c=cool?prob(n+1,n):prob(n,n-1),d=cool?b*a-(1-b)*c:(1-b)*a-b*c;
    ds+=h(a-d)+h(c+d)-h(a)-h(c);dr+=(cool?-1:1)*d;
   }
   const r=b+dr,dsC=H(r)-H(b),I=ds+dsC,F=dr-dsC/x,Ffield=-dr-ds/x;
   let errors=[Math.abs(r-(cool?low:high)),Math.abs(F-D(r,b)/x),Math.abs(F+Ffield+I/x)];
   maxErr=Math.max(maxErr,...errors);minI=Math.min(minI,I);if(Math.max(...errors)>1e-10||I< -1e-10)throw Error("ledger");
   checks+=3;return {excitation:r,deltaU_over_E:dr,freeEnergy_over_E:F,ergotropy_over_E:Math.max(0,2*r-1),mutualInformation_nats:I,fieldFreeEnergyChange_over_E:Ffield,independentRestorationLowerBound_over_E:-Ffield,thermalizationHeatIn_over_E:-dr+F};
  }
  const cooling=ledger(true),charging=ledger(false),err=Math.max(Math.abs(shellLo-low),Math.abs(shellHi-high));maxErr=Math.max(maxErr,err);
  if(err>1e-10||cooling.freeEnergy_over_E<charging.freeEnergy_over_E-1e-10)throw Error("optimal shell or KL");
  const off=(1-lambda)*(1-q)**2*(1-q**(2*M))/(1-q*q),A=q*off,B=off+lambda*(1-q**M),fixed=A+B>0?A/(A+B):b;
  let rr=b;for(let j=0;j<10;j++)rr=A+(1-A-B)*rr;
  const once=A+(1-A-B)*b;
  if(Math.abs(once-low)>1e-10||A+B>1+1e-10||rr<fixed-1e-10||rr>low+1e-10)throw Error("fresh source");
  checks+=5;return {q,lambda,M,b,low,high,cooling,charging,freshSources:{A,B,fixed,afterTen:rr,resource:"one newly prepared source per round; no net cycle proof"},advantage:charging.freeEnergy_over_E>1e-14?cooling.freeEnergy_over_E/charging.freeEnergy_over_E:null};
 }
 for(const q of [.1,.3,.5,.8,.95])for(const lambda of [0,.001,.1,.5,1])for(const M of [0,1,3,8,16]){let z=test(q,lambda,M);if(q===.5&&[.1,.5,1].includes(lambda)&&[1,8,16].includes(M))examples.push(z)}
 const infinite=[.1,.5,.8].map(q=>{let b=q/(1+q),x=-Math.log(q),cold=D(0,b)/x,hot=D(2*b,b)/x;return{q,b,cold,hot,ratio:cold/hot}});
 return {checks,maxErr,minI,examples,infinite};
}
console.log(JSON.stringify(run(),null,2));
