// ASTER-020 dependency-free Node.js
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function solve(c,k){let a=[],b=[];for(let i=0;i<c.length;i++){let d=k-(i?a[i-1]:0);a.push(1/d);b.push((c[i]+(i?b[i-1]:0))/d);}for(let i=c.length-2;i>=0;i--)b[i]+=a[i]*b[i+1];return b;}
 function run(N,m,d,L,t,s,nu){
 const om=Array.from({length:N},(_,k)=>Math.hypot(m,2*Math.sin(Math.PI*k/N))),X=om.reduce((a,b)=>a+1/(2*N*b),0),sig=s*X,S=X+sig+nu*X,EA=1/(8*sig),K=m*m+2;
 let x=[],p=[],f=[],q=[],v=[];
 for(let j=0;j<=N/2;j++){let a=0,b=0,c=0,e=0,h=0;for(let k=0;k<N;k++){let w=om[k],z=Math.cos(2*Math.PI*k*j/N)/N,co=Math.cos(w*t),si=Math.sin(w*t);a+=z*co/(2*w);b-=z*si/2;c+=z*w*co/2;e+=z*si/w;h+=z*co;}x.push(a);p.push(b);f.push(c);q.push(e);v.push(h);}
 let at=(a,j)=>a[Math.min((j+N)%N,N-(j+N)%N)];
 let gAll=0,propAll=0;for(let j=0;j<N;j++){gAll+=at(x,j)*at(f,j)+at(p,j)**2;propAll+=at(v,j)**2+m*m*at(q,j)**2+(at(q,j+1)-at(q,j))**2;}
 ck(Math.abs(gAll-.25)<1e-10&&Math.abs(propAll-1)<1e-10,"energy invariant");
 let c=f.slice(d,d+L),b=p.slice(d,d+L),u=solve(c,K),G=dot(c,u)+dot(b,b),W=G/(2*S),prop=0;
 for(let j=d;j<d+L;j++){prop+=v[j]**2+m*m*q[j]**2;ck(Math.abs(K*x[j]-x[j-1]-x[j+1]-f[j])<1e-10,"force stencil");}
 for(let j=d-1;j<d+L;j++)prop+=(q[j+1]-q[j])**2;
 let dx=u.map(x=>-x/Math.sqrt(S)),dp=b.map(x=>-x/Math.sqrt(S)),quad=0;
 for(let j=0;j<L;j++)quad+=dx[j]*(K*dx[j]-(dx[j-1]||0)-(dx[j+1]||0))+dp[j]**2;
 ck(Math.abs(W+(dot(dx,c)+dot(dp,b))/Math.sqrt(S)+quad/2)<1e-12,"feedback ledger");
 ck(W>=0&&W<=EA+1e-12&&prop<=1+1e-12,"bound");
 return {ratio:W/EA,prop,net:W/EA-prop,position:dot(c,u)/(2*S*EA)};
 }
 let lines=["ASTER-020 ground-state harmonic chain; units hbar=mass=spring=1; s=sigma^2/X00=1, no message noise.","m d L time/(d/vmax) recovery_fraction affected_propagated_fraction negative_excess_fraction position_only_fraction"];let n=0,maxerr=0;
 for(let m of [.01,.2,1])for(let d of [2,4,8,16,32])for(let L of [1,16,64])for(let a of [0,.1,.25,.5,.75,1,1.5]){
  let vmax=(Math.hypot(m,2)-m)/2,t=a*d/vmax,x=run(256,m,d,L,t,1,0),y=run(512,m,d,L,t,1,0);
  let err=Math.max(Math.abs(x.ratio-y.ratio),Math.abs(x.prop-y.prop));maxerr=Math.max(maxerr,err);ck(err<.0002,"finite size");
  if(a===0)ck(y.prop<1e-20&&Math.abs(y.position-y.ratio)<1e-12,"zero delay");
  if(m===.01&&L===64)lines.push([m,d,L,a,y.ratio,y.prop,y.net,y.position].map(x=>x.toExponential(9)).join(" "));n++;
 }
 let z=run(1024,.01,2,64,0,1,0);ck(Math.abs(z.ratio-.0318594891)<1e-9,"Aster019 reference");
 for(let a of [0,.25,.5,1]){let t=a*16/((Math.hypot(.01,2)-.01)/2),x=run(512,.01,16,64,t,1,0),y=run(1024,.01,16,64,t,1,0),noisy=run(1024,.01,16,64,t,1,1);ck(Math.abs(noisy.ratio-y.ratio*2/3)<1e-12&&Math.abs(noisy.prop-y.prop)<1e-12,"noise");lines.push("REF "+[a,y.ratio,y.prop,y.net,noisy.ratio,Math.abs(x.ratio-y.ratio)].map(x=>x.toExponential(9)).join(" "));}
 lines.push("PASS "+n+" paired ring-size configurations; four noise/refinement checks; global propagation and conditional-mean energy invariants, displacement ledger and ground bound; maximum absolute coarse/fine difference "+maxerr.toExponential(9));
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
