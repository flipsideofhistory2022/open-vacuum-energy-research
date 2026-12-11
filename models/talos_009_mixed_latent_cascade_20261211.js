// TALOS-009: exact vertex optimizer for mixed latent-heat cascade layouts.
function main(){
 const ck=(b,m)=>{if(!b)throw Error(m)};
 function solve(Th,Tc,h,g,dmax,S,Q,r){
  let types=[{N:0,d:0,q:0,top:0}],b=Tc+h/2;
  for(let N=1;N<=Math.min(100,Math.ceil((Th-Tc-h+g)/g));N++){let d=Math.min(dmax,(Th-Tc-h-(N-1)*g)/N);if(d>0){let top=b+N*d+(N-1)*g;types.push({N,d,q:top/N+r,top});}}
  // idle material included; all feasible pure types or intersections of heat budget with a two-type edge.
  let best={work:0,heat:0,alloc:[]},pure=best,evals=0;
  function record(parts,isPure){
   let work=0,heat=0,used=0,cold=0;
   for(let [v,s] of parts){if(s<0)throw Error("negative allocation");work+=v.d*s;heat+=v.q*s;if(v.N){used+=s;cold+=s*(b/v.N+(v.N-1)*g/v.N+r);}}
   let tol=1e-8*Math.max(1,Q,S,heat);
   ck(used<=S+tol&&heat<=Q+tol&&Math.abs(heat-work-cold)<=tol&&work<=heat*(1-Tc/Th)+tol,"ledger");
   let z={work,heat,used,cold,entropy:cold/Tc-heat/Th,alloc:parts.filter(([v,s])=>v.N&&s>1e-10).map(([v,s])=>({N:v.N,s,d:v.d,heat:s*v.q,work:s*v.d}))};
   if(work>best.work)best=z;if(isPure&&work>pure.work)pure=z;evals++;
  }
  for(let v of types.slice(1)){let s=Math.min(S,Q/v.q);record([[v,s]],true);}
  for(let i=0;i<types.length;i++)for(let j=i+1;j<types.length;j++){let a=types[i],b=types[j];if(a.q===b.q)continue;let f=(Q/S-b.q)/(a.q-b.q);if(f>=0&&f<=1)record([[a,S*f],[b,S*(1-f)]],false);}
  return {best,pure,types,evals};
 }
 const cases=[];for(let r of [0,30,100])for(let Q of [0,120000,130000,150000,170000,180000,200000,250000,500000])cases.push({r,Q,...solve(373.15,333.15,2.5,3.5,12,1000,Q,r)});
 let seed=9009;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
 let checks=0,gridChecks=0,maxGap=0,maxResidual=0,improved=0;
 for(let i=0;i<1000;i++){let Tc=250+150*rnd(),Th=Tc+10+60*rnd(),h=.5+3*rnd(),g=h+1+4*rnd(),dmax=1+20*rnd(),S=10+1000*rnd(),Q=S*(500*rnd()),r=50*rnd(),z=solve(Th,Tc,h,g,dmax,S,Q,r);ck(z.best.work+1e-8>=z.pure.work,"pure dominance");if(z.best.work>z.pure.work+1e-8)improved++;maxResidual=Math.max(maxResidual,Math.abs(z.best.heat-z.best.work-(z.best.cold||0)));
  // Compare against feasible random mixtures including smaller field spans, independently scaled to both budgets.
  for(let j=0;j<100;j++){let a=z.types.slice(1);if(!a.length)continue;let weights=a.map(()=>rnd()),sum=weights.reduce((s,x)=>s+x,0),w=0,q=0;for(let k=0;k<a.length;k++){let f=weights[k]/sum,d=a[k].d*rnd(),v=d+(Tc+h/2+(a[k].N-1)*g)/a[k].N+r;w+=f*d;q+=f*v;}let W=w*Math.min(S,Q/q);maxGap=Math.max(maxGap,W-z.best.work);ck(W<=z.best.work+1e-7,"mixture upper bound");gridChecks++;}
  checks++;
 }
 return {status:"PASS",startingCommit:"5a3e27eaf49eacbf97d51790c71c243b12dd4c0d",runtime:"ECMAScript isolate; version unavailable",cases,checks,gridChecks,improved,maxGap,maxResidual,seed:9009};
}
if(typeof console!=="undefined")console.log(JSON.stringify(main(),null,2));
