function experiment(){
const t=Date.now();let checks=0,maxres=0;
const ck=(x,m)=>{checks++;if(!x)throw Error(m)};
const eq=(a,b)=>{const e=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxres=Math.max(maxres,e);ck(e<1e-11,"identity")};
const rows=[{id:"1D",fm_GHz:5.213,fo_THz:192.81,eta_e:.912,eta_o:.540,Ce:11,reported_f:.1066,ko_GHz:2.246},{id:"2D",fm_GHz:6.461,fo_THz:197.75,eta_e:.6146,eta_o:.500,Ce:9.56,reported_f:.0837,ko_GHz:3.536}];
const out=rows.map(x=>{
const {eta_e:e,eta_o:o,Ce:C,reported_f:f}=x;
const K=x.fo_THz*1000/x.fm_GHz-1;
const model=a=>e*o*4*C*a/(1+C+a)**2;
const optimalCo=1+C,ceil=e*o*C/(1+C);
eq(model(optimalCo),ceil);
for(const a of [0,.1,1,C,optimalCo,100,1000]){eq(ceil-model(a),ceil*((a-optimalCo)/(a+optimalCo))**2);ck(model(a)<=ceil+1e-12,"ceiling")}
const portceil=e*o;ck(f<ceil&&ceil<portceil,"reported below conditional ceiling");
const a=ceil===0?0:f/ceil;
const rootLow=optimalCo*a/(2-a+2*Math.sqrt(1-a)),rootHigh=optimalCo**2/rootLow;
eq(model(rootLow),f);eq(model(rootHigh),f);
const ratioMeasured=f*f,ratioCeil=f*ceil,ratioBoth=ceil*ceil;
const r=ceil;
const pumpTurn=100*K/r,lossPPM=1e6/pumpTurn;
const fracFailLoss=1/(pumpTurn*(1-r)),failRecovery=1-fracFailLoss;
eq(pumpTurn*(1-r)*fracFailLoss,1);
const forwardSuccessEnergy=100*K/r;
const minInput=100/(f*r);
eq(minInput*f*r,100);
const capCarrierLoss=4*o*(1-o)/(1+4*(x.fm_GHz/x.ko_GHz)**2);
ck(capCarrierLoss>=0&&capCarrierLoss<=1,"bare cavity absorption");
return {...x,K,conditional_fixed_port_Co_opt:optimalCo,conditional_single_pass_ceiling:ceil,port_only_ceiling:portceil,compatible_Co_roots:[rootLow,rootHigh],measured_f_same_forward_reverse_product:ratioMeasured,reported_forward_optimized_receiver_product:ratioCeil,both_optimized_product:ratioBoth,at_100W_gross_with_reported_forward_and_optimized_reverse:{min_incident_microwave_W:minInput,pump_event_turnover_W:forwardSuccessEnergy,max_fraction_pump_energy_loss_ppm:lossPPM,required_failed_event_pump_recovery_fraction_if_successes_perfect:failRecovery,failed_event_pump_loss_cap_ppm:fracFailLoss*1e6},separate_bare_cavity_red_pump_diagnostic:{absorbed_fraction:capCarrierLoss,internal_optical_loss_W_at_2uW:capCarrierLoss*2e-6,not_total_wall_or_same_state_calibration:true}};
});
return {status:"PASS",environment:"ECMAScript isolate",runtime_ms:Date.now()-t,checks,max_scaled_identity_residual:maxres,source:"Arnold et al. arXiv:2612.12646v1 Table S1 and sections II/VI",rows:out,physical_status:"HOLD: no measured pump return or comparable energy generation; fixed passive linear single-pass receiver model only"};
}
console.log(JSON.stringify(experiment(),null,2));
