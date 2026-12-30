function analyze(){
 let checks=0,maxEqResidual=0,maxBoundExcess=0;
 const eq=(a,b,tol=2e-12)=>{let d=Math.abs(a-b);if(d>tol*Math.max(1,Math.abs(a),Math.abs(b)))throw Error("eq "+a+" "+b);maxEqResidual=Math.max(maxEqResidual,d);checks++};
 const le=(a,b,tol=3e-12)=>{maxBoundExcess=Math.max(maxBoundExcess,a-b);if(a>b+tol*Math.max(1,Math.abs(a),Math.abs(b)))throw Error("bound "+a+" "+b);checks++};
 const pi=Math.PI;
 let seed=0x507e0219;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 function ready(n){const re=Array(2**n).fill(0),im=re.slice();re[0]=1;return [re,im]}
 // exact Pauli-string pulse e^{-i a P}; ops indexed [i,'X'|'Y'|'Z'].
 function pulse(state,a,ops){const [r,i]=state,M=r.length,c=Math.cos(a),s=Math.sin(a),R=r.map(v=>c*v),I=i.map(v=>c*v);
 for(let j=0;j<M;j++){let k=j,phase=0;for(const [bit,op] of ops){const v=(j>>bit)&1;if(op==='X')k^=1<<bit;else if(op==='Y'){k^=1<<bit;phase+=(v?3:1)}else if(op==='Z')phase+=v?2:0;else throw Error("op");}
 // -i times e^{i phase*pi/2}
 phase=(phase+3)%4;let u=r[j],v=i[j],x=phase===0?u:phase===1?-v:phase===2?-u:v,y=phase===0?v:phase===1?u:phase===2?-v:-u;
 R[k]+=s*x;I[k]+=s*y;
 }return [R,I]}
 function stats(state,n){const [r,i]=state,p0=Array(n).fill(0),p1=p0.slice();let z=0;for(let j=0;j<r.length;j++){const p=r[j]**2+i[j]**2;z+=p;for(let a=0;a<n;a++){if((j>>a)&1)p1[a]+=p;else p0[a]+=p;}}
 return {z,angles:p0.map((p,a)=>Math.atan2(Math.sqrt(p1[a]),Math.sqrt(p))),p1:p1.map(p=>p/z)}}
 function allowed(n,type){
 let e=Array.from({length:n},(_,i)=>[i]);
 if(type==="path")for(let j=0;j<n-1;j++)e.push([j,j+1]);
 if(type==="star")for(let j=1;j<n;j++)e.push([0,j]);
 if(type==="complete")for(let j=0;j<n;j++)for(let k=j+1;k<n;k++)e.push([j,k]);
 return e}
 const topo=[];
 for(const n of [2,3,4,5,6,8,9])for(const type of ["local","path","star"]){
 const edges=allowed(n,type),weights=Array.from({length:n},(_,i)=>type==="star"?(i===0?0:1):type==="path"?(i%2===0?1:0):1);
 for(const X of edges)le(X.reduce((a,i)=>a+weights[i],0),1);
 let blocks=[];
 if(type==="local")blocks=Array.from({length:n},(_,i)=>[i]);
 if(type==="path")for(let j=0;j<n;j+=2)blocks.push(j+1<n?[j,j+1]:[j]);
 if(type==="star")blocks=[[0,1],...Array.from({length:n-2},(_,j)=>[j+2])];
 let S=ready(n),action=0,weightedAction=0;for(const X of blocks){S=pulse(S,pi/2,X.map(i=>[i,"X"]));action+=pi/2;weightedAction+=pi/2*X.length;}
 const a=stats(S,n);eq(a.z,1);a.angles.forEach(v=>eq(v,pi/2));a.p1.forEach(p=>eq(p,1));
 const dualLower=weights.reduce((s,v)=>s+v,0)*pi/2;eq(action,dualLower);eq(weightedAction,n*pi/2);
 topo.push({n,type,dualWeights:weights,blocks,action_hbar:action,supportWeightedAction_hbar:weightedAction,normalizedFullChargeTime:action,meanPower_In_DeltaLambda_over_hbar:n/action,speedup_vs_local:n*pi/2/action});
 }
 const blocks=[];
 for(const n of [2,4,6,8])for(const k of [1,2,3,4].filter(k=>k<=n&&n%k===0))for(const target of [.5,.9,1]){
 const theta=Math.asin(Math.sqrt(target)),m=n/k;let state=ready(n);
 // Exact disjoint block Pauli X product; acts as 0...0 <-> 1...1 on reached block subspace.
 for(let b=0;b<m;b++){const ids=Array.from({length:k},(_,j)=>b*k+j);state=pulse(state,theta,ids.map(i=>[i,"X"]));}
 const p=stats(state,n);eq(p.z,1);p.p1.forEach(z=>eq(z,target));p.angles.forEach(z=>eq(z,theta));const action=m*theta,weighted=k*action;eq(weighted,n*theta);
 blocks.push({n,k,target,action_hbar:action,supportWeightedAction_hbar:weighted,normalizedTime:action,storedEnergyInGapUnits:p.p1.reduce((s,v)=>s+v,0),jointAllChargedProbability:state[0][2**n-1]**2+state[1][2**n-1]**2});
 }
 let pulses=0;const random=[];
 for(let run=0;run<100;run++){
 const n=6,type=["local","path","star","complete"][run%4],es=allowed(n,type),w=Array.from({length:n},(_,i)=>type==="local"?1:type==="path"?(i%2===0?1:0):type==="star"?(i===0?0:1):.5);
 for(const X of es)le(X.reduce((s,i)=>s+w[i],0),1);
 let state=ready(n),act=0,inc=0,incident=Array(n).fill(0);let prev=stats(state,n);
 for(let t=0;t<20;t++){const X=es[Math.floor(rnd()*es.length)],a=(rnd()-.5)*pi,ops=X.map(i=>[i,["X","Y","Z"][Math.floor(3*rnd())]]);
 state=pulse(state,a,ops);let s=stats(state,n);eq(s.z,1,4e-12);act+=Math.abs(a);inc+=X.length*Math.abs(a);X.forEach(i=>incident[i]+=Math.abs(a));
 for(let i=0;i<n;i++){le(Math.abs(s.angles[i]-prev.angles[i]),X.includes(i)?Math.abs(a):0);le(s.angles[i],incident[i]);}
 le(s.angles.reduce((v,a,i)=>v+a*w[i],0),act);le(s.angles.reduce((v,a)=>v+a,0),inc);prev=s;pulses++;
 }
 random.push({type,n,action_hbar:act,supportWeightedAction_hbar:inc,finalAngles:prev.angles,dualAngleSum:prev.angles.reduce((s,v,i)=>s+v*w[i],0)});
 }
 return {topo,blocks,random,checks,pulses,maxEqResidual,maxBoundExcess,seed:"0x507e0219",units:"hbar=1, gap=1, amplitude budget Lambda=1; actual joules and seconds require physical couplings"}
}
console.log(JSON.stringify(analyze(),null,2));
