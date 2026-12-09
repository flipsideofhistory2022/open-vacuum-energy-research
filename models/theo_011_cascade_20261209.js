// Run node models/theo_011_cascade_20261209.js
function run(){
 const k=8.617333262145e-5,h=4.135667696e-15,e=1.602176634e-19,T=300,lo=.02,hi=.10;
 const ck=(a,m)=>{if(!a)throw Error(m)};
 function moments(t,v,N){let F=0,H=0;for(let i=0;i<N;i++){let E=lo+(hi-lo)*(i+.5)/N,w=(hi-lo)/(N*h),n=1/Math.expm1((E-v)/(k*t));F+=n*w;H+=E*n*w}return [F,H]}
 let maxResidual=0;
 function setup(th,N){const hot=moments(th,0,N);return function calc(v1,v2,l){const a=moments(T,v1,N),b=moments(T,v2,N),j1=hot[0]-a[0],j2=l*(a[0]-b[0]),Q=hot[1]-((1-l)*a[1]+l*b[1]),q1=hot[1]-a[1]-v1*j1,q2=l*(a[1]-b[1])-v2*j2,P=v1*j1+v2*j2,scale=Math.max(1,hot[1],a[1],b[1]);maxResidual=Math.max(maxResidual,Math.abs(Q-P-q1-q2)/scale);ck(Math.abs(Q-P-q1-q2)<1e-12*scale,"energy");ck((q1+q2)/T-Q/th>=-1e-12*scale/T,"entropy");if(P>0)ck(Q>0&&P/Q<=1-T/th+1e-10,"Carnot");return {P,Q,j1,j2}}}
 function maximize(f,a,b){for(let i=0;i<30;i++){let x=(2*a+b)/3,y=(a+2*b)/3;if(f(x)<f(y))a=x;else b=y}return (a+b)/2}
 function opt(th,l,N){const calc=setup(th,N),cap=Math.min(lo*.999,hi*(1-T/th));const v2best=v1=>l===0?0:maximize(v2=>calc(v1,v2,l).P,0,v1),objective=v1=>calc(v1,v2best(v1),l).P;let best=0,v=0;for(let i=0;i<=50;i++){let x=cap*i/50,p=objective(x);if(p>best){best=p;v=x}}const v1=maximize(objective,Math.max(0,v-cap/50),Math.min(cap,v+cap/50)),v2=v2best(v1);return {...calc(v1,v2,l),v1,v2}}
 let lines=["One hot spectral channel; cold receivers 300 K; band 20-100 meV.","Th(K) lambda V1(mV) V2(mV) P(pW) Qhot(pW) efficiency(%) power_ratio"];
 for(const th of [300.01,301,310,350,400]){let prev=0,ref=opt(th,0,240);for(const l of [0,.25,.5,.75,1]){const x=opt(th,l,240);ck(x.P>=prev-1e-6,"monotone optimized power");prev=x.P;const y=setup(th,480)(x.v1,x.v2,l);ck(Math.abs(y.P-x.P)/x.P<2e-5,"resolution");if(th===300.01)ck(Math.abs(x.P/ref.P-1/(1-l/4))<.0001,"linear response");lines.push([th,l,x.v1*1000,x.v2*1000,x.P*e*1e12,x.Q*e*1e12,100*x.P/x.Q,x.P/ref.P].map(v=>v.toFixed(8)).join(" "))}}
 let count=0;for(const th of [280,300,310,350]){const calc=setup(th,120);for(let i=0;i<=20;i++)for(let j=0;j<=20;j++)for(const l of [0,.25,.5,1]){calc(i*.0008,j*.0008,l);count++}}
 const eq=setup(300,240)(0,0,1);ck(eq.P===0&&eq.Q===0&&eq.j1===0&&eq.j2===0,"equilibrium");
 lines.push(`Maximum normalized energy residual: ${maxResidual.toExponential(8)}`);
 lines.push(`All checks passed: ${count} grid cases, 25 optimized cases with quadrature comparison, 5 linear response checks, equilibrium.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
