function run(log){
 const k=1.380649e-23,e=1.602176634e-19,h=6.62607015e-34,kEV=k/e,Th=350,Tc=300,V=.010,etaC=1-Tc/Th;
 const cap=F=>etaC/(1+2*kEV*Tc/V*Math.asinh(1/F));
 log(`Two-terminal coherent heat-engine illustrative Th=${Th} K Tc=${Tc} K V=${V} V, Carnot=${etaC}`);
 for(const F of [.5,1,5,10,50]){
  const P=1e-12,I=P/V,J=I/e,S=F*J,eta=cap(F);
  log(`F=${F}: efficiency upper ${(100*eta).toFixed(7)}%, heat lower ${(P/eta*1e12).toFixed(7)} pW, one-sided current noise amplitude ${(Math.sqrt(2*e*e*S)*1e15).toFixed(7)} fA/sqrtHz, sigma lower ${(2*k*J*Math.asinh(1/F)).toExponential(9)} W/K`);
 }
 // Positive electrical output at fixed chemical potential bias, elastic spinless modes.
 const f=(E,mu,T)=>1/(1+Math.exp((E-mu)/(kEV*T)));
 function integrate(lo,hi,trans,N=10000,hot=Th,cold=Tc,bias=V){
  let J=0,S=0,Qh=0,Qc=0,sigma=0;const step=(hi-lo)/N,rate=step*e/h;
  for(let i=0;i<N;i++){const E=lo+(i+.5)*step,t=trans(E),a=f(E,0,hot),b=f(E,bias,cold),j=t*(a-b),s=t*(a*(1-a)+b*(1-b))+t*(1-t)*(a-b)**2;
   J+=rate*j;S+=rate*s;Qh+=rate*j*E*e;Qc+=rate*j*(E-bias)*e;
   sigma+=rate*j*k*((E-bias)/(kEV*cold)-E/(kEV*hot));
  }
  return {J,S,Qh,Qc,sigma,P:J*bias*e};
 }
 for(const t of [1,.5,.1]){
 const a=integrate(.075,.085,()=>t),F=a.S/a.J;
 const fine=integrate(.075,.085,()=>t,20000);
 log(`10meV band 75-85meV, tau=${t}: P=${(a.P*1e12).toFixed(7)} pW Qh=${(a.Qh*1e12).toFixed(7)} pW eta=${(100*a.P/a.Qh).toFixed(7)}% F=${F.toFixed(7)} eta noise cap=${(100*cap(F)).toFixed(7)}%; doubled-grid power change ${(Math.abs(a.P-fine.P)*1e12).toExponential(4)} pW`);
 if(a.P/a.Qh>cap(F)+1e-10||Math.abs(a.Qh-a.Qc-a.P)>1e-21)throw Error("box");
 }
 let seed=76;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<2000;i++){
 const hot=250+500*u(),cold=hot*(.3+.69*u()),bias=.001+.08*u(),lo=-.15+.3*u(),hi=lo+.0001+.15*u(),t=u();
 const a=integrate(lo,hi,()=>t,256,hot,cold,bias),j=Math.abs(a.J);
 if(a.sigma+1e-21<2*k*j*Math.asinh(j/a.S)||Math.abs(a.Qh-a.Qc-a.P)>1e-10*Math.max(Math.abs(a.Qh),Math.abs(a.Qc),Math.abs(a.P),1e-20)||a.sigma<-1e-23)throw Error("transport ledger");
 if(a.P>0&&a.Qh>0&&a.P/a.Qh>(1-cold/hot)/(1+2*kEV*cold/bias*Math.asinh(j/a.S))+1e-8)throw Error("efficiency cap");
 }
 log("PASS 2000 deterministic coherent-band transport checks plus three doubled-grid comparisons");
}
run(console.log);
