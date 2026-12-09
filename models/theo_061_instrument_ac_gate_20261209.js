function run(log){
 const f=50,Ip=50e-9,Ib=50e-12,r=1000;
 for(const [R,P] of [[680,1.217e-12],[2200,1.141e-12]]){
 const v=Math.sqrt(P*R),z=r*R/(r+R),budget=.01*P,p0=Ip**2/4*z,C=Math.sqrt(Math.max(0,p0/budget-1))/(2*Math.PI*f*z);
 log(`R=${R} ohm; prior conditional P=${(P*1e12).toFixed(3)} pW; V=${(v*1e6).toFixed(6)} uV; DC bias work cap ${(v*Ib*1e12).toFixed(7)} pW; parallel R=${z.toFixed(6)} ohm`);
 log(`Worst range-only AC meter work cap ${(p0*1e12).toFixed(6)} pW; sinusoidal example ${(p0/2*1e12).toFixed(6)} pW; fraction of target ${(100*p0/P).toFixed(3)}%; C for 1% AC budget ${(C*1e6).toFixed(6)} uF`);
 for(const cf of [0,1,10,33,47,100]){const a=2*Math.PI*f*z*cf*1e-6,p=p0/(1+a*a);log(` C=${cf} uF: AC cap ${(p*1e12).toFixed(7)} pW; fraction ${(100*p/P).toFixed(4)}%; load-only AC fraction ${(100*p*z/R/P).toFixed(4)}%`)}
 log(`Single ideal capacitor at calculated C: DC stored energy ${(C*v*v/2*1e15).toFixed(6)} fJ; parallel DC leakage R must exceed ${100*R} ohm to dissipate <1% of nominal load power (does not certify dielectric absorption or external leakage).`);
 }
 let seed=61;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){const R=100+5000*u(),r=100+5000*u(),z=1/(1/R+1/r),C=1e-3*u(),f=50+1000*u(),I=1e-6*u(),x=2*Math.PI*f*z*C,vr=I*z/Math.hypot(1,x),p=I*I*z/(1+x*x);
 if(Math.abs(p-vr*vr*(1/r+1/R))>1e-12*Math.max(1e-20,p)||p>I*I*z+1e-20||p<0)throw Error("ledger");
 }
 log("PASS 10000 phasor dissipation, current and attenuation checks");
}
run(console.log);
