function run(){
 const tau=1260e-21,knee=127,end=272,k=.91,e=1.602176634e-19,volt=.15,scale=2*Math.PI*tau;
 function t(q,f){if(q<=0||f>=q*end)return 0;let x=f/q;return q*(x<=knee?1-(1-k)*x/knee:k*(end-x)/(end-knee));}
 function power(qs,f,gs=qs.map(()=>1)){return f*qs.reduce((v,q,i)=>v+gs[i]*t(q,gs[i]*f),0);}
 function opt(qs,gs=qs.map(()=>1)){
  let breaks=[0,...qs.flatMap((q,i)=>q>0?[q*knee/gs[i],q*end/gs[i]]:[])].sort((a,b)=>a-b),best={f:0,p:0};
  function check(f){let p=power(qs,f,gs);if(p>best.p)best={f,p};}
  for(let i=0;i<breaks.length;i++){let a=breaks[i];check(a);if(i+1===breaks.length)continue;let b=breaks[i+1];if(b<=a)continue;let f1=(2*a+b)/3,f2=(a+2*b)/3,y1=power(qs,f1,gs)/f1,y2=power(qs,f2,gs)/f2,m=(y2-y1)/(f2-f1),d=y1-m*f1;if(m<0){let f=-d/(2*m);if(f>=a&&f<=b)check(f);}}
  return best;
 }
 function caseFor(qs){let solo=qs.reduce((s,q)=>s+opt([q]).p,0),direct=opt(qs),geared=opt(qs,qs.map(q=>q||1)),N=qs.length;
 return {q:qs,individual_W:solo*scale,direct_W:direct.p*scale,direct_Hz:direct.f,geared_ideal_W:geared.p*scale,geared_Hz:geared.f,direct_ratio:solo?direct.p/solo:0,min_shared_overhead_saving_W:Math.max(0,solo-direct.p)*scale,per_avoided_converter_overhead_W:N>1?Math.max(0,solo-direct.p)*scale/(N-1):0};}
 let seed=1772,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),gridExcess=0,soloExcess=0,gearResidual=0;
 for(let i=0;i<1000;i++){let qs=Array.from({length:2+Math.floor(rand()*6)},()=>.05+1.2*rand()),a=opt(qs),g=opt(qs,qs),s=qs.reduce((v,q)=>v+opt([q]).p,0);soloExcess=Math.max(soloExcess,a.p-s);gearResidual=Math.max(gearResidual,Math.abs(g.p-s));for(let j=0;j<=500;j++){let f=Math.max(...qs)*end*j/500;gridExcess=Math.max(gridExcess,power(qs,f)-a.p);}}
 if(Math.max(gridExcess,soloExcess,gearResidual)>1e-9)throw Error("optimization test");
 let one=opt([1]),torque=t(1,one.f)*tau;
 return {inputs:{stall_torque_Nm:tau,knee_Hz:knee,knee_fraction:k,zero_torque_Hz:end,assumed_full_PMF_V:volt},single:{optimum_Hz:one.f,torque_Nm:torque,shaft_W:one.p*scale,min_protons_per_turn:2*Math.PI*torque/(e*volt),min_protons_per_s:one.p*scale/(e*volt)},cases:[[1,1],[1,.75],[1,.5],[1,.25],[1,.1],[1,.75,.5,.25],[0,0]].map(caseFor),checks:{seeded_cases:1000,grid_comparisons:501000,max_grid_excess_normalized:gridExcess,max_shared_minus_independent_normalized:soloExcess,max_ideal_gear_residual_normalized:gearResidual,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
