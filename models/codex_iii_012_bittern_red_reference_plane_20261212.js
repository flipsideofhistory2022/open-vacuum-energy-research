function verify(a){
let checks=0,maxerr=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m)},near=(x,y)=>{const e=Math.abs(x-y)/Math.max(1,Math.abs(y));maxerr=Math.max(e,maxerr);ck(e<1e-11,"archive discrepancy")};
// Independent derivation via completing square of terminal power in current.
const rows=[[20,2.2,2.39],[40,4,1.58]].map(([T,d,R],i)=>{
const A=5*.01,b=.27,Rc=R-b,Pc=A*d,E=Math.sqrt(4*Rc*Pc),Iopt=E/(2*R),P=E*Iopt-R*Iopt**2,Ic=E/(2*Rc),Iat=E/(R+Rc),Pat=E*Iat-R*Iat**2,z=a.fumatech_conditional_reconstruction[i];
for(const [x,y] of [[E,z.conditional_implied_OCV_V],[Pc,z.corrected_peak_W],[P,z.reoptimized_terminal_peak_W],[P/A,z.reoptimized_terminal_density_W_m2_cellpair],[Pat,z.uncorrected_same_corrected_optimum_load_W],[1-P/Pc,z.corrected_peak_debit_fraction]])near(x,y);
ck(P>=Pat&&Pat>0,"load optimum");
const r=Rc/R;
// For arbitrary positive load L the ratio at same load is ((L+Rc)/(L+R))^2.
// Bounds are infimum r² and supremum1 (not attained at finite positive L).
for(const L of [.000001,Rc,R,1e6]){const ratio=((L+Rc)/(L+R))**2;ck(ratio>r*r&&ratio<1,"same load ratio bounds");}
return {T_C:T,corrected_peak_W:Pc,conditional_actual_rematched_peak_W:P,conditional_actual_at_corrected_load_W:Pat,rematched_peak_ratio:r,arbitrary_load_ratio_infimum:r*r,arbitrary_load_ratio_supremum:1,conditional_OCV_V:E};
});
const p=10.5,n=5.8,A=100/p,loss=(p-n)*A,scale=A/.05,flow=3*60*5*10*.027/1e6*60*scale;
const b=a.fuji_peak_resource_screen;
for(const [x,y] of [[A,b.area_m2_cellpair],[2*A,b.sum_two_active_membrane_areas_m2],[loss,b.minimum_deduction_at_target_W],[flow,b.nominal_flow_each_m3_h],[100-loss,b.conditional_upper_net_proxy_W],[loss/.9,b.if_deduction_is_hydraulic_Eq8.min_wall_W]])near(x,y);
const hydraulicFraction=.9/loss;near(hydraulicFraction,b.if_deduction_is_hydraulic_Eq8.max_hydraulic_fraction_from_electricity);
const thermalC=4.18e6; // illustrative dilute water-like volumetric heat capacity, J/(m³ K), NOT measured
const HperK=flow/3600*thermalC,deltaT=20,heat=HperK*deltaT;
const maxDeltaT=1/HperK; // ideal resistance heater, entire 1 W budget, no other auxiliary.
const heatRecoveryRequired=1-1/heat;
ck(heat>1,"conditional omitted heat burden");near(HperK*maxDeltaT,1);near(heat*(1-heatRecoveryRequired),1);
// Explicit finite terminal correction sensitivity at fixed per-area hydraulics, not a measured Fuji factor.
const illustrativeTerminalFraction=.9,areaActual=100/(p*illustrativeTerminalFraction),lossActual=(p-n)*areaActual;
ck(areaActual>A&&lossActual>loss,"actual target more stringent");
return {status:"PASS_SCOPED",checks,max_scaled_archive_error:maxerr,fumatech:rows,fuji:{corrected_target_W:100,cellpair_area_m2:A,nominal_each_flow_m3_h:flow,conditional_min_deduction_W:loss,conditional_upper_net_proxy_W:100-loss,conditional_wall_W_at_90pct_if_hydraulic:loss/.9,min_fraction_avoid_or_external_hydraulic:1-hydraulicFraction,illustrative_terminal_fraction:illustrativeTerminalFraction,conditional_area_for_actual_100W_m2:areaActual,conditional_min_deduction_for_actual_100W_W:lossActual},thermal_diagnostic:{scope:"dilute stream only; hypothetical 20K fresh heating, no heat recovery, water-like constant heat capacity; not site condition",volumetric_heat_capacity_J_m3_K:thermalC,heat_W_per_K:HperK,heating_duty_W:heat,max_temperature_lift_K_if_all_1W_resistance_heating:maxDeltaT,min_heat_recovery_fraction_if_all_1W_resistance_heating:heatRecoveryRequired},physical_status:"HOLD"};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(verify(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))),null,2))}
