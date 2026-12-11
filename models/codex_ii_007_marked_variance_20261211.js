// CODEX-II-007: marked jump Poisson variance, bounded endpoint correction, fixed 64-path repeat.
function audit(old){
 const kb=8.617333262145e-5,g=.12,T=20000,N=64, n=t=>1/Math.expm1(g/(kb*t)),alpha=(n(600)-n(300))/(n(900)-n(300));
 const l=1/(1+Math.exp(-.06/(kb*300))), edges=[[0,1,l,1-l],[1,2,alpha*n(900),alpha*(1+n(900))],[1,2,(1-alpha)*n(300),(1-alpha)*(1+n(300))],[2,0,.1,.1]];
 const Q=Array.from({length:3},()=>[0,0,0]),jumps=Array.from({length:3},()=>[]);
 for(let i=0;i<4;i++){const [a,b,f,r]=edges[i];for(const [x,y,k,s] of [[a,b,f,1],[b,a,r,-1]]){Q[x][y]+=k;Q[x][x]-=k;const d=[0,0,0];if(i===3)d[0]=s;if(i===1)d[1]=s*g;if(i===2)d[2]=s*g;jumps[x].push({to:y,k,d})}}
 const p=[1,Math.exp(.06/(kb*300)),1],norm=p.reduce((s,x)=>s+x,0);for(let i=0;i<3;i++)p[i]/=norm;
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),assert=(b,m)=>{if(!b)throw Error(m)};
 assert(Math.max(...[0,1,2].map(j=>Math.abs(dot(p,Q.map(x=>x[j])))))<1e-14,"stationary");
 const b=jumps.map(j=>[0,1,2].map(k=>j.reduce((s,e)=>s+e.k*e.d[k],0))),mu=[0,1,2].map(k=>dot(p,b.map(x=>x[k])));
 // Qh=mu-b, h[0]=0. Solve 2x2 explicitly.
 const h=[0,1,2].map(k=>{const a=Q[1][1],b1=Q[1][2],c=Q[2][1],d=Q[2][2],u=mu[k]-b[1][k],v=mu[k]-b[2][k],det=a*d-b1*c;return [0,(u*d-b1*v)/det,(a*v-u*c)/det]});
 let res=0;for(let k=0;k<3;k++)for(let i=0;i<3;i++)res=Math.max(res,Math.abs(dot(Q[i],h[k])-mu[k]+b[i][k]));
 assert(res<1e-12,"Poisson equation");
 const cov=Array.from({length:3},(_,a)=>Array.from({length:3},(_,b)=>jumps.reduce((s,js,i)=>s+p[i]*js.reduce((t,e)=>t+e.k*(e.d[a]+h[a][e.to]-h[a][i])*(e.d[b]+h[b][e.to]-h[b][i]),0),0)));
 const bounds=(t,m)=>cov.map((row,i)=>{const sd=Math.sqrt(t*row[i]),range=Math.max(...h[i])-Math.min(...h[i]);return {asymptotic:sd/t/Math.sqrt(m),lower:Math.max(0,sd-range)/t/Math.sqrt(m),upper:(sd+range)/t/Math.sqrt(m)}});
 function rng(i){let z=(0xdec0de07+i)>>>0;function mix(){z=(z+0x9e3779b9)>>>0;let x=z;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return (x^(x>>>15))>>>0}let a=mix(),b=mix(),c=mix(),d=mix();const rot=(x,k)=>(x<<k)|(x>>>(32-k));return ()=>{const out=Math.imul(rot(Math.imul(b,5),7),9)>>>0,t=b<<9;c^=a;d^=b;b^=c;a^=d;c^=t;d=rot(d,11);return (out+.5)/4294967296}}
 const vals=[];let events=0,maxEnergy=0;
 for(let i=0;i<N;i++){const U=rng(i);let u=U(),state=u<p[0]?0:u<p[0]+p[1]?1:2,initial=state,t=0,y=[0,0,0],left=0;
 while(true){const rate=-Q[state][state];t-=Math.log(U())/rate;if(t>T)break;let x=U()*rate,es=jumps[state],e=es[es.length-1];for(const f of es){if(x<f.k){e=f;break}x-=f.k}
 if(state===0&&e.to===1)left++;if(state===1&&e.to===0)left--;for(let k=0;k<3;k++)y[k]+=e.d[k];state=e.to;events++}
 const E=[0,-.06,.06];maxEnergy=Math.max(maxEnergy,Math.abs(-.06*left+y[1]+y[2]-.06*y[0]-E[state]+E[initial]));vals.push(y.map(x=>x/T))}
 assert(maxEnergy<1e-8,"path energy");
 const mean=mu.map((_,k)=>vals.reduce((s,v)=>s+v[k],0)/N),se=mu.map((_,k)=>Math.sqrt(vals.reduce((s,v)=>s+(v[k]-mean[k])**2,0)/(N-1)/N)),ref=bounds(T,N);
 const repeat=mu.map((x,i)=>({target:x,mean:mean[i],sample_se:se[i],reference:ref[i],sample_z:Math.abs(mean[i]-x)/se[i],reference_z:Math.abs(mean[i]-x)/ref[i].asymptotic,variance_ratio:(se[i]/ref[i].asymptotic)**2}));
 const previous=old.runs.map(run=>({duration:run.duration,rows:mu.map((x,i)=>{const q=bounds(run.duration,16)[i];return {sample_z:run.z[i],reference_z:Math.abs(run.means[i]-x)/q.asymptotic,sample_se:run.se[i],reference:q,variance_ratio:(run.se[i]/q.asymptotic)**2}})}));
 return {status:repeat.every(x=>x.sample_z<4&&x.reference_z<4)?"FOLLOWUP_PASS":"FOLLOWUP_FAIL",duration:T,trajectories:N,events,maxEnergy,poisson_residual:res,stationary:p,means:mu,correctors:h,asymptotic_covariance_per_s:cov,previous,repeat};
}
const fs=require('fs');console.log(JSON.stringify(audit(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
