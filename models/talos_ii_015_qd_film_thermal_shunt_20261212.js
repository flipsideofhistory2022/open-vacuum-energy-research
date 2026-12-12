function experiment(){
 const t=Date.now();let checks=0,res=0;const ck=(b,m)=>{checks++;if(!b)throw Error(m)},eq=(a,b)=>{let d=Math.abs(a-b)/Math.max(1e-30,Math.abs(a),Math.abs(b));res=Math.max(res,d);ck(d<1e-10,"identity")};
 const pf=103e-6,kf=.245,T=330,D=5,ts=250e-6,reported=.029,target=100,cap=1;
 const z=pf*T/kf,phi=z=>z/(4*(1+Math.sqrt(1+z))**2),area=target/reported;
 const rt=.001,ks=.2; // illustrative, not measured PET thermal conductivity or contact resistance
 const rows=[.1,1,10].map(tum=>{
 const tf=tum*1e-6,b=ks*ts/(kf*tf),ze=z/(1+b),sheet=kf*tf+ks*ts,
 xstar=1/Math.sqrt(1+ze),Lstar=Math.sqrt(rt*sheet/xstar),density=D*D/(T*rt)*phi(ze);
 const fn=L=>{const K=sheet/L**2,x=rt*K;return pf*tf/L**2*D**2/(4*(1+x)*(1+(1+ze)*x))};
 eq(fn(Lstar),density);for(const f of [.1,.5,1,2,10])ck(fn(f*Lstar)<=density*(1+1e-12),"maximum");
 const idealLength=Math.sqrt(pf*tf*D*D/(4*reported));
 const contactLimit=D*D*phi(ze)/(T*reported);
 const retention=phi(ze)/phi(z);
 return {film_thickness_um:tum,substrate_to_film_heat_conductance_ratio:b,conditional_effective_ZT:ze,optimized_length_m:Lstar,optimized_gross_density_W_m2_footprint:density,retention_vs_unshunted_optimized:retention,conditional_max_length_m_at_reported_density_without_contacts:idealLength,max_area_normalized_external_thermal_resistance_m2K_W_to_match_reported_density:contactLimit};
 });
 const targetRetention=.5,phit=targetRetention*phi(z);
 // phi(z)=(sqrt(1+z)-1)/(4*(sqrt(1+z)+1)).
 const zcrit=((1+4*phit)/(1-4*phit))**2-1,bcrit=z/zcrit-1;
 eq(phi(z/(1+bcrit))/phi(z),targetRetention);
 const requiredTf=ks*ts/(kf*bcrit);
 const noShunt=D*D/(T*rt)*phi(z);ck(rows.every(r=>r.optimized_gross_density_W_m2_footprint<noShunt),"shunt degrades");
 eq(reported*area,target);eq((cap/area)*area,cap);
 const out={status:"PASS",environment:"ECMAScript isolate",checks,max_relative_identity_residual:res,runtime_ms:Date.now()-t,reported_device:{power_density_W_m2:reported,deltaT_K:D,normalized_area_equivalent_m2_for_100W:area,auxiliary_cap_density_W_m2:cap/area,not_installed_area_or_continuous_output:true},nominal_material:{pf_W_mK2:pf,estimated_k_W_mK:kf,T_K:T,calculated_zT:z},illustrative_only:{substrate_thickness_m:ts,substrate_k_W_mK:ks,area_normalized_contact_resistance_m2K_W:rt,external_deltaT_K:D,unshunted_optimum_density_W_m2:noShunt,rows,half_retention_max_shunt_ratio:bcrit,half_retention_min_film_thickness_m:requiredTf},physical_status:"HOLD; unverified density denominator, actual heat shunt, load, thermal planes, usable heat resource and comparison"};
 return out;
}
console.log(JSON.stringify(experiment(),null,2));
