/* DAEDALUS-033: node models/daedalus_033_bidirectional_crystal_20261210.js */
function run(){
const out=[],log=(...x)=>out.push(x.join(" ")),fmt=x=>x.toPrecision(10),S=10.5,H=4700,Tu=195+273.15,Td=60+273.15,NA=6.02214076e23,V=7.3069*28.8319*12.1968*Math.sin(90.3722*Math.PI/180)*1e-30*NA/4,eps=.148,K=V*eps,T0=H/S;
function calc(Th,Tc,margin=0,cap=Infinity){let up=Th-Tu-margin,down=Td-Tc-margin;if(up<0||down<0)return null;let h=Math.min(cap,S*up),c=Math.min(cap,S*down),W=h+c,Qh=H+h,Qc=H-c;return{h,c,W,Qh,Qc,eta:W/Qh,one:h,ratio:h?W/h:Infinity,sigmaH:h/K,sigmaC:-c/K,entropy:Qc/Tc-Qh/Th,Carnot:1-Tc/Th};}
log("molar_volume_m3_mol",fmt(V),"axial_strain",eps,"strain_volume_m3_mol",fmt(K),"DS_J_mol_K",S,"DH_J_mol",H,"T0_K",fmt(T0),"unloaded_completion_window_K",Tu-Td,"stress_shift_MPa_per_K",fmt(S/K/1e6));
for(let [h,c] of [[195,60],[200,50],[210,45],[220,40]])for(let m of [0,2,5]){let z=calc(h+273.15,c+273.15,m);if(!z){log("hot_C",h,"cold_C",c,"margin_each_K",m,"infeasible_zero_load");continue;}log("hot_C",h,"cold_C",c,"margin_each_K",m,"hot_stress_MPa",fmt(z.sigmaH/1e6),"cold_stress_MPa",fmt(z.sigmaC/1e6),"one_way_J_mol",fmt(z.one),"two_way_J_mol",fmt(z.W),"ratio",fmt(z.ratio),"latent_only_eff_pct",fmt(100*z.eta),"Carnot_pct",fmt(100*z.Carnot),"entropy_J_mol_K",fmt(z.entropy));}
for(let cap of [.01,.1,1,3]){let z=calc(473.15,323.15,2,cap*1e6*K);log("symmetric_stress_cap_MPa_assumed",cap,"two_way_J_mol",fmt(z.W),"one_way_J_mol",fmt(z.one),"ratio",fmt(z.ratio),"latent_only_eff_pct",fmt(100*z.eta));}
log("reported_force_range_uN",.19,15,"reported_stroke_range_um",4.3,89,"separate_max_product_nJ",fmt(15e-6*89e-6*1e9),"NOT_joint_measured_work");
let seed=33,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;
for(let i=0;i<10000;i++){let m=5*rand(),Th=Tu+m+50*rand(),Tc=Td-m-40*rand(),cap=1000*rand(),z=calc(Th,Tc,m,cap);err=Math.max(err,Math.abs(z.Qh-z.Qc-z.W));if(z.entropy< -1e-10||z.W>z.Qh*z.Carnot+1e-9||z.W>S*(Th-Tc-(Tu-Td)-2*m)+1e-9||z.W<0)throw Error("ledger");}
log("random_thermo_checks",10000,"max_energy_residual_J_mol",fmt(err));
return out.join("\n")+"\n";
}
process.stdout.write(run());
