'use strict';
const h=6.62607015e-34,hbar=h/(2*Math.PI),d=532e-9,J=h*1549,F=h*23/d,N=1e5;
const vm=2*J*d/hbar,wB=F*d/hbar,period=2*Math.PI/wB,Pscale=F*vm;
let checks=0,maxErr=0;
const near=(a,b,rt=2e-9,at=1e-11)=>Math.abs(a-b)<=at+rt*Math.max(Math.abs(a),Math.abs(b));
function check(ok,msg){if(!ok)throw Error(msg);checks++}
function runFormula(r){const s=Math.sqrt((1-r)*(1+r));return {r,slip_fraction:s,period_ratio:1/s,mean_velocity_ratio:r/(1+s),mean_power_ratio:r/(1+s),mean_v2_ratio:r===0?.5:1/(1+s),negative_curvature_time_fraction:.5,negative_curvature_load_fraction:r===0?null:.5}}
function integratePhase(r,n){
 let t=0,x=0,y=0,negT=0,negP=0;
 for(let i=0;i<n;i++){
  const th=2*Math.PI*(i+.5)/n,v=Math.sin(th),dt=1/(1-r*v);
  t+=dt;x+=v*dt;y+=v*v*dt;
  if(Math.cos(th)<0){negT+=dt;negP+=v*v*dt}
 }
 return {period_ratio:t/n,mean_velocity_ratio:x/t,mean_v2_ratio:y/t,negative_curvature_time_fraction:negT/t,negative_curvature_load_fraction:negP/y,mean_power_ratio:r*y/t}
}
function rkStep(z,dt,fun){
 const f1=fun(z),f2=fun(z.map((v,i)=>v+.5*dt*f1[i])),f3=fun(z.map((v,i)=>v+.5*dt*f2[i])),f4=fun(z.map((v,i)=>v+dt*f3[i]));
 return z.map((v,i)=>v+dt*(f1[i]+2*f2[i]+2*f3[i]+f4[i])/6)
}
const running=[];
for(const r of [0,.01,.1,.25,.5,.75,.9,.99,.999,.9999]){
 const f=runFormula(r),q=integratePhase(r,262144);
 for(const key of ['period_ratio','mean_velocity_ratio','mean_v2_ratio','mean_power_ratio','negative_curvature_time_fraction']){
  check(near(f[key],q[key],1e-8,2e-10),'quadrature '+key);
  maxErr=Math.max(maxErr,Math.abs(f[key]-q[key])/Math.max(1,Math.abs(f[key])));
 }
 if(r>0)check(near(q.negative_curvature_load_fraction,.5,1e-8),'curvature parity');
 check(near(f.mean_velocity_ratio,r*f.mean_v2_ratio),'band energy closure');
 check(f.mean_power_ratio<=1&&f.mean_power_ratio>=0,'power cap');
 if(r>0)check(near(f.mean_power_ratio,Math.sqrt((1-f.slip_fraction)/(1+f.slip_fraction)),1e-8),'rate tradeoff');
 // Independently evolve one unwrapped phase cycle in time; [phase, normalized bias work, normalized load work].
 const duration=2*Math.PI*f.period_ratio,steps=Math.ceil(duration/.005),dt=duration/steps;
 let z=[0,0,0];for(let i=0;i<steps;i++)z=rkStep(z,dt,z=>{const v=Math.sin(z[0]);return [1-r*v,v,r*v*v]});
 check(near(z[0],2*Math.PI,1e-7,1e-7),'time evolution phase');
 check(near(z[1]/duration,f.mean_power_ratio,2e-7,1e-8),'time bias work');
 check(near(z[2]/duration,f.mean_power_ratio,2e-7,1e-8),'time load work');
 check(near(z[1]-z[2],1-Math.cos(z[0]),2e-7,2e-7),'time ledger');
 running.push({...f,conditional_W_per_particle:Pscale*f.mean_power_ratio,conditional_W_100k:N*Pscale*f.mean_power_ratio,phase_integral:q,time_ODE:{steps,final_phase:z[0],input_norm:z[1],load_norm:z[2]}});
}
const locked=[];
for(const r of [1.01,1.1,1.5,2,10]){
 const theta=Math.asin(1/r),unstable=Math.PI-theta,derivStable=-r*Math.cos(theta),derivUnstable=-r*Math.cos(unstable);
 check(derivStable<0&&derivUnstable>0,'branch stability');
 for(const init of [-2,-.5,0,1,2,4,6]){
  let z=[init,0,0];let duration=100,steps=Math.ceil(duration*r/.01),dt=duration/steps;
  // enough time for the slow r=1.01 stable root
  for(let i=0;i<steps;i++)z=rkStep(z,dt,z=>{const v=Math.sin(z[0]);return [1-r*v,v,r*v*v]});
  check(near(Math.sin(z[0]),1/r,1e-5,1e-7),'locked velocity');
  check(Math.cos(z[0])>0,'attracting curvature');
  check(near(z[1]-z[2],Math.cos(init)-Math.cos(z[0]),1e-7,1e-6),'locked transient ledger');
 }
 locked.push({r,stable_phase:theta,unstable_phase:unstable,stable_derivative:derivStable,unstable_derivative:derivUnstable,mean_velocity_ratio:1/r,mean_power_ratio:1/r});
}
const zeroBias=[];
for(const th0 of [0,.1,Math.PI/2,Math.PI-.01,Math.PI+.01,2*Math.PI-.1]){
 let z=[th0,0];for(let i=0;i<5000;i++)z=rkStep(z,.01,z=>[-Math.sin(z[0]),Math.sin(z[0])**2]);
 const expected=1-Math.cos(th0);
 check(near(z[1],expected,2e-8,1e-10),'undriven finite release');
 check(z[1]<=2+1e-9,'finite width bound');
 zeroBias.push({initial_phase:th0,normalized_load_energy_in_units_2J:z[1],expected});
}
const finiteSlip=[1,.75,.5,.25,.1,.01].map(s=>{const r=Math.sqrt((1-s)*(1+s)),p=r/(1+s);check(near(p,Math.sqrt((1-s)/(1+s))),'fixed slip bound');return {minimum_slip_fraction:s,load_ratio_at_bound:r,max_power_ratio:p}});
const scale={J_over_h_Hz:1549,site_tilt_over_h_Hz:23,lattice_period_m:d,J_J:J,F_N:F,unloaded_Bloch_period_s:period,unloaded_half_peak_to_peak_m:2*J/F,velocity_ceiling_m_s:vm,ideal_power_ceiling_W_per_particle:Pscale,approximate_100k_power_ceiling_W:N*Pscale,bandwidth_J_per_particle:4*J,approximate_100k_initial_band_storage_J:N*4*J};
check(near(scale.unloaded_Bloch_period_s,1/23),'source period conversion');
console.log(JSON.stringify({scope:'semiclassical cosine band and phenomenological viscous load; measured source scales only; no loaded device',checks,max_scaled_phase_quadrature_error:maxErr,scale,running,locked,zeroBias,finiteSlip},null,2));
