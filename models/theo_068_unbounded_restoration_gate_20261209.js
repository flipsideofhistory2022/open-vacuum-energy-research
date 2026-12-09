function run(log){
 const h=x=>x===0||x===1?0:-x*Math.log(x)-(1-x)*Math.log1p(-x);
 const g=x=>x===0?0:Math.log1p(x)+x*Math.log1p(1/x);
 const k=1.380649e-23,T=300,f=5e9,e=6.62607015e-34*f,kt=k*T;
 const H=p=>p.reduce((s,v)=>s+(v>0?-v*Math.log(v):0),0);
 log("Rare high-energy initial mixture vs ground; mean 100 photons, fixed for all epsilon");
 for(const d of [.1,.01,.001,.0001,1e-6])log(`epsilon=${d} n=${100/d} mean energy=${(100*e).toExponential(8)} J, free energy depletion=${((100*e-kt*h(d))/e).toFixed(8)} photon energies`);
 log("Illustrative one oscillator, 5 GHz, T=300 K, initial RMS occupation <=100, final mean <=100");
 for(const d of [.1,.01,.001,.0001,1e-6]){
 const energy=100*e*Math.sqrt(d),entropy=kt*(h(d)+d*g(100/d));
 log(`epsilon=${d}: energy cap ${energy.toExponential(8)} J, entropy cap ${entropy.toExponential(8)} J, total ${(energy+entropy).toExponential(8)} J`);
 }
 let seed=68;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){
 const n=2+Math.floor(40*u()),norm=a=>{const s=a.reduce((x,y)=>x+y,0);return a.map(x=>x/s)};
 const p=norm(Array.from({length:n},()=>u()+.01)),b=norm(Array.from({length:n},()=>u()+.01)),a=u(),q=p.map((v,j)=>(1-a)*v+a*b[j]),d=p.reduce((s,v,j)=>s+Math.abs(v-q[j]),0)/2;
 const E=p.reduce((s,v,j)=>s+v*j,0),F=q.reduce((s,v,j)=>s+v*j,0),M=p.reduce((s,v,j)=>s+v*j*j,0);
 if(E-F>Math.sqrt(M*d)+1e-10||H(q)-H(p)>h(d)+d*g(F/d)+1e-10)throw Error("bound");
 }
 log("PASS 10000 diagonal state pair bounds; general noncommuting argument analytic");
}
run(console.log);
