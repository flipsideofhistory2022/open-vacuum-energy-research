// DAEDALUS-III-006, replay node models/daedalus_iii_006_direct_charge_optical_sham_20261212.js
function run(){
 const control={Voc:.644,Jsc:22.3,FF:.7,PCE:10,Si:24.8,contact:13.2,reflection:8.4,Tc:0},film={Voc:.641,Jsc:22.1,FF:.7,PCE:9.9,Si:25.9,contact:9.7,reflection:6.8,Tc:4};
 const si=.99,grid=.88,total=46.4,sourceW=1000;
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const sum=o=>o.Si+o.Tc+o.contact+o.reflection;
 assert(Math.abs(sum(control)-total)<1e-10&&Math.abs(sum(film)-total)<1e-10,"photon ledger");
 const ordinary=f=>si*(control.Si+f*(control.contact+control.reflection)),candidate=y=>si*film.Si+film.Tc*y;
 const sham=si*(film.Si+film.Tc), conversion=grid*10*film.Voc*film.FF;
 const cases=[0,.08,.16,.99,1,1.32,1.38,1.44,2].map(y=>{
  const j=candidate(y),f=(j/si-control.Si)/(control.contact+control.reflection);
  assert(Math.abs(ordinary(f)-j)<1e-10,"threshold");
  assert(j<=si*film.Si+2*film.Tc+1e-10,"pair ceiling");
  return{yield:y,model_Jsc_mA_cm2:j,shading_proxy_Jsc_mA_cm2:grid*j,loss_recovery_fraction:f,increment_vs_sham_mA_cm2:j-sham,model_W_m2_fixed_Voc_FF:conversion*j,increment_vs_sham_W_m2_fixed_Voc_FF:conversion*(j-sham),min_relative_voltage_times_FF:sham/j};
 });
 const a=cases.find(x=>x.yield===1.38),b=cases.find(x=>x.yield===.08);
 let checks=0,maxResidual=0;
 for(let i=0;i<=200;i++){const y=i/100,j=candidate(y);for(const g of [.85,.9,.95,1,1.05]){let f=(g*j/si-control.Si)/(control.contact+control.reflection);const residual=Math.abs(ordinary(f)-g*j);assert(residual<1e-10,"identity");maxResidual=Math.max(maxResidual,residual);checks++;}}
 const measuredDiff=film.PCE-control.PCE;
 assert(Math.abs(candidate(si)-sham)<1e-12,"optical sham null");
 assert(Math.abs(a.min_relative_voltage_times_FF*candidate(1.38)-sham)<1e-12,"retention");
 return{control,film,sourceW,si,grid,total,matchedSham_Jsc_mA_cm2:sham,matchedSham_W_m2_fixed_Voc_FF:sham*conversion,nominal_current_residuals_mA_cm2:{control:grid*ordinary(0)-control.Jsc,film:grid*candidate(.08)-film.Jsc},cases,actual_reported_delta_percentage_points:measuredDiff,conditional_delta_W_m2:measuredDiff*10,case_138:a,case_008:b,sham_threshold_yield:si,additional_power_area_100W_m2:100/a.increment_vs_sham_W_m2_fixed_Voc_FF,checks:{identity_cases:checks,maxResidual}};
}
console.log(JSON.stringify(run(),null,2));
