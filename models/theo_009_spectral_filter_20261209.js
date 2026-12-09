// Theo OVER 009: ideal radiative detailed-balance spectral filtering. Run node models/theo_009_spectral_filter_20261209.js
function run(){
 const k=8.617333262145e-5,h=4.135667696e-15,e=1.602176634e-19,tc=300,lo=.02,hi=.10;
 const check=(ok,m)=>{if(!ok)throw Error(m)};
 const n=(E,T)=>1/Math.expm1(E/(k*T));
 function evalBand(th,v,a,b,N=1200){
  if(b<=a)return {J:0,Q:0,P:0,S:0};
  check(v<a,"chemical potential");
  let J=0,Q=0,S=0;
  for(let i=0;i<N;i++){
   const E=a+(b-a)*(i+.5)/N,j=(n(E,th)-n(E-v,tc))*(b-a)/(N*h);
   J+=j;Q+=E*j;S+=j*((E-v)/tc-E/th);
  }
  const P=v*J;
  check(Math.abs(S-((Q-P)/tc-Q/th))<1e-10*Math.max(1,Math.abs(S),Math.abs(Q/tc)),"entropy identity");
  check(S>=-1e-6,"entropy sign");
  if(P>0)check(Q>0&&P/Q<=1-tc/th+1e-10,"Carnot");
  return {J,Q,P,S};
 }
 function calc(th,v,mode,N){
  const a=mode==="cut"?Math.max(lo,v/(1-tc/th)):mode==="narrow"?.055:lo;
  const b=mode==="narrow"?.065:hi;
  return evalBand(th,v,a,b,N);
 }
 function opt(th,mode,N=1200){
  // search on common admissible bias range (below lowest broad-band energy)
  let best={P:0,v:0};
  const max=Math.min(lo*.999,hi*(1-tc/th));
  for(let i=0;i<=400;i++){
   const v=max*i/400,x=calc(th,v,mode,N);
   if(x.P>best.P)best={...x,v};
  }
  const dv=max/400;
  let a=Math.max(0,best.v-dv),b=Math.min(max,best.v+dv);
  for(let i=0;i<45;i++){
   const l=a+(b-a)/3,r=b-(b-a)/3;
   if(calc(th,l,mode,N).P<calc(th,r,mode,N).P)a=l;else b=r;
  }
  const v=(a+b)/2,x=calc(th,v,mode,N);
  return {...x,v,eta:x.P/x.Q};
 }
 let lines=["Tc=300 K; one ideal optical mode per energy, band 20-100 meV; narrow 55-65 meV","Th(K) design V(mV) P(pW) Q(pW) efficiency(%) cutoff(meV)"];
 for(const th of [301,305,310,325,350]){
  const results={};
  for(const mode of ["broad","narrow","cut"]){
   const x=opt(th,mode),y=opt(th,mode,2400);
   check(Math.abs(x.P-y.P)/y.P<2e-5,"quadrature convergence");
   results[mode]=y;
   lines.push([th,mode,(y.v*1000).toFixed(6),(y.P*e*1e12).toFixed(6),(y.Q*e*1e12).toFixed(6),(100*y.eta).toFixed(6),mode==="cut"?(Math.max(lo,y.v/(1-tc/th))*1000).toFixed(6):mode==="narrow"?"55":"20"].join(" "));
  }
  check(results.cut.P>=results.broad.P&&results.cut.P>=results.narrow.P,"spectral optimum");
 }
 let count=0;
 for(const th of [301,305,310,325,350])for(let i=0;i<=100;i++){
  const v=Math.min(lo*.999,hi*(1-tc/th))*i/100,a=calc(th,v,"broad"),b=calc(th,v,"cut");
  check(b.P>=a.P-1e-5,"pointwise filter dominance");count++;
 }
 check(evalBand(300,0,lo,hi).P===0&&evalBand(300,0,lo,hi).Q===0,"equilibrium");
 const p1=opt(300.01,"cut").P,p2=opt(300.02,"cut").P;
 check(Math.abs(p2/p1-4)<.002,"linear response power scaling");
 lines.push(`Near equilibrium: doubling delta T multiplies optimized power by ${(p2/p1).toFixed(7)}.`);
 lines.push(`All checks passed: ${count} fixed-bias comparisons, 15 optimized cases with resolution check, equilibrium and near-equilibrium scaling.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
