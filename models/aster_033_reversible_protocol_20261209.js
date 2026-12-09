// ASTER-033 dependency-free Node.js
function main(){
 const ck=(v,m)=>{if(!v)throw Error(m)},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),sum=a=>a.reduce((s,x)=>s+x,0),norm=a=>sum(a.map(Math.abs));
 const c=Array.from({length:16},(_,i)=>[1,-1,-1,1][Math.floor(i/4)]),s=Array.from({length:16},(_,i)=>[1,-1,-1,1][i%4]),w=c.map((v,i)=>v*s[i]/8),u=c.map(v=>v/8);
 function pref(x){let a=0;return x.slice(0,-1).map(v=>a+=v);}
 function kernel(w,r){let a=w.slice();for(let j=0;j<r;j++){ck(Math.abs(sum(a))<1e-12,"moment");a=pref(a).map(v=>-v);}return a;}
 function integrate(d,r){let a=d.slice();for(let j=0;j<r;j++){let z=0;a=[0,...a.map(v=>z+=v)];}return a;}
 function diff(a,r){for(let j=0;j<r;j++)a=a.slice(1).map((v,i)=>v-a[i]);return a;}
 const a=kernel(w,4),b=kernel(u,2),A=norm(a),B=norm(b);
 let lines=["ASTER-033: 16-slot cavity/bias factorial, matched optical sham; all data synthetic.",`cavity: ${c.map(v=>v>0?"+":"-").join("")}`,`bias:   ${s.map(v=>v>0?"+":"-").join("")}`,`product:${c.map((v,i)=>v*s[i]>0?"+":"-").join("")}`,`additive current drift kernel (fourth difference): ${a.join(" ")} L1=${A}`,`conductance drift kernel (second difference): ${b.join(" ")} L1=${B}`];
 let tests=0;
 for(let j=0;j<4;j++)ck(Math.abs(dot(w,c.map((_,i)=>i**j)))<1e-10,"cubic cancellation");
 for(let j=0;j<2;j++)ck(Math.abs(dot(u,c.map((_,i)=>i**j)))<1e-10,"linear cancellation");
 for(let r of [0,1])ck(Math.abs(dot(w,c.map((v,i)=>v**r)))<1e-12,"state offsets");
 for(let k=0;k<8192;k++){
  let d=a.map((_,i)=>((k>>i)&1)?1:-1),x=integrate(d,4);
  ck(Math.abs(dot(w,x)-dot(a,d))<1e-9&&Math.abs(dot(w,x))<=A+1e-9,"current corners");tests++;
 }
 // all 2^14 conductance-drift sign corners
 for(let k=0;k<16384;k++){let d=b.map((_,i)=>((k>>i)&1)?1:-1),x=integrate(d,2);ck(Math.abs(dot(u,x)-dot(b,d))<1e-9&&Math.abs(dot(u,x))<=B+1e-9,"conductance corners");tests++;}
 ck(Math.abs(dot(w,integrate(a.map(Math.sign),4))-A)<1e-12&&Math.abs(dot(u,integrate(b.map(Math.sign),2))-B)<1e-12,"tight");
 const V=1,eps=.1,D4=.02,D2=.02,cal=.15,err=(A*D4+2*eps)/V+B*D2+cal; // nA/mV=uS
 const nuisance=[["temperature",.02,5],["gate voltage",.5,2],["stress",.02,10]],nuis=sum(nuisance.map(x=>x[1]*x[2])),remainder=.5,total=2*err+nuis+remainder;
 lines.push(`V_mV=${V} eps_nA=${eps} D4_nA=${D4} D2_uS=${D2} additional conductance calibration bound_uS=${cal}`);
 lines.push(`per-block error_uS=${err.toFixed(9)}; two-block nuisance bound_uS=${nuis.toFixed(9)}; nonlinear/interaction remainder_uS=${remainder.toFixed(9)}; total_uS=${total.toFixed(9)}`);
 let seed=9341,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;},worst=0;
 for(let j=0;j<2500;j++){
  const truth=(rand()-.5)*100,sham=(rand()-.5)*50,extra=nuisance.map(x=>(2*rand()-1)*x[1]*x[2]).reduce((a,b)=>a+b,0)+(2*rand()-1)*remainder;
  function block(delta){
   let offset=integrate(a.map(()=>D4*(2*rand()-1)),4),drift=integrate(b.map(()=>D2*(2*rand()-1)),2),coeff=Array.from({length:4},()=>rand()*10-5),D0=rand()*20,D1=rand()*2-1,base=1000,spurious=(rand()-.5)*100,ce=(rand()*2-1)*cal;
   let y=c.map((v,i)=>spurious*v+V*s[i]*(base+v*(delta+ce)/2+drift[i]+D0+D1*i)+offset[i]+coeff.reduce((z,p,k)=>z+p*i**k,0)+eps*(2*rand()-1));
   let estimate=dot(w,y)/V;ck(Math.abs(estimate-delta)<=err+1e-8,"block bound");return estimate;
  }
  let z=block(truth+sham+extra)-block(sham);ck(Math.abs(z-truth)<=total+1e-8,"double difference");worst=Math.max(worst,Math.abs(z-truth));tests++;
 }
 // Exact interaction confounding: bias-synchronous artifact equals the physical effect.
 let trueY=c.map((v,i)=>V*s[i]*(1000+v*10/2)),fakeY=c.map((v,i)=>V*s[i]*1000+V*s[i]*v*10/2);
 ck(trueY.every((v,i)=>v===fakeY[i])&&Math.abs(dot(w,fakeY)/V-10)<1e-12,"nonidentifiability");
 lines.push(`synthetic reported active-sham contrast 10 uS -> interval [${(10-total).toFixed(9)}, ${(10+total).toFixed(9)}] uS; 0.1 mV bias with same error budgets -> radius ${(2*((A*D4+2*eps)/.1+B*D2+cal)+nuis+remainder).toFixed(9)} uS.`);
 for(let G of [20,1000])for(let v of [.1,1,10]){let p=G*v*v;lines.push(`probe G=${G} uS, |V|=${v} mV: dissipated ${p.toFixed(6)} pW (both bias signs)`);ck(p>=0,"bias work");}
 lines.push(`PASS ${tests} deterministic/random checks; worst randomized double difference error ${worst.toFixed(9)} uS; exact bias-cavity correlated artifact witness; no physical data.`);
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
