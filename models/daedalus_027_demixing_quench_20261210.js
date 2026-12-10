/* DAEDALUS-027: node models/daedalus_027_demixing_quench_20261210.js */
function run(){
const out=[],log=(...a)=>out.push(a.join(" ")),f=x=>x.toPrecision(9),R=8.314462618,Th=333.15,Tc=296.15,cp=3000,Hscale=10000;
function binodal(chi){let lo=1e-14,hi=.5-1e-8;for(let i=0;i<90;i++){let x=(lo+hi)/2;if(Math.log((1-x)/x)>chi*(1-2*x))lo=x;else hi=x;}return (lo+hi)/2;}
function calc(ch,cc,th=Th,tc=Tc){let x=binodal(ch),a=(ch*th-cc*tc)/(th-tc),b=(ch-cc)/(1/tc-1/th),d=.25-x*(1-x),m=x*Math.log(x)+(1-x)*Math.log(1-x)+Math.log(2),H=R*b*d,S=R*(a*d-m),Gc=R*tc*(m-cc*d),Gh=R*th*(m-ch*d),mu=R*tc*(Math.log((1-x)/x)-cc*(1-2*x));return{x,a,b,H,S,Gc,Gh,mu,hotMu:R*th*(Math.log((1-x)/x)-ch*(1-2*x))};}
const z=calc(2.5,1.9);log("hot_K",Th,"cold_K",Tc,"chi_hot",2.5,"chi_cold",1.9,"hot_binodal_x",f(z.x),"concentration_ratio",f((1-z.x)/z.x),"hot_delta_mu_J_mol",f(z.hotMu),"cold_delta_mu_J_mol",f(z.mu),"demix_enthalpy_J_mol",f(z.H),"cold_available_work_J_mol",f(z.Gc),"hot_spontaneous_free_energy_drop_J_mol",f(-z.Gh),"cold_work_over_demix_enthalpy",f(z.Gc/z.H),"Carnot",f(1-Tc/Th));
for(let e of [0,.5,.8,.9,.95,.99,1]){let w=.5*Hscale*z.Gc/z.H,q=Hscale+(1-e)*cp*(Th-Tc);log("sensible_regenerator_effectiveness",e,"hot_heat_J_kg",f(q),"conditional_work_J_kg",f(w),"efficiency_pct",f(100*w/q),"max_aux_J_kg_to_beat_0.9pct",f(w-.009*q));}
for(let alpha of [.25,.5,.75,1]){let w=alpha*Hscale*z.Gc/z.H,em=1-(w/.009-Hscale)/(cp*(Th-Tc));log("mixing_work_recovery_fraction",alpha,"min_sensible_recovery_to_match_0.9pct",f(em),"feasible",em<=1);}
let seed=731,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;
for(let i=0;i<10000;i++){let th=300+100*rand(),tc=th-1-60*rand(),q=calc(2.01+3*rand(),.1+1.89*rand(),th,tc);err=Math.max(err,Math.abs(q.Gc-(q.H-tc*q.S)),Math.abs(q.Gc-(q.H*(1-tc/th)+tc/th*q.Gh)));if(q.Gc<0||q.Gh>1e-8||q.Gc>q.H*(1-tc/th)+1e-8||Math.abs(q.hotMu)>1e-5)throw Error("thermo");}
log("random_thermodynamic_checks",10000,"max_identity_residual_J_mol",f(err));return out.join("\n")+"\n";
}
process.stdout.write(run());
