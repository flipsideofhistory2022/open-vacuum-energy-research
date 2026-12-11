// ARGUS-III-008: Cugini et al. 2025, arXiv:2501.19156 pp9–11 and SM6.
// Reconstructed aggregate power; friction scenario conditional, not measured electrical output.
const m=[.00023,.00034,.00046],s=[3,2.4,3],p=m.map((x,i)=>x*s[i]),omega=7.3,k=2,R=1300,tau=2e-5,Pin=.0012/.86;
const gen=x=>x*(1-x*k*k*R/omega**2);
const result={mechanical_power_reconstructed_mW:p.map(x=>x*1000),specific_power_thick_penalty:1-s[1]/s[0],incremental_thickening_W_per_kg:(p[1]-p[0])/(m[1]-m[0]),incremental_tandem_W_per_kg:(p[2]-p[0])/(m[2]-m[0]),incremental_thickening_to_tandem_specific_ratio:((p[1]-p[0])/(m[1]-m[0]))/((p[2]-p[0])/(m[2]-m[0])),cycle_work_ratio:5/21,thermal_span_ratio:4/41,friction_W:tau*omega,unadjusted_model_W:gen(Pin),adjusted_model_W:gen(Pin-tau*omega),gross_input_inferred_W:Pin,conditional_aux_budget_W:gen(Pin-tau*omega),specific_adjusted_W_per_kg:gen(Pin-tau*omega)/m[2]};
if(!(p[2]>p[1]>p[0]&&result.adjusted_model_W<result.unadjusted_model_W&&result.adjusted_model_W>0))throw Error("check");
console.log(JSON.stringify(result,null,2));