// ASTER-021 dependency-free Node.js
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function calc(N,m,d,L){
  const w=Array.from({length:N},(_,k)=>Math.hypot(m,2*Math.sin(Math.PI*k/N))),X=w.reduce((s,x)=>s+1/(2*N*x),0),S=2*X,EA=1/(8*X),vmax=(Math.hypot(m,2)-m)/2;
  const cache=new Map(),cs=Array.from({length:d+L},(_,r)=>w.map((_,k)=>Math.cos(2*Math.PI*k*r/N)/N));
  function kern(t){if(cache.has(t))return cache.get(t);let co=w.map(x=>Math.cos(x*t)),si=w.map(x=>Math.sin(x*t)),out=cs.map(z=>{let a=0,b=0,c=0,f=0,p=0;for(let k=0;k<N;k++){a+=z[k]*w[k]**2*co[k];b+=z[k]*w[k]*si[k];c+=z[k]*co[k];f+=z[k]*w[k]*co[k]/(2*Math.sqrt(S));p-=z[k]*si[k]/(2*Math.sqrt(S));}return [a,b,c,f,p]});cache.set(t,out);return out;}
  function opt(t1,t2,reverse=false,verify=false){
   let cols=Array.from({length:2*L},(_,i)=>{let j=i%L;return {site:d+j,p:i>=L,t:(j<L/2)!==reverse?t1:t2}});
   let G=cols.map(a=>cols.map(b=>{let z=kern(a.t-b.t)[Math.abs(a.site-b.site)];return a.p?(b.p?z[2]:-z[1]):(b.p?z[1]:z[0]);}));
   let r=cols.map(a=>kern(a.t)[a.site][a.p?4:3]),k=cols.map(a=>kern(a.t)[a.site][a.p?2:1]/(2*Math.sqrt(X)));
   // Cholesky solve and residual checks.
   let n=G.length,A=Array.from({length:n},()=>Array(n).fill(0));
   for(let i=0;i<n;i++)for(let j=0;j<=i;j++){ck(Math.abs(G[i][j]-G[j][i])<1e-12,"symmetry");let v=G[i][j];for(let l=0;l<j;l++)v-=A[i][l]*A[j][l];if(i===j){ck(v>1e-10,"rank");A[i][j]=Math.sqrt(v);}else A[i][j]=v/A[j][j];}
   function project(r){let x=[];for(let i=0;i<n;i++)x.push((r[i]-dot(A[i].slice(0,i),x))/A[i][i]);for(let i=n-1;i>=0;i--){let y=x[i];for(let j=i+1;j<n;j++)y-=A[j][i]*x[j];x[i]=y/A[i][i];}ck(G.every((row,i)=>Math.abs(dot(row,x)-r[i])<1e-9),"linear solve");return {x,W:dot(x,r)/2};}
   let q=project(r),b=project(k);ck(q.W>=-1e-12&&q.W<=EA/2+1e-10&&b.W>=-1e-12&&b.W<=EA+1e-10,"global bound");
   // split signed extraction at event times including cross term from earlier shifts.
   let parts=[0,0];for(let i=0;i<n;i++){let a=cols[i];let stage=a.t===t1?0:1;parts[stage]+=q.x[i]*r[i];for(let j=0;j<n;j++){if(cols[j].t===a.t)parts[stage]-=.5*q.x[i]*G[i][j]*q.x[j];else if(cols[j].t<a.t)parts[stage]-=q.x[i]*G[i][j]*q.x[j];}}
   ck(Math.abs(parts[0]+parts[1]-q.W)<1e-10,"stroke ledger");
   if(verify){ // independent Fourier energy norm of final conditional mean and known-kick vector.
    for(let [kind,z,initial] of [["measurement",q,.125/S],["kick",b,EA]]){
     let E=0;for(let j=0;j<N;j++){let om=w[j],xr=kind==="measurement"?1/(2*om*Math.sqrt(S)):0,xi=0,pr=kind==="kick"?1/(2*Math.sqrt(X)):0,pi=0;
      for(let i=0;i<n;i++){let a=cols[i],phase=2*Math.PI*j*a.site/N,co=Math.cos(om*a.t),si=Math.sin(om*a.t),dx=-z.x[i]*(a.p?-si/om:co),dp=-z.x[i]*(a.p?co:om*si);xr+=dx*Math.cos(phase);xi+=dx*Math.sin(phase);pr+=dp*Math.cos(phase);pi+=dp*Math.sin(phase);}
      E+=(om**2*(xr*xr+xi*xi)+pr*pr+pi*pi)/(2*N);
     }ck(Math.abs(E+z.W-initial)<1e-10,"independent spectral ledger "+kind);
    }
   }
   return {W:q.W/EA,kick:b.W/EA,parts:parts.map(x=>x/EA)};
  }
  let result=[];
  for(let a of [.5,.75,1.25]){
   let end=a*d/vmax,start=(d+L-1)/(10*vmax);if(start>end)continue;
   let best=null;for(let j=0;j<=16;j++){let t=start+(end-start)*j/16,z=opt(t,t);if(!best||z.W>best.W)best={...z,t};}
   let seq=null;for(let reverse of [false,true])for(let j=0;j<=8;j++){let t=start+(end-start)*j/8,z=opt(t,end,reverse);if(!seq||z.W>seq.W)seq={...z,t,reverse};}
   let check=opt(seq.t,end,seq.reverse,true);ck(Math.abs(check.W-seq.W)<1e-12,"recheck");
   ck(seq.W+1e-12>=opt(end,end).W,"nested deadline");
   result.push({a,best,seq,end});
  }return result;
 }
 let lines=["ASTER-021: same measurement, same receiver sites, one position/momentum displacement per site; normalized time t*vmax/d; illustrative classical message speed 10*vmax.","m d L deadline | best simultaneous W/EA | best staggered W/EA | ratio | kick W/EA at staggered | first stroke/EA | second stroke/EA | first time/deadline | reverse order"];
 let n=0,err=0,wins=0,loss=0,negative=0;
 for(let m of [.01,.2,1])for(let d of [4,8,16])for(let L of [4,8,16]){
  let a=calc(256,m,d,L),b=calc(512,m,d,L);for(let i=0;i<b.length;i++){let x=a[i],y=b[i],e=Math.max(Math.abs(x.best.W-y.best.W),Math.abs(x.seq.W-y.seq.W));err=Math.max(err,e);ck(e<.0002,"ring convergence");n++;wins+=y.seq.W>y.best.W+1e-9;loss+=y.seq.W<y.best.W-1e-9;negative+=y.seq.parts.some(x=>x< -1e-10);if(m===.01||d===8&&L===8)lines.push([m,d,L,y.a,y.best.W,y.seq.W,y.seq.W/y.best.W,y.seq.kick,...y.seq.parts,y.seq.t/y.end,y.seq.reverse?1:0].map(x=>x.toExponential(8)).join(" "));}
 }
 lines.push("PASS "+n+" paired schedule comparisons; staggered wins "+wins+", losses "+loss+", remaining ties "+(n-wins-loss)+"; negative stroke in selected staggered schedules "+negative+"; max absolute ring difference "+err.toExponential(8)+".");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
