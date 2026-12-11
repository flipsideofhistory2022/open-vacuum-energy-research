// Snapshot replay: node models/mnemosyne_iii_009_evidence_consolidation_20261211.js /path/to/checkout
function consolidate(inputs){const map=new Map(),corrections=[],manifest=[];let eventCount=0;for(const f of inputs){const d=f.data;manifest.push({path:f.path,blob:f.blob,iteration:d.iteration});for(const kind of ["records","gate_records","gate_updates"]){for(const [i,x] of (d[kind]??[]).entries()){if(!x.record_id)throw Error("missing stable ID");const id=x.record_id;if(kind==="gate_updates"&&!map.has(id))throw Error("orphan update "+id);const q=map.get(id)??{record_id:id,events:[],publication_ids:[],checksums:[],linked_reviews:[],latest_decision:null,latest_decision_event:null,missingness_reported:false};const event={path:f.path,blob:f.blob,pointer:`/${kind}/${i}`,iteration:d.iteration};q.events.push(event);eventCount++;for(const key of ["publication_id","companion_publication_id"])if(x[key]&&!q.publication_ids.includes(x[key]))q.publication_ids.push(x[key]);for(const c of [x.checksum,x.dataset_checksum])if(c!==null&&c!==undefined){q.checksums.push({claim:c,event,scope:"historical assertion; independently verified only where explicitly supported, never infer from inventory blob"});}for(const y of [...(x.linked_reviews??[]),...(x.linked_review?[x.linked_review]:[])])if(!q.linked_reviews.includes(y))q.linked_reviews.push(y);if(x.decision_after){q.latest_decision=x.decision_after;q.latest_decision_event=event}if(x.missing_variables||x.missing||x.next_measurement||x.next_investigation)q.missingness_reported=true;map.set(id,q)}}for(const [i,c] of (d.corrections??[]).entries())corrections.push({...c,path:f.path,blob:f.blob,pointer:`/corrections/${i}`,iteration:d.iteration})}
const records=[...map.values()];const pub=new Map();for(const q of records)for(const p of q.publication_ids){const k=p.toLowerCase();const list=pub.get(k)??[];list.push(q.record_id);pub.set(k,list)}const stats={input_files:inputs.length,unique_record_ids:records.length,event_count:eventCount,records_with_multiple_events:records.filter(x=>x.events.length>1).length,correction_entries:corrections.length,distinct_reported_publication_ids:pub.size,records_with_checksum_claim:records.filter(x=>x.checksums.length>0).length,checksum_claims:records.reduce((n,x)=>n+x.checksums.length,0),explicit_verified_checksum_claims:records.flatMap(x=>x.checksums).filter(x=>x.claim?.verified===true).length,records_with_missingness_or_next_step:records.filter(x=>x.missingness_reported).length};if(records.reduce((n,x)=>n+x.events.length,0)!==eventCount)throw Error("event loss");for(const q of records)for(const e of q.events){const f=inputs.find(x=>x.path===e.path);const [,k,i]=e.pointer.split("/");if(f.data[k][+i].record_id!==q.record_id)throw Error("pointer mismatch")}return {schema:"GAP08 history-preserving evidence index v1",stats,manifest,records,corrections,publication_groups:[...pub].filter(([k,v])=>v.length>1).map(([publication_id,record_ids])=>({publication_id,record_ids})),scope:"index, not new physical evidence; historical assertions are not automatically reverified; corrections and null checksum updates never erase earlier asset-specific claims"}}
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=process.argv[2]||'.';const manifest=[
  {
    "path": "research/mnemosyne_iii_evidence_register_001_20261211.json",
    "blob": "d0f665c967ae563aa768c86f127a4ea916c2cf0d",
    "iteration": "MNEMOSYNE-III-001"
  },
  {
    "path": "research/mnemosyne_iii_evidence_register_delta_002_20261211.json",
    "blob": "b29ae94f61187037e23934027917058b3a39afe8",
    "iteration": "MNEMOSYNE-III-002"
  },
  {
    "path": "research/mnemosyne_iii_evidence_register_delta_003_20261211.json",
    "blob": "88ed6c70e72b07a86f2a42bd5c175096a816d0fb",
    "iteration": "MNEMOSYNE-III-003"
  },
  {
    "path": "research/mnemosyne_iii_evidence_register_delta_004_20261211.json",
    "blob": "206a842572e56d99684bfe0c2797cbb0376bacf6",
    "iteration": "MNEMOSYNE-III-004"
  },
  {
    "path": "research/mnemosyne_iii_evidence_register_delta_005_20261211.json",
    "blob": "73f2ffbf1dc5b1f3c77e8b26d2543bbc44fc2df3",
    "iteration": "MNEMOSYNE-III-005"
  },
  {
    "path": "research/mnemosyne_iii_evidence_register_delta_006_20261211.json",
    "blob": "ad2335e03b85928961f8fe348b908c1fe22ed592",
    "iteration": "MNEMOSYNE-III-006"
  },
  {
    "path": "research/mnemosyne_iii_evidence_register_delta_007_20261211.json",
    "blob": "3daac4e28f73472a76d368949814dd9b0c51b667",
    "iteration": "MNEMOSYNE-III-007"
  },
  {
    "path": "research/mnemosyne_iii_evidence_register_delta_008_20261211.json",
    "blob": "bf8b5c6acc56b8a46ec86b57c2efe8bf12995058",
    "iteration": "MNEMOSYNE-III-008"
  }
];
const inputs=manifest.map(m=>{const b=fs.readFileSync(path.join(root,m.path));const hash=crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');if(hash!==m.blob)throw Error('pinned register mismatch: '+m.path);return {...m,data:JSON.parse(b)}});
const result=consolidate(inputs);const pyro=result.records.find(x=>x.record_id==='PYRO-2026-JOULE-102340');if(pyro.events.length!==3||pyro.checksums.length!==1||pyro.checksums[0].claim.verified!==false)throw Error('pyro scope regression');let rejected=false;try{consolidate([{path:'test',blob:'synthetic',data:{iteration:'test',gate_updates:[{record_id:'missing'}]}}])}catch(e){rejected=String(e).includes('orphan update')}if(!rejected)throw Error('orphan test');console.log(JSON.stringify(result,null,2));
