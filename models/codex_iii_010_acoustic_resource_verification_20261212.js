function verify(t,d){
let checks=0,max=0;const ck=(b,m)=>{checks++;if(!b)throw Error(m)},near=(a,b)=>{const e=Math.abs(a-b)/Math.max(1,Math.abs(b));max=Math.max(max,e);ck(e<1e-11,"archive disagreement")};
// Transcribed independently from actual publisher HTML Table 3, not original code.
const data=[[44,2,217,27.2,200,.034],[11,6.3,5545,429,3027.6,.036],[45,2,146,2.2,1160,.000046],[46,63.24,2100,49,21.2,.00057],[47,2,1324,7.5,735,.0025],[4,2,183,7.3,251,.0072],[48,9,199,12700,840,.185],["new",2,360,250,108,.5775]];
const rows=data.map(([ref,p,f,P,V,K],i)=>{const z=t.rows[i];ck(ref===z.ref,"reference");for(const [x,y] of [[p,z.p_Pa],[f,z.frequency_Hz],[P,z.power_uW],[V,z.volume_cm3],[K,z.printed_normalized]])near(x,y);const normalized=P/(V*p*p);near(normalized,z.recomputed_normalized);return {ref,printed:K,recomputed:normalized,printed_over_recomputed:K/normalized}});
const p2=20e-6*10**5,p110=20e-6*10**5.5;
const common=(250/108/p2**2)/(12697/840/p110**2);near(common,t.comparison.new_to_old_if_common_rms);
const units=100/(250e-6);near(units,t.scale.ideal_linear_units);near(units*108e-6,t.scale.sum_reported_device_volume_m3);
const intensity=p2**2/(1.2*343);near(100/intensity,t.scale.min_independent_intercepted_wavefront_area_m2_at_100dB);
// Complete square gives eta=beta/4-(z-beta/2)^2/beta.
// The closest feasible z to beta/2 is the constrained optimum.
const cases=d.cases.map(z=>{const cap=Math.min(1-z.m,z.beta),best=Math.max(0,Math.min(cap,z.beta/2));const e=best*(1-best/z.beta);
near(best,z.z);near(e,z.eta);near(100/e,z.absorbed_W_required);near((1-best)+best**2/z.beta+e,1);
return {beta:z.beta,retained_minimum:z.m,eta:e,required_existing_dissipation_W:100/e}});
const TL=14,transmitted=10**(-TL/10),blocked=1-transmitted;
// Power-normalized two-port scattering, no side ports. These examples
// have symmetric passive S matrices: S=[[r,t],[t,r]], r=i sqrt(R),
// t=sqrt(T), so S* S=(R+T)I.
const examples=[0,blocked/2,blocked].map(R=>{const A=1-R-transmitted;ck(A>=-1e-14,"passive scatterer");near(R+transmitted+A,1);return {transmitted,reflected:R,absorbed:Math.max(0,A),reflection_amplitude_imaginary:Math.sqrt(R),transmission_amplitude_real:Math.sqrt(transmitted)}});
ck(Math.abs(examples.at(-1).absorbed)<1e-14,"lossless reflective null");
const eta=.48,conditional_min_incident=100/(eta*blocked);
const R_upper=.10,A_lower=1-transmitted-R_upper;
ck(A_lower>0,"illustrative bound");
return {status:"PASS_SCOPED",checks,max_scaled_archive_error:max,table:rows,common_RMS_conditional_ratio:common,units_at_peak:units,conditional_reported_volume_m3:units*108e-6,progressive_wave_equivalent_area_m2:100/intensity,matched_damping:cases,transmission_loss_control:{TL_dB:TL,T:transmitted,examples,conditional_max_absorbed_fraction:blocked,conditional_min_incident_W_for_100W_at_eta_0_48:conditional_min_incident,illustrative_R_upper:R_upper,A_lower},physical_status:"HOLD",scope:"source-table verification and restricted model, no matched measured incident/reflected/absorbed/load or full service data"};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(verify(...process.argv.slice(2).map(p=>JSON.parse(fs.readFileSync(p,"utf8")))),null,2))}
