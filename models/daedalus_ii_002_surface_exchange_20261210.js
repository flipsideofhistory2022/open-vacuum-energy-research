function run(){
 const B=.2358,b=-.625,mu=1.256,Tcrit=647.096;
 function g(T){const x=1-T/Tcrit;return B*x**mu*(1+b*x);}
 function s(T){const x=1-T/Tcrit;return B/Tcrit*(mu*x**(mu-1)*(1+b*x)+b*x**mu);}
 function model(c,h,A,C,rec,loss=0,ZT=1){
  const gc=g(c),gh=g(h),sc=s(c),sh=s(h),W=A*(gc-gh),Qsurface=A*h*sh,highRamp=A*(gh+h*sh-gc-c*sc),Sensible=(1-rec)*C*(h-c),Qh=Qsurface+Sensible,Qc=A*c*sc+highRamp+Sensible+loss,Wnet=W-loss;
  const carnot=1-c/h,etaTE=carnot*(Math.sqrt(1+ZT)-1)/(Math.sqrt(1+ZT)+c/h);
  return {gc,gh,sc,sh,W,Qsurface,highRamp,Sensible,Qh,Qc,Wnet,eta:Wnet/Qh,carnot,etaTE,TEwork:etaTE*Qh,entropy:Qc/c-Qh/h,etaOneWayMin:Math.sqrt(gh/gc),recMin:1-(W/etaTE-Qsurface)/(C*(h-c)),massBudgetKg:(W/etaTE-Qsurface)/(4180*(h-c)),maxLossVsTE:W-etaTE*Qh};
 }
 const c=293.15,h=313.15,A=1,C=4.18;const cases=[0,.99,.999,1].map(rec=>({rec,...model(c,h,A,C,rec)}));
 let seed=7621,random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),energy=0,quad=0,minimumEntropy=Infinity,maximumCarnotExcess=0;
 for(let i=0;i<1000;i++){
  const c=280+60*random(),h=c+1+30*random(),A=.01+2*random(),C=.01+10*random(),r=random(),L=.9*A*(g(c)-g(h))*random(),o=model(c,h,A,C,r,L),N=256,dt=(h-c)/N;
  let sum=0;for(let j=0;j<=N;j++)sum+=(j===0||j===N?1:j%2?4:2)*s(c+j*dt);sum*=dt/3*A;
  quad=Math.max(quad,Math.abs(sum-o.W));energy=Math.max(energy,Math.abs(o.Qh-o.Qc-o.Wnet));minimumEntropy=Math.min(minimumEntropy,o.entropy);maximumCarnotExcess=Math.max(maximumCarnotExcess,o.eta-o.carnot);
 }
 if(energy>1e-11||quad>1e-10||minimumEntropy< -1e-12||maximumCarnotExcess>1e-12)throw Error("physical ledger");
 return {inputs:{Tc_K:c,Th_K:h,delta_area_m2:A,bulk_heat_capacity_J_K:C,water_cp_assumed_J_kg_K:4180,ZT_assumed:1},cases,checks:{cases:1000,quadrature_intervals:256,max_energy_residual_J:energy,max_surface_integral_residual_J:quad,min_entropy_J_K:minimumEntropy,max_Carnot_excess:maximumCarnotExcess,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
