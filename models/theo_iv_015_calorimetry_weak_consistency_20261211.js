// Replay node models/theo_iv_015_calorimetry_weak_consistency_20261211.js mag.txt cp.txt
function run(ms,cs){
 const parse=s=>s.trim().split(/\r?\n/).map(l=>l.trim().split(/\s+/).map(Number)),M=parse(ms),C=parse(cs),T=M[0].slice(1),B=M.slice(1).map(x=>x[0]),rho=6980,mu=4*Math.PI*1e-7,N=.14,ck=(x,m)=>{if(!x)throw Error(m)};
 ck(JSON.stringify(T)===JSON.stringify(C[0].slice(1))&&JSON.stringify(B)===JSON.stringify(C.slice(1).map(x=>x[0]))&&B.length===21&&T.length===11,"schema");
 const v=M.slice(1).map(x=>x.slice(1)),cp=C.slice(1).map(x=>x.slice(1)),lo=0,hi=B.length-1;
 ck(v.every(x=>x.length===T.length&&x.every(Number.isFinite))&&cp.every(x=>x.length===T.length&&x.every(y=>Number.isFinite(y)&&y>0)),"finite data");
 const F=T.map((t,k)=>B.slice(1).reduce((s,b,i)=>s+(b-B[i])*(v[i][k]+v[i+1][k])/(2*rho),0));
 const cells=[T.indexOf(275),T.indexOf(280),T.indexOf(286)];
 function evaluate(k,n){
  let A=0,D=0;const h1=T[k]-T[k-1],h2=T[k+1]-T[k],target=(F[k+1]-F[k])/h2-(F[k]-F[k-1])/h1;
  for(let j=k-1;j<=k;j++){const h=T[j+1]-T[j];for(let l=0;l<n;l++){let u=(l+.5)/n,t=T[j]+u*h,w=j===k-1?u:1-u;let dc=(1-u)*(cp[hi][j]-cp[lo][j])+u*(cp[hi][j+1]-cp[lo][j+1]);A+=w*dc/t*h/n;let corr=i=>{let f=i===lo?0:hi-1,mt=(v[i][j+1]-v[i][j])/h,mb=((1-u)*(v[f+1][j]-v[f][j])+u*(v[f+1][j+1]-v[f+1-1][j+1]))/(B[f+1]-B[f]);ck(1+mu*N*mb>0,"stable");return t*mu*N*mt*mt/(rho*(1+mu*N*mb))};D+=w*(corr(hi)-corr(lo))/t*h/n;}}
  const r0=A-target,r1=A+D-target,norm=2/h1+2/h2;
  return {T:T[k],target,raw:A,converted:A+D,correction:D,residualIntrinsic:r0,residualRelabel:r1,minNodePotentialCorrectionIntrinsic:Math.abs(r0)/norm,minNodePotentialCorrectionRelabel:Math.abs(r1)/norm};
 }
 let rows=cells.map(k=>evaluate(k,4096)),coarse=cells.map(k=>evaluate(k,2048));let maxDiff=Math.max(...rows.flatMap((r,i)=>["raw","correction"].map(p=>Math.abs(r[p]-coarse[i][p]))));ck(maxDiff<1e-5,"quadrature");
 // Analytic controls for integrated second derivative and sharp node bound.
 for(let k of cells){let x=T[k-1],y=T[k],z=T[k+1],h1=y-x,h2=z-y;let p=t=>.003*t*t+2*t-5;let jump=(p(z)-p(y))/h2-(p(y)-p(x))/h1;ck(Math.abs(jump-.003*(h1+h2))<1e-10,"quadratic control");let maxErr=.2;let correction=(-maxErr-maxErr)/h2-(maxErr-(-maxErr))/h1;ck(Math.abs(Math.abs(correction)-maxErr*(2/h1+2/h2))<1e-12,"sharp correction control");}
 const rms=key=>Math.sqrt(rows.reduce((s,r)=>s+r[key]**2,0)/rows.length);
 return {rows,coarse,maxDiff,rmsRaw:rms("residualIntrinsic"),rmsRelabel:rms("residualRelabel"),analyticControls:6,status:"PASS"};
}
const fs=require("node:fs");console.log(JSON.stringify(run(fs.readFileSync(process.argv[2],"utf8"),fs.readFileSync(process.argv[3],"utf8")),null,2));
