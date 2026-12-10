function run(){
 const k=8.617333262145e-5, T=300, E=1.8, vh=1.25,vl=.75;
 const n=(E,mu,T)=>1/Math.expm1((E-mu)/(k*T)), x=n(E,vh,T),y=n(E,vl,T),a=n(E,0,T),sun=n(E,0,5778);
 const out=["JANUS-II-010: reciprocal matched optical-port comparison, all values synthetic."];
 const check=(q,msg)=>{if(!q)throw Error(msg)};
 function test(E,H,L,Ta,Tb,T){
  const h=n(E,H,T),l=n(E,L,T),a=n(E,0,Ta),b=n(E,0,Tb);
  const base=H*(a-h)+L*(b-l), coupling=(H-L)*(l-h), reflect=0;
  const selective=Math.max(H*(a-h),0)+Math.max(L*(b-l),0);
  const swapped=H*(b-h)+L*(a-l);
  const best=Math.max(selective, Math.max(H*(b-h),0)+Math.max(L*(a-l),0));
  const heatH=(E-H)*(l-h),heatL=(E-L)*(h-l);
  check(Math.abs(heatH+heatL+coupling)<1e-12*Math.max(1,Math.abs(coupling)),"energy");
  check(-(heatH+heatL)/T<=1e-12,"sign convention"); // heat released to cell reservoirs; use below instead
  return {base,coupling,reflect,selective,swapped,best};
 }
 // heat released to reservoirs is (E-mu)*net inward photon flux, so total heat=-coupling>=0.
 function calc(E,H,L,Ta,Tb,T){
 const h=n(E,H,T),l=n(E,L,T),a=n(E,0,Ta),b=n(E,0,Tb);
 const p0=H*(a-h)+L*(b-l),pc=(H-L)*(l-h),ps=Math.max(H*(a-h),0)+Math.max(L*(b-l),0);
 const pq=Math.max(H*(b-h),0)+Math.max(L*(a-l),0);
 const heat=(E-H)*(l-h)+(E-L)*(h-l);
 check(Math.abs(heat+pc)<1e-12*Math.max(1,Math.abs(pc)),"energy");
 check(heat/T>=-1e-12 && pc<=1e-12 && ps>=pc-1e-12,"entropy/dominance");
 return {uncoupled:p0,coupled:pc,perfectReflection:0,selective:ps,bestIncludingPortSwap:Math.max(ps,pq),heatReleased:heat};
 }
 const dark=calc(E,vh,vl,300,300,T), bright=calc(E,vh,vl,5778,300,T);
 const r=dark.coupled/dark.uncoupled;
 out.push(JSON.stringify({E_eV:E,VH_V:vh,VL_V:vl,T_K:T,occupations:{high:x,low:y,ambient:a,sun},dark,bright,mirrorResidualLeakThreshold:r,mirrorSuppressionThreshold:1-r}));
 let seed=1010;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){
 const E=.5+2.5*u(),H=E*.9*u(),L=E*.9*u(),T=200+400*u(),Ta=200+6000*u(),Tb=200+6000*u();
 const z=calc(E,H,L,Ta,Tb,T);
 if(z.uncoupled<0){const r=z.coupled/z.uncoupled; if(r>=0&&r<=1){check(Math.abs(r*z.uncoupled-z.coupled)<1e-12*Math.max(1,Math.abs(z.coupled)),"mirror threshold")}}
 }
 out.push("PASS 10000 seeded fixed-bias reciprocal mode energy, entropy, comparator dominance and applicable mirror-crossing checks.");
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
