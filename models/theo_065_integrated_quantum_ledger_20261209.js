function run(log){
 const k=1.380649e-23,T=300,kt=k*T,H=p=>p.reduce((s,q)=>q>0?s-q*Math.log(q):s,0);
 const p=1/(1+Math.exp(1)),s=H([p,1-p]);
 log(`Thermal qubit swap at gap kBT: battery energy gain ${p.toFixed(9)} kBT, entropy gain ${s.toFixed(9)} nats, useful free-energy change ${(p-s).toFixed(9)} kBT; other qubit free-energy gain ${(s-p).toFixed(9)} kBT`);
 for(const j of [.1,.5,1,2,5]){
 const m=Math.tanh(j),I=j*m-Math.log(Math.cosh(j)),off=j*m;
 log(`Coupled Gibbs spins J/kBT=${j}: correlation free energy ${I.toFixed(9)}, decouple work ${off.toFixed(9)}, reversible recouple recovery ${Math.log(Math.cosh(j)).toFixed(9)}, cycle ${(I-off+Math.log(Math.cosh(j))).toExponential(3)} [kBT]`);
 }
 log(`At 300 K, kBT ln2=${(kt*Math.LN2).toExponential(9)} J`);
 for(const P of [1e-12,1e-9,1e-6,1])log(`P=${P} W: consumed correlation bits/s >=${(P/(kt*Math.LN2)).toExponential(9)}; per 24h >=${(P*86400/(kt*Math.LN2)).toExponential(9)} if solely correlation fuel and no interaction/marginal changes`);
 let seed=65;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function stats(p,g,v){const marg=g.map((e,i)=>{let a=[0,0];for(let n=0;n<p.length;n++)a[(n>>i)&1]+=p[n];return a});const E=marg.map((a,i)=>g[i]*a[1]),F=E.map((e,i)=>e-H(marg[i])),C=marg.reduce((s,a)=>s+H(a),0)-H(p),V=p.reduce((s,x,i)=>s+x*v[i],0);return {F,C,V,E:E.reduce((s,x)=>s+x,0)+V,S:H(p)}}
 for(let j=0;j<10000;j++){
 const w=Array.from({length:8},()=>.01+u()),sum=w.reduce((s,x)=>s+x,0),a=w.map(x=>x/sum),b=a.slice(),g=Array.from({length:3},()=>3*u()),v0=a.map(()=>2*u()-1),v1=a.map(()=>2*u()-1);
 for(let i=7;i>0;i--){let n=Math.floor(u()*(i+1));[b[i],b[n]]=[b[n],b[i]]}
 const A=stats(a,g,v0),B=stats(b,g,v1),ctrl=B.E-A.E,battery=B.F[0]-A.F[0],rhs=A.F[1]-B.F[1]+A.F[2]-B.F[2]+A.C-B.C+A.V-B.V;
 if(Math.abs(A.S-B.S)>1e-12||Math.abs(battery-ctrl-rhs)>1e-12)throw Error("ledger");
 }
 log("PASS 10000 three-subsystem joint state / interaction / control-work accounting checks (classical diagonal permutation subset)");
}
run(console.log);
