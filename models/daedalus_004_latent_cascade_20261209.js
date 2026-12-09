/* DAEDALUS-004: node models/daedalus_004_latent_cascade_20261209.js */
function run(){
 const out=[],log=(...v)=>out.push(v.join(" ")),f=x=>x.toPrecision(9);
 function stage(N,Th,Tc,h,gap,dmax,S,Q,r=0,aux=0){
  let d=Math.min(dmax,(Th-Tc-h-(N-1)*gap)/N);
  if(d<=0)return null;
  const bottom=Tc+h/2,top=bottom+N*d+(N-1)*gap,heatPerS=top/N+r;
  const s=Math.min(S,Q/heatPerS),heat=s*heatPerS,work=s*d,net=work-aux*s,
  excess=s/N*(N-1)*gap, coldLast=s/N*bottom,paras=s*r;
  return {N,d,top,s,heat,work,net,excess,coldLast,paras,Sgen:(heat-net)/Tc-heat/Th,closure:heat-work-coldLast-excess-paras};
 }
 const Th=373.15,Tc=333.15,h=2.5,gap=3.5,dmax=12,S=1000;
 log("inputs Th Tc hysteresis interface_gap field_span_cap total_entropy_capacity",Th,Tc,h,gap,dmax,S);
 for(const r of [0,10,30,100])for(const Q of [120000,250000,500000]){
  let best=null;
  for(let N=1;N<=10;N++){const z=stage(N,Th,Tc,h,gap,dmax,S,Q,r);if(!z)continue;if(!best||z.net>best.net)best=z;
   if(Q===120000)log("r_K",r,"Q_J",Q,"stages",N,"span_K",f(z.d),"Qused_J",f(z.heat),"W_J",f(z.work),"S_used_J_K",f(z.s),"eff_pct",f(100*z.work/z.heat));
  }
  const a=stage(1,Th,Tc,h,gap,dmax,S,Q,r);
  log("best r_K",r,"Q_J",Q,"N",best.N,"W_J",f(best.work),"single_J",f(a.work),"ratio",f(best.work/a.work),"max_added_aux_J",f(best.work-a.work));
 }
 let seed=9,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),maxerr=0,checks=0;
 for(let k=0;k<10000;k++){
  const Tc=250+200*rand(),Th=Tc+5+100*rand(),h=4*rand(),gap=h+5*rand(),dmax=1+30*rand(),S=1+1e4*rand(),Q=1e6*rand(),r=100*rand(),N=1+k%10;
  const z=stage(N,Th,Tc,h,gap,dmax,S,Q,r);if(!z)continue;
  maxerr=Math.max(maxerr,Math.abs(z.closure)/z.heat);
  if(z.Sgen < -1e-9||z.top>Th-h/2+1e-10||z.work>z.heat*(1-Tc/Th)+1e-8)throw Error("thermo");
  // Independent grid over smaller field spans, minimal feasible top, and optionally larger top.
  for(let j=1;j<=40;j++){
   const d=z.d*j/40,lowTop=Tc+h/2+N*d+(N-1)*gap,top=lowTop+(Th-h/2-lowTop)*rand();
   const q=top/N+r,w=Math.min(S,Q/q)*d;if(w>z.work+1e-8)throw Error("opt");
  }
  checks++;
 }
 log("random_feasible_cases",checks,"grid_checks",checks*40,"max_relative_first_law_residual",f(maxerr));
 return out.join("\n")+"\n";
}
process.stdout.write(run());
