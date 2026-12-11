// ARGUS-III-005: Markowski et al. DOI 10.3390/en16237840, Tables 2–4.
// Conditional aggregate and ideal-gas availability checks, not a fitted machine model.
const G=38.411,A=7.652,H=24,P=450,p0=100000,V=.1,ph=225000,pl=175000,Q0=.750/60,ps=250000;
const B=p=>V*(p*Math.log(p/p0)-(p-p0));
const r={gross_kWh:G,own_kWh:A,device_net_kWh:G-A,gross_to_own_ratio:G/A,allowable_incremental_compressor_plus_other_kWh:G-A,conditional_24h_mean_gross_W:1000*G/H,conditional_24h_mean_own_W:1000*A/H,nominal_power_W:P,conditional_24h_gross_to_nominal:1000*G/H/P,hours_at_nominal_to_generate_total:G*1000/P,tank_exergy_high_J:B(ph),tank_exergy_low_J:B(pl),isothermal_tank_exergy_drop_J:B(ph)-B(pl),isothermal_tank_exergy_drop_Wh:(B(ph)-B(pl))/3600,FAD_exergy_power_W:p0*Q0*Math.log(ps/p0),conditional_nominal_exergy_efficiency:P/(p0*Q0*Math.log(ps/p0))};
if(!(r.device_net_kWh>0&&r.isothermal_tank_exergy_drop_J>0&&r.conditional_nominal_exergy_efficiency<1&&B(p0)===0))throw Error("ledger");
console.log(JSON.stringify(r,null,2));