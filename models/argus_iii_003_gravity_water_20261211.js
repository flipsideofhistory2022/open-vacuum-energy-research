// ARGUS-III-003; Hillsboro municipal web page, indexed text observed 2026-12-11.
// Aggregate operator data, not raw logs. US gallons assumed; windows must match for ratios.
const rows=[["cumulative",1209884,45394,5084,590],["2026 reported subset",89635,3279,375,653],["earlier by subtraction",1209884-89635,45394-3279,5084-375,null]];
let out=rows.map(([label,E,h,MG,d])=>{let V=MG*1e6*0.003785411784,e=E/V;return {label,E_kWh:E,runtime_h:h,volume_m3:V,kWh_per_m3:e,equivalent_electrical_head_m:e*3.6e6/(1000*9.81),runtime_mean_kW:E/h,conditional_mean_flow_L_s:V/h/3.6,implied_days_from_reported_daily_average:d?E/d:null,conditional_max_extra_pumped_head_m_at_eta_0_7:e*3.6e6*.7/(1000*9.81)}});
let d=out[0].equivalent_electrical_head_m;
let result={rows:out,relative_2026_yield_vs_earlier:out[1].kWh_per_m3/out[2].kWh_per_m3-1,reported_cumulative_electricity_MWh:1209.884,head_if_conversion_efficiency_0_6_m:d/.6,head_if_conversion_efficiency_0_8_m:d/.8,control_zero_electricity_head_m:0};
if(out.some(x=>!(x.kWh_per_m3>0&&x.equivalent_electrical_head_m>0))||Math.abs(out[1].E_kWh+out[2].E_kWh-out[0].E_kWh)>1e-9)throw Error("check");
console.log(JSON.stringify(result,null,2));