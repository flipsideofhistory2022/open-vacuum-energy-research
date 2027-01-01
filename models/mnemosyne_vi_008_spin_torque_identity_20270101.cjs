'use strict';
// Source-identity audit only; no new physical measurements.
function run() {
  const hbar = 6.62607015e-34 / (2*Math.PI), e = 1.602176634e-19;
  const f = 6.71e6, typicalI = 1e-6, typicalTorque = 2.3e-22;
  const P = .85, dP = .04, smallI = .75e-6, noise = 5e-23;
  const targetCount = 76000, targetNoiseCount = 23500;
  const deg = x => x*Math.PI/180;
  const cos = x => Math.cos(deg(x));
  const torque = (p,i,angle,saturation) => hbar*p*i*cos(angle)*saturation/(2*e);
  const effectiveP = 2*e*typicalTorque/(hbar*typicalI);
  const projected = [0,24,25,26,35,45,90].map(angle => ({
    angle_deg:angle, saturated_nominal_torque_Nm:torque(P,typicalI,angle,1),
    required_saturation_nominal: angle===90 ? null : effectiveP/(P*cos(angle)),
    required_saturation_interval:angle===90?null:[effectiveP/((P+dP)*cos(angle)),effectiveP/((P-dP)*cos(angle))],
    compatible_at_any_P_in_reported_interval: effectiveP<= (P+dP)*cos(angle)
  }));
  const satAngles=[P-dP,P,P+dP].map(p=>Math.acos(effectiveP/p)*180/Math.PI);
  const smallTorque = typicalTorque*smallI/typicalI; // same effective P, peak current, assumption only
  const halfCycle = t=>t/(Math.PI*f*hbar);
  const relative = (x,y)=>x/y-1;
  const N = halfCycle(smallTorque), Nnoise = halfCycle(noise);
  // Numeric integration of positive half-cycle (midpoint quadrature).
  let integral=0, n=100000, dt=1/(2*f*n);
  for(let i=0;i<n;i++) integral+=smallTorque*Math.sin(2*Math.PI*f*(i+.5)*dt)*dt/hbar;
  const checks={
    typical_reconstructed:Math.abs(torque(effectiveP,typicalI,0,1)/typicalTorque-1)<1e-14,
    at_25_possible:projected.find(x=>x.angle_deg===25).compatible_at_any_P_in_reported_interval,
    at_45_impossible:!projected.find(x=>x.angle_deg===45).compatible_at_any_P_in_reported_interval,
    numerical_integral_agrees:Math.abs(integral/N-1)<1e-9,
    projected_torques_nonnegative:projected.every(x=>x.saturated_nominal_torque_Nm>=0),
    count_scalings_within_5_percent:Math.abs(relative(N,targetCount))<.05&&Math.abs(relative(Nnoise,targetNoiseCount))<.05
  };
  if(!Object.values(checks).every(Boolean))throw new Error(JSON.stringify(checks));
  return {source:{doi:'10.1038/nnano.2008.311',f_Hz:f,typical_current_A:typicalI,typical_torque_Nm:typicalTorque,P,dP,small_current_A:smallI,preamplifier_torque_ASD_Nm_per_sqrtHz:noise,reported_count_equivalent:targetCount,reported_count_ASD_per_sqrtHz:targetNoiseCount},
    axial_saturation_torque_Nm:torque(P,typicalI,0,1),effective_P_parallel:effectiveP,typical_to_nominal_axial_ratio:effectiveP/P,
    saturation_only_angle_deg_for_P_low_nominal_high:satAngles,projected,
    conditional_peak_sinusoid:{small_current_torque_amplitude_Nm:smallTorque,half_cycle_equivalent_count:N,half_cycle_midpoint_quadrature_count:integral,relative_difference_vs_reported:relative(N,targetCount),
      half_cycle_equivalent_noise_ASD:Nnoise,noise_relative_difference_vs_reported:relative(Nnoise,targetNoiseCount),
      thermal_equivalent_noise_ASD:halfCycle(3e-24),total_absolute_net_equivalent_count_1s:N*2*f,net_signed_count_integer_cycles:0,
      reported_count_inferred_torque_Nm:targetCount*Math.PI*f*hbar,reported_noise_count_inferred_torque_ASD:targetNoiseCount*Math.PI*f*hbar,
      effective_P_parallel_inferred_from_reported_count_if_peak:2*e*targetCount*Math.PI*f/smallI,
      if_both_torque_values_RMS_instead_of_peak:{half_cycle_count:N*Math.SQRT2,half_cycle_noise_ASD:Nnoise*Math.SQRT2}},
    checks,limitations:'Conditional equivalent net angular momentum in a half cycle, not directly counted microscopic events; source calibration definition and matched B, tilt, drive amplitude convention not established; not loaded shaft output or free energy.'};
}
if(typeof module !== 'undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
