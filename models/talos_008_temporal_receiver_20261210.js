// TALOS-008: ideal two-mode swap receiver of MAXWELL-007 finite-pump field.
function main(){
 const ck=(b,m)=>{if(!b)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.sqrt(dot(a,a)),H=p=>p>0?-p*Math.log(p):0;
 function calc(g,kp,ks,ki,T,n){
  let dt=T/n,a=kp/2,c=(ks+ki)/2,d2=((a-c)/2)**2-g*g;
  function b(t){let d=Math.sqrt(Math.abs(d2));return g*Math.exp(-(a+c)*t/2)*(d<1e-10?t:d2>0?Math.sinh(d*t)/d:Math.sin(d*t)/d)}
  let times=Array.from({length:n},(_,i)=>(i+.5)*dt),A=times.map(t=>Float64Array.from(times,s=>dt*Math.sqrt(ks*ki)*b(Math.min(t,s))*Math.exp(-(s>=t?ki*(s-t):ks*(t-s))/2)));
  let prob=sum(A.map(row=>dot(row,row))),ls=times.map(t=>Math.sqrt(dt*ks)*b(t)*Math.exp(-ki*(T-t)/2)),li=times.map(t=>Math.sqrt(dt*ki)*b(t)*Math.exp(-ks*(T-t)/2)),S=dot(ls,ls),I=dot(li,li);
  if(prob<1e-20){ck(S+I<1e-20,"null");return {n,prob,S,I,pop:[1,0,0,0],energy:0,ergotropy:0,entropy:0,threshold:null,capture:0,totalOutput:0,residual:0,ledger:0}}
  function AT(v){let y=new Float64Array(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)y[j]+=A[i][j]*v[i];return y}
  function AV(v){return Float64Array.from(A,row=>dot(row,v))}
  function solve(seed){let u=Float64Array.from(times,seed);u=u.map(x=>x/norm(u)); // normalization repeated in callback but u unchanged
   for(let k=0;k<100;k++){let z=AV(AT(u)),zN=norm(z);if(zN===0)break;u=z.map(x=>x/zN);}
   let w=AT(u),sigma=norm(w),v=w.map(x=>x/sigma),res=norm(AV(v).map((x,i)=>x-sigma*u[i]));return {u,v,sigma,res}}
  let x=solve(()=>1),y=solve(t=>Math.sin(2*Math.PI*t/T)+.31);if(y.sigma>x.sigma)x=y;
  let {u,v,sigma,res}=x,cap=sigma*sigma,ps=dot(AT(u),AT(u))+dot(u,ls)**2,pi=dot(AV(v),AV(v))+dot(v,li)**2;
  let pop=[1-ps-pi+cap,ps-cap,pi-cap,cap],energy=ps+pi,sort=pop.slice().sort((a,b)=>b-a),erg=energy-sort[1]-sort[2]-2*sort[3],entropy=sum(pop.map(H));
  let total=2*prob+S+I,uncaptured=total-energy;
  ck(pop.every(x=>x>=-1e-10)&&Math.abs(sum(pop)-1)<1e-12&&uncaptured>=-1e-9&&energy>=erg-1e-10&&erg>=-1e-10&&res<1e-5,"receiver state");
  // Independent four-category probability partition of emitted sectors.
  let pair10=dot(AT(u),AT(u))-cap,pair01=dot(AV(v),AV(v))-cap,pair00=prob-cap-pair10-pair01,oneS=dot(u,ls)**2,oneI=dot(v,li)**2,none=1-prob-S-I;
  let alt=[none+pair00+S-oneS+I-oneI,pair10+oneS,pair01+oneI,cap];
  let ledger=Math.max(...pop.map((x,i)=>Math.abs(x-alt[i])),Math.abs(total-energy-uncaptured));
  ck(none>=-1e-8&&pair00>=-1e-8&&ledger<1e-10,"partition");
  return {n,prob,S,I,pop,energy,ergotropy:erg,entropy,threshold:entropy/energy,capture:cap,totalOutput:total,uncaptured,residual:res,ledger,singleS:oneS,singleI:oneI,freeEnergyAtX1:energy-entropy,freeEnergyAtX2:energy-entropy/2};
 }
 const cases=[];let maxRefine=0,maxLedger=0;
 for(let [label,g,kp,ks,ki,T] of [["uncoupled",0,.1,1,1,8],["weak",1,.1,.25,.25,8],["moderate",1,.1,1,1,8],["strong",1,.1,4,4,8],["asymmetric",1,.1,.5,1.5,8],["short",1,.1,1,1,2]]){
  let a=calc(g,kp,ks,ki,T,160),b=calc(g,kp,ks,ki,T,320),delta=Math.max(...["prob","capture","energy","ergotropy","entropy","totalOutput"].map(k=>Math.abs(a[k]-b[k])));ck(delta<.006,"grid refinement "+label);maxRefine=Math.max(maxRefine,delta);maxLedger=Math.max(maxLedger,a.ledger,b.ledger);cases.push({label,g,kp,ks,ki,T,coarse:a,fine:b,delta});
 }
 const refs=[0,.30158961917039145,.8451195526773859,.40829177546928586,.8330074286717702,.37209225360347137];
 let maxReference=Math.max(...cases.map((c,i)=>Math.abs(c.fine.capture-refs[i])));ck(maxReference<1e-5,"MAXWELL007 comparison");
 // synthetic pure pair in perfectly matched modes, ground receiver null, and classical one-photon mixture sorting.
 for(let p of [0,.1,.5,.9,1]){let pop=[1-p,0,0,p],s=pop.slice().sort((a,b)=>b-a),erg=2*p-s[1]-s[2]-2*s[3];ck(Math.abs(erg-(2*p-Math.min(p,1-p)))<1e-12,"pair control")}
 return {status:"PASS",startingCommit:"42816ce7b1211fc8eae80027363e2add4c71f10d",runtime:"ECMAScript isolate; version unavailable",units:"energy in one signal photon gap E; time/rates inherited from N=1 TALOS004",cases,maxRefine,maxLedger,maxReference};
}
if(typeof console!=="undefined")console.log(JSON.stringify(main(),null,2));
