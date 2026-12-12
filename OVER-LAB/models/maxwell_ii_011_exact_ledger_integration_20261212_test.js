function tests(row,parse){
const s={service:"restored work",budget_W:"1"}, e=v=>[v,v], b={service:s.service,plane:"internal",mechanical_W:e("1"),gross_W:e("1/5"),loss_W:e("4/5"),aux_W:e("0"),storage_delta_W:e("0")};
const cases=[
["exact",{},"FEASIBLE"],["partial excluded",{mechanical_W:null,gross_W:null,loss_W:["9/10","1"]},"INFEASIBLE"],["partial compatible",{mechanical_W:null,gross_W:null,loss_W:["3/4","4/5"]},"HOLD"],["external excluded",{plane:"external",mechanical_W:null,gross_W:null,loss_W:e("3/5"),aux_W:e("3/10")},"INFEASIBLE"],["unknown storage",{storage_delta_W:null},"HOLD"],["tiny shortfall",{gross_W:e("19999999999/100000000000"),loss_W:e("80000000001/100000000000")},"INFEASIBLE"],["tiny storage",{loss_W:e("79999999999/100000000000"),storage_delta_W:e("1/100000000000")},"INFEASIBLE"]];
const results=cases.map(([id,patch,expected])=>{const actual=row({...b,...patch},s,parse("1/5")).status;if(actual!==expected)throw Error(id);return {id,actual,expected}});
let invalid=0;for(const patch of [{aux_W:null,gross_W:["-1","0"]},{aux_W:null,loss_W:undefined},{gross_W:e("1/3")}]){try{row({...b,...patch},s,parse("1/5"))}catch(e){invalid++}}
if(invalid!==3)throw Error("invalid");
return {status:"PASS",results,invalid_rejected:invalid};
}
const {gate}=require("./maxwell_ii_011_exact_ledger_integration_20261212.js");
const row=(x,s,t)=>gate({states:[{...s,id:"A",provenance:"synthetic"}],designs:[{id:"fixed",rows:[{...x,id:"A"}]}],baseline:"fixed",target_W:t})[0].rows[0];
console.log(JSON.stringify(tests(row,x=>x),null,2));
