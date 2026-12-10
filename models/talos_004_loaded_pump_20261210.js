// TALOS-004: finite resonant pump, competing zero-temperature output and loss channels.
function main(){
 const ck=(b,m)=>{if(!b)throw Error(m)};
 function sim(N,ks,ki,kp,g,dt,T){
  const blocks=[],map=new Map();let dim=0;
  for(let a=0;a<=N;a++)for(let b=0;b<=N;b++){let n=Math.min(a,b)+1,z={a,b,n,off:dim};dim+=n*n;blocks.push(z);map.set(a+','+b,z)}
  const transitions=[],diag=[],obs=[[],[],[]],idx=(z,p,q)=>z.off+p*z.n+q;
  function term(to,from,k){if(k)transitions.push([to,from,k])}
  for(let z of blocks){let {a,b,n}=z;const h=p=>p>0&&p<n?g*Math.sqrt(p*(a-p+1)*(b-p+1))/Math.sqrt(Math.max(1,N)):0;
   for(let p=0;p<n;p++){let j=idx(z,p,p);diag.push(j);obs[0].push([j,p]);obs[1].push([j,a-p]);obs[2].push([j,b-p]);}
   for(let p=0;p<n;p++)for(let q=0;q<n;q++){let j=idx(z,p,q);
    term(j,j,-.5*(kp*(p+q)+ks*(2*a-p-q)+ki*(2*b-p-q)));
    if(p+1<n)term(j,idx(z,p+1,q),h(p+1));if(p>0)term(j,idx(z,p-1,q),-h(p));
    if(q+1<n)term(j,idx(z,p,q+1),h(q+1));if(q>0)term(j,idx(z,p,q-1),-h(q));
    if(a>0&&p<a&&q<a)term(idx(map.get((a-1)+','+b),p,q),j,ks*Math.sqrt((a-p)*(a-q)));
    if(b>0&&p<b&&q<b)term(idx(map.get(a+','+(b-1)),p,q),j,ki*Math.sqrt((b-p)*(b-q)));
    if(p>0&&q>0)term(idx(map.get((a-1)+','+(b-1)),p-1,q-1),j,kp*Math.sqrt(p*q));
   }
  }
  for(let k=0;k<3;k++)for(let [i,v] of obs[k])term(dim+k,i,[kp,ks,ki][k]*v);
  let y=new Float64Array(dim+3);y[idx(map.get(N+','+N),N,N)]=1;
  let a=new Float64Array(y.length),b=new Float64Array(y.length),c=new Float64Array(y.length),d=new Float64Array(y.length),tmp=new Float64Array(y.length);
  function rhs(x,o){o.fill(0);for(let [i,j,k] of transitions)o[i]+=k*x[j]}
  function shift(x,k){for(let j=0;j<y.length;j++)tmp[j]=y[j]+k*x[j]}
  let err=0,minDiag=1,maxSym=0,minMinor=0,rows=[],last=[0,0,0],steps=Math.round(T/dt);
  function snap(t){let tr=diag.reduce((s,j)=>s+y[j],0),occ=obs.map(o=>o.reduce((s,[j,v])=>s+y[j]*v,0)),counts=Array.from(y.slice(dim)),[p,s,i]=occ,[lp,ls,li]=counts,stored=2*p+s+i,out=ls+li,loss=2*lp;
   err=Math.max(err,Math.abs(tr-1),Math.abs(p+s+lp+ls-N),Math.abs(p+i+lp+li-N),Math.abs(stored+out+loss-2*N));
   for(let j of diag)minDiag=Math.min(minDiag,y[j]);
   for(let z of blocks)for(let p=0;p<z.n;p++)for(let q=0;q<p;q++){let x=y[idx(z,p,q)],v=y[idx(z,q,p)];maxSym=Math.max(maxSym,Math.abs(x-v));minMinor=Math.min(minMinor,y[idx(z,p,p)]*y[idx(z,q,q)]-x*x);}
   for(let k=0;k<3;k++)ck(counts[k]>=last[k]-1e-10,"cumulative monotonicity");last=counts;
   ck(err<1e-8&&minDiag>-1e-9&&maxSym<1e-10&&minMinor>-1e-8,"ledger or density minor "+JSON.stringify({N,ks,ki,kp,g,dt,t,err,minDiag,maxSym,minMinor}));
   if(N===0)ck(out+loss+stored===0,"vacuum");
   if(g===0)ck(Math.abs(p-N*Math.exp(-kp*t))<1e-8&&out<1e-10,"uncoupled analytic");
   if(N===1&&ks+ki+kp===0)ck(Math.abs(s-Math.sin(g*t)**2)<1e-8,"closed analytic");
   rows.push({t,stored,out,loss,occ,counts,flux:ks*s+ki*i});
  }
  for(let k=0;k<=steps;k++){if(k%Math.round(1/dt)===0||k===steps)snap(k*dt);if(k===steps)break;
   rhs(y,a);shift(a,dt/2);rhs(tmp,b);shift(b,dt/2);rhs(tmp,c);shift(c,dt);rhs(tmp,d);for(let j=0;j<y.length;j++)y[j]+=dt*(a[j]+2*b[j]+2*c[j]+d[j])/6;
  }
  return {N,ks,ki,kp,g,dt,T,dim,err,minDiag,maxSym,minMinor,rows};
 }
 let cases=[],maxDiff=0,maxLedger=0;
 const configs=[];for(let N of [1,2,4])for(let kp of [0,.1])for(let k of [.25,1,4,8])configs.push([N,k,k,kp,1]);
 for(let N of [1,4])for(let k of [1,4])configs.push([N,.5*k,1.5*k,.1,1]);
 configs.push([0,1,1,.1,1],[1,0,0,0,1],[4,1,1,.1,0]);
 for(let cfg of configs){let coarse=sim(...cfg,.005,8),fine=sim(...cfg,.0025,8),delta=0;for(let j=0;j<fine.rows.length;j++)for(let key of ["stored","out","loss","flux"])delta=Math.max(delta,Math.abs(coarse.rows[j][key]-fine.rows[j][key]));ck(delta<1e-4,"paired refinement");maxDiff=Math.max(maxDiff,delta);maxLedger=Math.max(maxLedger,coarse.err,fine.err);cases.push({fine,delta});}
 return {status:"PASS",startingCommit:"33d1b14fb84496dcd16f5061e2efcb485a320d4a",runtime:"ECMAScript isolate, version unavailable",units:"energy hbar*omega_s; omega_i=omega_s; omega_p=2omega_s; time tau=g_reference*sqrt(max(1,N))*t; rates per tau",cases,maxDiff,maxLedger};
}
if(typeof console!=="undefined")console.log(JSON.stringify(main(),null,2));
