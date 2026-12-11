function calc(){
const p=11.5,r=.008,n=262,lambda=.455e-3,d=.0015,rho=234000/36,L=2*Math.PI*r*n,m1=lambda*L,m2=rho*Math.PI*d*d/4*L;
const density={inferred_density_from_2019_rounded_active_metrics_kg_m3:rho,conditional_wire_length_m:L,printed_linear_density_kg_m:lambda,conditional_1p5mm_wire_linear_density_kg_m:rho*Math.PI*d*d/4,conditional_diameter_for_printed_density_mm:Math.sqrt(4*lambda/(rho*Math.PI))*1000,conditional_mass_printed_density_kg:m1,conditional_mass_1p5mm_kg:m2,ratio:m2/m1,conditional_shaft_specific_W_kg:[p/m1,p/m2]};
const projection={projected_gross_W:7200/72,projected_W_per_m:7200/72/500,active_mass_kg_if_continuous_36Wkg:100/36,conditional_active_mass_kg_if_duty_0p5_and_10W_aux_per_installed_100W_gross_capacity:100/(.5*(36-3.6)),conditional_2019_active_mass_kg_from_separate_shaft_metrics:.026/52,conditional_electric_W_from_same_mass_at_36Wkg:36*.026/52};
const carnot=[60,80,90].map((x,i)=>{const e=1-293.15/(x+273.15);return{hot_C:x,assumed_cold_C:20,reported_shaft_W:[3.5,8.5,11.5][i],Carnot_fraction:e,conditional_minimum_hot_heat_W:[3.5,8.5,11.5][i]/e}});
if(Math.abs(rho-6500)>1e-10||Math.abs(m1/m2*density.ratio-1)>1e-12||Math.abs(projection.conditional_electric_W_from_same_mass_at_36Wkg-.018)>1e-12)throw Error("check");
return {density,projection,carnot,conditional_generator_examples:{eta:.8,shaft_W:p,gross_electric_W:.8*p,auxiliary_break_even_W:.8*p}};
}
console.log(JSON.stringify(calc(),null,2));
