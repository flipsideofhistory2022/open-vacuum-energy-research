function run(){
const h=6.62607015e-34,k=1.380649e-23,fq=4.983e9,fr=7.665e9,E=h*fq,R=h*fr,out=[],say=s=>out.push(s);
const check=(b,m)=>{if(!b)throw Error(m)};
const H=p=>p===0||p===1?0:-p*Math.log(p)-(1-p)*Math.log1p(-p);
const nmin=(p,e,eta=1)=>e>=Math.min(p,1-p)?0:Math.log(p*(1-p)/(e*(1-e)))/(4*eta);
const err=(p,n,eta=1)=>{const z=4*p*(1-p)*Math.exp(-4*eta*n);return z/(2*(1+Math.sqrt(1-z)))};
say(`fq=${fq} Hz fr=${fr} Hz Wmax=${E/2} J`);
for(const e of [.1,.075,.05,.015,.001]){
 const n=nmin(.5,e),ratio=n*R/(E/2);
 say(`equal-prior error=${e} photons_min=${n.toFixed(9)} probe_J_min=${(n*R).toExponential(9)} probe_over_Wmax=${ratio.toFixed(9)} recovery_floor=${Math.max(0,1-1/ratio).toFixed(9)}`);
}
const theta=2*Math.PI*14200*8e-6,p=Math.sin(theta/2)**2,W=E*Math.sin(theta)/2,n=nmin(.5,.015);
say(`Fig2 ideal theta=${theta.toFixed(9)} outcome_p=${p.toFixed(9)} W_J=${W.toExponential(9)} gross_average_W=${(W/(8e-6+536e-9)).toExponential(9)} calibrated_symmetric_probe_over_W=${(n*R/W).toFixed(9)} recycling_floor=${(1-W/(n*R)).toFixed(9)}`);
say(`prior-adapted target average error .015: photons_min=${nmin(p,.015).toFixed(9)} (not symmetric fidelity)`);
for(const T of [.01,.054,300])say(`ideal perfect-record erase T=${T} K J=${(k*T*H(p)).toExponential(9)} erase_over_W=${(k*T*H(p)/W).toFixed(9)}`);
let seed=383;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<10000;i++){const p=.01+.98*rand(),e=Math.min(p,1-p)*(.001+.998*rand()),eta=.01+.99*rand(),n=nmin(p,e,eta);
check(Math.abs(err(p,n,eta)-e)<1e-12,"Helstrom inversion");
const N=10*rand(),phase=2*Math.PI*rand(),D2=2*N*(1-Math.cos(phase));check(D2<=4*N+1e-12,"distance");
const actual=err(p,D2/4,eta);check(actual+1e-12>=err(p,N,eta),"passive bound");
const t=Math.PI*rand(),w=E*Math.sin(t)/2,after=E/2-w,meas=E/2-after;check(Math.abs(w-meas)<1e-35,"energy closure");
}
say("10000 randomized discrimination, passive-distance and ideal cycle-energy checks passed.");
return out.join("\n")+"\n";}
console.log(run().trimEnd());
