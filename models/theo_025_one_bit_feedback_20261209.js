// Node.js; dependency free.
function run(){
 const ck=(x,m)=>{if(!x)throw Error(m)},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function coeff(N,m,d,L,t){let x=[],p=[],u=[],v=[],X=0,k=m*m+2;
 let w=Array.from({length:N},(_,i)=>Math.hypot(m,2*Math.sin(Math.PI*i/N)));
 for(let j=0;j<=d+L;j++){let a=0,b=0,c=0,e=0;for(let i=0;i<N;i++){let om=w[i],z=Math.cos(2*Math.PI*i*j/N)/N,co=Math.cos(om*t),si=Math.sin(om*t);a+=z*om*co/2;b-=z*si/2;c+=z*si/om;e+=z*co;if(j===0)X+=1/(2*N*om)}x.push(a);p.push(b);u.push(c);v.push(e)}
 let f=x.slice(d,d+L),h=p.slice(d,d+L),a=[],b=[];for(let i=0;i<L;i++){let den=k-(i?a[i-1]:0);a.push(1/den);b.push((f[i]+(i?b[i-1]:0))/den)}for(let i=L-2;i>=0;i--)b[i]+=a[i]*b[i+1];let G=dot(f,b)+dot(h,h),P=0;for(let j=d;j<d+L;j++)P+=v[j]**2+m*m*u[j]**2;for(let j=d-1;j<d+L;j++)P+=(u[j+1]-u[j])**2;ck(G<=.25+1e-12&&P<=1+1e-12,"bounds");return {X,G,P}}
 const lo=.05,hi=100,clamp=x=>Math.max(lo,Math.min(hi,x));
 function opt(A,B){let r=A>B?clamp(B===0?lo:Math.sqrt(B)/(Math.sqrt(A)-Math.sqrt(B))):hi;return {r,Y:A/(1+r)-B/r}}
 let lines=["Ground-state chain; hbar=mass=spring=1. r=measurement variance/X00, constrained .05..100.","m d L time/front bit_flip r_opt W_bit/EA regional_excess/EA witness_energy reset_temperature_ceiling (kB*T in energy units)"];let n=0,positive=0,err=0;
 for(let m of [.01,.1,.5])for(let d of [4,8,16])for(let L of [1,8,32])for(let a of [0,.25,.5,.75,1]){
 let t=a*d/((Math.hypot(m,2)-m)/2),c=coeff(512,m,d,L,t),f=coeff(1024,m,d,L,t);
 for(let p of [0,.1,.25,.5]){
 const make=z=>{let A=z.G/(Math.PI*z.X)*(1-2*p)**2,B=z.P/(8*z.X);return {...opt(A,B),A,B}};
 let o=make(f),co=make(c);err=Math.max(err,Math.abs(o.Y-co.Y));ck(Math.abs(o.Y-co.Y)<1e-4,"ring");
 for(let i=0;i<=1000;i++){let r=lo*(hi/lo)**(i/1000);ck(o.Y>=o.A/(1+r)-o.B/r-1e-12,"analytic optimum")}
 let E=1/(8*f.X*o.r),W=o.A/(1+o.r),prop=o.B/o.r;
 ck(W<=E+1e-12&&Math.abs(W-prop-o.Y)<1e-12,"ledger");
 if(p===.5)ck(W===0&&o.Y<=0,"random message");
 // Direct numerical integration of Gaussian first moment and probability, standardized sign.
 if(o.Y>1e-12)positive++;n++;
 if(m===.1&&d===8&&L===8&&(p===0||p===.1))lines.push([m,d,L,a,p,o.r,W/E,prop/E,o.Y,Math.max(0,o.Y)/Math.LN2].map(x=>x.toExponential(9)).join(" "))
 }}
 let prob=0,mom=0;for(let i=0;i<20000;i++){let x=10*(i+.5)/20000,den=Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);prob+=den*10/20000;mom+=x*den*10/20000}ck(Math.abs(prob-.5)<1e-12&&Math.abs(mom/prob-Math.sqrt(2/Math.PI))<1e-7,"conditional sign moment");
 lines.push(`PASS ${n} paired strength/bit cases; ${n*1001} grid comparisons; ${positive} positive witness optima, max absolute energy difference ${err.toExponential(8)}; Gaussian moment and ledger controls.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
