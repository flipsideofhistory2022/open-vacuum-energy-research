// Theo / OVER: sequential charge-dependent dressed-ground-state emission.
// Run node models/theo_006_emission_20261209.js. No dependencies.
function run(){
 const check=(ok,m)=>{if(!ok)throw Error(m)},k=8.617333262145e-5,D=0.10;
 function calc(V,E,r,T,Tp){
  const muL=V/2,muR=-V/2;
  const f=(x)=>T===0?(x===0?0.5:Number(x<0)):1/(1+Math.exp(x/(k*T)));
  const p0=1/Math.cosh(r),p2=p0*Math.tanh(r)**2/2;
  const a=p0*f(E-muL),ar=p0*(1-f(E-muL));
  const d=p0*(1-f(E-muR)),dr=p0*f(E-muR);
  const b=p2*(1-f(E-D-muR)),br=p2*f(E-D-muR);
  const n=Tp===0?0:1/Math.expm1(D/(k*Tp)),c=1+n,cr=n;
  const A=a+dr,Ar=ar+d;
  const wa=Ar*c+Ar*br+b*c,wb=A*br+A*c+cr*br,wc=cr*b+cr*Ar+A*b;
  const z=wa+wb+wc;
  const [pa,pb,pc]=[wa/z,wb/z,wc/z];
  const JL=pa*a-pb*ar,Jd=pb*d-pa*dr,Jb=pb*b-pc*br,Jp=pc*c-pa*cr;
  const P=V*JL,Q=D*Jp,QL=(E-muL)*JL,QR=-(E-muR)*Jd-(E-D-muR)*Jb;
  check(Math.abs(JL-Jd-Jb)<1e-12&&Math.abs(Jb-Jp)<1e-12,"stationarity");
  check(Math.abs(P+QL+QR-Q)<1e-12,"energy");
  if(T>0&&Tp>0)check(Q/Tp-(QL+QR)/T>=-1e-12,"entropy");
  if(T===0&&Tp===0&&V>=0){check(QL<=1e-12&&QR<=1e-12&&Q>=-1e-12&&Q<=P+1e-12,"cold bound");if(V<D-1e-12)check(Math.abs(Jp)<1e-12,"subgap");}
  if(V===0&&T===Tp&&T>0)check(Math.max(Math.abs(JL),Math.abs(Jd),Math.abs(Jb),Math.abs(Jp))<1e-12,"equilibrium");
  return {JL,Jp,P,Q,QL,QR};
 }
 let lines=["D=0.10 eV; E=0.03 eV, r=0.8; all rates illustrative in 1/s","T(K) V(V) electron_flux(1/s) pair_flux(1/s) input(eV/s) optical(eV/s) lead_heat_out(eV/s)"];
 for(const T of [0,77,300])for(const V of [0,0.08,0.12,0.16,0.20]){
  const x=calc(V,0.03,0.8,T,T);
  lines.push([T,V,x.JL,x.Jp,x.P,x.Q,-x.QL-x.QR].map(v=>v.toExponential(7)).join(" "));
 }
 let count=0;
 for(const T of [0,77,300])for(const Tp of [0,77,300])for(const r of [0,0.3,0.8,1.5])for(let i=0;i<=30;i++)for(let j=0;j<=20;j++){
  calc(i*0.01,-0.1+j*0.01,r,T,Tp);count++;
 }
 // Cold threshold, independently check best gate and a nonzero optical branch.
 check(calc(0.09,0.05,0.8,0,0).Q===0,"cold subgap");
 check(calc(0.11,0.05,0.8,0,0).Q>0,"cold above gap");
 check(calc(0.12,0.03,0.8,0,0).Q===0&&calc(0.16,0.03,0.8,0,0).Q>0,"gate threshold");
 lines.push(`All checks passed: ${count} grid cases, 15 tabulated cases, 3 explicit cold thresholds.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
