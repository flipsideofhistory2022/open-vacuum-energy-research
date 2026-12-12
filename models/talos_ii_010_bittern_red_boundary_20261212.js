function experiment(){
 const t=Date.now();let checks=0,maxres=0;
 const ck=(b,m)=>{checks++;if(!b)throw Error(m)},eq=(a,b)=>{maxres=Math.max(maxres,Math.abs(a-b));ck(Math.abs(a-b)<1e-9,"identity")};
 // Shah et al. 2023, Eq. (2)-(9), section 3.1, 3.1.2, Table 2 and 4.
 const A=.01,N=5,Ac=N*A,blank=.27;
 const cases=[[20,2.2,2.39],[40,4.0,1.58]].map(([T,pc,Rstack])=>{
   const Rcell=Rstack-blank,correctedW=pc*Ac;
   ck(Rcell>0,"positive resistance");
   // Conditional: corrected density is optimized under the reported linear model.
   const ocv=Math.sqrt(4*correctedW*Rcell),current=ocv/(2*Rstack),actualW=ocv*current-Rstack*current**2;
   eq(actualW,correctedW*Rcell/Rstack);
   const sameLoadW=ocv**2*Rcell/(Rstack+Rcell)**2;
   ck(sameLoadW<=actualW+1e-12,"reoptimized load");
   eq(ocv*current,actualW+current**2*Rcell+current**2*blank);
   return {T_C:T,corrected_density_W_m2_cellpair:pc,Rstack_ohm:Rstack,blank_ohm_assumed_constant:blank,conditional_implied_OCV_V:ocv,corrected_peak_W:correctedW,reoptimized_terminal_peak_W:actualW,reoptimized_terminal_density_W_m2_cellpair:actualW/Ac,corrected_peak_debit_fraction:1-Rcell/Rstack,uncorrected_same_corrected_optimum_load_W:sameLoadW};
 });
 const P=10.5,Nmax=5.8,hyd=P-Nmax,target=100,cap=1,eta=.9,area=target/P;
 // Net proxy ceiling is reported maximum over the examined velocity sweep, not presumed co-located.
 const q=3*5*10*.027*60/1000/60/1000; // cm/s * channels * width cm * spacer cm * s/min -> cm3/min; convert to m3/s.
 eq(q,243/60e6);
 const scaledQ=q*area/Ac;
 const lowerHydW=hyd*area,lowerWallW=lowerHydW/eta;
 const dpLower=hyd*Ac/q,dpCap=eta*cap/scaledQ;
 eq(dpLower*scaledQ,lowerHydW);eq(dpCap*scaledQ,eta*cap);
 ck(lowerHydW>cap,"optimistic hydraulic budget fails");
 const shift={corrected_peak_W_m2_cellpair:P,reported_max_net_proxy_W_m2_cellpair:Nmax,conditional_min_deduction_W_m2_cellpair:hyd,corrected_target_W:target,area_m2_cellpair:area,sum_two_active_membrane_areas_m2:2*area,nominal_flow_each_m3_h:scaledQ*3600,minimum_deduction_at_target_W:lowerHydW,maximum_electrical_aux_fraction_of_deduction_if_already_wall:cap/lowerHydW,if_deduction_is_hydraulic_Eq8:{assumed_pump_efficiency:eta,min_wall_W:lowerWallW,allowed_wall_W:cap,max_hydraulic_fraction_from_electricity:cap*eta/lowerHydW,minimum_hydraulic_power_avoid_or_supply_from_other_accounted_resource_fraction:1-cap*eta/lowerHydW,summed_pressure_drop_lower_Pa:dpLower,summed_pressure_drop_cap_Pa:dpCap},conditional_upper_net_proxy_W:target*Nmax/P,minimum_corrected_cell_pair_area_for_100W_net_proxy:target/Nmax,temperature_condition:"40 C in experiment; actual natural site availability not demonstrated"};
 // Literal Eq8 vs possible use of Table 2 pump efficiency. Do not assign a second pump debit to an already electrical quantity.
 ck(shift.conditional_upper_net_proxy_W<target,"net proxy below gross");
 ck(shift.if_deduction_is_hydraulic_Eq8.minimum_hydraulic_power_avoid_or_supply_from_other_accounted_resource_fraction>0,"nonzero missing budget");
 // Boundary checks for affine equivalent: no blank -> equal, blank approaching stack -> corrected proxy can diverge for fixed EMF.
 for(const [R,B] of [[1,0],[1,.27],[1,.999]]){const v=.8,pc=v*v/(4*(R-B)),p=v*v/(4*R);eq(p/pc,(R-B)/R);}
 return {status:"PASS",runtime_ms:Date.now()-t,environment:"ECMAScript isolate",checks,max_absolute_identity_residual_mixed_units:maxres,source:"Shah et al. 2023 DOI 10.3390/membranes13030293 published rounded summaries, no raw workbook",fumatech_conditional_reconstruction:cases,fuji_peak_resource_screen:shift,physical_status:"HOLD: no measured full-wall output, genuine resource, same-service optimized comparator or paired raw inputs"};
}
console.log(JSON.stringify(experiment(),null,2));
