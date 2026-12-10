function calculate(){
 const C=.047,va=2.73,vt=2.42,tc=6*3600,tw=15*60,refDbm=-28.6,gainDb=9.7,prior=2.75e-6;
 const cold=.5*C*va**2,warm=.5*C*(va**2-vt**2),pCold=cold/tc,pWarm=warm/tw,pRef=10**(refDbm/10)*.001,pGain=pRef*10**(gainDb/10);
 const out={cold_mJ:cold*1e3,warm_mJ:warm*1e3,cold_net_storage_uW:pCold*1e6,warm_net_storage_uW:pWarm*1e6,unity_gain_reference_uW:pRef*1e6,conditional_one_9p7dBi_port_uW:pGain*1e6,warm_to_reference_ratio:pWarm/pRef,warm_to_one_port_ratio:pWarm/pGain,warm_to_two_equal_ports_ratio:pWarm/(2*pGain),minimum_aggregate_gain_over_reference_dB:10*Math.log10(pWarm/pRef),conditional_96_cycles_daily_storage_throughput_J:warm*96,prior_2p75uW_lossless_warm_min:warm/prior/60,prior_2p75uW_lossless_cold_h:cold/prior/3600,reported_night_13dB_relative_power:10**(-13/10)};
 if(Math.abs(cold-(warm+.5*C*vt**2))>1e-12||Math.abs(pWarm*tw-warm)>1e-12||out.warm_to_reference_ratio<=1||Math.abs(out.prior_2p75uW_lossless_warm_min-227.380303030303)>1e-8)throw Error("energy identity failed");
 return out;
}
console.log(JSON.stringify(calculate(),null,2));
