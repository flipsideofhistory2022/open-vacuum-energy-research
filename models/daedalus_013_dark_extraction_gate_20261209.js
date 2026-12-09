/* DAEDALUS-013: node models/daedalus_013_dark_extraction_gate_20261209.js */
function run(){
 const out=[],log=(...a)=>out.push(a.join(" ")),f=x=>x.toPrecision(9);
 function collect(d,w,tau,k){return Math.exp(-d/tau)*(k/(k+1/tau))*(-Math.expm1(-(k+1/tau)*w));}
 function tail(t,ts,td){if(Math.abs(ts-td)<1e-10*Math.max(ts,td))return Math.exp(-t/ts)*(1+t/ts);return (td*Math.exp(-t/td)-ts*Math.exp(-t/ts))/(td-ts);}
 const tau=30; // ns; example, not measured fit
 for(const d of [0,10,30,100,1000]){
  log("delay_ns",d,"survival",f(Math.exp(-d/tau)),"k_tau_9_window_10ns_fraction",f(collect(d,10,tau,9/tau)),"k_tau_9_infinite_window_fraction",f(collect(d,Infinity,tau,9/tau)));
 }
 for(const target of [.5,.9,.99])log("target_fraction_infinite_window",target,"min_k_tau_at_zero_delay",f(target/(1-target)),"max_delay_ns_even_instant_extraction",f(-tau*Math.log(target)));
 for(const td of [1,10,30,100,1000]){
  for(const d of [30,100,1000])log("detector_tau_ns",td,"delay_ns",d,"prompt_measured_tail",f(Math.exp(-d/td)),"30ns_exponential_measured_tail",f(tail(d,30,td)),"30ns_true_tail",f(Math.exp(-d/30)));
 }
 // equal photons/prepare population: continuous maximum collection dominates delayed.
 let seed=9123,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;
 for(let i=0;i<1000;i++){
  const t=1+100*rand(),d=3*t*rand(),w=.1+10*t*rand(),k=(.01+10*rand())/t,a=collect(d,w,t,k),b=collect(0,d+w,t,k);
  if(a>b+1e-12||a>Math.exp(-d/t)+1e-12||a<0)throw Error("collection");
  let n=1000,s=0,h=w/n;
  for(let j=0;j<n;j++)s+=k*Math.exp(-d/t-(k+1/t)*(j+.5)*h)*h;
  err=Math.max(err,Math.abs(s-a));
  const td=.1+100*t*rand(),tt=100*t*rand(),m=tail(tt,t,td);
  if(m<0||m>1+1e-12||m+1e-12<Math.max(Math.exp(-tt/t),Math.exp(-tt/td)))throw Error("detector");
 }
 log("random_model_checks",1000,"midpoint_quadrature_max_abs_error",f(err));
 return out.join("\n")+"\n";
}
process.stdout.write(run());
