// CODEX-II-012: independent exhaustive deterministic memory policy and restoration audit.
function audit(src,A,Theo){
 const E=[0,1,1,2],sum=x=>x.reduce((s,v)=>s+v,0),H=x=>-sum(x.map(v=>v>0?v*Math.log(v):0)),energy=p=>sum(p.map((v,i)=>v*E[i])),check=(b,m)=>{if(!b)throw Error(m)};
 // Enumerate labeled functions, then quotient by relabeling.
 const partitions=new Map();for(let k=0;k<256;k++){let a=Array.from({length:4},(_,i)=>(k>>(2*i))&3),seen=[],b=a.map(v=>{if(!seen.includes(v))seen.push(v);return seen.indexOf(v)});partitions.set(b.join(","),b)}const ps=[...partitions.values()].sort((a,b)=>a.join("").localeCompare(b.join("")));
 function perm(a){return a.length===0?[[]]:a.flatMap((v,i)=>perm(a.filter((_,j)=>i!==j)).map(b=>[v,...b]))}const perms=perm([0,1,2,3]);
 function policy(p,l,x){let joint=[];for(let m=0;m<=Math.max(...l);m++){let a=p.map((v,i)=>l[i]===m?v:0),best=Infinity,b;for(let perm of perms){let v=perm.map(i=>a[i]),e=energy(v);if(e<best){best=e;b=v}}joint.push(b)}
 let marginal=E.map((_,i)=>sum(joint.map(v=>v[i]))),record=joint.map(sum),ein=energy(p),ef=energy(marginal),w=ein-ef,hm=H(record),hb=H(marginal),hj=H(joint.flat()),hc=0,mi=0;for(let m=0;m<joint.length;m++)for(let j=0;j<4;j++){let z=joint[m][j];if(z>0){hc-=z*Math.log(z/marginal[j]);mi+=z*Math.log(z/(record[m]*marginal[j]))}}
 let reset=-ef+hb/x,net=w-hm/x,cond=w-hc/x,full=net-reset,fullcond=cond-reset,F=ein-H(p)/x;
 check(Math.abs(hj-H(p))<1e-12&&Math.abs(fullcond-F)<1e-12&&Math.abs(full-F+mi/x)<1e-12&&hc>=-1e-12&&mi>=-1e-12,"ledger");return {labels:l,w,hm,hc,mi,ef,reset,net,full,fullcond}}
 function policies(p,x){return ps.map(l=>policy(p,l,x))}
 const maxima={archive:0,theo:0,fullCycle:0},rows=[];let improved=0,changed=0,unresolved=0;
 check(ps.length===15&&perms.length===24,"enumeration");
 for(let c of src.cases)for(let x of [.5,1,2,4]){
 let p=c.fine.pop, q=policies(p,x), qc=policies(c.coarse.pop,x),old=A.cases.find(v=>v.case===c.label&&v.x===x),t=Theo.rows.find(v=>v.case===c.label&&v.x===x);
 const best=q.reduce((a,b)=>b.net>a.net+1e-12?b:a),bc=qc.reduce((a,b)=>b.net>a.net+1e-12?b:a),blind=q[0],full=q.at(-1),e=energy(p),s=H(p),h=H([p[0],p[1]+p[2],p[3]]);
 const vals=[e,blind.net,full.net,best.net,best.full,best.fullcond,best.mi,best.hm],oldv=[old.energy,old.blind,old.full_readout,old.best,old.full_cycle_best,old.full_cycle_conditional,old.mutual,old.record_entropy];
 maxima.archive=Math.max(maxima.archive,...vals.map((v,i)=>Math.abs(v-oldv[i])));check(best.labels.join()===old.labels.join(),"optimal partition");
 // Explicit entropy of pure BR, count-dephased BR, and reset endpoint.
 let prep=2-((2-e)-s/x),coherent=2-((2-e)-s/x),dephased=(2-h/x)-((2-e)-s/x),flag=e-(s-h)/x,bl=e-s/x;
 const tv=[e,s,h,bl,flag,dephased,coherent,prep,bl-prep,flag-prep,dephased-prep,coherent-prep],to=[t.e,t.s,t.h,t.blind,t.flag,t.dephased,t.coherent,t.prep,t.cycleBlind,t.cycleFlag,t.cycleDephased,t.cycleCoherent];
 maxima.theo=Math.max(maxima.theo,...tv.map((v,i)=>Math.abs(v-to[i])));maxima.fullCycle=Math.max(maxima.fullCycle,coherent-prep,...q.map(v=>v.fullcond-prep));
 let gain=best.net-blind.net,gridChange=Math.max(...q.map((v,i)=>Math.abs(v.net-qc[i].net))),ranked=q.slice().sort((a,b)=>b.net-a.net),margin=ranked[0].net-ranked[1].net,stable=best.labels.join()===bc.labels.join(),resolved=margin>2*gridChange+1e-12;
 if(gain>1e-10)improved++;if(!stable)changed++;if(gain>1e-10&&!resolved)unresolved++;
 rows.push({case:c.label,x,e,s,h,best,blind:blind.net,full:full.net,coherent,source_restoration:prep,net_coherent_cycle:coherent-prep,net_blind_cycle:bl-prep,gain,gridChange,policy_margin:margin,coarse_best:bc.labels,stable,margin_exceeds_twice_observed_grid_shift:resolved});
 }
 check(improved===A.improved&&maxima.archive<1e-10&&maxima.theo<1e-10&&maxima.fullCycle<1e-12,"verification "+JSON.stringify(maxima));
 return {status:"PASS_SCOPED",cases:rows.length,partitions:ps.length,policy_count:rows.length*ps.length,coarse_policy_count:rows.length*ps.length,improved,changed,unresolved,maxima,rows};
}
const fs=require('fs');console.log(JSON.stringify(audit(...process.argv.slice(2).map(p=>JSON.parse(fs.readFileSync(p,'utf8')))),null,2));
