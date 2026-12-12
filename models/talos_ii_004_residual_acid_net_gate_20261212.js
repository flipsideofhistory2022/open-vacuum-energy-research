function experiment(data){
let checks=0,maxerr=0;const begin=Date.now();const ck=(b,m)=>{checks++;if(!b)throw Error(m)},eq=(a,b)=>{maxerr=Math.max(maxerr,Math.abs(a-b));ck(Math.abs(a-b)<1e-8,"identity")};
const {P,base,F,C}=data.inputs;ck(P===100&&base===10300,"scope");const Amax=1;
function classify(lo,hi){return lo>0?"POSITIVE_CONDITIONAL":hi!==null&&hi<=0?"NO_STRICT_ADVANTAGE":"HOLD"}
const rows=[];
for(const name of ["a","b","noLeak"]){
 const z=data[name],q=z.Q_each_L_h/1000;ck(q>0&&z.aux_W>=0&&z.aux_W<=Amax,"archive valid");
 const G=q*base,N=P-z.aux_W;eq(G,z.reference_gross_W);eq(N,z.net_W);eq(P/q,z.gross_Wh_m3_acid);eq(z.I*z.V,P);eq(z.I/(F*z.phi*C)*3600,q);
 const threshold=G-N; // comparator auxiliary > threshold for strict candidate net advantage
 // unknown comparator operating debit >=0; no upper bound assumed.
 const unknown={lower_W:N-G,upper_W:null,classification:classify(N-G,null)};
 // hypothetical comparator independently demonstrated to use at most 1W,
 // not a constraint imposed on the actual optimized comparator
 const equalCap={lower_W:N-G,upper_W:N-G+Amax,classification:classify(N-G,N-G+Amax)};
 const bothCaps={lower_W:P-Amax-G,upper_W:P-G+Amax,classification:classify(P-Amax-G,P-G+Amax)};
 const comparator_yield_ceiling_with_zero_aux_Wh_m3=N/q;
 const comparator_yield_ceiling_with_1W_aux_Wh_m3=(N+1)/q;
 const min_yield_for_robust_gain_against_reference_zero_aux_Wh_m3=base+z.aux_W/q;
 eq(N-G+threshold,0);eq(q*comparator_yield_ceiling_with_zero_aux_Wh_m3,N);eq(q*min_yield_for_robust_gain_against_reference_zero_aux_Wh_m3,G+z.aux_W);
 rows.push({id:name,flow_each_L_h:z.Q_each_L_h,candidate_gross_W:P,candidate_assumed_aux_W:z.aux_W,candidate_net_W:N,reference_estimated_gross_W:G,comparator_aux_break_even_W:threshold,break_even_comparator_aux_Wh_per_combined_m3:threshold/(2*q),unknown_comparator_aux:unknown,conditional_reference_aux_cap_1W:equalCap,both_aux_in_0_to_1W:bothCaps,comparator_yield_ceiling_with_zero_aux_Wh_m3,comparator_yield_ceiling_with_1W_aux_Wh_m3,min_candidate_yield_for_gain_vs_reference_zero_aux_at_fixed_flow_Wh_m3:min_yield_for_robust_gain_against_reference_zero_aux_Wh_m3,physical_status:"HOLD"});
}
ck(rows[0].unknown_comparator_aux.classification==="HOLD"&&rows[0].both_aux_in_0_to_1W.classification==="NO_STRICT_ADVANTAGE","a decision");
ck(rows[1].both_aux_in_0_to_1W.classification==="POSITIVE_CONDITIONAL","b decision");
ck(rows[2].both_aux_in_0_to_1W.classification==="NO_STRICT_ADVANTAGE","zero leak decision");
// strict positivity: touching zero is not a pass; missing upper remains HOLD
ck(classify(0,0)==="NO_STRICT_ADVANTAGE"&&classify(0,null)==="HOLD"&&classify(1,null)==="POSITIVE_CONDITIONAL","boundary");
return {status:"PASS",runtime_ms:Date.now()-begin,environment:"ECMAScript isolate",checks,max_absolute_identity_residual_mixed_units:maxerr,source_scope:"archived model scenarios, not measured joint inputs; reference gross literature estimate not guaranteed attainable or an upper bound; identical treatment service stipulated",target:{gross_W:P,auxiliary_cap_W:Amax},rows,physical_decision:"HOLD: actual residual feed, joint loaded yield, comparator gross/net and equal service missing"};
}
const fs=require('fs');console.log(JSON.stringify(experiment(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
