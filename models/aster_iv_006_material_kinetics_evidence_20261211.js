"use strict";
function audit(){
 const ramp=.0083,B=.64,delay=15;
 const rampSeconds=B/ramp,elapsed=rampSeconds+delay;
 // only a hypothetical repetition of the reported preparation sequence
 const fullSameRate=2*rampSeconds+delay;
 const out={source:"Lovell et al. 2016, DOI 10.1098/rsta.2015.0307, Fig.3a and methods",sample:"LaFe11.57Mn0.18Si1.25",temperature_K:160,field_T:B,ramp_T_per_s:ramp,initial_relaxation_stage_s:delay,conditional_zero_to_pause_s:rampSeconds,conditional_zero_to_principal_stage_s:elapsed,conditional_repetition_ceiling_Hz:1/elapsed,conditional_equal_return_ramp_s:fullSameRate,conditional_equal_return_repetition_ceiling_Hz:1/fullSameRate,observed_complete_cycle:false,measured_microactivity:false,measured_net_power:false};
 if(Math.abs(rampSeconds*ramp-B)>1e-12||elapsed<rampSeconds||fullSameRate<elapsed||out.conditional_equal_return_repetition_ceiling_Hz>out.conditional_repetition_ceiling_Hz)throw Error("time ledger");
 return out;
}
console.log(JSON.stringify(audit(),null,2));
