function run(){
 const kb=8.617333262145e-5, Tc=298.15, Ts=2500, EH=1.6, EL=1.2, K=4, kcool=1, radH=.1,radL=.1;
 function state(kh,wh,wl,ts=Ts,par=1){
  const kl=K-kh,bc=1/(kb*Tc),bs=1/(kb*ts),D=EH-EL;
  // Five reservoir-tagged reversible channels: two optical, cooling, two loads.
  const ah=radH*Math.exp(-bs*EH)*par,bh=radH*par,al=radL*Math.exp(-bs*EL)*par,bl=radL*par;
  const rh=kh*Math.exp(-bc*(EH-wh)),rl=kl*Math.exp(-bc*(EL-wl)),up=kcool*Math.exp(-bc*D);
  const a=ah+rh,b=bh+kh,c=al+rl,d=bl+kl,e=kcool,f=up;
  const z0=b*d+b*f+e*d,z1=a*d+a*f+c*f,z2=c*b+c*e+a*e,Z=z0+z1+z2,p0=z0/Z,pH=z1/Z,pL=z2/Z;
  const jh=p0*ah-pH*bh,jl=p0*al-pL*bl,jc=pH*e-pL*f,jwh=pH*kh-p0*rh,jwl=pL*kl-p0*rl;
  const Qs=EH*jh+EL*jl,W=wh*jwh+wl*jwl,Qc=D*jc+(EH-wh)*jwh+(EL-wl)*jwl;
  const S=Qc/(kb*Tc)-Qs/(kb*ts),edge=(F,B)=>F>0&&B>0?(F-B)*Math.log(F/B):0;
  const Sm=edge(p0*ah,pH*bh)+edge(p0*al,pL*bl)+edge(pH*e,pL*f)+edge(pH*kh,p0*rh)+edge(pL*kl,p0*rl);
  return {wh,wl,kh,kl,p0,pH,pL,jh,jl,jc,jwh,jwl,Qs,W,Qc,S,Sm,eta:Qs>0?W/Qs:null,stationarity:Math.max(Math.abs(jh-jc-jwh),Math.abs(jl+jc-jwl))};
 }
 function opt(kh,par=1,N=100){
  let best=state(kh,0,0,Ts,par);
  function test(h,l){if(h<0||l<0||h>EH||l>EL)return;let q=state(kh,h,l,Ts,par);if(q.W>best.W)best=q;}
  for(let i=0;i<=(kh===0?0:N);i++)for(let j=0;j<=N;j++)test(EH*i/N,EL*j/N);
  let dh=EH/N,dl=EL/N;
  for(let i=0;i<9;i++){const h=best.wh,l=best.wl;for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)test(h+a*dh/5,l+b*dl/5);dh/=5;dl/=5;}
  return best;
 }
 const baseline=opt(0), thick=opt(.2/.8),thin=opt(.72/.28),thinWeak=opt(.72/.28,.9),thin2=opt(.72/.28,.8);
 const retentionScan=Array.from({length:101},(_,i)=>({retention:i/100,W:opt(.72/.28,i/100,45).W}));
 const maxScan=retentionScan.reduce((a,b)=>a.W>=b.W?a:b);
 let retained=null;
 if(retentionScan[0].W<=thick.W&&retentionScan[100].W>=thick.W){let lo=0,hi=1;for(let i=0;i<35;i++){let mid=(lo+hi)/2;if(opt(.72/.28,mid,45).W>thick.W)hi=mid;else lo=mid;}retained=(lo+hi)/2;}
 let seed=71234,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),er=0,ss=0,stat=0,minS=Infinity,car=0;
 for(let i=0;i<2000;i++){let q=state(K*rand(),EH*rand(),EL*rand(),Tc+3000*rand(),.01+.99*rand());er=Math.max(er,Math.abs(q.Qs-q.W-q.Qc));ss=Math.max(ss,Math.abs(q.S-q.Sm));stat=Math.max(stat,q.stationarity);minS=Math.min(minS,q.S);let hotT=Tc+3000*rand(),p=state(K*rand(),EH*rand(),EL*rand(),hotT);car=Math.max(car,p.W-p.Qs*(1-Tc/hotT));}
 const equilibrium=state(2,0,0,Tc),fine=[opt(0,1,200),opt(.25,1,200),opt(.72/.28,1,200)],coarse=[baseline,thick,thin],refine=Math.max(...fine.map((q,i)=>Math.abs(q.W-coarse[i].W)));
 if(er>1e-12||ss>1e-10||stat>1e-12||minS< -1e-12||car>1e-12||Math.abs(equilibrium.Qs)>1e-20||refine>1e-10)throw Error("ledger or optimization check");
 return {inputs:{Tc_K:Tc,effective_source_T_K:Ts,EH_eV:EH,EL_eV:EL,contact_rate_budget:K,cooling_rate:kcool,radH,radL,units:"rates in arbitrary inverse time t0^-1; powers eV/t0 per model site"},transient_proxy:{thick_fraction:.2,thin_fraction:.72,thick_kh_to_kcool:.25,thin_kh_to_kcool:.72/.28,warning:"illustrative irreversible infinite-time branch mapping only, not measured rate"},baseline,thick,thin,thinWeak,thin2,retained_optical_coupling_break_even_vs_thick:retained,per_three_extra_interfaces_retention:retained===null?null:retained**(1/3),retention_scan:retentionScan,retention_scan_max:maxScan,ratio_thin_to_thick:thin.W/thick.W,ratio_thin_to_baseline:thin.W/baseline.W,equilibrium,checks:{cases:2000,max_energy_residual:er,max_entropy_residual_kB_per_t0:ss,max_stationarity:stat,min_entropy:minS,max_Carnot_excess:car,max_grid_refinement_difference:refine,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
