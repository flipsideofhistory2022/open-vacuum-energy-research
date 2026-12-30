function analyze(){
 const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
 const norm=a=>Math.sqrt(dot(a,a));const scale=(a,s)=>a.map(x=>x*s);const minus=(a,b)=>a.map((x,i)=>x-b[i]);
 const tensor=(a,b)=>a.flatMap(x=>b.map(y=>x*y));const v=(a)=>[Math.cos(a),Math.sin(a)];
 const h=p=>p===0||p===1?0:-p*Math.log(p)-(1-p)*Math.log1p(-p);
 let checks=0,maxResidual=0;function eq(a,b,tol=4e-9){const d=Math.abs(a-b);if(d>tol*Math.max(1,Math.abs(a),Math.abs(b)))throw Error("mismatch "+a+" "+b);maxResidual=Math.max(maxResidual,d);checks++}function ok(b){if(!b)throw Error("failed "+checks);checks++}
 function extend(vectors){
  const out=[];for(const u of [...vectors,...Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j?1:0))]){
   let r=u;for(const w of out)r=minus(r,scale(w,dot(r,w)));const n=norm(r);if(n>1e-10)out.push(scale(r,1/n));if(out.length===4)break
  }return out
 }
 let cases=[];let samples=0;
 for(const c of [0,.2,.5,.8,.95,.99,1])for(const eps of [0,1e-6,.001,.01,.05,.1,.25,.5]){
  const theta=Math.acos(c),delta=Math.asin(Math.sqrt(eps)),thetaPrime=Math.max(0,theta-2*delta),cp=Math.cos(thetaPrime);
  const s=c===0?0:c===1?1:clamp(c/cp),alpha=Math.acos(s);
  const p0=v(theta/2),p1=v(-theta/2),f0=v(thetaPrime/2),f1=v(-thetaPrime/2),r0=v(alpha/2),r1=v(-alpha/2);
  const i0=tensor(p0,[1,0]),i1=tensor(p1,[1,0]),o0=tensor(f0,r0),o1=tensor(f1,r1);
  eq(dot(i0,i1),c);eq(dot(o0,o1),c);eq(dot(f0,f1),cp);eq(dot(r0,r1),s);
  const fids=[dot(p0,f0)**2,dot(p1,f1)**2];ok(fids.every(x=>x>=1-eps-1e-12));
  const A=extend([i0,i1]),B=extend([o0,o1]);ok(A.length===4&&B.length===4);
  const U=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>B.reduce((sum,b,k)=>sum+b[i]*A[k][j],0)));
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)eq(dot(U[i],U[j]),i===j?1:0);
  for(const [input,output] of [[i0,o0],[i1,o1]])for(let i=0;i<4;i++)eq(dot(U[i],input),output[i]);
  const D=Math.sqrt(Math.max(0,1-s*s)),e=(1-D)/2, I=Math.log(2)-h(e), chi=h((1+s)/2), inputChi=h((1+c)/2);
  const tagChi=h((1+cp)/2), redundant=tagChi+chi-inputChi, conditionalRecord=inputChi-tagChi; ok(redundant>=-1e-12);ok(conditionalRecord>=-1e-12);eq(conditionalRecord+redundant,chi);ok(I<=chi+1e-12);ok(chi<=inputChi+1e-12);ok(D<=Math.sqrt(1-c*c)+1e-12);
  if(eps===0&&c>0)eq(D,0,2e-8);
  if(c===0)eq(D,1);if(c===1)eq(D,0);
  // Real-plane perturbation check for output tags with individual angular movement <= delta.
  for(let a=0;a<=20;a++)for(let b=0;b<=20;b++){
   const z0=theta/2-delta+2*delta*a/20,z1=-theta/2-delta+2*delta*b/20;
   const ov=Math.abs(dot(v(z0),v(z1)));ok(ov<=cp+2e-12);samples++;
  }
  cases.push({c,eps,thetaPrime,tagOverlap:cp,recordOverlap:s,recordTraceDistance:D,success:1-e,tagFidelity:fids[0],helstromReadoutInformation_nats:I,recordHolevo_nats:chi,initialPathTagCorrelation_nats:inputChi,remainingPathTagCorrelation_nats:tagChi,tagRecordMutualInformation_nats:redundant,conditionalPathRecordGivenTag_nats:conditionalRecord});
 }
 return {cases,checks,maxResidual,realPlanePerturbationPairs:samples,notes:"all coordinates dimensionless, work ceilings multiply nats by k_B T; unitary tests real pure product output only"};
}
console.log(JSON.stringify(analyze(),null,2));
