function run(log){
const T=300,D=20,G0=8e-11,Galt=2.7e-10,S0=36e-6,S1=245e-6,K0=15e-12,K1=8.8e-12;
const p=(G,S)=>G*S*S*D*D/4,z=(G,S,K)=>G*S*S*T/K;
const ratio=(S0/S1)**2;
log(`Calculated Seebeck ratio ${S1/S0}; nominal thermal conductance ratio ${K1/K0}`);
log(`Minimum G1/G0 for equal power at fixed junction gradient ${ratio}; for equal zT ${ratio*K1/K0}`);
for(const G of [G0,Galt]){
 log(`Baseline G=${G} S: zT=${z(G,S0,K0)}; 20 K matched proxy ${p(G,S0)/1e-18} aW; G1 thresholds power ${G*ratio} S, zT ${G*ratio*K1/K0} S`);
 const b=G*1e-4;log(`  If finite-T conductance ratio equals calculated Fermi transmission ratio 1e-4 (assumption): alkyl power ${p(b,S1)/1e-18} aW, power ratio ${p(b,S1)/p(G,S0)}, zT ratio ${z(b,S1,K1)/z(G,S0,K0)}`);
}
for(const target of [.01,.1,1]){
 const req=target*K1/(S1*S1*T);log(`At assumed S1,K1 and T: zT=${target} needs G=${req} S; G/Gquantum=${req/7.748091729e-5}; vs baseline body ${req/G0}`);
}
function parallel(a){
 const G=a.reduce((s,x)=>s+x.G,0),S=a.reduce((s,x)=>s+x.G*x.S,0)/G,PF=a.reduce((s,x)=>s+x.G*x.S*x.S,0),K=a.reduce((s,x)=>s+x.K,0),v=a.reduce((s,x)=>s+x.G*(x.S-S)**2,0);
 return {G,S,K:K+T*v,PF,variance:v,baseK:K}
}
for(const f of [0,.1,.5,.9,1]){
 const a=parallel([{G:(1-f)*G0,S:S0,K:(1-f)*K0},{G:f*G0*1e-4,S:S1,K:f*K1}]);
 log(`Mixed fraction alkyl ${f}: common-bus power ratio ${p(a.G,a.S)/p(G0,S0)}, zT ratio ${z(a.G,a.S,a.K)/z(G0,S0,K0)}, extra heat pW/K ${T*a.variance*1e12}`);
}
let seed=71;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let j=0;j<10000;j++){
 const a=Array.from({length:2+Math.floor(6*u())},()=>({G:1e-8*(.001+u()),S:1e-3*(2*u()-1),K:1e-11*(.001+u())})),b=parallel(a);
 const V=b.S*D/2,ii=a.map(x=>x.G*(x.S*D-V)),sum=ii.reduce((x,y)=>x+y,0),q=a.reduce((s,x,i)=>s+x.K*D+T*x.S*ii[i],0),qeff=b.K*D+T*b.S*sum;
 if(Math.abs(q-qeff)>1e-20||b.G*b.S*b.S>b.PF+1e-22||z(b.G,b.S,b.K)>Math.max(...a.map(x=>z(x.G,x.S,x.K)))+1e-10||Math.abs(b.PF-b.G*b.S*b.S-b.variance)>1e-22)throw Error("parallel ledger");
}
log("PASS 10000 common-bus electrical and linear thermal ledger tests");
}
run(console.log);
