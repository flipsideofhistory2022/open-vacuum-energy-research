// Node.js; no dependencies.
function run(){
 const ck=(x,m)=>{if(!x)throw Error(m)},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function solve(v,k){let a=[],b=[];for(let i=0;i<v.length;i++){let den=k-(i?a[i-1]:0);a.push(1/den);b.push((v[i]+(i?b[i-1]:0))/den)}for(let i=b.length-2;i>=0;i--)b[i]+=a[i]*b[i+1];return b}
 function evolve(N,m,t){let x=Array(N).fill(0),p=x.slice(),u=x.slice(),v=x.slice(),X0=0;
 const om=Array.from({length:N},(_,k)=>Math.hypot(m,2*Math.sin(Math.PI*k/N)));
 for(let k=0;k<N;k++){let w=om[k],c=Math.cos(w*t),s=Math.sin(w*t);X0+=1/(2*N*w);
 for(let j=0;j<=N/2;j++){let a=Math.cos(2*Math.PI*k*j/N)/N;x[j]+=a*c/(2*w);p[j]-=a*s/2;u[j]+=a*s/w;v[j]+=a*c}}
 for(let j=N/2+1;j<N;j++){x[j]=x[N-j];p[j]=p[N-j];u[j]=u[N-j];v[j]=v[N-j]}
 return {x,p,u,v,X0,N,k:m*m+2,m}
 }
 function calc(z,d,L,strength,noise){let {x,p,u,v,X0,N,k,m}=z,s2=strength*X0,S=X0+s2+noise*X0,q=1/(4*s2),EA=q/2;
 const range=Array.from({length:L},(_,i)=>d+i),force=(a,j)=>k*a[j]-a[(j+N-1)%N]-a[(j+1)%N],f=range.map(j=>force(x,j)),h=range.map(j=>p[j]),fu=range.map(j=>force(u,j)),hv=range.map(j=>v[j]),a=solve(f,k),b=solve(fu,k);
 let W=(dot(f,a)+dot(h,h))/(2*S),kick=q*(dot(fu,b)+dot(hv,hv))/2;
 let local=range.reduce((s,j)=>s+v[j]**2+m*m*u[j]**2,0);for(let j=d-1;j<d+L;j++)local+=(u[j+1]-u[j])**2;local*=q/2;
 const total=q/2*(dot(v,v)+m*m*dot(u,u)+u.reduce((s,y,j)=>s+(y-u[(j+1)%N])**2,0));
 ck(Math.abs(total-EA)<1e-11,"propagation energy");ck(W<=EA+1e-12&&kick<=local+1e-12&&local<=EA+1e-12,"bounds");
 let dx=a.map(y=>-y/Math.sqrt(S)),dp=h.map(y=>-y/Math.sqrt(S));
 let delta=dot(dx,f)/Math.sqrt(S)+dot(dp,h)/Math.sqrt(S)+dot(dp,dp)/2;
 for(let i=0;i<L;i++)delta+=dx[i]*(k*dx[i]-(dx[i-1]||0)-(dx[i+1]||0))/2;
 ck(Math.abs(delta+W)<1e-12,"feedback ledger");
 const shuffled=dot(dp,dp)/2+dx.reduce((s,y,i)=>s+y*(k*y-(dx[i-1]||0)-(dx[i+1]||0))/2,0);ck(Math.abs(shuffled-W)<1e-12,"shuffle");
 return {W,kick,local,EA,ratio:W/EA,post:(local-W)/EA,kickRatio:kick/EA,localRatio:local/EA}
 }
 let lines=["Theo 024: ground-state periodic harmonic chain, dimensionless units hbar=mass=spring=1. sigma^2=X00, no message noise.","m d L time W/EA local_before/EA known_kick_W/EA local_after/EA"];let n=0,negative=0,maxerr=0;
 for(let m of [.01,.1,.5])for(let t of [0,1,2,4,8,16,32]){
 let z=evolve(256,m,t),f=evolve(512,m,t);
 for(let d of [2,4,8,16,32])for(let L of [1,4,16]){
 const a=calc(z,d,L,1,0),b=calc(f,d,L,1,0);let e=Math.max(Math.abs(a.ratio-b.ratio),Math.abs(a.localRatio-b.localRatio),Math.abs(a.kickRatio-b.kickRatio));maxerr=Math.max(maxerr,e);
 ck(e<.003,"finite size");n++;negative+=b.post< -1e-10;
 if(t===0){ck(b.local<1e-24&&b.kick<1e-24,"separated no propagation");if(m===.01&&d===2&&L===1)ck(Math.abs(b.ratio-.00179812495)<2e-6,"Aster");}
 if(m===.1&&d===8&&L===4)lines.push([m,d,L,t,b.ratio,b.localRatio,b.kickRatio,b.post].map(x=>x.toExponential(9)).join(" "));
 for(let noise of [1,10]){let a=calc(f,d,L,1,noise);ck(Math.abs(a.W/b.W-2/(2+noise))<1e-8||b.W<1e-20,"message noise")}
 }
 }
 lines.push(`PASS ${n} paired ring cases, ${2*n} message noise controls; ${negative} cases with negative affected-region excess below -1e-10; max absolute fraction difference ${maxerr.toExponential(8)}.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
