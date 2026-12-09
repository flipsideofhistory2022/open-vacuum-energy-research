/* DAEDALUS-003: node models/daedalus_003_pressure_bus_20261209.js */
function run(){
 const out=[],log=(...x)=>out.push(x.join(" ")),f=x=>x.toPrecision(8);
 const H=2.35e9,Th=333.15,Tc=293.15,carnot=1-Tc/Th;
 const mods=[{j:3.5e-6,s:72e6,c:1.3e6},{j:1.75e-6,s:72e6,c:5e6}];
 const flow=(m,p)=>m.j*Math.max(0,1-p/m.s);
 const single=m=>Math.min(m.c,m.s/2);
 // Optimize common pressure with optional isolated branches; all allowed modules can be throttled.
 function common(ms,Q=Infinity){
  const b=[0,...ms.map(m=>Math.min(m.s,m.c))].sort((a,b)=>a-b);let best={p:0,P:0,q:0};
  for(let k=1;k<b.length;k++){
   const lo=b[k-1],hi=b[k],active=ms.filter(m=>Math.min(m.s,m.c)>=hi);
   const a=active.reduce((s,m)=>s+m.j,0),d=active.reduce((s,m)=>s+m.j/m.s,0);
   for(const p of [lo,hi,Math.max(lo,Math.min(hi,a/(2*d))),Math.max(lo,Math.min(hi,(a-Q/H)/d))]){
    const q=Math.min(Q/H,active.reduce((s,m)=>s+flow(m,p),0)),P=p*q;
    if(P>best.P)best={p,P,q};
   }
  }return best;
 }
 // For stated example, both branches capped below their unconstrained maxima; all pressures at caps
 // optimal even at heat cap, because raising pressure increases power and reduces required heat.
 function split(ms,etas,Q=Infinity){
  let left=Q/H,P=0,q=0;
  const choices=ms.map((m,i)=>({p:single(m),eta:etas[i],m})).sort((a,b)=>b.p*b.eta-a.p*a.eta);
  for(const z of choices){const j=Math.min(left,flow(z.m,z.p));left-=j;q+=j;P+=z.eta*z.p*j;}return{P,q};
 }
 let a=common(mods),b=split(mods,[1,1]),c=split(mods,[.8,1]),high=split([mods[1],mods[1]],[1,1]);
 log("Carnot",f(carnot),"thermal_exergy_pressure_Pa",f(H*carnot));
 for(const [name,z] of [["common",a],["separate_ideal",b],["transformer_eta_0.8",c],["all_high_ideal",high]])log(name,"P_W",f(z.P),"heat_W",f(H*z.q),"heat_eff_pct",f(100*z.P/(H*z.q)),"common_p_Pa",z.p??"NA");
 log("eta_0.8_gain_W",f(c.P-a.P),"gain_pct",f(100*(c.P/a.P-1)),"max_incremental_aux_W",f(c.P-a.P));
 for(const Q of [1000,3000,H*flow(mods[1],5e6),5000,8000,12000,20000]){
   a=common(mods,Q);c=split(mods,[.8,1],Q);log("heat_cap_W",f(Q),"common_W",f(a.P),"split_W",f(c.P),"gain_W",f(c.P-a.P),"common_heat_used_W",f(H*a.q),"split_heat_used_W",f(H*c.q));
 }
 let err=0,checks=0;let seed=8123;const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);
 for(let i=0;i<1000;i++){
  const ms=Array.from({length:2+i%4},()=>{const s=1e6*(1+100*rand());return{j:1e-6*(.1+5*rand()),s,c:s*(.05+.9*rand())}});
  const Q=10000*rand(),pmax=Math.max(...ms.map(m=>Math.min(m.c,m.s))),a=common(ms,Q);let grid=0;
  for(let j=0;j<=2000;j++){const p=pmax*j/2000;const q=Math.min(Q/H,ms.filter(m=>p<=Math.min(m.c,m.s)).reduce((s,m)=>s+flow(m,p),0));grid=Math.max(grid,p*q);}
  for(const m of ms){const p=Math.min(m.c,m.s);const q=Math.min(Q/H,ms.filter(m=>p<=Math.min(m.c,m.s)).reduce((s,m)=>s+flow(m,p),0));grid=Math.max(grid,p*q);}
  if(grid>a.P+1e-9)throw Error("common optimum");
  err=Math.max(err,(a.P-grid)/Math.max(a.P,1e-20));checks++;
  const z=split(ms,[...ms.map(()=>1)]);if(z.P+1e-9<a.P)throw Error("independent upper");
  // S_gen>=0 for each branch at chosen pressure, including transformer loss as cold heat.
  for(const m of ms){const p=single(m),j=flow(m,p),q=H*j,W=p*j*.8,S=(q-W)/Tc-q/Th;if(S<-1e-10)throw Error("entropy");}
 }
 log("random_common_grid_checks",checks,"largest_grid_shortfall_relative",f(err),"all_checks_passed");
 return out.join("\n")+"\n";
}
process.stdout.write(run());
