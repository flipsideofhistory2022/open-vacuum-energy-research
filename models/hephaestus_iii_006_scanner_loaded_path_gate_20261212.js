// Conditional scanner path diagnostic, no measured hardware.
function evaluate(){
 const e=2e-6,leak=50e-12,iso=1e9,offset=30e-9,Rseries=24;let checks=0;const check=x=>{if(!x)throw Error("check "+(checks+1));checks++},near=(a,b)=>Math.abs(a-b)<1e-12;
 const rows=[680,2200].map(R=>{
 const V=Math.sqrt(.5e-12*R),Rmax=R*1.001,threshold=e+Math.sqrt(.5e-12*Rmax);
 // Single aggressor at Vg through one isolation resistor into a null, opposite terminal grounded.
 const nullV=Vg=>Vg*R/(R+iso),VgLimit=e*(R+iso)/R;
 const pFalse=nullV(1)**2/R, seriesRatio=R/(R+Rseries);
 check(near(nullV(VgLimit),e));check(near((1-nullV(1))/iso,nullV(1)/R));
 check(near((threshold-e)**2/Rmax,.5e-12));check(nullV(0)===0);check(near(seriesRatio*(R+Rseries),R));
 return {R,threshold_uV:threshold*1e6,ideal_signal_uV:V*1e6,single_50pA_shift_uV:leak*R*1e6,single_1V_aggressor_shift_uV:nullV(1)*1e6,single_1V_aggressor_null_power_pW:pFalse*1e12,aggressor_V_at_entire_2uV_budget:VgLimit,total_injection_nA_at_entire_budget:e/R*1e9,illustrative_24ohm_series_fraction:Rseries/R,ideal_fixed_source_current_ratio:seriesRatio,contact_offset_fraction_of_budget:offset/e};
 });check(rows[0].single_1V_aggressor_shift_uV<2);check(rows[1].single_1V_aggressor_shift_uV>2);
 return {scope:"Datasheet nominal limiting examples only; not installed scanner bounds or physical qualification",assumptions:{e,leak,iso,offset,Rseries},rows,checks}
}
console.log(JSON.stringify(evaluate(),null,2));
