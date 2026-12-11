// TALOS-012: finite-alphabet Gaussian feedback with local independent memory reset.
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function coeff(N,m,d,L,t){let x=[],p=[],u=[],v=[],X=0,k=m*m+2;
 let w=Array.from({length:N},(_,i)=>Math.hypot(m,2*Math.sin(Math.PI*i/N)));
 for(let j=0;j<=d+L;j++){let a=0,b=0,c=0,e=0;for(let i=0;i<N;i++){let om=w[i],z=Math.cos(2*Math.PI*i*j/N)/N,co=Math.cos(om*t),si=Math.sin(om*t);a+=z*om*co/2;b-=z*si/2;c+=z*si/om;e+=z*co;if(j===0)X+=1/(2*N*om)}x.push(a);p.push(b);u.push(c);v.push(e)}
 let f=x.slice(d,d+L),h=p.slice(d,d+L),a=[],b=[];for(let i=0;i<L;i++){let den=k-(i?a[i-1]:0);a.push(1/den);b.push((f[i]+(i?b[i-1]:0))/den)}for(let i=L-2;i>=0;i--)b[i]+=a[i]*b[i+1];let G=dot(f,b)+dot(h,h),P=0;for(let j=d;j<d+L;j++)P+=v[j]**2+m*m*u[j]**2;for(let j=d-1;j<d+L;j++)P+=(u[j+1]-u[j])**2;ck(G<=.25+1e-12&&P<=1+1e-12,"bounds");return {X,G,P}}

 const phi=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
 // normal CDF via Simpson integral; symmetric cutoffs within +/-8, exact infinities.
 function cdf(x){if(x===Infinity)return 1;if(x===-Infinity)return 0;if(x===0)return .5;let a=Math.abs(x),n=256,h=a/n,s=phi(0)+phi(a);for(let i=1;i<n;i++)s+=(i%2?4:2)*phi(i*h);return .5+Math.sign(x)*h*s/3;}
 function quantile(p){let lo=-8,hi=8;for(let i=0;i<42;i++){let m=(lo+hi)/2;if(cdf(m)<p)lo=m;else hi=m}return (lo+hi)/2;}
 function metric(cuts){let t=[-Infinity,...cuts,Infinity],V=0,H=0,prob=0,mean=0;for(let i=1;i<t.length;i++){let p=cdf(t[i])-cdf(t[i-1]),a=phi(t[i-1])-phi(t[i]);ck(p>=0,"prob");if(p>0){V+=a*a/p;H-=p*Math.log(p);prob+=p;mean+=a;}}
  ck(Math.abs(prob-1)<1e-11&&Math.abs(mean)<1e-12&&V<=1+1e-10&&V<=-Math.expm1(-2*H)+1e-9,"Gaussian information bound");return {V,H,cuts};}
 const sign=metric([0]),fixed=[{name:"no message",V:0,H:0,cuts:[]},{name:"sign",...sign},...[4,8,16].map(k=>({name:"equal-prob "+k,...metric(Array.from({length:k-1},(_,i)=>quantile((i+1)/k)))}))];
 ck(Math.abs(sign.V-2/Math.PI)<1e-12&&Math.abs(sign.H-Math.LN2)<1e-12,"sign control");
 let abstain=[];for(let i=0;i<=600;i++){let t=i/100;abstain.push({name:"ternary",t,...metric(t===0?[0]:[-t,t])});}
 const cost=[];for(let alpha of [0,.1,.25,.5,.75,1,1.25,1.5,1.75,1.9,2,2.1]){
  let score=z=>z.V-alpha*z.H,tern=abstain.reduce((a,b)=>score(a)>score(b)?a:b),all=[...fixed,tern],best=all.reduce((a,b)=>score(a)>score(b)?a:b),upper=alpha===0?1:alpha>=2?0:1-alpha/2+(alpha/2)*Math.log(alpha/2);
  for(let a of all)ck(score(a)<=upper+1e-9,"net bound");cost.push({alpha,upper,sign:score(sign),ternary:{...tern,net:score(tern)},best:{...best,net:score(best)}});
 }
 // Same chain geometry and measurement channel as Theo025: fixed strength r=1.
 let cases=[],maxRefine=0;
 for(let m of [.01,.1,.5])for(let d of [4,8,16])for(let L of [1,8,32])for(let a of [0,.25,.5,.75,1]){
  let t=a*d/((Math.hypot(m,2)-m)/2),c=coeff(512,m,d,L,t),f=coeff(1024,m,d,L,t);
  let EA=1/(8*f.X),W=f.G/(4*f.X),prop=f.P*EA,co=c.G/(4*c.X);maxRefine=Math.max(maxRefine,Math.abs(W-co));ck(W<=EA+1e-12&&Math.abs(W-co)<1e-4,"chain convergence");cases.push({m,d,L,a,EA,W,prop,witness:cost.map(z=>({alpha:z.alpha,best:z.best.name,net:W*z.best.net-prop,whole:W*z.best.net-EA}))});
 }
 ck(cases.every(c=>c.witness.every(z=>z.whole<=1e-12)),"full input bound");
 return {status:"PASS",startingCommit:"8a73cd272a4282c9b8fe72069f86a0ea5ad8fcdd",runtime:"ECMAScript isolate; version unavailable",fixed,cost,cases,maxRefine,quantizerCount:abstain.length+fixed.length};
}
if(typeof console!=="undefined")console.log(JSON.stringify(main(),null,2));
