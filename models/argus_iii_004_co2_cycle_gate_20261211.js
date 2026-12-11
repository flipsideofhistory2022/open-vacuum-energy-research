// ARGUS-III-004: Molino et al. (2025), DOI 10.1002/aesr.202500019, conditional geometry and gas-flow budget.
// Single circular 18 mm projected area assumed; no claim of author normalization or measured pressure.
const A=Math.PI*.009**2,E=40e-6*3600*A,P=.0008*A,Q=50e-6/60,eta=.7;
const f=(t,a=1)=>eta*E*a/(Q*t);
const out={area_m2:A,reported_energy_J_per_m2:40e-6*3600,conditional_energy_J:E,conditional_power_W:P,ratio_energy_to_power_s:E/P,full_cycle_min_hold_s:300,full_cycle_average_upper_W:E/300,full_cycle_average_density_upper_W_per_m2:40e-6*3600/300,gas_flow_m3_s:Q,assumed_fan_efficiency:eta,example_gas_durations_s:[5,60,300].map(t=>({t,volume_m3:Q*t,max_delta_p_Pa:f(t),double_area_max_delta_p_Pa:f(t,2)})),maximum_total_gas_time_at_1_Pa_s:eta*E/Q,example_1mW_300s_heater_energy_over_cell_energy:0.001*300/E,zero_gas_cost_limit_J:E};
for(let t of [5,60,300])if(Math.abs(f(t)*Q*t/eta-E)>1e-12)throw Error("boundary");
console.log(JSON.stringify(out,null,2));