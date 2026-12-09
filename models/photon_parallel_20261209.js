// OVER: two independent photon-assisted channels in parallel.
// Run: node models/photon_parallel_20261209.js
// No dependencies; illustrative rates, not measured parameters.
function run(){
 const k=8.617333262145e-5, cold=300, hot=600, gaps=[0.08,0.16];
 const lines=[];
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 function channel(g,Tc,Th,v,r){
  const f=(x,T)=>T===0?(x===0?0.5:Number(x<0)):1/(1+Math.exp(x/(k*T)));
  const n=Th===0?0:1/Math.expm1(g/(k*Th));
  const a=f(-g/2,Tc), ar=1-a, b=n, br=n+1, c=r*(1-f(g/2-v,Tc)), cr=r*f(g/2-v,Tc);
  const z=ar*c+ar*br+b*c+a*br+a*c+cr*br+cr*b+cr*ar+a*b;
  return (a*b*c-ar*br*cr)/z;
 }
 function solve(r){
  let lo=gaps[0]/2,hi=gaps[1]/2;
  for(let i=0;i<80;i++){
   const m=(lo+hi)/2;
   if(channel(gaps[0],cold,hot,m,r)+channel(gaps[1],cold,hot,m,1)>0)lo=m;else hi=m;
  }
  const v=(lo+hi)/2, j1=channel(gaps[0],cold,hot,v,r), j2=channel(gaps[1],cold,hot,v,1);
  const q=gaps[0]*j1+gaps[1]*j2,p=v*(j1+j2),qc=q-p,s=qc/cold-q/hot;
  check(v>0.04&&v<0.08&&j1<0&&j2>0,"stall ordering");
  check(Math.abs(j1+j2)<1e-14&&q>0&&s>0,"open-circuit heat leak");
  check(Math.abs(q-(gaps[1]-gaps[0])*j2)<1e-14,"heat identity");
  lines.push([r,v,j1,j2,q,p,s].map(x=>x.toExponential(8)).join(" "));
  for(let i=0;i<=100;i++){
   const load=0.1*i/100, j=[channel(gaps[0],cold,hot,load,r),channel(gaps[1],cold,hot,load,1)];
   const Q=gaps[0]*j[0]+gaps[1]*j[1],P=load*(j[0]+j[1]);
   const S=(Q-P)/cold-Q/hot;
   check(S>=-1e-15,"second law");
   if(P>0)check(Q>0&&P/Q<=1-cold/hot+1e-12,"Carnot bound");
  }
 }
 lines.push("r_low(1/s) load(eV) J_low(1/s) J_high(1/s) Q_hot(eV/s) P(eV/s) S(eV/K/s)");
 for(const r of [0.01,0.1,1,10,100])solve(r);
 for(const T of [0,77,300,600])for(const g of gaps)for(const r of [0.01,1,100])check(Math.abs(channel(g,T,T,0,r))<1e-14,"equilibrium");
 lines.push("All checks passed: 5 stall cases, 505 loaded cases, 24 equilibrium cases.");
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
