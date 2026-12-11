// MAXWELL-008: exact deterministic memory partition and battery-reset ledger.
// No external dependencies. Source pinned by Git blob SHA.
function run(src){
const E=[0,1,1,2], sum=a=>a.reduce((s,x)=>s+x,0), H=p=>sum(p.map(x=>x>0?-x*Math.log(x):0)), chk=(v,m)=>{if(!v)throw Error(m)};
function partitions(n){let out=[];function rec(a){if(a.length===n){out.push(a);return;}for(let k=0;k<=Math.max(-1,...a)+1;k++)rec([...a,k]);}rec([0]);return out}
const ps=partitions(4);chk(ps.length===15,"partitions");
function policy(p,labels,x){let m=Array(Math.max(...labels)+1).fill(0),b=[0,0,0,0], joint=[];for(let j=0;j<m.length;j++){let group=p.map((v,i)=>labels[i]===j?v:0).sort((a,b)=>b-a);m[j]=sum(group);for(let k=0;k<4;k++)b[k]+=group[k];joint.push(...group);}
let ein=sum(p.map((v,i)=>v*E[i])),ef=sum(b.map((v,i)=>v*E[i])),work=ein-ef,hm=H(m),hb=H(b),hp=H(p),hc=hp-hb,mutual=hm-hc;
let net=work-hm/x,conditional=work-hc/x,reset=-ef+hb/x,full=net-reset,fullcond=conditional-reset;
chk(Math.abs(H(joint)-hp)<1e-12&&hc>=-1e-12&&mutual>=-1e-12,"entropy");chk(Math.abs(full-(ein-hp/x-mutual/x))<1e-12&&Math.abs(fullcond-(ein-hp/x))<1e-12,"cycle");return {labels,work,record_entropy:hm,residual_energy:ef,residual_entropy:hb,conditional_record_entropy:hc,mutual_information:mutual,net_independent_erase:net,net_conditional_erase:conditional,ground_reset_cost:reset,net_full_independent:full,net_full_conditional:fullcond};}
let cases=[];for(let c of src.cases){let p=c.fine.pop;for(let x of [.5,1,2,4]){let q=ps.map(l=>policy(p,l,x));let blind=q[0],full=q[q.length-1];let best=q.reduce((a,b)=>b.net_independent_erase>a.net_independent_erase+1e-12?b:a);chk(Math.abs(blind.work-c.fine.ergotropy)<1e-12,"blind");chk(best.net_independent_erase>=blind.net_independent_erase-1e-12,"best");chk(Math.abs(full.work-c.fine.energy)<1e-12,"full");cases.push({case:c.label,x,energy:c.fine.energy,blind:blind.net_independent_erase,full_readout:full.net_independent_erase,best:best.net_independent_erase,labels:best.labels,full_cycle_best:best.net_full_independent,full_cycle_conditional:best.net_full_conditional,mutual:best.mutual_information,record_entropy:best.record_entropy});}}
return {status:"PASS",case_count:cases.length,policy_count:cases.length*ps.length,improved:cases.filter(c=>c.best>c.blind+1e-10).length,cases};
}
const fs=require('node:fs'),crypto=require('node:crypto');
const bytes=fs.readFileSync(process.argv[2]||'results/talos_008_temporal_receiver_20261210.json');
const blob=crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
if(blob!=='48a2524169382730800c8d6b4baef84f9b004201')throw Error('Input blob mismatch');
console.log(JSON.stringify({experiment:'MAXWELL-008',source_blob:blob,node:process.version,source_sha256:crypto.createHash('sha256').update(fs.readFileSync(__filename)).digest('hex'),...run(JSON.parse(bytes))},null,2));
