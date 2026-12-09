// Node.js dependency-free
function run(){
const ck=(x,m)=>{if(!x)throw Error(m)},I=20e-9,T=14400,e=1.602176634e-19,lines=["Theo 034: hypothetical 20 nA initial short-circuit current, 4 h; flatness thresholds are design assumptions, NOT measured endpoint uncertainty.","fraction_drop | min_tau_h | min_charge_C | factor_vs_I0T | elementary_charge_equivalent | min_C_at_1V_F"];
let n=0;
for(let delta of [.01,.02,.05,.1,.2,.5,1-Math.exp(-1),.8]){
 let q=1-delta, f=x=>1/(-Math.log(x)),min=q>=Math.exp(-1)?f(q):Math.E*q;
 lines.push([delta,min*T/3600,I*T*min,min,I*T*min/e,I*T*min].map(x=>x.toExponential(9)).join(" "));
 // Convex envelope h of f. Verify supporting affine lower at q on dense log-spaced lifetimes.
 let slope=q>=Math.exp(-1)?1/(q*Math.log(q)**2):Math.E;
 for(let j=0;j<=4000;j++){let tau=10**(-4+j*8/4000),x=Math.exp(-1/tau);ck(tau+1e-10>=min+slope*(x-q),"support");n++}
}
// Randomized deterministic mixture sweep checks actual endpoints and inventories independently.
let seed=12345,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296},m=0;
for(let j=0;j<10000;j++){let w=Array.from({length:5},()=>rand()),s=w.reduce((a,b)=>a+b);w=w.map(x=>x/s);let tau=w.map(()=>10**(-2+4*rand())),q=w.reduce((a,x,i)=>a+x*Math.exp(-1/tau[i]),0),inv=w.reduce((a,x,i)=>a+x*tau[i],0),bound=q>=Math.exp(-1)?1/(-Math.log(q)):Math.E*q;ck(inv>=bound-1e-10,"mixture");m++}
let delta=.05,tau=-1/Math.log(1-Math.sqrt(delta)),q=2*Math.exp(-1/tau)-Math.exp(-2/tau);ck(Math.abs(q-(1-delta))<1e-12&&2.5*tau<1/(-Math.log(1-delta)),"signed counterexample");
lines.push(`Opposite-polarity counterexample: tau/T=${tau}, endpoint=${q}, signed total charge/I0T=${1.5*tau}, absolute branch charge/I0T=${2.5*tau}.`);
 // physical independent series RC branches at ideal short; voltages +/- U, R chosen for amplitudes, C=tau/R, integrate heat to T.
 for(let u of [.01,.1,1]){let r1=u/(2*I),r2=u/I,c1=tau*T/r1,c2=tau*T/(2*r2),E0=.5*(c1+c2)*u*u,Eend=.5*u*u*(c1*Math.exp(-2/tau)+c2*Math.exp(-4/tau)),H=.5*u*u*(c1*(-Math.expm1(-2/tau))+c2*(-Math.expm1(-4/tau)));ck(Math.abs(E0-Eend-H)<1e-15,"RC energy");lines.push(`counterexample U=${u} V: C1=${c1} F C2=${c2} F initial_J=${E0} residual_J=${Eend} dissipated_J=${H} short_load_work=0`)}
lines.push(`PASS ${n} support checks, ${m} mixture cases, signed counterexample and 3 RC energy ledgers.`);return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
