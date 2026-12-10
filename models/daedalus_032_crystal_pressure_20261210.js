/* DAEDALUS-032: node models/daedalus_032_crystal_pressure_20261210.js */
function run(){
const o=[],log=(...x)=>o.push(x.join(" ")),f=x=>x.toPrecision(10),R=8.314462618,T=294.15,Mw=.01801528,Ms=.05844,Vm=27e-6,rho=Ms/Vm,m=5.2e-6,p0=.9e6,v0=.34e-6,A=.170/p0,bench=17,eta=.5,awH=.8,awL=.3,waterRatio=3;
const b=R*T/Mw*Math.log(awH/awL);
function opt(fraction,tau,ratio=1,loss=0){
let Vs=fraction*m/rho,Vt=A*v0*tau,z=Vs/Vt,y=Math.max(.5,1-z),V=Math.min(Vs,Vt*(1-y)),W=p0*y*V,reset=loss*m,net=eta*(W-reset),Wvap=b*waterRatio*m;
return{y,V,W,net,Wvap,stroke:V/A,netDensity:net/(ratio*m),ref:bench*ratio*m,ratioMechanical:W/(bench*ratio*m),ratioSameEfficiency:(W-reset)/(bench*ratio*m)};
}
log("salt_mass_kg",m,"molar_volume_m3_mol",Vm,"density_proxy_kg_m3",f(rho),"estimated_stall_pressure_Pa",p0,"measured_unloaded_speed_m_s",v0,"inferred_contact_area_m2",f(A),"humidity_exergy_J_kg_water",f(b),"assumed_water_per_salt_mass",waterRatio);
for(let tau of [600,3600,14400])for(let frac of [.01,.05,.1,.25,1]){
 let z=opt(frac,tau);
 log("growth_seconds",tau,"active_salt_fraction",frac,"optimal_pressure_fraction",f(z.y),"stroke_um",f(z.stroke*1e6),"gross_mech_uJ",f(z.W*1e6),"gross_J_kg_salt",f(z.W/m),"conditional_electric_uJ",f(z.net*1e6),"mechanical_ratio_to_strip",f(z.ratioMechanical),"daily_one_cycle_electric_nW",f(z.net/86400*1e9),"fraction_of_vapor_exergy",f(z.W/z.Wvap));
}
for(let massRatio of [1,2,5])for(let tau of [600,3600,14400]){
 let all=opt(1,tau,massRatio),lo=0,hi=1;if(all.ratioMechanical<1){log("mass_overhead_ratio",massRatio,"growth_seconds",tau,"parity_impossible","max_mech_ratio",f(all.ratioMechanical));continue;}
 for(let i=0;i<70;i++){let mid=(lo+hi)/2;if(opt(mid,tau,massRatio).ratioMechanical>=1)hi=mid;else lo=mid;}
 log("mass_overhead_ratio",massRatio,"growth_seconds",tau,"minimum_active_fraction_for_strip_mechanical_parity",f(hi),"max_mech_ratio",f(all.ratioMechanical));
}
let seed=32,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;for(let i=0;i<1000;i++){let frac=.0001+.9999*rand(),t=1+20000*rand(),z=opt(frac,t);for(let j=0;j<=1000;j++){let y=j/1000,w=p0*y*Math.min(frac*m/rho,A*v0*t*(1-y));err=Math.max(err,w-z.W);if(w>z.W+1e-13||z.W>p0*frac*m/rho+1e-13||z.W>p0*A*v0*t/4+1e-13||z.W>z.Wvap)throw Error("bound");}}
log("random_cases",1000,"grid_checks",1001000,"maximum_grid_minus_analytic_J",f(err));
return o.join("\n")+"\n";
}
process.stdout.write(run());
