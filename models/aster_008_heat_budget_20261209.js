// ASTER-008: Node.js; no dependencies.
function main(){
 const kb=8.617333262145e-5,h=4.135667696e-15,pw=1.602176634e-7,Tc=300,Th=350,c=1-Tc/Th,lo=.02,hi=.1,cap=hi*c;
 const n=(E,T,v=0)=>1/Math.expm1((E-v)/(kb*T));
 const ck=(x,m)=>{if(!x)throw Error(m)};
 function prep(N,T=Th){let w=(hi-lo)/N/h*pw,rows=Array.from({length:N},(_,i)=>{let E=lo+(i+.5)*(hi-lo)/N;return [E,n(E,T),n(E,Tc)]});return {rows,w,B:rows.reduce((s,x)=>s+x[2]*(1+x[2])*w/(kb*Tc),0),T};}
 function routes(z,a,b,t,r,rec){
  return z.rows.map(([E,H,C])=>{let A=n(E,Tc,a),B=n(E,Tc,b);
   let f=[B-H,H-A,t*(A-C)-(B-C),(1-t)*(A-C)],g=[A-H,t*(B-C)-(A-C),H-B,(1-t)*(B-C)];
   let js=[[0,0,0,0],[A-H,H-A,0,0],[B-H,0,H-B,0]];
   if(!rec)js.push(f.map((x,k)=>(1-r)*x+r*g[k]));
   return js.map(j=>{let p=z.w*(a*j[1]+b*j[2]),q=-z.w*E*j[0],heat=z.w*((E-a)*j[1]+(E-b)*j[2]+E*j[3]);
    ck(Math.abs(q-p-heat)<1e-8,"energy");ck(q*(1-Tc/z.T)-p>=-1e-8,"entropy");return [p,q];});
  });
 }
 function choose(rows,l){let P=0,Q=0;for(let row of rows){let best=row[0];for(let j=1;j<row.length;j++)if(row[j][0]-l*row[j][1]>best[0]-l*best[1])best=row[j];P+=best[0];Q+=best[1];}return {P,Q};}
 function fixed(z,a,b,t,r,d,rec,B){
  let rows=routes(z,a,b,t,r,rec),sh=d*z.B*b*b,L=choose(rows,0);
  if(L.Q<=B)return {P:L.P-sh,Q:L.Q,a,b,dual:L.P-sh};
  let low=0,high=1,H=choose(rows,high);
  ck(H.Q<=B,"lambda bracket");
  for(let k=0;k<27;k++){let m=(low+high)/2,X=choose(rows,m);if(X.Q>B){low=m;L=X;}else{high=m;H=X;}}
  let f=(B-H.Q)/(L.Q-H.Q),P=f*L.P+(1-f)*H.P-sh,dual=H.P-sh+high*(B-H.Q);
  ck(f>=-1e-10&&f<=1+1e-10,"mix");ck(dual-P<1e-3&&dual>=P-1e-7,"duality");
  ck(P<=c*B+1e-7,"Carnot mix");
  return {P,Q:B,a,b,dual};
 }
 function opt(z,t,r,d,rec,B,seed=[]){
  let best=fixed(z,0,0,t,r,d,rec,B),s=cap/20;
  function trial(a,b){if(b<0||a<b||a>cap)return;let q=fixed(z,a,b,t,r,d,rec,B);if(q.P>best.P)best=q;}
  for(let q of seed)trial(q.a,q.b);
  for(let i=0;i<=20;i++)for(let j=0;j<=i;j++)trial(i*s,j*s);
  for(let k=0;k<4;k++){let a=best.a,b=best.b;s/=4;for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)trial(a+i*s,b+j*s);}
  return best;
 }
 function relaxed(z,B){ // dual upper bound, unconstrained per-frequency bias
  function support(l){let P=0,Q=0;for(let [E,H] of z.rows){let a=l*E,b=c*E;
    for(let k=0;k<36;k++){let v=(a+b)/2,A=n(E,Tc,v);if(H-A-(v-l*E)*A*(1+A)/(kb*Tc)>0)a=v;else b=v;}
    let v=(a+b)/2,j=z.w*(H-n(E,Tc,v));P+=v*j;Q+=E*j;}
   return {P,Q,U:P+l*(B-Q)};
  }
  let x=support(0);if(x.Q<=B)return x.U;
  let a=0,b=c;for(let k=0;k<32;k++){let l=(a+b)/2;if(support(l).Q>B)a=l;else b=l;}return support((a+b)/2).U;
 }
 const z=prep(180),zz=prep(720),lines=["ASTER-008: 350/300 K, 20–100 meV; heat cap and power pW per available hot spectral channel.","Qcap | t r d | reciprocal feasible | directional feasible | gain% | Qactual dir | relaxed reciprocal upper (ideal) | dir excess vs upper"];
 const fmt=x=>x.toFixed(5);
 for(let B of [1000,3000,5000,6500,9000]){
  const upper=relaxed(zz,B);ck(Math.abs(upper-relaxed(z,B))<.05,"bound convergence");
  for(let [t,r,d] of [[1,0,0],[.9,.1,.25],[.9,.1,0]]){
   const a=opt(z,t,r,d,true,B),b=opt(z,t,r,d,false,B,[a]);
   const A=fixed(zz,a.a,a.b,t,r,d,true,B),C=fixed(zz,b.a,b.b,t,r,d,false,B);
   const C0=fixed(zz,a.a,a.b,t,r,d,false,B);let D=C.P>=C0.P?C:C0;
   ck(A.P<=upper+1e-5,"upper");ck(D.P>=A.P-1e-6,"nested");
   ck(Math.abs(A.P-a.P)<.15&&Math.abs(C.P-b.P)<.15,"feasible convergence");
   lines.push([B,t,r,d,A.P,D.P,100*(D.P/A.P-1),D.Q,upper,D.P-upper].map(fmt).join(" "));
  }
 }
 const eq=prep(50,300);for(let rec of [false,true]){let q=fixed(eq,0,0,.9,.1,.25,rec,1000);ck(q.P===0&&q.Q===0,"equilibrium");}
 lines.push("PASS: 15 budget/configuration comparisons, two resolutions; per-route energy and entropy, constrained duality, relaxed bound, nesting and equilibrium.");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
