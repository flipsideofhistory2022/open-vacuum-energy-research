function gate(config){
 const finite=x=>typeof x==="number"&&Number.isFinite(x), nonneg=x=>finite(x)&&x>=0, tol=1e-10;
 if(!Array.isArray(config.states)||!config.states.length||!Array.isArray(config.designs)||!config.designs.length||!nonneg(config.target_W))throw Error("config");
 const ids=config.states.map(s=>s.id);if(ids.some(x=>typeof x!=="string"||!x)||new Set(ids).size!==ids.length)throw Error("state id");
 if(config.states.some(s=>!nonneg(s.budget_W)||!s.service||!s.provenance))throw Error("state metadata");
 const names=config.designs.map(d=>d.id);if(names.some(x=>typeof x!=="string"||!x)||new Set(names).size!==names.length)throw Error("design id");
 const rows=config.designs.map(d=>{
  if(!Array.isArray(d.rows)||d.rows.length!==ids.length||new Set(d.rows.map(x=>x.id)).size!==ids.length||d.rows.some(x=>!ids.includes(x.id)))throw Error("state coverage");
  let unknown=false,failed=false;const values=[];
  for(const s of config.states){const x=d.rows.find(y=>y.id===s.id);
   if(x.service!==s.service||!["internal","external"].includes(x.plane))throw Error("service or plane mismatch");
   const fields=["mechanical_W","gross_W","loss_W","aux_W","storage_delta_W"];
   if(fields.some(k=>x[k]===null)){unknown=true;continue;}
   if(fields.some(k=>!finite(x[k]))||fields.slice(0,4).some(k=>x[k]<0))throw Error("invalid energy field");
   const input=x.mechanical_W+(x.plane==="external"?x.aux_W:0);
   const output=x.gross_W-(x.plane==="internal"?x.aux_W:0);
   if(Math.abs(input-output-x.loss_W-x.aux_W-x.storage_delta_W)>tol)throw Error("ledger");
   if(input>s.budget_W+tol||Math.abs(x.storage_delta_W)>tol||output<config.target_W-tol||output<0)failed=true;
   values.push({id:s.id,input_W:input,output_W:output,efficiency:input>0?output/input:null});
  }
  return {id:d.id,status:failed?"INFEASIBLE":unknown?"HOLD":"FEASIBLE",worst_W:unknown?null:Math.min(...values.map(x=>x.output_W)),values};
 });
 const ref=rows.find(x=>x.id===config.baseline);if(!ref)throw Error("baseline");
 for(const d of rows){d.paired_lower_W=null;d.difference_of_minima_W=null;if(d.status==="FEASIBLE"&&ref.status==="FEASIBLE"){d.paired_lower_W=Math.min(...d.values.map(x=>x.output_W-ref.values.find(y=>y.id===x.id).output_W));d.difference_of_minima_W=d.worst_W-ref.worst_W;}}
 return {rows,winner:rows.filter(x=>x.status==="FEASIBLE").sort((a,b)=>b.worst_W-a.worst_W||a.id.localeCompare(b.id))[0]?.id??null,scope:"finite declared states; numerical tolerance, not exact interval certificate"};
}
function fixture(){
 const states=["A","B"].map(id=>({id,budget_W:1,service:"restored electrical output",provenance:"synthetic joint fixture"}));
 const row=(id,gross,aux=0,plane="internal",delta=0)=>({id,service:states[0].service,plane,mechanical_W:plane==="external"?1-aux:1,gross_W:gross,loss_W:1-(plane==="external"?aux:0)-gross-delta,aux_W:aux,storage_delta_W:delta});
 const config={states,target_W:.1,baseline:"fixed",designs:[{id:"fixed",rows:[row("A",.1),row("B",.2)]},{id:"adaptive",rows:[row("A",.17,.02),row("B",.21,.02)]},{id:"external",rows:[row("A",.15,.02,"external"),row("B",.19,.02,"external")]},{id:"depletion",rows:[row("A",.5,0,"internal",-.2),row("B",.5,0,"internal",-.2)]},{id:"unknown",rows:[{...row("A",.3),aux_W:null},row("B",.3)]},{id:"negative",rows:[row("A",.01,.02),row("B",.3)]}]};
 const result=gate(config), get=id=>result.rows.find(x=>x.id===id);
 if(Math.abs(get("adaptive").paired_lower_W+.01)>1e-10||Math.abs(get("adaptive").difference_of_minima_W-.05)>1e-10||get("depletion").status!=="INFEASIBLE"||get("unknown").status!=="HOLD"||get("negative").status!=="INFEASIBLE"||Math.abs(get("external").worst_W-.15)>1e-10)throw Error("fixture");
 let rejected=0;
 for(const mutate of [c=>c.designs[0].rows.pop(),c=>c.designs[0].rows[0].loss_W=0,c=>c.designs[0].rows[0].service="different",c=>c.designs[0].rows[0].plane="mixed",c=>c.states[1].id="A"]){const c=JSON.parse(JSON.stringify(config));mutate(c);try{gate(c)}catch(e){rejected++;}}
 if(rejected!==5)throw Error("invalid accepted");
 return {status:"PASS",config,result,negative_controls_rejected:rejected};
}
if(typeof module!=="undefined"){module.exports={gate,fixture};if(require.main===module)console.log(JSON.stringify(fixture(),null,2));}
