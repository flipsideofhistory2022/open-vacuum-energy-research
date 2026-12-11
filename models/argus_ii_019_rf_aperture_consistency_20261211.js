function calc(){
const V=2.11,R=100000,n=30,sd=.11,P=44.5,S=.5,A=10,eta=.09;
const results={load_power_from_mean_voltage_uW:V*V/R*1e6,conditional_mean_trial_power_uW:(V*V+(n-1)/n*sd*sd)/R*1e6,stated_aperture_incident_uW:S*A,conditional_ratio_output_to_stated_input:P/(S*A),conditional_output_at_stated_efficiency_uW:S*A*eta,required_terminal_input_at_9pct_uW:P/eta,required_effective_aperture_at_unity_cm2:P/S,required_effective_aperture_at_9pct_cm2:P/(S*eta),required_density_at_9pct_uW_cm2:P/(A*eta),conditional_ratio_required_to_stated_input:P/(eta*S*A),upper_lab_density_5_times_10_uW:5*A,conditional_max_control_overhead_at_10uW_service_and_80pct_downstream_uW:.8*P-10,jung_reported_on_s:1000,jung_reported_off_s:1600,jung_conditional_on_fraction:1000/2600,jung_conditional_on_hours_per_day:24*1000/2600};
if(Math.abs(results.load_power_from_mean_voltage_uW-44.521)>1e-9||Math.abs(results.required_effective_aperture_at_9pct_cm2*S*eta-P)>1e-9||Math.abs(results.jung_conditional_on_fraction-5/13)>1e-12)throw Error("checks");return results
}
console.log(JSON.stringify(calc(),null,2));
