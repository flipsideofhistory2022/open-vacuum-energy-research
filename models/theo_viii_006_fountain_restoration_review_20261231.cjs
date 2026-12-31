// THEO-VIII-006 — fixed-fixture thermodynamic review of ICARUS-III-007.
// Node replay: node models/theo_viii_006_fountain_restoration_review_20261231.cjs
"use strict";
function review(){
 const Tc=1.55,Th=2.17,Ta=300,n=6.7,A=3.0515*(101325/760),rho=145,W=100;
 const H=T=>A*T**n, m=W*rho/(H(Th)-H(Tc));
 const inherited=[
   [1,748.5533921312419,124877.90960101235],
   [2,1015.0423952462438,176189.9373298332],
   [3,1313.0831160361708,233577.19740709366],
   [4,1619.40751156511,292559.46569458523],
   [8,2865.705060621761,532532.0486081061],
   [16,5377.321125057604,1016139.6708215753]
 ];
 const checks=[];let maxRelative=0;
 function check(name,pass){checks.push({name,pass:!!pass});if(!pass)throw Error(name)}
 function eq(name,a,b){const e=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxRelative=Math.max(maxRelative,e);check(name,e<2e-12)}
 function ledger(Qs,work){
  const Qh=Qs.reduce((s,q)=>s+q.Q,0), Qc=Qh-work;
  const hotEntropy=Qs.reduce((s,q)=>s+q.Q/q.T,0);
  const sigma=Qc/Tc-hotEntropy;
  const B=Qs.reduce((s,q)=>s+q.Q*(1-Tc/q.T),0);
  const direct=Qc*(Ta/Tc-1);
  const reversibleCredit=Qs.reduce((s,q)=>s+q.Q*(Ta/q.T-1),0);
  const gross=direct-reversibleCredit, minNet=gross-work;
  const ambientOut=Qc*Ta/Tc;
  const ambientIn=Qs.reduce((s,q)=>s+q.Q*Ta/q.T,0);
  return {Qh_W:Qh,Qc_W:Qc,heat_exergy_relative_cold_W:B,entropy_generation_W_per_K:sigma,
    cold_to_ambient_lift_W:direct,ambient_to_hot_reversible_engine_work_W:reversibleCredit,
    net_restoration_work_before_hydraulic_credit_W:gross,minimum_external_net_work_W:minNet,
    heat_dumped_to_ambient_W:ambientOut,heat_drawn_from_ambient_W:ambientIn,
    ambient_net_heat_W:ambientOut-ambientIn,second_law_margin_W:Ta*sigma};
 }
 const rows=inherited.map(([N,qh0,direct0])=>{
  const Qs=Array.from({length:N},(_,i)=>{const T=Tc+(Th-Tc)*(i+1)/N;return {T,Q:m*n*A*T**n/rho}});
  const l=ledger(Qs,W);
  eq("N="+N+" inherited total heater",l.Qh_W,qh0);
  eq("N="+N+" inherited cold-only restoration",l.cold_to_ambient_lift_W,direct0);
  eq("N="+N+" exergy identity",l.entropy_generation_W_per_K,(l.heat_exergy_relative_cold_W-W)/Tc);
  eq("N="+N+" entropy cost",l.minimum_external_net_work_W,l.second_law_margin_W);
  eq("N="+N+" ambient energy balance",l.minimum_external_net_work_W,l.ambient_net_heat_W);
  check("N="+N+" positive entropy",l.entropy_generation_W_per_K>0);
  check("N="+N+" integrated restoration no positive net",l.minimum_external_net_work_W>0);
  check("N="+N+" direct restoration exceeds integrated lower bound",l.cold_to_ambient_lift_W>l.net_restoration_work_before_hydraulic_credit_W);
  return {N,heaters:Qs,hydraulic_W:W,...l};
 });
 for(let i=1;i<rows.length;i++)check("more equal-step stages "+rows[i].N+" increase net cost",rows[i].minimum_external_net_work_W>rows[i-1].minimum_external_net_work_W);
 // Explicit reversible cold->hot recovery, then lift excess at hot temperature to ambient, single-stage only.
 const s=rows[0],returnHeat=s.Qc_W*Th/Tc,returnPump=s.Qc_W*(Th/Tc-1);
 const excess=returnHeat-s.Qh_W,excessLift=excess*(Ta/Th-1);
 eq("cold-to-hot entropy conservation",returnHeat/Th,s.Qc_W/Tc);
 eq("hot reservoir restoration",returnHeat-excess,s.Qh_W);
 eq("hot excess entropy generation",excess/Th,s.entropy_generation_W_per_K);
 eq("alternative recuperation gross cost",returnPump+excessLift,s.net_restoration_work_before_hydraulic_credit_W);
 eq("alternative recuperation net cost",returnPump+excessLift-W,s.minimum_external_net_work_W);
 const reversible=ledger([{T:Th,Q:W/(1-Tc/Th)}],W);
 eq("ideal Carnot positive-work control entropy null",reversible.entropy_generation_W_per_K,0);
 eq("ideal Carnot positive-work control fully restored net null",reversible.minimum_external_net_work_W,0);
 eq("ideal Carnot positive-work control gross restoration equals recovered work",reversible.net_restoration_work_before_hydraulic_credit_W,W);
 const zero=ledger([{T:Th,Q:0}],0);
 eq("zero-resource entropy null",zero.entropy_generation_W_per_K,0);
 eq("zero-resource net work null",zero.minimum_external_net_work_W,0);
 const invalid=ledger([{T:Th,Q:W}],W);
 check("unphysical super-Carnot control rejected",invalid.entropy_generation_W_per_K<0);
 return {scope:"ICARUS-III-007 / THEO independent ambient-restoration review",
 fixture:{Tc_K:Tc,Th_K:Th,ambient_K:Ta,n,A_Pa_K_pow_minus_n:A,rho_kg_m3:rho,hydraulic_W:W,assumed_mass_flow_kg_s:m,
 provenance:"Pinned Icarus III007 ideal head/heat fixture and six inherited chain lengths; no measured loaded data"},
 rows,single_alternative_reversible_recovery:{cold_to_hot_heat_W:returnHeat,cold_to_hot_pump_work_W:returnPump,
 excess_hot_heat_W:excess,excess_lift_to_ambient_work_W:excessLift,net_restoration_work_W:returnPump+excessLift-W},
 controls:{reversible,zero,invalid_super_Carnot:invalid},
 checks_passed:checks.filter(x=>x.pass).length,checks_total:checks.length,max_scaled_equality_residual:maxRelative,checks};
}
console.log(JSON.stringify(review(),null,2));
