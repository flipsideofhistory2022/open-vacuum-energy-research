// ARGUS-III-016 — Liu et al., DOI 10.1002/advs.202309871
// Conditional steady Thevenin diagnostic, not measured receiver energy.
function audit(){
 const R=6.3,Vmin=.1026,Vstart=.075,Pstart=.000217,T=86400,dt=30,A=.3*.3,Ar=.2*.2,At=.055*.055;
 const pmax=Vmin**2/(4*R),vRequired=Math.sqrt(4*R*Pstart),pAtStart=Vstart**2/(4*R);
 const f=Pstart/pmax,s=Math.sqrt(1-f),xlo=(1-s)/(1+s),xhi=1/xlo;
 const lo=R*xlo,hi=R*xhi;
 const pLoad=r=>Vmin**2*r/(R+r)**2;
 const checks=[Math.abs(pLoad(lo)-Pstart)<1e-12,Math.abs(pLoad(hi)-Pstart)<1e-12,Math.abs(pLoad(R)-pmax)<1e-12,lo<R&&R<hi,pAtStart>Pstart];
 if(!checks.every(Boolean))throw Error("check");
 return {source_R_ohm:R,min_Voc_V:Vmin,source_min_ideal_uW:pmax*1e6,source_startup_Voc_mV:Vstart*1e3,source_startup_Pmax_uW:Pstart*1e6,conditional_Voc_for_Pstart_mV:vRequired*1e3,conditional_Pmax_at_Vstart_uW:pAtStart*1e6,conditional_fraction_required:f,conditional_fixed_load_interval_ohm:[lo,hi],reported_0p4mW_full_day_available_energy_J_if_continuous:.0004*T,reported_1p5mW_full_day_upper_J_if_continuous:.0015*T,nominal_available_mJ_per_30s_at_rounded_min:.0004*dt*1000,nominal_available_mJ_per_30s_at_rounded_max:.0015*dt*1000,nominal_slots:T/dt,area_m2:{absorber:A,emitter:Ar,module:At},min_power_density_mW_m2:{absorber:.4/A,emitter:.4/Ar,module:.4/At},checks}
}
console.log(JSON.stringify(audit(),null,2));