// TALOS-007: resonant ASTER-011, local single-quantum decay vs matched whole-sector reset.
function main(){
 const ck=(b,m)=>{if(!b)throw Error(m)},p=(1-1/Math.sqrt(2))/2,J=.05;
 // Two-excitation A=ee0,M=ge1,B=gg2; one-excitation C=eg0,D=ge0,F=gg1.
 function sim(kind,T,gs,gb,step){
  let y=new Float64Array(38);y[0]=1;
  let dt=T/Math.ceil(T/step),N=Math.round(T/dt),maxTrace=0,maxInteraction=0,minPop=1,minMinor=0;
  function rhs(y,t){
   let z=new Float64Array(38),a=kind==="static"?1/Math.sqrt(2):Math.sin(Math.PI*t/(2*T)),b=kind==="static"?a:Math.cos(Math.PI*t/(2*T));
   let H=[[0,a,0,a,0,b,0,b,0],[0,0,a,0,0,0,a,0,0]],gam=[[2*gs,gs+gb,2*gb],[gs,gs,gb]];
   for(let k=0;k<2;k++){let o=18*k;for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    let u=o+2*(3*i+j),d=(gam[k][i]+gam[k][j])/2;z[u]-=d*y[u];z[u+1]-=d*y[u+1];
    for(let v=0;v<3;v++){let l=H[k][3*i+v],r=H[k][3*v+j],x=o+2*(3*v+j),w=o+2*(3*i+v);z[u]+=l*y[x+1]-r*y[w+1];z[u+1]+=-l*y[x]+r*y[w];}
   }}
   for(let map of [[[0,1,Math.sqrt(gs)]],[[0,0,Math.sqrt(gs)],[1,2,Math.sqrt(gs)]],[[1,1,Math.sqrt(gb)],[2,2,Math.sqrt(2*gb)]]]){
    for(let [i,a,c] of map)for(let [j,b,d] of map){let u=2*(3*i+j),v=18+2*(3*a+b);z[v]+=c*d*y[u];z[v+1]+=c*d*y[u+1];}
   }
   z[36]=gs*(y[18]+y[26])+gb*y[34];
   z[37]=2*gs*y[0]+(gs+gb)*y[8]+2*gb*y[16]+z[36];
   return z;
  }
  function check(t){
   let a=kind==="static"?1/Math.sqrt(2):Math.sin(Math.PI*t/(2*T)),b=kind==="static"?a:Math.cos(Math.PI*t/(2*T)),P=[y[0],y[8],y[16],y[18],y[26],y[34]],sum=P.reduce((s,x)=>s+x,0);
   maxTrace=Math.max(maxTrace,Math.abs(sum+y[36]-1),Math.abs(2*(P[0]+P[1]+P[2])+P[3]+P[4]+P[5]+y[37]-2));
   maxInteraction=Math.max(maxInteraction,Math.abs(2*J*(a*y[2]+b*y[10]+a*y[22])));
   for(let o of [0,18])for(let i=0;i<3;i++)for(let j=0;j<i;j++){let a=o+2*(3*i+j);minMinor=Math.min(minMinor,y[o+8*i]*y[o+8*j]-y[a]**2-y[a+1]**2);}
   minPop=Math.min(minPop,...P,y[36]);ck(maxTrace<1e-8&&maxInteraction<1e-10&&minPop>-1e-9&&minMinor>-1e-8,"trace, energy or positivity");
  }
  const add=(a,b,h)=>a.map((x,i)=>x+h*b[i]);
  for(let i=0;i<N;i++){let t=i*dt,a=rhs(y,t),b=rhs(add(y,a,dt/2),t+dt/2),c=rhs(add(y,b,dt/2),t+dt/2),d=rhs(add(y,c,dt),t+dt);y=y.map((x,j)=>x+dt*(a[j]+2*b[j]+2*c[j]+d[j])/6);if(i%50===0||i===N-1)check((i+1)*dt);}
  let [A,M,B,C,D,F]=[y[0],y[8],y[16],y[18],y[26],y[34]];
  let local=Math.max(0,B-M-F)/2,reset=Math.max(0,B-M)/2,stored=(M+2*B+F)/2,resetStored=(M+2*B)/2;
  let source=(2*A+M+C+D)/2,heat=y[37]/2;
  ck(Math.abs(stored+source+heat-1)<1e-8&&local<=reset+1e-10&&local<=stored+1e-10,"final ledger");
  if(gs===gb&&gs===0)ck(Math.abs(F)<1e-12,"closed control");
  if(kind==="static"&&gs===gb)ck(Math.abs(B-Math.exp(-2*gs*T)*Math.sin(T/2)**4)<1e-7,"analytic equal decay "+JSON.stringify({T,gs,gb,B}));
  return {kind,T,gs,gb,A,M,B,C,D,F,local,reset,stored,resetStored,source,heat,maxTrace,maxInteraction,minPop,minMinor,physicalBattery:[1-p*(M+B+F),p*(M+F),p*B]};
 }
 const cases=[];let maxDelta=0,maxLedger=0;for(let [gs,gb] of [[0,0],[.01,.01],[.1,.01],[.01,.1],[.1,.1],[.5,.01]])for(let kind of ["static","dark"])for(let T of [2,3,4,6,8,12,20]){
  let a=sim(kind,T,gs,gb,.01),b=sim(kind,T,gs,gb,.005),delta=Math.max(...["A","M","B","C","D","F","local","stored","heat"].map(k=>Math.abs(a[k]-b[k])));ck(delta<2e-7,"refine");maxDelta=Math.max(maxDelta,delta);maxLedger=Math.max(maxLedger,b.maxTrace);cases.push({...b,delta});
 }
 return {status:"PASS",startingCommit:"ee0565c90d675d2513a477d999394f5700d8c1c2",runtime:"ECMAScript isolate; version unavailable",units:"E in source gap Delta, time Jt/hbar, rates J/hbar; recovery fractions of preparation energy",cases,maxDelta,maxLedger};
}
if(typeof console!=="undefined")console.log(JSON.stringify(main(),null,2));
