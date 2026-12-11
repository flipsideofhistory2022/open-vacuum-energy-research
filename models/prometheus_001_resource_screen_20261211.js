"use strict";
// PROMETHEUS-001. Reproduce with: node models/prometheus_001_resource_screen_20261211.js > results/prometheus_001_resource_screen_20261211.json
// Source input assumptions and limitations in research/prometheus_001_opportunity_screen_20261211.md
function pressure({Q_m3_s,deltaP_Pa,eta_t,eta_p,aux_W,avoidable_fraction}) {
 if(!(Q_m3_s>=0&&deltaP_Pa>=0&&eta_t>=0&&eta_t<=1&&eta_p>0&&eta_p<=1&&aux_W>=0&&avoidable_fraction>=0&&avoidable_fraction<=1))throw Error("invalid parameter");
 const hydraulic_W=Q_m3_s*deltaP_Pa, turbine_gross_W=eta_t*hydraulic_W;
 const pat_net_W=turbine_gross_W-aux_W;
 const pump_avoidance_only_W=avoidable_fraction*hydraulic_W/eta_p;
 const hybrid_W=pump_avoidance_only_W+eta_t*(1-avoidable_fraction)*hydraulic_W-aux_W;
 const threshold_f_avoidance_vs_full_pat=eta_p*pat_net_W/(hydraulic_W||1);
 const hybrid_increment_W=hybrid_W-pat_net_W;
 return {hydraulic_W,turbine_gross_W,pat_net_W,pump_avoidance_only_W,hybrid_W,hybrid_increment_W,threshold_f_avoidance_vs_full_pat,fully_avoidable_pump_saving_W:hydraulic_W/eta_p,fully_avoidable_harvest_minus_pump_avoidance_W:pat_net_W-hydraulic_W/eta_p};
}
function heat({heatInput_W,Th_K,Tc_K,assumedGrossFraction,aux_W}) {
 if(!(heatInput_W>=0&&Th_K>Tc_K&&Tc_K>0&&assumedGrossFraction>=0&&assumedGrossFraction<=1&&aux_W>=0)) throw Error("invalid heat");
 const carnot=1-Tc_K/Th_K;
 return {heatInput_W,Th_K,Tc_K,ideal_isothermal_Carnot_fraction:carnot,ideal_max_W:heatInput_W*carnot,assumedGrossFraction,illustrative_gross_W:heatInput_W*assumedGrossFraction,illustrative_net_W:heatInput_W*assumedGrossFraction-aux_W,aux_W};
}
function run() {
 const base={Q_m3_s:0.01,deltaP_Pa:300000,eta_t:0.55,eta_p:0.70,aux_W:2};
 const gravity=pressure({...base,avoidable_fraction:0});
 const partial=pressure({...base,avoidable_fraction:0.25});
 const pumped=pressure({...base,avoidable_fraction:1});
 const heatCase=heat({heatInput_W:100000,Th_K:363.15,Tc_K:298.15,assumedGrossFraction:0.07,aux_W:500});
 const sensitivity={min_net_W:0.35*base.Q_m3_s*base.deltaP_Pa-20,max_net_W:0.7*base.Q_m3_s*base.deltaP_Pa-1};
 const approx=(a,b,tol=1e-8)=>{if(Math.abs(a-b)>tol)throw Error("failed identity: "+a+" vs "+b)};
 approx(gravity.hydraulic_W,3000);approx(gravity.pat_net_W,1648);approx(gravity.pat_net_W*24/1000,39.552);
 approx(partial.hybrid_increment_W,0.25*3000*(1/0.7-0.55));
 approx(pumped.hybrid_increment_W,3000*(1/0.7-0.55));
 approx(pressure({...base,avoidable_fraction:0}).hybrid_increment_W,0);
 if(!(pumped.fully_avoidable_harvest_minus_pump_avoidance_W<0&&sensitivity.min_net_W>0&&heatCase.illustrative_gross_W<heatCase.ideal_max_W))throw Error("failed physical-bound check");
 for(let i=0;i<=100;i++){let f=i/100;let p=pressure({...base,avoidable_fraction:f});approx(p.hybrid_increment_W,f*p.hydraulic_W*(1/base.eta_p-base.eta_t));if(p.hybrid_increment_W<-1e-9)throw Error("hybrid monotonic bound");}
 return {label:"PROMETHEUS-001 conditional screening — not site measurements",units:"W except stated",source_parameters:{water:base,waste_heat:{heatInput_W:100000,Th_K:363.15,Tc_K:298.15,assumedGrossFraction:0.07,aux_W:500},RED_net_density_W_m2:0.1,sky_demo_density_W_m2:0.1},water_unavoidable_gravity:gravity,water_25pct_pump_avoidable:partial,water_fully_avoidable_pumped:pumped,water_gravity_24h_kWh_if_continuous:gravity.pat_net_W*24/1000,water_performance_parameter_sweep_not_uncertainty_interval:sensitivity,waste_heat_hypothetical:heatCase,RED_100m2_example_W:0.1*100,sky_100m2_selected_conditions_W:0.1*100,tests:"101 pump-avoidance fractions + identity/physical bounds passed",caveat:"All water and heat input conditions are hypothetical; no site resource flow, power, restoration or hardware has been measured."};
}
console.log(JSON.stringify(run(),null,2));
