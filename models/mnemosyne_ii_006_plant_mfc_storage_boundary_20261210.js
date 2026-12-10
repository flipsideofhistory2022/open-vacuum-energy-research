function calculate(){
 const A=.19*.02,R=1000,Q=4e-9,T=14*86400;
 const rows=[["MS100",9.01,15.49,.37,.91,45,8],["AC33",16.01,22.53,1.04,1.93,819,148],["AC67",5.46,8.42,.12,.27,12496,2249],["AC100",.2,1.58,0,0,19752,3555]].map(([name,J,Jmax,P,Pmax,Jpot,Ppot])=>{
 const I=J*1e-3*A,Pmean=P*1e-3*A;
 return {name,mean_current_uA:I*1e6,mean_load_voltage_mV:I*R*1e3,mean_gross_load_uW:Pmean*1e6,mean_from_squared_mean_current_uW:R*I**2*1e6,max_gross_load_uW:Pmax*1e-3*A*1e6,max_from_current_density_uW:R*(Jmax*1e-3*A)**2*1e6,hypothetical_potentiostatic_peak_mW:Ppot*A,peak_proxy_to_mean_ratio:P>0?Ppot/P:null,illustrative_14day_gross_J:Pmean*T,conditional_ideal_feed_only_break_even_Pa:Pmean/Q};
 });
 const ac=rows[1];const out={plant_growth_area_m2:A,load_ohm:R,nominal_feed_m3_s:Q,rows,illustrative_feed_L_over_14days:Q*T*1000,AC33_implied_RMS_load_mV:Math.sqrt(ac.mean_gross_load_uW*1e-6*R)*1000,AC33_implied_current_std_uA:Math.sqrt(Math.max(0,ac.mean_gross_load_uW*1e-6/R-(ac.mean_current_uA*1e-6)**2))*1e6,rounding_note:"0.00 density entries rounded; do not treat as exact zero or infer a ratio.",checks:{AC33_max_power_relative_delta:(ac.max_from_current_density_uW-ac.max_gross_load_uW)/ac.max_gross_load_uW,rank_reversal:rows[3].hypothetical_potentiostatic_peak_mW>ac.hypothetical_potentiostatic_peak_mW&&rows[3].mean_gross_load_uW<ac.mean_gross_load_uW}};
 if(!out.checks.rank_reversal||Math.abs(out.checks.AC33_max_power_relative_delta)>.01)throw Error("check");
 return out;
}
console.log(JSON.stringify(calculate(),null,2));
