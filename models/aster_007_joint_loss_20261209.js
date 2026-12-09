// ASTER-007: Node.js; no dependencies.
function main(){
 const kb=8.617333262145e-5,h=4.135667696e-15,pw=1.602176634e-7,Tc=300,lo=.02,hi=.1;
 const n=(E,T,v=0)=>1/Math.expm1((E-v)/(kb*T));
 const ck=(x,m)=>{if(!x)throw Error(m)};
 function prep(T,N){const w=(hi-lo)/N/h,rows=Array.from({length:N},(_,i)=>{let E=lo+(i+.5)*(hi-lo)/N;return [E,n(E,T),n(E,Tc)]});return {T,N,w,rows,B:rows.reduce((s,x)=>s+x[2]*(1+x[2])*w/(kb*Tc),0)}}
 function calc(z,a,b,t,r,d,rec=false,test=false){
  let P=0,Q=[0,0,0,0],J=[0,0,0,0],S=0,gross=0,chosen=0;
  for(const [E,H,C] of z.rows){
   const A=n(E,Tc,a),B=n(E,Tc,b),U=a*(H-A),V=b*(H-B);
   const F=U+b*(t*(A-C)-(B-C)),R=V+a*(t*(B-C)-(A-C)),M=(1-r)*F+r*R;
   const v=[0,U,V,rec?-Infinity:M];let i=0;for(let k=1;k<4;k++)if(v[k]>v[i])i=k;
   P+=z.w*v[i];chosen+=i===3;
   if(test){
    const f=[B-H,H-A,t*(A-C)-(B-C),(1-t)*(A-C)],g=[A-H,t*(B-C)-(A-C),H-B,(1-t)*(B-C)];
    const j=i===0?[0,0,0,0]:i===1?[A-H,H-A,0,0]:i===2?[B-H,0,H-B,0]:f.map((x,k)=>(1-r)*x+r*g[k]);
    const mu=[0,a,b,0],T=[z.T,Tc,Tc,Tc];
    ck(F>=R-1e-12,"ordered direction");
    if(r===.5||t===0)ck(M<=Math.max(0,U,V)+1e-12,"reciprocal or complete loss bound");
    ck(Math.abs(v[i]-a*j[1]-b*j[2])<1e-12,"work");
    for(let k=0;k<4;k++){J[k]+=z.w*j[k];Q[k]+=z.w*(E-mu[k])*j[k];S+=z.w*(E-mu[k])*j[k]/T[k];}
    gross+=z.w*(H+A+B+C);
   }
  }
  const sh=d*z.B*b*b;P-=sh;Q[2]+=sh;S+=sh/Tc;
  if(test){const sc=gross*hi;ck(Math.abs(J.reduce((x,y)=>x+y))<1e-11*gross,"photon");ck(Math.abs(Q.reduce((x,y)=>x+y)+P)<1e-11*sc,"energy");ck(S>=-1e-11*sc/Tc,"entropy");ck(P<=-Q[0]*(1-Tc/z.T)+1e-11*sc,"Carnot");ck(Q[3]>=-1e-11*sc,"loss")}
  return {P,a,b,Q:-Q[0],L:Q[3],chosen:chosen/z.N};
 }
 function opt(z,t,r,d,rec=false,seed=[]){
  let cap=Math.min(lo*.999,hi*(1-Tc/z.T)),s=cap/32,best=calc(z,0,0,t,r,d,rec);
  function tryV(a,b){if(b<0||a<b||a>cap)return;let q=calc(z,a,b,t,r,d,rec);if(q.P>best.P)best=q;}
  for(const q of seed)tryV(q.a,q.b);
  for(let i=0;i<=32;i++)for(let j=0;j<=i;j++)tryV(i*s,j*s);
  // explicit inactive receiver boundary
  let l=0,u=cap;for(let i=0;i<55;i++){let a=(2*l+u)/3,b=(l+2*u)/3;if(calc(z,a,0,t,r,d,rec).P<calc(z,b,0,t,r,d,rec).P)l=a;else u=b;}tryV((l+u)/2,0);
  for(let k=0;k<5;k++){let a=best.a,b=best.b;s/=5;for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++)tryV(a+i*s,b+j*s);}
  return calc(z,best.a,best.b,t,r,d,rec,true)
 }
 function relaxed(z){let P=0;for(let [E,H] of z.rows){let l=0,u=E*(1-Tc/z.T);for(let k=0;k<50;k++){let v=(l+u)/2,A=n(E,Tc,v);if(H-A-v*A*(1+A)/(kb*Tc)>0)l=v;else u=v;}let v=(l+u)/2;P+=z.w*v*(H-n(E,Tc,v));}return P}
 const z=prep(350,400),zz=prep(350,1600),bound=relaxed(zz)*pw;
 const lines=["ASTER-007: 350/300 K; 20–100 meV; one hot optical channel; powers pW.","t r d | net directional | matched reciprocal | gain % | hot heat | loss heat | cascade band fraction | ideal relaxed bound"];
 const fmt=x=>x.toFixed(6);
 let cases=0;
 for(const d of [0,.25,1]){
   let ref=opt(z,0,0,d,true),ref2=calc(zz,ref.a,ref.b,0,0,d,true,true);
   for(const t of [.5,.75,.9,1])for(const r of [0,.05,.1,.2,.5]){
     let q=opt(z,t,r,d,false,[ref]),q2=calc(zz,q.a,q.b,t,r,d,false,true);
     ck(Math.abs(q2.P-q.P)<5e-5*Math.max(q.P,1),"quadrature");
     ck(q2.P>=ref2.P*(1-1e-5),"bypass");
     if(r===.5)ck(Math.abs(q2.P-ref2.P)<1e-7*ref2.P,"reciprocal limit");
     lines.push([t,r,d,q2.P*pw,ref2.P*pw,100*(q2.P/ref2.P-1),q2.Q*pw,q2.L*pw,q2.chosen,bound].map(fmt).join(" "));cases++;
   }
 }
 let count=0;
 for(const T of [300,301,350,400]){let z=prep(T,60);for(const a of [0,.001,.005,.015])for(const f of [0,.5,1])for(const t of [0,.5,1])for(const r of [0,.1,.5])for(const d of [0,1]){let q=calc(z,a,a*f,t,r,d,false,true);if(T===300&&a===0)ck(q.P===0&&q.Q===0&&q.L===0,"equilibrium");count++;}}
 lines.push(`PASS ${count} fixed-bias cases; ${cases} optimized comparisons; conservation, entropy, Carnot, ordering, reciprocal limit, convergence, equilibrium.`);
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
