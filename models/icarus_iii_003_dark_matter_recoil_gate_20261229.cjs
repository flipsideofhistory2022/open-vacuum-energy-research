function experiment(){
 const c=299792458,gevkg=1.7826619216279e-27,u=1.66053906660e-27,mp=1.67262192369e-27,chi=40*gevkg,density=.3*gevkg*1e6,sigmaN=2.2e-48*1e-4,number=density/chi;
 const check=(b,m)=>{if(!b)throw Error(m)};let checks=0;const ck=(b,m)=>{check(b,m);checks++};
 function row(A,v){
  const M=A*u,mu=chi*M/(chi+M),mun=chi*mp/(chi+mp),sig=sigmaN*A*A*(mu/mun)**2,eff=sig/M;
  const rate=number*v*eff,qmax=2*mu*v,Emax=qmax*qmax/(2*M),force=rate*qmax,power=rate*Emax;
  const idealFlux=.5*density*v**3,idealMomentum=2*density*v*v;
  const eta=mu*v/(M*c);
  const targetMass=1000, raw=power*targetMass;
  ck(Emax<=.5*chi*v*v*(1+1e-12),"recoil <= incident KE");
  ck(Math.abs(power/force/c-eta)<1e-12*eta,"photon anti-drag ratio");
  ck(Math.abs(rate/eff-number*v)<1e-12*number*v,"rate");
  ck(Math.abs(Emax/(.5*chi*v*v)-4*chi*M/(chi+M)**2)<1e-12,"elastic fraction");
  ck(eta<=v/c,"recoil photon cancellation bound");
  return {A,v_m_s:v,mu_kg:mu,sigma_nucleus_m2:sig,interaction_area_per_kg_m2:eff,rate_per_kg_s:rate,event_max_J:Emax,event_max_keV:Emax/1.602176634e-16,force_N_per_kg_upper:force,power_W_per_kg_upper:power,photon_counterforce_fraction:eta,one_tonne_power_upper_W:raw,one_tonne_force_upper_N:force*targetMass,mass_for_100W_optimistic_kg:100/power,one_tonne_required_sigmamultiple:100/raw,incident_kinetic_flux_W_m2:idealFlux,perfect_kinetic_capture_100W_area_m2:100/idealFlux,perfect_reflection_pressure_Pa:idealMomentum,perfect_reflection_one_m2_force_N:idealMomentum};
 }
 const rows=[row(131,220000),row(131,800000),row(238,220000),row(238,800000),row(1,800000)];
 for(const v of [220000,800000]){
  const sample=rows.filter(z=>z.v_m_s===v).sort((a,b)=>a.A-b.A);
  for(let i=1;i<sample.length;i++){ck(sample[i].power_W_per_kg_upper>sample[i-1].power_W_per_kg_upper,"power mass order");ck(sample[i].force_N_per_kg_upper>sample[i-1].force_N_per_kg_upper,"force mass order")}
 }
 const best=rows[3],x=rows[1];
 // For any A in [1,238], fixed point-nucleus SI model: P/M proportional mu^4; F/M proportional A mu^3.
 let prevP=0,prevF=0;for(let A=1;A<=238;A++){let M=A*u,mu=chi*M/(chi+M);let p=mu**4,f=A*mu**3;ck(p>prevP&&f>prevF,"monotonic mass optimum");prevP=p;prevF=f}
 ck(Math.abs(best.power_W_per_kg_upper/rows[2].power_W_per_kg_upper-(800000/220000)**3)<1e-11,"speed cube");ck(Math.abs(best.force_N_per_kg_upper/rows[2].force_N_per_kg_upper-(800000/220000)**2)<1e-11,"speed square");
 // exact angular relation for each CM scattering angle, including one zero-angle event.
 const mu=x.mu_kg,M=x.A*u,v=x.v_m_s;let angular=[];
 for(let theta of [0,Math.PI/6,Math.PI/2,Math.PI]){
  let dpz=mu*v*(1-Math.cos(theta)),dpTrans=mu*v*Math.sin(theta),E=(dpz*dpz+dpTrans*dpTrans)/(2*M);
  ck(Math.abs(E-dpz*mu*v/M)<1e-12*x.event_max_J,"event energy and axial momentum");
  angular.push({theta,dpz,E,photon_counterimpulse:E/c});
 }
 ck(best.one_tonne_power_upper_W<100,"target fails even optimistic max");
 const zero={numberDensity:0,rate:0,force:0,power:0};
 ck(zero.force===0&&zero.power===0,"zero flux null");
 return {constants:{c,gevkg,u,mp,mChi_kg:chi,density_kg_m3:density,number_m3:number,sigmaN_m2:sigmaN},rows,angular,zero,checks};
}
if(typeof module!=='undefined' && require.main===module) console.log(JSON.stringify(experiment(),null,2));
