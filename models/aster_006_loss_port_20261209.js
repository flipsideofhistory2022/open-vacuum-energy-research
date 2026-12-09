// ASTER-006: node, no dependencies.
function main(){
 const kb=8.617333262145e-5,h=4.135667696e-15,e=1.602176634e-19,Tc=300,lo=.02,hi=.10,pw=e*1e12;
 const check=(v,m)=>{if(!v)throw Error(m)};
 const occ=(E,T,v=0)=>1/Math.expm1((E-v)/(kb*T));
 function prep(Th,N){
  let step=(hi-lo)/N/h,rows=Array.from({length:N},(_,i)=>{let E=lo+(i+.5)*(hi-lo)/N;return [E,occ(E,Th),occ(E,Tc)]});
  return {Th,N,step,rows};
 }
 function calc(z,v1,v2,t,verify=false){
  let P=0,Q=0,L=0,S=0,heat=[0,0,0,0],flux=[0,0,0,0],gross=0,counts=[0,0,0,0];
  for(let [E,H,C] of z.rows){
   const a=occ(E,Tc,v1),b=occ(E,Tc,v2),u=v1*(H-a),v=v2*(H-b),f=u+v2*(t*(a-C)-(b-C));
   const candidates=[0,u,v,f];let ix=0;for(let k=1;k<4;k++)if(candidates[k]>candidates[ix])ix=k;
   P+=candidates[ix]*z.step;counts[ix]++;
   if(verify){
    const j=ix===0?[0,0,0,0]:ix===1?[a-H,H-a,0,0]:ix===2?[b-H,0,H-b,0]:[b-H,H-a,t*(a-C)-(b-C),(1-t)*(a-C)];
    let vs=[0,v1,v2,0],Ts=[z.Th,Tc,Tc,Tc];
    for(let k=0;k<4;k++){flux[k]+=j[k]*z.step;heat[k]+=(E-vs[k])*j[k]*z.step;S+=(E-vs[k])*j[k]*z.step/Ts[k];}
    gross+=(H+a+b+C)*z.step;
    check(Math.abs(candidates[ix]-v1*j[1]-v2*j[2])<1e-12,"work");
    if(ix===3&&v2>0)check(t*(a-C)>=b-C-1e-12,"forward vs swap");
   }
  }
  if(verify){Q=-heat[0];L=heat[3];let scale=gross*hi;
   check(Math.abs(flux.reduce((a,b)=>a+b))<1e-11*gross,"photon");
   check(Math.abs(heat.reduce((a,b)=>a+b)+P)<1e-11*scale,"energy");
   check(S>=-1e-11*scale/Tc,"entropy");
   check(P<=Q*(1-Tc/z.Th)+1e-11*scale&&L>=-1e-11*scale,"Carnot and loss");
  }
  return {P,Q,L,counts,v1,v2};
 }
 function opt(z,t,seed){
  let cap=Math.min(lo*.999,hi*(1-Tc/z.Th)),best=calc(z,0,0,t),s=cap/32;
  if(seed){let q=calc(z,seed.v1,seed.v2,t);if(q.P>best.P)best=q;}
  for(let i=0;i<=32;i++)for(let j=0;j<=i;j++){let q=calc(z,i*s,j*s,t);if(q.P>best.P)best=q;}
  for(let l=0;l<5;l++){let a=best.v1,b=best.v2;s/=5;for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){let v1=a+i*s,v2=b+j*s;if(v2<0||v1<v2||v1>cap)continue;let q=calc(z,v1,v2,t);if(q.P>best.P)best=q;}}
  return calc(z,best.v1,best.v2,t,true);
 }
 function relaxed(z){
  let P=0,c=1-Tc/z.Th;
  for(let [E,H] of z.rows){let a=0,b=E*c;for(let k=0;k<50;k++){let v=(a+b)/2,n=occ(E,Tc,v),d=H-n-v*n*(1+n)/(kb*Tc);if(d>0)a=v;else b=v;}
   let v=(a+b)/2;P+=v*(H-occ(E,Tc,v))*z.step;}
  return P;
 }
 const lines=["ASTER-006; 20-100 meV, Tc=300K; lossy interstage only, cold port included, ideal bypass.",
 "Th K | transmission t | loss dB | optimum pW | gain vs reciprocal % | hot input pW | loss port heat pW | forward bin fraction | relaxed reciprocal bound pW"];
 const fmt=x=>x.toFixed(6);
 for(let Th of [301,350,400]){
  const z=prep(Th,500),zz=prep(Th,1000),base=opt(z,0),B=calc(zz,base.v1,base.v2,0,true).P,R=relaxed(zz);
  let prev=base;
  for(let t of [0,.1,.25,.5,.75,.9,1]){
   let o=opt(z,t,prev),q=calc(zz,o.v1,o.v2,t,true);
   check(Math.abs(o.P-q.P)<1e-4*Math.max(q.P,1),"resolution");
   check(o.P>=prev.P-1e-8*Math.max(1,o.P),"monotone");
   check(q.P>=B-1e-5*B,"nested bypass");
   lines.push([Th,t,t===0?"inf":fmt(-10*Math.log10(t)),fmt(q.P*pw),fmt(100*(q.P/B-1)),fmt(q.Q*pw),fmt(q.L*pw),fmt(q.counts[3]/zz.N),fmt(R*pw)].join(" "));
   prev=o;
  }
  let a=0,b=1;
  for(let i=0;i<15;i++){let t=(a+b)/2,o=opt(z,t,base);if(o.P>relaxed(z))b=t;else a=t;}
  lines.push(`Th=${Th}: sampled crossing of relaxed reciprocal bound t=${fmt(b)}, dB=${fmt(-10*Math.log10(b))}; numeric, not certified.`);
 }
 let count=0;
 for(let Th of [300,301,350,400]){let z=prep(Th,90);for(let a of [0,.001,.005,.015])for(let f of [0,.5,1])for(let t of [0,.25,.5,.75,1]){let q=calc(z,a,a*f,t,true);if(Th===300&&a===0)check(q.P===0&&q.Q===0&&q.L===0,"equilibrium");count++;}}
 lines.push(`PASS ${count} fixed-bias cases, 21 optimized cases, energy/photon/entropy/Carnot/equilibrium/monotonicity checks.`);
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
