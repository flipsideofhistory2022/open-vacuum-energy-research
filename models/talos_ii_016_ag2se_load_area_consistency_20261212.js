function experiment(){
const t=Date.now();let checks=0,maxres=0;const ck=(b,m)=>{checks++;if(!b)throw Error(m)},eq=(a,b)=>{const r=Math.abs(a-b)/Math.max(1e-30,Math.abs(a),Math.abs(b));maxres=Math.max(maxres,r);ck(r<1e-11,"identity")};
const V0=.0283,V=.01383,I=.0009,P=12.44e-6,Rlisted=3,D=29,PD=18.4,N=6,tf=11.4e-6,PDnorm=438.3e-6;
const Pvi=V*I,R=V/I,Rin=(V0-V)/I,RinPeak=V0*V0/(4*P),Popt=V0*V0/(4*Rin),offset=R-Rlisted;
eq(R*I,V);eq(I*(R+Rin),V0);eq(Pvi,I*I*R);eq(V0*V0/(4*RinPeak),P);ck(Math.abs(Pvi/P-1)<.001,"reported P rounds consistently");ck(R/Rlisted>5,"listed load discrepancy");ck(Popt>=Pvi,"matched upper");
const pAt=r=>V0**2*r/(Rin+r)**2;
eq(pAt(R),Pvi);eq(pAt(0),0);eq(pAt(Rin),Popt);
const A=P/PD,L=PDnorm*D*D/PD,foot=A*L/tf,fpd=P/foot,conditionalFive=fpd*(5/D)**2;
eq(PD*tf/L,fpd);eq(A*L,foot*tf);eq(foot*fpd,P);
const others={reported_2024_single_pair_power_W:65e-9,reported_2024_density_W_m2:15,inferred_denominator_m2:65e-9/15,conditional_2024_matched_resistance_ohm:.006**2/(4*65e-9),reported_2024_deltaT_K:20,not_equal_device_footprint_or_actual_load:true};
const pf=1577.1e-6,S=143.2e-6,sigma=769.4*100;
const pfCalc=S*S*sigma;
const out={status:"PASS",environment:"ECMAScript isolate",checks,max_relative_identity_residual:maxres,runtime_ms:Date.now()-t,source_2023:{V0,V,I,P,Rlisted,D,PD,N,tf,PDnorm,pf,S,sigma,pfCalc},load_boundary:{Pvi_W:Pvi,Pvi_relative_difference:Pvi/P-1,inferred_total_R_ohm:R,inferred_Rin_from_VI_ohm:Rin,inferred_Rin_from_peak_ohm:RinPeak,conditional_optimum_W:Popt,listed_R_ratio:R/Rlisted,if_listed_R_and_I_true_V:I*Rlisted,if_listed_R_and_I_true_P_W:I*I*Rlisted,if_listed_R_and_V_true_I:V/Rlisted,if_listed_R_and_V_true_P_W:V*V/Rlisted,conditional_3ohm_Thevenin_power_W:pAt(3),hypothetical_series_offset_ohm:offset,hypothetical_added_load_at_optimum_ohm:Rin-offset,not_measured_offset:true},area_boundary:{sum_cross_section_m2:A,per_leg_cross_section_m2:A/N,inferred_length_from_reported_normalization_m:L,conditional_sum_width_m:A/tf,conditional_total_film_footprint_m2:foot,conditional_film_footprint_density_W_m2:fpd,denominator_ratio:PD/fpd,conditional_density_at_5K_W_m2:conditionalFive,not_actual_installed_area_or_prediction:true},separate_2024:others,physical_status:"HOLD: load plane/geometry/raw IV/heat resource unresolved"};
return out;
}
console.log(JSON.stringify(experiment(),null,2));
