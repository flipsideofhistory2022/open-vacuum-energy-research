// Reproduce: node models/theo_iv_001_receiver_correlation_20261211.js
function run(data){
 const H=p=>-p.reduce((s,v)=>s+(v>0?v*Math.log(v):0),0),near=(a,b)=>Math.abs(a-b)<1e-10;
 const check=(v,m)=>{if(!v)throw Error(m)};
 function calc(p,x){check(p.every(v=>v>=-1e-12)&&near(p.reduce((a,b)=>a+b,0),1),"probability");
 const e=p[1]+p[2]+2*p[3],s=H(p),h=H([p[0],p[1]+p[2],p[3]]),blind=e-s/x,flag=e-(s-h)/x,dephased=e+(s-h)/x,coherent=e+s/x,prep=e+s/x;
 check(h<=s+1e-10&&blind<=flag+1e-10&&flag<=coherent+1e-10&&dephased<=coherent+1e-10,"ordering");
 check(near(dephased-flag,2*(s-h)/x)&&near(coherent-blind,2*s/x)&&near(coherent-dephased,h/x)&&near(coherent-prep,0),"ledger");
 return {e,s,h,blind,flag,dephased,coherent,prep,cycleBlind:blind-prep,cycleFlag:flag-prep,cycleDephased:dephased-prep,cycleCoherent:coherent-prep};}
 const rows=data.cases.flatMap(c=>[.5,1,2,4].map(x=>({case:c.label,x,...calc(c.fine.pop,x)})));
 const controls=[[1,0,0,0],[0,0,0,1],[.5,0,0,.5],[0,.5,.5,0],[.25,.25,.25,.25]].map(p=>({p,...calc(p,2)}));
 check(near(controls[0].coherent,0)&&near(controls[1].coherent,2),"pure controls");
 check(near(controls[2].flag,1)&&near(controls[2].dephased,1),"pair flags");
 check(near(controls[3].h,0)&&near(controls[3].dephased,controls[3].coherent)&&near(controls[3].flag,controls[3].blind),"degeneracy");
 return {status:"PASS",units:"energy in E, entropy in nats",rows,controls};
}
console.log(JSON.stringify(run(JSON.parse(require('fs').readFileSync('results/talos_008_temporal_receiver_20261210.json','utf8'))),null,2));
