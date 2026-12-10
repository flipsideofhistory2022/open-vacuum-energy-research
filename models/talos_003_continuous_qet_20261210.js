// TALOS-003: continuous-time lower bounds on selected TALOS-002 controls.
// Standalone Node.js; model inherited from ASTER-021/022 and THEO-024.
function main(){
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), ck=(x,m)=>{if(!x)throw Error(m)};
 function solve(A,b){let n=b.length,L=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=0;j<=i;j++){let x=A[i][j];for(let k=0;k<j;k++)x-=L[i][k]*L[j][k];if(i===j){ck(x>1e-12,"pivot");L[i][j]=Math.sqrt(x)}else L[i][j]=x/L[j][j]}let x=[];for(let i=0;i<n;i++){let q=b[i];for(let j=0;j<i;j++)q-=L[i][j]*x[j];x.push(q/L[i][i])}for(let i=n-1;i>=0;i--){let q=x[i];for(let j=i+1;j<n;j++)q-=L[j][i]*x[j];x[i]=q/L[i][i]}return x}
 function run(N,m,d,L,a,width,steps){
  const w=Array.from({length:N},(_,k)=>Math.hypot(m,2*Math.sin(Math.PI*k/N))),X=w.reduce((s,x)=>s+1/(2*N*x),0),EA=1/(8*X),S=2*X,vmax=(Math.hypot(m,2)-m)/2,start=(d+L-1)/(10*vmax),end=a*d/vmax,root=Math.sqrt(N);
  const u=[new Float64Array(4*N),new Float64Array(4*N)];for(let k=0;k<N;k++){u[0][4*k]=1/(2*Math.sqrt(S)*root);u[1][4*k+2]=1/(2*Math.sqrt(X)*root)}
  ck(Math.abs(dot(u[0],u[0])/2-EA/2)<1e-12&&Math.abs(dot(u[1],u[1])/2-EA)<1e-12,"initial energy");
  function expint(f,x){let q=f*x/2,s=Math.abs(q)<1e-8?1-q*q/6:Math.sin(q)/q;return [x*s*Math.cos(q),x*s*Math.sin(q)]}
  function integ(om,t,until){let s=t-width,x=Math.max(0,Math.min(width,until-s));if(x===0)return [0,0];let A=expint(om,x),B=expint(om+2*Math.PI/width,x),C=expint(om-2*Math.PI/width,x),r=(A[0]-(B[0]+C[0])/2)/width,i=(A[1]-(B[1]+C[1])/2)/width,co=Math.cos(om*s),si=Math.sin(om*s);return [r*co-i*si,r*si+i*co]}
  function colsFor(sites,t){return sites.flatMap(site=>[0,1].map(p=>({site,p,t})))}
  function column(c,until){let v=new Float64Array(4*N);for(let k=0;k<N;k++){let om=w[k],[co,si]=integ(om,c.t,until),ph=2*Math.PI*k*c.site/N,pr=Math.cos(ph)/root,pi=Math.sin(ph)/root,x=c.p?-si:om*co,p=c.p?co:om*si;v[4*k]=x*pr;v[4*k+1]=x*pi;v[4*k+2]=p*pr;v[4*k+3]=p*pi}return v}
  function vec(cs,coef,until){let v=new Float64Array(4*N);for(let j=0;j<cs.length;j++){let b=column(cs[j],until),z=coef[j];for(let k=0;k<v.length;k++)v[k]+=z*b[k]}return v}
  const sites=Array.from({length:L},(_,i)=>d+i);
  const budgets=[0,.01,.1],peak=.5*Math.sqrt(2*EA);let sim=budgets.map(()=>[0,0]),best=budgets.map(()=>[0,0]),records=budgets.map(()=>[null,null]),simRecords=budgets.map(()=>[null,null]),maxLedger=0,count=0;
  function schedule(groups,stagger){
   let cs=groups.flatMap(g=>colsFor(g.sites,g.t)),B=cs.map(c=>column(c,end)),G=B.map(v=>B.map(z=>dot(v,z))),n=cs.length;
   let times=[...new Set(groups.flatMap(g=>Array.from({length:steps+1},(_,i)=>g.t-width+width*i/steps)))].sort((x,y)=>x-y);
   let prefix=times.map(t=>cs.map(c=>column(c,t)));
   for(let kind=0;kind<2;kind++){
    let rr=B.map(v=>dot(v,u[kind])),free=solve(G,rr),cands=[free];
    if(stagger){let n1=groups[0].sites.length*2,A=G.slice(0,n1).map(x=>x.slice(0,n1)),D=G.slice(n1).map(x=>x.slice(n1)),ra=rr.slice(0,n1),rb=rr.slice(n1),first=solve(A,ra);
     for(let f of [0,.5,1]){let aa=first.map(x=>x*f),bb=solve(D,rb.map((x,i)=>x-dot(G[n1+i].slice(0,n1),aa)));cands.push([...aa,...bb])}}
    for(let c of cands){
     let norms=[],ix=0;for(let g of groups){let xx=new Map(),pp=0;for(let j=0;j<g.sites.length;j++){xx.set(g.sites[j],c[ix]);pp+=c[ix+1]**2;ix+=2}let e=pp;for(let [s,x] of xx){e+=(m*m+2)*x*x-2*x*(xx.get(s+1)||0)}norms.push(Math.sqrt(Math.max(0,e)))}
     let overlap=groups.length===2&&Math.abs(groups[0].t-groups[1].t)<width;
     let peakBound=2/width*(overlap?norms.reduce((s,x)=>s+x,0):Math.max(...norms));
     let scalePeak=Math.min(1,peak/Math.max(peakBound,1e-300));
     let ab=prefix.map(bs=>{let v=new Float64Array(4*N);for(let j=0;j<n;j++)for(let k=0;k<v.length;k++)v[k]+=c[j]*bs[j][k];return [dot(v,u[kind]),dot(v,v)/2]});
     let finalA=dot(rr,c),finalB=dot(c,G.map(x=>dot(x,c)))/2;
     for(let bi=0;bi<budgets.length;bi++){
      let J=budgets[bi]*EA,scale=scalePeak;
      for(let [A,B] of ab){if(B>1e-28){let disc=Math.sqrt(A*A+4*B*J),root=A>=0?(A+disc)/(2*B):J>0?2*J/(disc-A):0;scale=Math.min(scale,Math.max(0,root))}else if(A<0)scale=Math.min(scale,J/(-A))}
      if(finalB>0)scale=Math.min(scale,Math.max(0,finalA/(2*finalB)));
      let W=scale*finalA-scale*scale*finalB,minW=Math.min(0,...ab.map(([A,B])=>scale*A-scale*scale*B));
      ck(minW>=-J-1e-10&&scale*peakBound<=peak+1e-10,"sampled cap");
      let v=vec(cs,c,end),E=0;for(let k=0;k<v.length;k++)E+=(u[kind][k]-scale*v[k])**2/2;
      maxLedger=Math.max(maxLedger,Math.abs(E+W-dot(u[kind],u[kind])/2));ck(W<=(kind?EA:EA/2)+1e-9&&W>=-1e-10&&maxLedger<1e-9,"ledger");
      let q=W/EA;if(!stagger&&q>sim[bi][kind]){sim[bi][kind]=q;simRecords[bi][kind]={cs,c,scale,norms,peakBound};}
      if(q>best[bi][kind]){best[bi][kind]=q;records[bi][kind]={stagger,t:groups.map(g=>g.t),scale,minPrefix:minW/EA,peakBound:scale*peakBound/Math.sqrt(2*EA),cs,c,norms,rawPeak:peakBound}}
      count++;
     }
    }
   }
  }
  ck(start+width<=end,"deadline");for(let j=0;j<=8;j++)schedule([{sites,t:start+width+(end-start-width)*j/8}],false);
  for(let rev of [false,true])for(let j=0;j<8;j++){let t=start+width+(end-start-width)*j/8;let aa=sites.slice(0,L/2),bb=sites.slice(L/2);schedule([{sites:rev?bb:aa,t},{sites:rev?aa:bb,t:end}],true)}
  // W'' lower magnitude bound: ||v'||²+(||u||+s sum norm)*||v''||.
  // Smooth drive is C1 at its endpoints; free gaps have constant W.
  function audit(rec,kind,J,sub){
   if(!rec)return null;
   let cs=rec.cs,c=rec.c,s=rec.scale,P=rec.rawPeak??rec.peakBound,U=Math.sqrt(2*(kind?EA:EA/2)),C=rec.norms.reduce((x,y)=>x+y,0),D=C*(2*Math.PI/width**2+2*Math.hypot(m,2)/width);
   let ends=[...new Set(cs.map(z=>z.t))],ts=[...new Set(ends.flatMap(t=>Array.from({length:sub+1},(_,j)=>t-width+width*j/sub)))].sort((x,y)=>x-y);
   const ab=ts.map(t=>{let z=vec(cs,c,t);return [dot(z,u[kind]),dot(z,z)/2]});
   let final=ab[ab.length-1];
   function bound(k){let M=k*k*P*P+(U+k*C)*k*D,vals=ab.map(([A,B])=>k*A-k*k*B),sample=Math.min(0,...vals),lower=sample,guard=k?1e-10*EA:0;
    for(let i=1;i<ts.length;i++){let mid=(ts[i]+ts[i-1])/2;if(!ends.some(t=>mid>t-width&&mid<t))continue;lower=Math.min(lower,Math.min(vals[i-1],vals[i])-M*(ts[i]-ts[i-1])**2/8);}
    return {sample:sample/EA,lower:(lower-guard)/EA,work:(k*final[0]-k*k*final[1])/EA,M:M/EA};}
   let original=bound(s),tol=J===0?1e-6:0,target=-J-tol,lo=0,hi=s;
   if(original.lower>=target)lo=s;else for(let i=0;i<52;i++){let mid=(lo+hi)/2;if(bound(mid).lower>=target)lo=mid;else hi=mid;}
   let repaired=bound(lo);ck(repaired.lower>=target-1e-12,"repaired bound");ck(Math.abs(original.work-(s*final[0]-s*s*final[1])/EA)<1e-12,"ledger");
   return {original,repaired,scaleRatio:lo/s,sub,points:ts.length,budget:J,tolerance:tol,coefficients:c,scale:s,certifiedScale:lo,columns:cs};
  }
  let audits=budgets.map((J,bi)=>[0,1].map(kind=>({budget:J,kind,sim:sim[bi][kind],best:best[bi][kind],simAudit:audit(simRecords[bi][kind],kind,J,512),bestAudit:audit(records[bi][kind],kind,J,512)})));
  return {N,m,d,L,a,width,steps,EA,sim,best,maxLedger,count,audits};
 }
 let cases=[];
 for(let [m,d,L,a,width] of [[.01,16,4,1.25,1],[.01,16,4,1.25,2],[.2,8,8,.75,1]])cases.push(run(256,m,d,L,a,width,24));
 return {status:"PASS",startingCommit:"0dfb93e0629c5f6033d4eea5156170959929be06",runtime:"ECMAScript version unavailable",seeds:[],cases,scope:"analytic interpolation bound in exact arithmetic, numerical evaluation with heuristic guard; zero budget tolerance 1e-6 EA, not exact zero"};
}
if(typeof console!=="undefined")console.log(JSON.stringify(main(),null,2));
