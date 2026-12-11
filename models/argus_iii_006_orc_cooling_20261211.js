// ARGUS-III-006: Gu et al., DOI 10.3390/en18061458, Eqs 1, 5–10, section 4.1–4.2.
// All reconstructed values are conditional, not raw electrical meter measurements.
const exp=312,g=85,q=3310,eta=.0365,aux=exp-eta*q;
const result={generator_W:g,expander_enthalpy_power_W:exp,thermal_transfer_W:q,ideal_shaft_net_W:eta*q,inferred_modeled_auxiliary_W:aux,conditional_electrical_balance_W:g-aux,gross_electric_efficiency:g/q,conditional_electric_efficiency:(g-aux)/q,generator_fraction:g/exp,break_even_generator_fraction:aux/exp,avoided_baseline_cooling_W_before_extra_hydraulic_cost:aux-g,low_endpoint_hydraulic_W:3600*40/60000,high_endpoint_hydraulic_W:18600*80/60000,illustrative_high_endpoint_pump_input_W:18600*80/60000/.7,steady_equation_flow_min_Lmin:40-20,steady_equation_flow_max_Lmin:40+20};
if(Math.abs(aux+eta*q-exp)>1e-10||!(g<aux&&aux<exp))throw Error("balance");
console.log(JSON.stringify(result,null,2));