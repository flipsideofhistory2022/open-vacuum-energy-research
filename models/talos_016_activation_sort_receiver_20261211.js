// TALOS-016: explicit finite sorting receiver of JANUS-II-019, fixed n=1, eta=1/2.
function main(){
 const ck=(b,m)=>{if(!b)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0),ent=a=>sum(a.map(x=>x>0?-x*Math.log(x):0));
 const p=[Math.sqrt(4/7)];p.push(p[0]/7);for(let k=1;k<511;k++)p.push(((2*k+1)*p[k]+k*p[k-1])/(7*(k+1)));
 function calc(K,kind){
  let states=[];for(let i=0;i<K;i++)for(let j=0;j<K;j++)states.push({id:i*K+j,e:i+j,p:p[i]*p[j]});
  let source=states.slice().sort((a,b)=>b.p-a.p||a.id-b.id),dest=states.slice().sort((a,b)=>a.e-b.e||a.id-b.id),map=new Map();
  if(kind==="sort")source.forEach((v,i)=>map.set(v.id,dest[i].id));
  else {states.forEach(v=>map.set(v.id,v.id));if(kind==="witness"){map.set(3,K+1);map.set(K+1,3);}}
  ck(new Set(map.values()).size===states.length,"bijection");
  const b0=2*(K-1),L=2*b0+1,pop=Array(L).fill(0),field=Array(states.length).fill(0),moves=new Set();
  let mass=0,ein=0,eout=0,w=0,second=0;
  for(let s of states){let t=states[map.get(s.id)],d=s.e-t.e,b=b0+d;ck(b>=0&&b<L&&s.e+b0===t.e+b,"energy shell");let key=t.id+":"+b;ck(!moves.has(key),"injective isometry");moves.add(key);pop[b]+=s.p;field[t.id]=s.p;mass+=s.p;ein+=s.e*s.p;eout+=t.e*s.p;w+=d*s.p;second+=d*d*s.p;}
  let tail=1-mass;ck(tail>=-1e-12&&Math.abs(ein-eout-w)<1e-12,"ledger");pop[b0]+=Math.max(0,tail);
  let H=ent(pop),pass=sum(pop.slice().sort((a,b)=>b-a).map((q,i)=>i*q)),deltaErgotropy=w-pass;
  let lo=0,hi=0;for(let i=0;i<L;i++){if(pop[i]>0&&i<b0)lo+=pop[i];if(pop[i]>0&&i>b0)hi+=pop[i];}
  ck(Math.abs(sum(pop)-1)<1e-12&&Math.abs(sum(pop.map((v,i)=>(i-b0)*v))-w)<1e-12&&w<=1+1e-12&&deltaErgotropy<=w+1e-12,"battery ledger");
  let marginalDifference=Math.abs(ent(field)-ent(states.map(s=>s.p)));ck(marginalDifference<1e-12,"field entropy");
  return {K,kind,b0,L,mass,tailEnergy:Math.max(0,1-ein),w,entropy:H,deltaErgotropy,variance:second-w*w,probDown:lo,probUp:hi,probStay:pop[b0],crossover:H>1e-14?w/H:null,deltaF_at_0_1:w-.1*H,ledger:ein-eout-w,fieldEntropyDifference:marginalDifference,pop:pop.map((v,i)=>({shift:i-b0,p:v})).filter(z=>z.p>0)};
 }
 let cases=[];for(let K of [16,32,64,128])for(let kind of ["identity","witness","sort"])cases.push(calc(K,kind));
 let fine=cases.find(z=>z.K===128&&z.kind==="sort"),ref=cases.find(z=>z.K===64&&z.kind==="sort");
 ck(Math.abs(ref.w-.0264249102359132)<1e-12&&Math.abs(fine.w-ref.w)<1e-12&&Math.abs(fine.entropy-ref.entropy)<1e-12,"archive/refinement");
 ck(cases.filter(z=>z.kind==="witness").every(z=>Math.abs(z.w-24/2401)<1e-13&&Math.abs(z.entropy-.16767056056356533)<1e-12),"witness");
 ck(cases.filter(z=>z.kind==="identity").every(z=>Math.abs(z.w)<1e-14&&z.entropy<1e-12),"identity");
 return {status:"PASS",startingCommit:"94c0250d929755f75e37696a805beaf42f12fcf3",reviewedRefresh:"7068070deffc2d8e8adaf1fbdb09e0ea82883392",runtime:"ECMAScript isolate; version unavailable",cases,refinement:{work:Math.abs(fine.w-ref.w),entropy:Math.abs(fine.entropy-ref.entropy)}};
}
if(typeof console!=="undefined")console.log(JSON.stringify(main(),null,2));
