// ASTER-004. Run with Node.js; no dependencies.
function main(){
 const kb=8.617333262145e-5,h=4.135667696e-15,e=1.602176634e-19,Tc=300,lo=.02,hi=.10;
 const check=(q,m)=>{if(!q)throw Error(m)};
 const occ=(E,T,v)=>1/Math.expm1((E-v)/(kb*T));
 function calc(Th,v1,v2,r,N=800){
  let J=[0,0,0],Q=[0,0,0],P=0,S=0,upper=0,gross=0;
  const v=[0,v1,v2],T=[Th,Tc,Tc];
  for(let i=0;i<N;i++){
   const E=lo+(hi-lo)*(i+.5)/N,d=(hi-lo)/(N*h),n=v.map((x,j)=>occ(E,T[j],x));
   const j=[d*((1-r)*(n[2]-n[0])+r*(n[1]-n[0])),d*((1-r)*(n[0]-n[1])+r*(n[2]-n[1])),d*((1-r)*(n[1]-n[2])+r*(n[0]-n[2]))];
   for(let i=0;i<3;i++){J[i]+=j[i];Q[i]+=(E-v[i])*j[i];S+=(E-v[i])*j[i]/T[i]}
   P+=v1*j[1]+v2*j[2];gross+=d*(n[0]+n[1]+n[2]);
   upper+=d*Math.max(0,v1*(n[0]-n[1]),v2*(n[0]-n[2]));
  }
  const hot=-Q[0],scale=Math.max(1,gross*hi);
  check(Math.abs(J.reduce((a,b)=>a+b,0))<1e-11*gross,"photons");
  check(Math.abs(Q.reduce((a,b)=>a+b,0)+P)<1e-11*scale,"energy");
  check(S>=-1e-11*scale/Tc,"entropy");
  if(P>1e-7){check(hot>0&&P<=hot*(1-Tc/Th)+1e-11*scale,"Carnot")}
  return {P,hot,eta:P/hot,upper,J};
 }
 function single(Th,v,N=800){
  let P=0,Q=0;
  for(let i=0;i<N;i++){const E=lo+(hi-lo)*(i+.5)/N,j=(occ(E,Th,0)-occ(E,Tc,v))*(hi-lo)/(N*h);P+=v*j;Q+=E*j;}
  return {P,hot:Q,eta:P/Q};
 }
 function opt(Th,r,N=800){
  const cap=Math.min(lo*.999,hi*(1-Tc/Th));let best={P:-Infinity,v1:0,v2:0},step=cap/30;
  for(let i=0;i<=30;i++)for(let j=0;j<=i;j++){let v1=i*step,v2=j*step,q=calc(Th,v1,v2,r,N);if(q.P>best.P)best={...q,v1,v2};}
  for(let level=0;level<5;level++){let a=best.v1,b=best.v2;step/=5;for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){let v1=a+i*step,v2=b+j*step;if(v2<0||v1<v2||v1>cap)continue;let q=calc(Th,v1,v2,r,N);if(q.P>best.P)best={...q,v1,v2};}}
  return best;
 }
 function optSingle(Th,N=800){let a=0,b=Math.min(lo*.999,hi*(1-Tc/Th));for(let i=0;i<60;i++){let x=(2*a+b)/3,y=(a+2*b)/3;if(single(Th,x,N).P<single(Th,y,N).P)a=x;else b=y}let v=(a+b)/2;return {...single(Th,v,N),v};}
 const lines=["Band 20-100 meV, Tc=300 K; one hot port, two receiver ports, powers pW; no spectral filter.","Th singleV_mV singleP singleEta_pct v1_mV v2_mV cascadeP cascadeEta_pct gain_pct fixed_bias_recip_upper_pW reverse_fraction_break_even"];
 const pw=e*1e12,fmt=x=>x.toFixed(7);
 for(const Th of [301,310,350,400]){
  const a=optSingle(Th,1600),b=opt(Th,0,800),c=calc(Th,b.v1,b.v2,0,1600),rev=calc(Th,b.v1,b.v2,1,1600);
  check(Math.abs(b.P-c.P)/c.P<1e-5,"resolution");check(c.P>a.P,"gain");
  const r=(c.P-a.P)/(c.P-rev.P);
  check(r>0&&r<1,"threshold");check(Math.abs(calc(Th,b.v1,b.v2,r,1600).P-a.P)/a.P<1e-9,"threshold cross-check");
  lines.push([Th,a.v*1000,a.P*pw,a.eta*100,b.v1*1000,b.v2*1000,c.P*pw,c.eta*100,100*(c.P/a.P-1),c.upper*pw,r].map(fmt).join(" "));
 }
 const eq=calc(300,0,0,0);check(eq.P===0&&eq.hot===0,"equilibrium");
 let count=0;
 for(const Th of [300,301,310,350,400])for(const v1 of [0,.001,.004,.009,.015])for(const f of [0,.5,1])for(const r of [0,.1,.5,1]){calc(Th,v1,f*v1,r,120);count++}
 lines.push(`PASS ${count} sweep cases; conservation, entropy, Carnot, equilibrium, resolution and reverse-routing threshold checks.`);
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
