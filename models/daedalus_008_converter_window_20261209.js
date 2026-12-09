/* DAEDALUS-008: node models/daedalus_008_converter_window_20261209.js */
function run(){
 const out=[],log=(...a)=>out.push(a.join(" ")),f=x=>x.toPrecision(9);
 const P=51.5e-6,R=9000,I=Math.sqrt(P/R),V=I*R,Vw=.88,Vd=.41,Id=1.5e-6,Pd=Vd*Id;
 const Vmax=5,Vop=4.5,Vstart=.38,Pstart=3e-6,eta=.8,drop=.15,n=9,k=1,N=n+k;
 const size=Math.min(Math.floor(Vmax/Vw),Math.floor(Vop/V));
 const groups=Math.ceil(N/size),pSeries=n*P-k*drop*I,pParallel=n*I*(V-drop),pIdeal=n*P;
 log("wet_MPP_V",f(V),"wet_MPP_A",f(I),"dry_max_W",f(Pd),"dry_min_cells_necessary_at_nominal_start",Math.ceil(Pstart/Pd));
 log("max_series_size",size,"groups",groups,"previous_10cell_mixed_Voc",f(n*Vw+k*Vd),"previous_mixed_MPP_V",f(n*V-k*drop));
 log("series_gross_uW",f(pSeries*1e6),"parallel_diode_gross_uW",f(pParallel*1e6),"individual_or_ideal_isolated_parallel_gross_uW",f(pIdeal*1e6));
 log("equal_eta",eta,"series_vs_individual_overhead_crossover_uW",f(eta*(pIdeal-pSeries)/(n-groups)*1e6),"series_vs_parallel_diode_overhead_crossover_uW",f(eta*(pSeries-pParallel)/(groups-1)*1e6),"max_ideal_parallel_extra_overhead_vs_series_uW_at_q_1",f((eta*(pIdeal-pSeries)+1e-6*(groups-1))*1e6));
 for(const q of [0,.5,1,1.5,2,5,20,75]){
  const a=eta*pSeries-groups*q*1e-6,b=eta*pParallel-q*1e-6,c=eta*pIdeal-n*q*1e-6,d=eta*pIdeal-q*1e-6;
  log("q_uW",q,"series_net_uW",f(a*1e6),"parallel_diode_net_uW",f(b*1e6),"individual_net_uW",f(c*1e6),"ideal_isolated_parallel_net_uW",f(d*1e6));
 }
 // Necessary conditions for all-dry array with any simple series-parallel layout (s identical per string, p strings).
 for(let s=1;s<=12;s++){
  let p=Math.ceil(Pstart/(s*Pd)),voc=s*Vd;
  log("dry_series_count",s,"parallel_strings_min_necessary",p,"total_cells",s*p,"Voc_V",f(voc),"voltage_possible",voc>Vstart&&voc<=Vmax);
 }
 let seed=781,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),checks=0;
 for(let j=0;j<10000;j++){
  const n=2+Math.floor(100*rand()),k=1+Math.floor(n*rand()),g=1+Math.floor((n-1)*rand()),v=.1+rand(),i=1e-6+1e-3*rand(),d=v*rand(),e=.3+.7*rand(),a=1e-4*rand();
  const ps=i*(n*v-k*d),pp=n*i*(v-d),pi=n*i*v;
  const s=e*ps-g*a,p=e*pp-a,u=e*pi-n*a,ideal=e*pi-a;
  const threshold=e*k*i*d/(n-g);
  if((s-u>0)!==(a>threshold))throw Error("crossover individual");
  if(g>1&&((s-p>0)!==(a<e*(ps-pp)/(g-1))))throw Error("crossover parallel");
  if(ideal+1e-15<Math.max(s,u,p))throw Error("ideal upper");
  checks++;
 }
 log("random_comparator_checks",checks,"passed");
 return out.join("\n")+"\n";
}
process.stdout.write(run());
