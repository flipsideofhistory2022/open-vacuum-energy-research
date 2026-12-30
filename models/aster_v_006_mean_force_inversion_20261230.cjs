// ASTER-MF-INVERT-01; actual V8 execution of this run() body, no external dependencies.
function run(){
  let checks=0,maxError=0, cases=0, inverted=0,maxRatio=0; const tol=2e-10;
  function ok(x,label){checks++;if(!x)throw Error(label)}
  function eq(a,b,label){let err=Math.abs(a-b);maxError=Math.max(maxError,err);ok(err<=tol*(1+Math.max(Math.abs(a),Math.abs(b))),label+" "+a+" "+b)}
  function kl(p,q){return p.reduce((s,x,i)=>s+(x===0?0:x*Math.log(x/q[i])),0)}
  function mean(p,h){return p.reduce((s,x,i)=>s+x*h[i],0)}
  function caseAt(e,d,J,u=1,l=0){
    const H=[0,e,d,e+d-J], off=[0,e,d,e+d-l*J];
    let logs=H.map(x=>-x), mx=Math.max(...logs), w=logs.map(x=>Math.exp(x-mx)), Z=w.reduce((a,b)=>a+b), p=w.map(x=>x/Z);
    const swap=[p[1],p[0],p[3],p[2]], q=p.map((x,i)=>(1-u)*x+u*swap[i]);
    let a=p[1]+p[3], m=2*a-1,x=p[1]-p[0],y=p[3]-p[2], bare=u*e*m;
    let dec=(1-l)*J*p[3], pulse=mean(p,off)-mean(q,off), rec=-(1-l)*J*q[3], net=pulse-dec-rec;
    let deficit=u*((J-e)*y-e*x), Dfull=kl(swap,p), marginal=m*Math.log(a/(1-a));
    let c0=[p[0]/(1-a),p[2]/(1-a)], c1=[p[1]/a,p[3]/a];
    let conditional=a*kl(c1,c0)+(1-a)*kl(c0,c1);
    const threshold=e+Math.log1p(Math.exp(d)*(-Math.expm1(-e)));
    eq(m,x+y,"polarization");eq(pulse,u*(e*m-l*J*y),"during flip");
    eq(dec+rec,(1-l)*J*u*y,"quench pair");
    eq(net,-deficit,"net");eq(mean(q,H)-mean(p,H),deficit,"energy closure");
    eq(Dfull,marginal+conditional,"chain");eq(deficit,u*Dfull,"unitary entropy");
    ok(Dfull>=-tol&&marginal>=-tol&&conditional>=-tol,"nonnegative ledgers");
    if(Math.abs(J-threshold)>1e-8)ok((m>0)===(J>threshold),"threshold");
    if(u>0&&m>1e-9){let switching=J*u*y, ratio=bare/switching;ok(J>e&&y>0&&switching>bare,"cost");ok(ratio<e/J+tol,"ceiling");}
    return {e,d,J,u,l,p,a,m,threshold,bare,dec,pulse,rec,net,deficit,Dfull,marginal,conditional,fullFlipRatio:m>0?e*m/(J*y):null}
  }
  const examples=[caseAt(1,1,0),caseAt(1,1,1+Math.log1p(Math.exp(1)*(-Math.expm1(-1)))),caseAt(1,1,3),caseAt(1,1,5),caseAt(.1,.1,1),caseAt(8,1,12),caseAt(1,1,3,0),caseAt(1,1,3,.4,.6)];
  for(let e of [.03,.1,.3,1,3,8])for(let d of [.05,.3,1,3,8])for(let J of [0,.1,.5,1,2,4,8,12,18]){
    let r=caseAt(e,d,J);cases++;if(r.m>1e-9){inverted++;maxRatio=Math.max(maxRatio,r.fullFlipRatio)}
    for(let [u,l] of [[0,0],[.2,.35],[.5,1],[1,.8]]){let s=caseAt(e,d,J,u,l);eq(s.net,u*r.net,"path independence");}
  }
  // Matched bare reduced population but opposite gross/closed-work verdict.
  let s=examples[2];let preparedLocalWork=s.e*s.m;ok(preparedLocalWork>0&&s.net<0,"positive bare control vs equilibrium");
  return {checks,cases,inverted,maxRatio,maxError,tol,examples,matchedDetachedPrepared:{population:s.a,bareErgotropy:preparedLocalWork,preparationRestorationRequired:true}};
}
if (typeof module !== 'undefined') { module.exports={run}; if(require.main===module) console.log(JSON.stringify(run(),null,2)); }
