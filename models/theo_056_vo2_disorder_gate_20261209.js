function run(log){
 const T=350,L0=2.443004509e-8;
 // visually estimated ranges around 350 K, not uncertainty intervals.
 const rows=[
 {d:0,s:[18,20],sig:[200000,260000],k:[4.1,4.5]},
 {d:5,s:[19.5,21.5],sig:[200000,260000],k:[3.7,3.95]},
 {d:9,s:[20.5,22.5],sig:[160000,230000],k:[3.3,3.65]},
 {d:15,s:[22,24],sig:[115000,155000],k:[2.9,3.25]}];
 const z=(s,g,k)=>s*s*1e-12*g*T/k;
 for(const r of rows){
 const [sl,sh]=r.s,[gl,gh]=r.sig,[kl,kh]=r.k,sm=(sl+sh)/2,gm=(gl+gh)/2,km=(kl+kh)/2;
 log(`dose ${r.d}e15: midpoint ZT=${z(sm,gm,km).toFixed(6)}, visual envelope ${z(sl,gl,kh).toFixed(6)}–${z(sh,gh,kl).toFixed(6)}; PF midpoint ${(sm*sm*1e-6*gm).toFixed(3)} uW/m/K2; total L/L0=${(km/(gm*T*L0)).toFixed(3)}`);
 }
 const ze=.045;
 log(`generous visual upper on plotted electronic ZT near each transition: ${ze}; full ZT<=electronic ZT assuming additive nonnegative lattice conductivity.`);
 for(const t of [.1,.2,1])log(`target ${t}: required S multiplier if L fixed at best electronic envelope ${(Math.sqrt(t/ze)).toFixed(5)}`);
 const s=19e-6,g=230000,k=4.3,le=.1*L0,ke=le*g*T,kph=k-ke;
 log(`illustrative 350 K pristine midpoint with assumed electronic L=.1L0: ke=${ke.toFixed(6)} kph=${kph.toFixed(6)} W/m/K; electronic-only ZT=${(s*s/le).toFixed(6)}; actual midpoint ZT=${(s*s*g*T/k).toFixed(6)}. Not a measured component split.`);
 log(`fixed S and sigma target .2 requires total k<=${(s*s*g*T/.2).toFixed(6)} W/m/K; at assumed .1L0 electronic floor exceeds target.`);
 let seed=56;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){
 const a=rows[i%4],s=a.s[0]+rand()*(a.s[1]-a.s[0]),g=a.sig[0]+rand()*(a.sig[1]-a.sig[0]),k=a.k[0]+rand()*(a.k[1]-a.k[0]),q=z(s,g,k),ke=k*(.01+.99*rand());
 if(q<z(a.s[0],a.sig[0],a.k[1])-1e-12||q>z(a.s[1],a.sig[1],a.k[0])+1e-12||q>z(s,g,ke)+1e-12)throw Error("check");
 }
 log("PASS 10000 interval and electronic-only ceiling checks");
}
run(console.log);
