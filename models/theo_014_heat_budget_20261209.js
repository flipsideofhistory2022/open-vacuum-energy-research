// Run node models/theo_014_heat_budget_20261209.js
function run(){
 const k=8.617333262145e-5,h=4.135667696e-15,pw=1.602176634e-7,T=300,Th=350,c=1-T/Th,lo=.02,hi=.1;
 const n=(E,t,v=0)=>1/Math.expm1((E-v)/(k*t)),ck=(b,m)=>{if(!b)throw Error(m)};
 function prep(N){const w=(hi-lo)/N/h*pw,rows=Array.from({length:N},(_,i)=>{const E=lo+(i+.5)*(hi-lo)/N;return {E,H:n(E,Th),C:n(E,T)}});return {w,rows,B:rows.reduce((s,{C})=>s+w*C*(1+C)/(k*T),0)}}
 function calc(z,a,b,t,r,d,rec,budget){
  let segments=[],base=0,heat=0;
  for(const {E,H,C} of z.rows){
   const A=n(E,T,a),B=n(E,T,b);
   const vectors=[[0,0,0,0],[A-H,H-A,0,0],[B-H,0,H-B,0]];
   const F=[B-H,H-A,t*(A-C)-(B-C),(1-t)*(A-C)],R=[A-H,t*(B-C)-(A-C),H-B,(1-t)*(B-C)];
   if(!rec)vectors.push(F.map((x,i)=>(1-r)*x+r*R[i]));
   let pts=[];
   for(const j of vectors){
    const P=z.w*(a*j[1]+b*j[2]),Q=-z.w*E*j[0],cold=z.w*((E-a)*j[1]+(E-b)*j[2]+E*j[3]);
    ck(Math.abs(Q-P-cold)<1e-8,"energy");ck(cold/T-Q/Th>=-1e-10,"entropy");
    if(Q>0&&P>0)pts.push({Q,P});
   }
   pts.sort((x,y)=>x.Q-y.Q||y.P-x.P);
   let hull=[{Q:0,P:0}];
   for(const p of pts){if(p.Q<=hull.at(-1).Q||p.P<=hull.at(-1).P)continue;while(hull.length>1){const a=hull.at(-2),b=hull.at(-1);if((b.P-a.P)*(p.Q-b.Q)>(p.P-b.P)*(b.Q-a.Q))break;hull.pop()}hull.push(p)}
   for(let i=1;i<hull.length;i++){const Q=hull[i].Q-hull[i-1].Q,P=hull[i].P-hull[i-1].P;segments.push({Q,P,s:P/Q})}
  }
  segments.sort((a,b)=>b.s-a.s);let last=0;
  for(const q of segments){const f=Math.min(1,Math.max(0,(budget-heat)/q.Q));base+=f*q.P;heat+=f*q.Q;if(f>0)last=q.s;if(f<1)break}
  const sh=d*z.B*b*b,P=base-sh;ck(heat<=budget+1e-8&&P<=c*heat+1e-8,"budget Carnot");
  const lam=heat<budget-1e-8?0:last;
  const dual=lam*budget+segments.reduce((s,x)=>s+Math.max(0,x.P-lam*x.Q),0)-sh;
  ck(Math.abs(dual-P)<1e-7,"knapsack dual");
  return {P,Q:heat,a,b,lam};
 }
 function opt(z,t,r,d,rec,budget){
  const cap=Math.min(.01998,.1*c);let s=cap/28,best=calc(z,0,0,t,r,d,rec,budget);
  function test(a,b){if(a<0||b<0||b>a||a>cap)return;const x=calc(z,a,b,t,r,d,rec,budget);if(x.P>best.P)best=x}
  for(let i=0;i<=28;i++)for(let j=0;j<=i;j++)test(i*s,j*s);
  for(let l=0;l<4;l++){const a=best.a,b=best.b;s/=4;for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)test(a+i*s,b+j*s);for(let i=-4;i<=4;i++)test(a+i*s,0)}
  return best;
 }
 function relaxed(z,budget){
  function at(lam){let P=0,Q=0;for(const {E,H} of z.rows){let a=lam*E,b=c*E;for(let i=0;i<45;i++){let v=(a+b)/2,A=n(E,T,v);if(H-A-(v-lam*E)*A*(1+A)/(k*T)>0)a=v;else b=v}let v=(a+b)/2,j=z.w*(H-n(E,T,v));P+=v*j;Q+=E*j}return {P,Q,upper:P+lam*(budget-Q)}}
  let a=0,b=c;if(at(0).Q<=budget)return at(0);
  for(let i=0;i<45;i++){let l=(a+b)/2;if(at(l).Q>budget)a=l;else b=l}return at((a+b)/2);
 }
 const lines=["350/300 K, 20–100 meV, pW per ideal hot optical channel. Heat cap, not fixed equality.","budget t r d | reciprocal P Q | directional P Q | gain % | relaxed ideal reciprocal upper"];
 const z=prep(120),fine=prep(480);
 for(const budget of [2000,4000,5000,6000,8000]){
  const ub=relaxed(fine,budget);
  for(const [t,r,d] of [[1,0,0],[.9,.1,0],[.9,.1,.25],[.9,.1,1]]){
   const x=opt(z,t,r,d,true,budget),y=opt(z,t,r,d,false,budget);
   const X=calc(fine,x.a,x.b,t,r,d,true,budget),Y=calc(fine,y.a,y.b,t,r,d,false,budget);
   ck(Math.abs(X.P-x.P)<.15&&Math.abs(Y.P-y.P)<.15,"quadrature");
   ck(Y.P>=X.P-.03&&X.P<=ub.upper+.03,"nested and bound");
   lines.push([budget,t,r,d,X.P,X.Q,Y.P,Y.Q,100*(Y.P/X.P-1),ub.upper].map(x=>x.toFixed(6)).join(" "));
  }
 }
 lines.push("PASS 40 coarse bias optimizations and 40 refined quadrature evaluations; per-bin energy, entropy, budget, Carnot, fixed-bias LP dual and relaxed reciprocal checks.");
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
