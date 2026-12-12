function test(){
 const rows=[
 {id:"false_positive_gross",candidate:{gross_mW:110000,aux_mW:900},reference:{gross_mW:109500,aux_mW:100}},
 {id:"false_negative_gross",candidate:{gross_mW:110000,aux_mW:500},reference:{gross_mW:111000,aux_mW:4000}},
 {id:"target_filter",candidate:{gross_mW:110000,aux_mW:500},reference:{gross_mW:90000,aux_mW:100}},
 {id:"aux_cap_filter",candidate:{gross_mW:110000,aux_mW:500},reference:{gross_mW:120000,aux_mW:2000}}
 ];
 const results=rows.map(({id,candidate:c,reference:b})=>({id,candidate:c,reference:b,resource_W:200,mechanicalLoss_candidate_mW:200000-c.gross_mW,mechanicalLoss_reference_mW:200000-b.gross_mW,candidate_pass:c.gross_mW>=100000&&c.aux_mW<=1000,reference_pass_candidate_cap:b.gross_mW>=100000&&b.aux_mW<=1000,gross_margin_mW:c.gross_mW-b.gross_mW,net_margin_mW:c.gross_mW-c.aux_mW-(b.gross_mW-b.aux_mW),existing_gate_comparison_mW:b.gross_mW>=100000?c.gross_mW-b.gross_mW:null}));
 let n=0;function check(v){if(!v)throw Error("assert "+n);n++}
 for(const x of results){check(x.candidate_pass);check(x.mechanicalLoss_candidate_mW>=0&&x.mechanicalLoss_reference_mW>=0)}
 check(results[0].gross_margin_mW===500&&results[0].net_margin_mW===-300);
 check(results[1].gross_margin_mW===-1000&&results[1].net_margin_mW===2500);
 check(results[2].existing_gate_comparison_mW===null&&results[2].net_margin_mW===19600);
 check(!results[3].reference_pass_candidate_cap&&results[3].net_margin_mW===-8500);
 return {units:"integer mW",scope:"illustrative adapter boundary counterexamples; not module replay or physical data",results,checks:n};
}
console.log(JSON.stringify(test(),null,2));
