// MAXWELL-009: fail-closed run manifest and fixed case inventory gate.
// Pure validation reused by the self-test; no new physics claims.
function caseId(row,keys){function norm(v){if(typeof v==="number"){if(!Number.isFinite(v))throw Error("nonfinite case key");return Number(v.toPrecision(12));}if(Array.isArray(v))return v.map(norm);if(typeof v==="string"||typeof v==="boolean")return v;throw Error("missing/invalid case key");}return JSON.stringify(keys.map(k=>norm(row[k])));}
function validate(spec,outputs,hashes,inputs){
const records=[];function finite(x){if(typeof x==="number")return Number.isFinite(x);if(Array.isArray(x))return x.every(finite);if(x&&typeof x==="object")return Object.values(x).every(finite);return true;}
for(const e of spec.experiments){let faults=[],observed=[],o=outputs[e.id];if(!o||typeof o!=="object"||Array.isArray(o)){faults.push("missing_or_invalid_output");}else{
if(o.experiment!==e.id)faults.push("wrong_experiment");
if(o.status!=="PASS")faults.push("benchmark_not_PASS");
if(!finite(o))faults.push("nonfinite_value");
const declared=typeof o.source_sha256==="string"?{[e.driver]:o.source_sha256}:o.source_sha256;
if(!declared||JSON.stringify(Object.keys(declared).sort())!==JSON.stringify(e.sources.slice().sort()))faults.push("source_set_mismatch");
for(const s of e.sources)if(!/^[a-f0-9]{64}$/.test(hashes[s]||"")||declared?.[s]!==hashes[s])faults.push("source_hash_mismatch:"+s);
if(e.input&&(inputs[e.input.path]!==e.input.git_blob||o.source_blob!==e.input.git_blob))faults.push("input_blob_mismatch");
for(const g of e.groups){let arr=o[g.key];if(!Array.isArray(arr)){faults.push("missing_group:"+g.key);continue;}try{let found=arr.map(row=>caseId(row,g.keys)).sort();if(new Set(found).size!==found.length)faults.push("duplicate_case:"+g.key);if(JSON.stringify(found)!==JSON.stringify(g.expected_ids))faults.push("case_inventory_mismatch:"+g.key);observed.push({group:g.key,count:found.length,case_ids:found});}catch(err){faults.push("invalid_case_key:"+g.key);}}
}records.push({id:e.id,status:faults.length?"FAIL":"PASS",faults,groups:observed});}
return {status:records.every(r=>r.status==="PASS")?"PASS":"FAIL",experiment_count:records.length,case_count:records.reduce((s,r)=>s+r.groups.reduce((a,g)=>a+g.count,0),0),records};}
function selftest(spec,outputs,hashes,inputs){const clone=x=>JSON.parse(JSON.stringify(x)),tests=[];const base=validate(spec,outputs,hashes,inputs);if(base.status!=="PASS")throw Error("baseline failed "+JSON.stringify(base.records.filter(r=>r.status!=="PASS")));
const fixtures=[
["missing_output",o=>delete o["MAXWELL-001"],"missing_or_invalid_output"],
["wrong_experiment",o=>o["MAXWELL-002"].experiment="MAXWELL-001","wrong_experiment"],
["failed_status",o=>o["MAXWELL-003"].status="FAIL","benchmark_not_PASS"],
["duplicate_case",o=>o["MAXWELL-004"].cases[1]=o["MAXWELL-004"].cases[0],"duplicate_case:cases"],
["wrong_case",o=>o["MAXWELL-005"].cases[0].wa=999,"case_inventory_mismatch:cases"],
["wrong_source",o=>o["MAXWELL-006"].source_sha256="0".repeat(64),"source_hash_mismatch:benchmark006.py"],
["nonfinite",o=>o["MAXWELL-007"].cases[0].fine.probability=Infinity,"nonfinite_value"],
["wrong_input",o=>o["MAXWELL-008"].source_blob="0".repeat(40),"input_blob_mismatch"],
["missing_source",o=>delete o["MAXWELL-002"].source_sha256["ctmc.py"],"source_set_mismatch"],
["missing_group",o=>delete o["MAXWELL-003"].marked_runs,"missing_group:marked_runs"]
];for(const [name,mutate,expected] of fixtures){let o=clone(outputs);mutate(o);let result=validate(spec,o,hashes,inputs);let pass=result.status==="FAIL"&&result.records.some(r=>r.faults.includes(expected));if(!pass)throw Error("mutation accepted "+name);tests.push({name,expected,detected:pass});}return {status:"PASS",baseline_experiments:base.experiment_count,baseline_cases:base.case_count,negative_controls:tests};}
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path'),cp=require('node:child_process');
const sha=(bytes)=>crypto.createHash('sha256').update(bytes).digest('hex');
const blob=(bytes)=>crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
const root=process.cwd(),outdir=process.argv[2]||'lab-output';
fs.mkdirSync(outdir,{recursive:true});
const specPath='OVER-LAB/config/acceptance-v1.json',specBytes=fs.readFileSync(specPath),spec=JSON.parse(specBytes);
const outputs={},hashes={},inputs={},result_hashes={},parse_errors={};
for(const e of spec.experiments){
  for(const s of e.sources){try{hashes[s]=sha(fs.readFileSync(path.join(root,'OVER-LAB/models',s)));}catch(err){hashes[s]=null;}}
  if(e.input){try{inputs[e.input.path]=blob(fs.readFileSync(e.input.path));}catch(err){inputs[e.input.path]=null;}}
  try{const bytes=fs.readFileSync(path.join(outdir,e.id+'.json'));result_hashes[e.id]=sha(bytes);outputs[e.id]=JSON.parse(bytes);}catch(err){parse_errors[e.id]=String(err);}
}
const v=validate(spec,outputs,hashes,inputs),metadata_faults=[];
const commit=cp.execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
const run=process.env.GITHUB_RUN_ID||null,attempt=process.env.GITHUB_RUN_ATTEMPT||null;
function read(name){try{return fs.readFileSync(path.join(outdir,name),'utf8').trim();}catch(err){return null;}}
if(commit!==process.env.GITHUB_SHA||read('commit.txt')!==commit)metadata_faults.push('commit_mismatch');
if(!run||read('run-id.txt')!==run||!attempt)metadata_faults.push('run_metadata_mismatch');
let tests=null;try{tests=selftest(spec,outputs,hashes,inputs);}catch(err){metadata_faults.push('selftest_or_baseline_failed:'+String(err));}
const manifest={schema:1,experiment:'MAXWELL-009',status:v.status==='PASS'&&metadata_faults.length===0?'PASS':'FAIL',commit,run,attempt,node:process.version,config_sha256:sha(specBytes),validator_sha256:sha(fs.readFileSync(__filename)),source_sha256:hashes,input_git_blobs:inputs,result_sha256:result_hashes,parse_errors,metadata_faults,validation:v,selftest:tests,case_status_scope:'Inventory and enclosing benchmark PASS only; no independent per-case scientific verification.'};
fs.writeFileSync(path.join(outdir,'MAXWELL-009.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({experiment:manifest.experiment,status:manifest.status,commit,run,attempt,experiment_count:v.experiment_count,case_count:v.case_count,negative_controls:tests?.negative_controls.length??0,config_sha256:manifest.config_sha256,validator_sha256:manifest.validator_sha256,metadata_faults,parse_errors},null,2));
if(manifest.status!=='PASS')process.exitCode=1;
