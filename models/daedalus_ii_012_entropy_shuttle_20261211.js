function run(){
 const kb=8.617333262145e-5,kJ=1.380649e-23,e=1.602176634e-19,eps0=8.8541878128e-12;
 function cycle(kappa,s,Tc,Th,d,eta){
  const w=(Th-Tc)*s, A=kappa*d, x0=Math.min(d,Math.max(0,(A+w)/(2*kappa)));
  const positive=(A+w)*x0-kappa*x0*x0, net=w*d, negative=Math.max(0,positive-net);
  const required=Math.sqrt(negative/positive), W=2*net, Qh=2*Th*s*d,Qc=2*Tc*s*d;
  const paired=2*(eta*positive-negative/eta);
  const singleIn=kappa*d*d/2-Th*s*d,singleOut=kappa*d*d/2-Tc*s*d;
  const independent=(singleIn>=0&&singleOut>=0)?2*(eta*singleOut-singleIn/eta):null;
  return {kappa_eV:kappa,entropy_slope_eV_K:s,Tc_K:Tc,Th_K:Th,charge_swing:d,one_way_efficiency:eta,positive_eV_per_stroke:positive,negative_eV_per_stroke:negative,ideal_work_eV_pair_cycle:W,hot_heat_eV:Qh,cold_heat_eV:Qc,paired_net_eV:paired,independent_net_eV:independent,paired_break_even_eta:required,independent_break_even_eta:singleIn>=0&&singleOut>0?Math.sqrt(singleIn/singleOut):null,carnot:1-Tc/Th,loss_eV:W-paired,ambient_refrigeration_work_eV:Qc*(300/Tc-1),gross_charge_transfer_eV_pair_cycle:2*(positive+negative)};
 }
 const theta=1.06*Math.PI/180,a=.246e-9,L=a/(2*Math.sin(theta/2)),area=Math.sqrt(3)*L*L/2,Carea=eps0*3.4/(20e-9),kappa=e/(Carea*area),Tc=4.2,Th=12,s=kb;
 const q=cycle(kappa,s,Tc,Th,1,.999),cases=[1,.1,.01,.001].map(d=>cycle(kappa,s,Tc,Th,d,.999));
 let seed=7452,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),maxWork=0,maxQuad=0,maxLedger=0,maxCarnot=0,minLoss=Infinity;
 for(let i=0;i<1000;i++){
  const K=.002+rand(),s=kb*(.1+2*rand()),tc=2+30*rand(),th=tc+1+20*rand(),d=.001+rand(),eta=.8+.2*rand(),z=cycle(K,s,tc,th,d,eta);
  let po=0,ne=0;for(let j=0;j<2000;j++){const x=d*(j+.5)/2000,w=K*(d-2*x)+(th-tc)*s;po+=Math.max(w,0)*d/2000;ne+=Math.max(-w,0)*d/2000;}
  maxWork=Math.max(maxWork,Math.abs(2*(po-ne)-z.ideal_work_eV_pair_cycle));maxQuad=Math.max(maxQuad,Math.abs(po-z.positive_eV_per_stroke),Math.abs(ne-z.negative_eV_per_stroke));
  maxLedger=Math.max(maxLedger,Math.abs(z.hot_heat_eV-z.cold_heat_eV-z.ideal_work_eV_pair_cycle));maxCarnot=Math.max(maxCarnot,z.paired_net_eV/z.hot_heat_eV-z.carnot);minLoss=Math.min(minLoss,z.loss_eV);
 }
 if(maxWork>1e-12||maxQuad>1e-7||maxLedger>1e-12||maxCarnot>1e-12||minLoss< -1e-12)throw Error("validation");
 return {inputs:{twist_deg:1.06,graphene_lattice_m:a,moire_cell_area_m2:area,assumed_dielectric_thickness_m:20e-9,assumed_relative_permittivity:3.4,C_per_area_F_m2:Carea,assumed_total_curvature_equals_geometric_eV:kappa,assumed_entropy_slope_kB_per_added_electron:1,temperature_K:[Tc,Th],warning:"separate reported scales and illustrative assumptions, not joint measured capacitance or entropy slope"},example:q,cases,ideal_work_J_per_m2_total_active_area:q.ideal_work_eV_pair_cycle*e/(2*area),ideal_work_J_per_cm2_total_active_area:q.ideal_work_eV_pair_cycle*e/(2*area)*1e-4,ideal_cycle_frequency_for_one_W_m2:2*area/(q.ideal_work_eV_pair_cycle*e),ambient_refrigeration_ratio:q.ambient_refrigeration_work_eV/q.ideal_work_eV_pair_cycle,checks:{cases:1000,midpoint_points:2000000,max_work_error_eV:maxWork,max_signed_area_error_eV:maxQuad,max_energy_error_eV:maxLedger,max_Carnot_excess:maxCarnot,min_dissipation_eV:minLoss,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
