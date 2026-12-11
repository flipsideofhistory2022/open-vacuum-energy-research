// MAXWELL-013: strict scientific output replay gate; no blanket tolerances.
function compare(spec,expected,observed){
 const records=[];
 for(const {id} of spec.experiments){
  let faults=[],count=0,num=0;
  function walk(a,b,path){
   if(path==="/elapsed_s"){
    if(typeof a!=="number"||typeof b!=="number"||!Number.isFinite(a)||!Number.isFinite(b)||a<0||b<0)faults.push({path,kind:"invalid_runtime"});
    return;
   }
   if(a===null||b===null||typeof a!=="object"||typeof b!=="object"){
    count++;
    if(typeof a==="number")num++;
    if(a!==b||typeof a==="number"&&!Number.isFinite(a)||typeof b==="number"&&!Number.isFinite(b))faults.push({path,kind:"value_mismatch",expected:a??null,actual:b??null});
    return;
   }
   if(Array.isArray(a)!==Array.isArray(b)){faults.push({path,kind:"type_mismatch"});return;}
   const ak=Object.keys(a).sort(),bk=Object.keys(b).sort();
   if(JSON.stringify(ak)!==JSON.stringify(bk)){faults.push({path,kind:"key_mismatch"});return;}
   for(const k of ak)walk(a[k],b[k],path+"/"+k.replace(/~/g,"~0").replace(/\//g,"~1"));
  }
  if(!expected[id]||!observed[id])faults.push({path:"",kind:"missing_output"});
  else walk(expected[id],observed[id],"");
  records.push({id,status:faults.length?"FAIL":"PASS",compared_leaves:count,numeric_leaves:num,fault_count:faults.length,faults:faults.slice(0,20),expected_runtime:expected[id]?.python??expected[id]?.node??null,observed_runtime:observed[id]?.python??observed[id]?.node??null});
 }
 return {status:records.every(r=>r.status==="PASS")?"PASS":"FAIL",benchmark_count:records.length,compared_leaves:records.reduce((s,r)=>s+r.compared_leaves,0),numeric_leaves:records.reduce((s,r)=>s+r.numeric_leaves,0),records};
}
function selftest(spec,expected,observed){
 const clone=x=>JSON.parse(JSON.stringify(x)),base=compare(spec,expected,observed);
 if(base.status!=="PASS")throw Error("baseline failed");
 const tests=[
 ["finite scientific mutation",o=>o["MAXWELL-007"].cases[1].fine.probability+=.001],
 ["null replacement",o=>o["MAXWELL-006"].cases[0].ergotropy=null],
 ["missing scientific result",o=>delete o["MAXWELL-004"].cycles[0]],
 ["status spoof with changed count",o=>o["MAXWELL-008"].improved++],
 ["added field",o=>o["MAXWELL-001"].unreviewed=true],
 ["changed seed",o=>o["MAXWELL-003"].marked_runs[0].seeds[0]++],
 ["runtime change",o=>o["MAXWELL-001"].python="0.0.0"],
 ["invalid duration",o=>o["MAXWELL-002"].elapsed_s=-1],
 ["nonfinite result",o=>o["MAXWELL-005"].cases[0].wa=NaN]
 ];
 const controls=tests.map(([name,mutate])=>{let o=clone(observed);mutate(o);let r=compare(spec,expected,o);if(r.status!=="FAIL")throw Error("mutation accepted: "+name);return {name,detected:true,first_fault:r.records.find(x=>x.status==="FAIL").faults[0]};});
 let o=clone(observed);o["MAXWELL-001"].elapsed_s+=100;if(compare(spec,expected,o).status!=="PASS")throw Error("duration accepted control failed");
 return {status:"PASS",negative_controls:controls,duration_variation_accepted:true};
}
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const blob=b=>crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
const config='OVER-LAB/config/replay-v1.json',specBytes=fs.readFileSync(config),spec=JSON.parse(specBytes),outdir=process.argv[2]||'lab-output',expected={},observed={},errors=[],baseline_blobs={},observed_sha256={};
for(const e of spec.experiments){try{const b=fs.readFileSync(e.path);baseline_blobs[e.id]=blob(b);if(baseline_blobs[e.id]!==e.git_blob)throw Error('baseline blob mismatch');expected[e.id]=JSON.parse(b);}catch(err){errors.push({id:e.id,stage:'baseline',message:String(err)});}try{const b=fs.readFileSync(path.join(outdir,e.id+'.json'));observed_sha256[e.id]=sha(b);observed[e.id]=JSON.parse(b);}catch(err){errors.push({id:e.id,stage:'observed',message:String(err)});}}
const comparison=compare(spec,expected,observed);let controls=null;try{controls=selftest(spec,expected,observed);}catch(err){errors.push({stage:'selftest',message:String(err)});}
const result={experiment:'MAXWELL-013',status:comparison.status==='PASS'&&errors.length===0?'PASS':'FAIL',commit:process.env.GITHUB_SHA||null,run:process.env.GITHUB_RUN_ID||null,config_sha256:sha(specBytes),validator_sha256:sha(fs.readFileSync(__filename)),baseline_blobs,observed_sha256,comparison,controls,errors};
fs.mkdirSync(outdir,{recursive:true});fs.writeFileSync(path.join(outdir,'MAXWELL-013.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));if(result.status!=='PASS')process.exitCode=1;
