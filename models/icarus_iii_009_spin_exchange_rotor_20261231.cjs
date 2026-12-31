'use strict';
const e=1.602176634e-19,h=6.62607015e-34,hbar=h/(2*Math.PI),kB=1.380649e-23;
let checks=0;function assert(ok,msg){if(!ok)throw Error(msg);checks++}
const close=(a,b,rtol=1e-11,atol=1e-40)=>Math.abs(a-b)<=atol+rtol*Math.max(Math.abs(a),Math.abs(b));
function rates(b,x){const d=Math.tanh(b*(1-x));return [(1+d)/2,(1-d)/2]}
function normalized(b,x){const d=Math.tanh(b*(1-x));return {x,J_over_Gamma:d,P_over_GammaDeltaMu:x*d,Q_over_GammaDeltaMu:(1-x)*d,chemical_over_GammaDeltaMu:d}}
function opt(b){
 let lo=0,hi=b;
 for(let i=0;i<160;i++){const z=(lo+hi)/2;if(Math.sinh(2*z)+2*z>2*b)hi=z;else lo=z}
 return 1-(lo+hi)/(2*b);
}
const table=[];
for(const b of [1e-4,.01,.1,1,10,100]){
 const x=opt(b),r=normalized(b,x),z=b*(1-x);
 assert(x>=.5&&x<1,'opt location');
 assert(close(Math.sinh(2*z),2*(b-z),1e-10),'stationary');
 assert(r.P_over_GammaDeltaMu>0,'positive');
 for(let i=0;i<=1000;i++){
  const s=normalized(b,i/1000);
  assert(s.P_over_GammaDeltaMu<=r.P_over_GammaDeltaMu+1e-14,'grid global maximum');
 }
 for(const y of [-2,-.5,0,.2,.5,.99,1,1.01,1.25,2,5]){
  const s=normalized(b,y),[a,c]=rates(b,y);
  assert(close(a+c,1),'traffic');
  assert(close(s.J_over_Gamma,a-c,1e-11,1e-15),'rate current');
  assert(close(s.P_over_GammaDeltaMu+s.Q_over_GammaDeltaMu,s.chemical_over_GammaDeltaMu),'energy balance');
  assert(s.Q_over_GammaDeltaMu>=0,'entropy production');
  if(Math.abs(b*(1-y))<10)assert(close(Math.log(a/c),2*b*(1-y),1e-7,1e-12),'local detailed balance');
 }
 const optimumConventional=normalized(b,x);assert(close(r.P_over_GammaDeltaMu,optimumConventional.P_over_GammaDeltaMu),'same reaction-event comparator');
 const stall=normalized(b,1);assert(stall.J_over_Gamma===0&&stall.P_over_GammaDeltaMu===0,'stall');
 table.push({b,...r,efficiency_at_max_power:x});
}
assert(Math.abs(table[0].x-.5)<1e-8,'linear response half efficiency');
function physical(T,delta_eV,traffic,omegaCap){
 const d=delta_eV*e,b=d/(2*kB*T),stall=d/hbar,xMax=omegaCap/stall,x=Math.min(opt(b),xMax);
 const r=normalized(b,x),J=traffic*r.J_over_Gamma,Tau=hbar*J,omega=x*stall,P=Tau*omega,spinInput=d*J,Q=(d-hbar*omega)*J;
 assert(P>=0&&Q>=0,'positive motor output');
 assert(close(P+Q,spinInput),'SI energy balance');
 assert(close(Tau*omega,P),'shaft power');
 assert(close(P/spinInput,x),'efficiency');
 assert(x<=xMax,'speed limit');
 return {T_K:T,spin_split_eV:delta_eV,traffic_per_s:traffic,b,stall_rad_s:stall,omega_cap_rad_s:omegaCap,operating_rad_s:omega,J_per_s:J,Tau_Nm:Tau,P_W:P,spin_free_energy_W:spinInput,Q_W:Q,efficiency:P/spinInput};
}
const scenarios=[physical(300,1e-5,1e-6/e,1e4),physical(.11,1e-5,1e-6/e,1e4),physical(.11,1e-5,1e-6/e,1e11)];
// No spin affinity: rotation drives opposite torque and dissipates mechanical work.
for(const w of [-1e9,-1e4,0,1e4,1e9]){
 const J=1e-6/e*Math.tanh(-hbar*w/(2*kB*300)),P=hbar*w*J,Q=-P;
 assert(P<=0&&Q>=0,'no source passive brake');
 assert(w!==0||J===0,'equilibrium');
}
// Paper's FM/NM interface angular momentum coefficient, distinct from full flip pure-spin model.
const I=1e-6,Ppol=.85,reported=2.3e-22,omega=1e4;
const relaxation=hbar*Ppol*I/(2*e);
const anchor={paper_current_A:I,paper_polarization:Ppol,reported_typical_torque_Nm:reported,eq1_full_relaxation_Nm:relaxation,reported_over_eq1:reported/relaxation,stipulated_shaft_speed_rad_s:omega,conditional_shaft_power_W:reported*omega,stipulated_voltage_V:.001,conditional_electrical_to_shaft_ratio:reported*omega/(I*.001),full_reversal_ceiling_Nm_per_A:hbar/e,relaxation_ceiling_Nm_per_A:hbar/(2*e),full_reversal_hyp_current_for_100W_at_speed_A:100/(omega*hbar/e),paper_torque_linear_extrapolation_A_for_100W:100*I/(omega*reported),paper_f_Hz:6.71e6,stipulated_oscillation_angle_peak_rad:.001,conditional_sinusoidal_matched_phase_average_W:.5*reported*2*Math.PI*6.71e6*.001};
assert(reported<relaxation&&relaxation<hbar*I/e,'anchor vs ceilings');
assert(close(anchor.full_reversal_hyp_current_for_100W_at_speed_A*omega*hbar/e,100),'100 W reverse check');
assert(close(anchor.paper_torque_linear_extrapolation_A_for_100W*omega*reported/I,100),'linear reverse check');
assert(close(anchor.conditional_electrical_to_shaft_ratio,2.3e-9),'anchor ratio');
console.log(JSON.stringify({scope:'conditional ideal spin exchange calculation; no measured shaft power',constants:{e_C:e,h_Js:h,hbar_Js:hbar,kB_J_K:kB},checks,normalized_max_power:table,scenarios,anchor},null,2));
