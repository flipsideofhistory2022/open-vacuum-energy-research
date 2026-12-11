// ARGUS-III-002. Morani et al. Fluids 2018, DOI 10.3390/fluids3020041, sections 4–6.
// All input aggregates are modeled annual energy, not acquired raw field records.
const B=32420,D=22327,R=2234,H=5075;
let net=B-R,ideal=B-H;
const res={baseline_kWh_per_year:B,direct_kWh_per_year:D,recovery_kWh_per_year:R,available_valve_hydraulic_kWh_per_year:H,indirect_net_kWh_per_year:net,ideal_recovery_indirect_net_kWh_per_year:ideal,direct_savings_kWh_per_year:B-D,pat_savings_pct_baseline:100*R/B,direct_savings_pct_baseline:100*(B-D)/B,direct_advantage_vs_pat_kWh_per_year:net-D,direct_advantage_vs_pat_pct_pat_net:100*(net-D)/net,minimum_required_recovery_fraction:(B-D)/H,modeled_hydraulic_recovery_fraction:R/H,ideal_remaining_gap_kWh_per_year:ideal-D,extra_direct_resilience_energy_break_even_actual_kWh_per_year:net-D,extra_direct_resilience_energy_break_even_ideal_kWh_per_year:ideal-D};
if(!(R<=H&&H<B&&ideal>D&&Math.abs((B-D)-R-(net-D))<1e-10))throw Error("energy gate");
let maxResidual=0;
for(let i=0;i<=1000;i++){let f=i/1000;let n=B-f*H;if(n<D)throw Error("unexpected crossing");maxResidual=Math.max(maxResidual,Math.abs((n-D)-((B-D)-f*H)))}
res.tested_efficiency_grid_points=1001;res.max_identity_residual_kWh=maxResidual;
console.log(JSON.stringify(res,null,2));