function run(){
const out=[],say=s=>out.push(s),check=(c,m)=>{if(!c)throw Error(m)};
function req(a,d,v){
 let k=Math.sqrt(a),r=k*Math.tan(k);
 if(k>=Math.PI/2||d*r>=1)return Infinity;
 let q=r/(1-d*r),lo=0,hi=Math.max(q,Math.sqrt(q/v))*2+1;
 for(let i=0;i<100;i++){let x=(lo+hi)/2;if(x*Math.tanh(x*v)<q)lo=x;else hi=x;}
 return v*((lo+hi)/2)**2;
}
function stiffness(segments,n){
 let p=0;
 for(let [len,V] of segments){if(!len)continue;let h=len/n,A=1/h+V*h/3,B=-1/h+V*h/6;
 for(let j=0;j<n;j++){check(p+A>0,"interior pivot");p=A-B*B/(p+A);}}
 return p;
}
for(const a of [.1,.5,1,2]){
 const max=1/(Math.sqrt(a)*Math.tan(Math.sqrt(a)));
 say(`a=${a} maximum gap/w=${max.toFixed(8)}`);
 for(const f of [0,.25,.75,.95]){const d=f*max,b=req(a,d,1),delta=a/(1-a*d);say(`  gap/w=${d.toFixed(8)} B/A=${(b/a).toFixed(8)} delta lower comparator=${(delta/a).toFixed(8)}`);}
}
for(const a of [.1,.5,1])for(const f of [0,.4,.8])for(const v of [.1,1,3]){
 const d=f/(Math.sqrt(a)*Math.tan(Math.sqrt(a))),b=req(a,d,v);
 for(const fac of [.99,1.01]){
  const p=stiffness([[1,-a],[d,0]],1000)+stiffness([[v,b*fac/v]],1000);
  check(fac<1?p<0:p>0,"finite element sign");
 }
}
let seed=307;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
for(let i=0;i<10000;i++){
 const a=.0001+2.4*rand(),r=Math.sqrt(a)*Math.tan(Math.sqrt(a)),d=.95*rand()/r,v=.01+5*rand(),b=req(a,d,v);
 check(Math.abs(Math.sqrt(b/v)*Math.tanh(Math.sqrt(b*v))/(r/(1-d*r))-1)<1e-11,"root");
 check(b>=a/(1-a*d)*(1-1e-12),"delta comparison");
 check(req(a,d,v*2)>=b*(1-1e-12),"positive width");
 check(req(a,d*1.0001,v)>=b*(1-1e-12),"delay");
}
const C=1.054571817e-34/(12*Math.PI),w=1e-9,a=.5,d=.5,v=1,b=req(a,d,v);
say(`one chiral scalar, w=1 ns, a=.5, d/w=.5, v/w=1: negative_J=${(a*C/w).toExponential(8)}, positive_J_min=${(b*C/w).toExponential(8)}, positive/negative=${(b/a).toFixed(8)}`);
say("54 finite-element sign checks and 10000 randomized threshold/monotonicity checks passed.");
return out.join("\n")+"\n";
}
console.log(run().trimEnd());
