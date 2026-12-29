// CODEX-VI-003 fixed-case independent review, function executed in V8; Node wrapper optional and unexecuted.
function verifyRing(input) {
 const {h,mHe,rho,a,k}=input.constants,kap=h/mHe,rows=[];
 const assert=(test,msg)=>{if(!test)throw Error(msg)};
 let checks=0;const ck=(b,msg)=>{assert(b,msg);checks++};
 const rel=(x,y)=>Math.abs(x-y)/Math.max(Math.abs(x),Math.abs(y),Number.MIN_VALUE);
 ck(rel(k,kap)<1e-14,"circulation");
 for(const o of input.cases) {
  const {R_m:R,lambda}=o,L=Math.log(8*R/a),A=Math.PI*R*R;
  const I=rho*kap*A,E=rho*kap*kap*R*(L-1.5)/2;
  // E derivative with respect to log radius: dE/dlogR=E+rho*k^2 R/2, dI/dlogR=2I.
  // Independently calculate central derivative in log-radius, not owner's linear-R stencil.
  const Elog=t=>rho*kap*kap*R*Math.exp(t)*(L+t-1.5)/2, Ilog=t=>I*Math.exp(2*t);
  const eps=1e-4, v=(E+rho*kap*kap*R/2)/(2*I),vFD=(Elog(eps)-Elog(-eps))/(Ilog(eps)-Ilog(-eps));
  // One impulse per transit interval, mechanical energy/impulse defines specific power.
  const interval=lambda*R/v,F=I/interval,P=E/interval;
  // Equal-thrust ideal disk: wake mass flux rho A u, disk speed u; far wake speed 2u.
  const u=Math.sqrt(F/(2*rho*A)),massFlux=rho*A*u,Pdisk=massFlux*(2*u)**2/2;
  const uSamePower=Math.cbrt(P/(2*rho*A)),Fdisk=2*rho*A*uSamePower**2;
  // Real disk power multiplier C=actual/ideal at specified F. To beat unit-efficiency ring, C < P/Pdisk.
  const eta=Pdisk/P,areaFrac=eta*eta,ratio=Fdisk/F;
  const r={R_m:R,lambda,velocity_m_s:v,relative_log_derivative_error:rel(v,vFD),interval_s:interval,thrust_N:F,power_W:P,thrust_per_W:F/P,disk_mass_flow_kg_s:massFlux,disk_power_same_thrust_W:Pdisk,disk_thrust_same_power_N:Fdisk,disk_thrust_ratio:ratio,ring_power_penalty:P/Pdisk,minimum_disk_effectiveness_to_beat_ideal_ring:eta,minimum_ideal_effective_area_fraction:areaFrac,number_independent_channels_for_1N:1/F,nominal_sum_area_m2:A/F,relative_owner_F_error:rel(F,o.thrust_N),relative_owner_P_error:rel(P,o.power_W),relative_owner_ratio_error:rel(ratio,o.disk_thrust_ratio)};
  [rel(E,o.energy_J),rel(I,o.impulse_Ns),rel(v,o.velocity_m_s),rel(F,o.thrust_N),rel(P,o.power_W),rel(Pdisk,o.ideal_disk_power_same_thrust_W),rel(Fdisk,o.ideal_disk_thrust_same_power_N),rel(P/Pdisk,o.ring_power_ratio)].forEach(x=>ck(x<1e-12,"owner match"));
  ck(rel(v,vFD)<1e-7,"log radius derivative");
  ck(rel(eta,ratio**(-1.5))<1e-13,"efficiency crossover");
  ck(rel(areaFrac,ratio**(-3))<1e-13,"area crossover");
  ck(Fdisk>F&&Pdisk<P&&eta<1,"ideal disk ordering");
  rows.push(r);
 }
 const {minimum_disk_thrust_ratio:dmin,minimum_ring_power_ratio:pmin,R_over_a_min:rmin,lambda_min:lmin}=input.domain;
 const L0=Math.log(8*rmin),etaMax=Math.sqrt(Math.PI*(L0-.5)/(2*lmin*(L0-1.5)**2));
 ck(rel(etaMax,1/pmin)<1e-13&&rel(etaMax,dmin**(-1.5))<1e-13,"analytic worst-case threshold");
 ck(rows.every(r=>r.minimum_disk_effectiveness_to_beat_ideal_ring<=etaMax*(1+1e-12)),"domain consistency");
 ck(input.zero.thrust_N===0&&input.zero.power_W===0&&input.zero.event_rate_Hz===0,"owner zero control");
 return {rows,domain:{eta_max:etaMax,area_fraction_max:etaMax**2,disk_thrust_ratio_min:etaMax**(-2/3),ring_power_penalty_min:1/etaMax},checks};
}
if(typeof require==="function" && require.main===module){const fs=require("node:fs");console.log(JSON.stringify(verifyRing(JSON.parse(fs.readFileSync(process.argv[2]||"results/icarus_iii_002_quantized_vortex_ring_20261229.json","utf8"))),null,2))}
