function run(log){
 const h=6.62607015e-34,k=1.380649e-23,f=316.23e6,B=30000,P=5e-18,Pin=1e-3*10**(-126/10),E=h*f;
 const g=n=>n===0?0:Math.log1p(n)+n*Math.log1p(1/n);
 const ex=(T,P,B)=>{const n=1/Math.expm1(E/(k*T)),d=P/(B*E),ds=g(n+d)-g(n);return {n,d,F:P-B*k*T*ds}};
 log(`Published nominal output ${P/1e-18} aW; -126 dBm ${Pin/1e-18} aW; ratio ${100*P/Pin}% (incident-noise setting ratio, not heat efficiency)`);
 log(`Photon flux ${P/E} /s; output energy per 3.2 ns ${P*3.2e-9/E} photon energies; independent 1 pW scaling count ${1e-12/P} (not feasible scale prediction)`);
 log(`Ideal Lorentzian FWHM ${B} Hz contains half of integrated power, narrowband approximation at ${f} Hz.`);
 for(const T of [.04,.1,1,300]){const a=ex(T,P/2,B);log(`T=${T} K: reference n=${a.n.toPrecision(9)}, excess mean n=${a.d.toPrecision(9)}, conditional in-band free-energy lower bound ${(a.F/1e-18).toPrecision(9)} aW, fraction ${(a.F/(P/2)).toPrecision(9)}`)}
 let seed=69;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){const n=.001+100*u(),d=1000*u(),x=u()*2*d;const y=2*d-x;const cost=z=>g(n+z)-g(n);if((cost(x)+cost(y))/2>cost(d)+1e-10||cost(d)>d*Math.log1p(1/n)+1e-10)throw Error("concavity");}
 log("PASS 10000 entropy concavity and tangent checks; no experimental data fitting");
}
run(console.log);
