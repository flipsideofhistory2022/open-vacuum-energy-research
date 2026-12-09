// Theo OVER 012; run with Node.js
function run(){
 const ck=(ok,m)=>{if(!ok)throw Error(m)};
 function analytic(r,d){const b=1+d,D=b-.25,x=(b*(1-r)+.5*r)/(2*D),y=(.5*(1-r)+r)/(2*D);return {x,y,gain:4*((1-r)*x+r*y-x*x-b*y*y+x*y)}}
 function threshold(d){const b=1+d;return .5/(2*b-1+Math.sqrt((2*b-1)**2-b))}
 let lines=["Linear response: r=reverse fraction, d=extra stage shunt / radiative conductance; baseline ideal one-stage.", "d gain_r0 gain_r0.1 gain_r0.25 gain_r0.5 r_break_even"];
 for(const d of [0,.1,.25,.5,1,2,5,10]){let t=threshold(d);ck(Math.abs(analytic(t,d).gain-1)<1e-12,"threshold");lines.push([d,...[0,.1,.25,.5].map(r=>analytic(r,d).gain),t].map(x=>x.toFixed(8)).join(" "))}
 let count=0;
 for(let i=0;i<=50;i++)for(let j=0;j<=40;j++){const r=i/100,d=j/4,b=1+d,z=analytic(r,d),p=(x,y)=>4*((1-r)*x+r*y-x*x-b*y*y+x*y);ck(z.x>=z.y&&z.y>=0,"ordered optimum");ck(Math.abs((1-r)-2*z.x+z.y)<1e-12&&Math.abs(r-2*b*z.y+z.x)<1e-12,"stationarity");for(let a=0;a<=20;a++)for(let c=0;c<=a;c++)ck(p(a/20,c/20)<=z.gain+1e-12,"grid upper");count++}
 const k=8.617333262145e-5,h=4.135667696e-15,e=1.602176634e-19,T=300,lo=.02,hi=.10;
 function setup(th,N){
  const E=Array.from({length:N},(_,i)=>lo+(hi-lo)*(i+.5)/N),w=(hi-lo)/(N*h),nh=E.map(E=>1/Math.expm1(E/(k*th))),nc=E.map(E=>1/Math.expm1(E/(k*T))),B=nc.reduce((s,n)=>s+w*n*(1+n)/(k*T),0);
  const hot=nh.reduce((s,n,i)=>[s[0]+w*n,s[1]+w*E[i]*n],[0,0]);
  function moment(v){let F=0,H=0;for(const E0 of E){let n=1/Math.expm1((E0-v)/(k*T));F+=w*n;H+=w*E0*n}return [F,H]}
  function calc(v1,v2,r,d){const a=moment(v1),b=moment(v2),j1=(1-r)*(hot[0]-a[0])+r*(b[0]-a[0]),j2=(1-r)*(a[0]-b[0])+r*(hot[0]-b[0]),Q=(1-r)*(hot[1]-b[1])+r*(hot[1]-a[1]),loss=d*B*v2*v2,P=v1*j1+v2*j2-loss,q1=(1-r)*(hot[1]-a[1])+r*(b[1]-a[1])-v1*j1,q2=(1-r)*(a[1]-b[1])+r*(hot[1]-b[1])-v2*j2+loss,scale=Math.max(1,hot[1],a[1],b[1]);ck(Math.abs(Q-P-q1-q2)<1e-12*scale,"finite energy");ck((q1+q2)/T-Q/th>=-1e-12*scale/T,"entropy");return {P,Q,loss}}
  const cap=Math.min(.01998,hi*(1-T/th));
  function max(f,a,b){for(let i=0;i<30;i++){let l=(2*a+b)/3,r=(a+2*b)/3;if(f(l)<f(r))a=l;else b=r}return (a+b)/2}
  const basev=max(v=>{const a=moment(v);return v*(hot[0]-a[0])},0,cap),base=basev*(hot[0]-moment(basev)[0]);
  function opt(r,d){const f=v1=>max(v2=>calc(v1,v2,r,d).P,0,v1),v1=max(v=>calc(v,f(v),r,d).P,0,cap),v2=f(v1);return {...calc(v1,v2,r,d),v1,v2,gain:calc(v1,v2,r,d).P/base}}
  return {B,base,opt,calc};
 }
 lines.push("Finite model: 20-100 meV, Tc=300 K; Th d r optimum_P_pW gain shunt_loss_pW");
 for(const th of [300.01,350]){
  const m=setup(th,240),fine=setup(th,480);
  for(const d of [0,.5,1,2])for(const r of [0,.1,.25,.5]){
   const x=m.opt(r,d),y=fine.calc(x.v1,x.v2,r,d);ck(Math.abs(y.P-x.P)/Math.max(1,Math.abs(x.P))<3e-5,"quadrature");
   if(th===300.01)ck(Math.abs(x.gain-analytic(r,d).gain)<.0001,"near equilibrium");
   lines.push([th,d,r,x.P*e*1e12,x.gain,x.loss*e*1e12].map(v=>v.toFixed(8)).join(" "))
  }
 }
 lines.push(`PASS ${count} analytic parameter cases with 231 grid competitors each; 32 finite optimizations with resolution, energy and entropy checks.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
