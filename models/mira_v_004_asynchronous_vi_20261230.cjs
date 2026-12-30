'use strict';
// MIRA-V-004: exact-rational reference for independently sampled V/I envelopes.
// Replay: node models/mira_v_004_asynchronous_vi_20261230.cjs
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r;}return a;}
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('zero denominator');if(d<0n){n=-n;d=-d;}const g=gcd(n,d);this.n=n/g;this.d=d/g;}
 add(b){b=q(b);return new Q(this.n*b.d+b.n*this.d,this.d*b.d);}
 neg(){return new Q(-this.n,this.d);}
 sub(b){return this.add(q(b).neg());}
 mul(b){b=q(b);return new Q(this.n*b.n,this.d*b.d);}
 div(b){b=q(b);return new Q(this.n*b.d,this.d*b.n);}
 cmp(b){b=q(b);const x=this.n*b.d-b.n*this.d;return x<0n?-1:x>0n?1:0;}
 abs(){return this.n<0n?this.neg():this;}
 toString(){return this.d===1n?String(this.n):this.n+'/'+this.d;}
}
function q(x){if(x instanceof Q)return x;if(typeof x==='number'&&!Number.isSafeInteger(x))throw Error('use exact integer or [n,d]');return Array.isArray(x)?new Q(x[0],x[1]):new Q(x);}
const min=(...a)=>a.reduce((x,y)=>x.cmp(y)<=0?x:y),max=(...a)=>a.reduce((x,y)=>x.cmp(y)>=0?x:y);
function uniq(xs){return xs.sort((a,b)=>a.cmp(b)).filter((v,i,a)=>!i||v.cmp(a[i-1]));}
function channel(spec){
 const t=spec.t.map(q),l=spec.l.map(q),u=spec.u.map(q),k=q(spec.k),floor=q(spec.floor),cap=q(spec.cap);
 if(t.length<2||l.length!==t.length||u.length!==t.length||k.cmp(0)<0||floor.cmp(cap)>0||
 t.some((v,i)=>i>0&&v.cmp(t[i-1])<=0)||l.some((v,i)=>v.cmp(u[i])>0))throw Error('invalid channel');
 // Direct all-sample cones. All caps finite, hard and simultaneous.
 const low=x=>max(floor,...l.map((v,i)=>v.sub(k.mul(x.sub(t[i]).abs()))));
 const high=x=>min(cap,...u.map((v,i)=>v.add(k.mul(x.sub(t[i]).abs()))));
 const feasible=t.every((x,i)=>max(floor,l[i]).cmp(high(x))<=0&&min(cap,u[i]).cmp(low(x))>=0)&&
   t.every((x,i)=>max(floor,l[i]).cmp(min(cap,u[i]))<=0);
 // For a feasible channel, all relevant possible affine breakpoints.
 const knots=t.slice();
 if(feasible&&k.cmp(0)>0){
   for(let j=0;j<t.length-1;j++){
     const a=t[j],b=t[j+1],h=b.sub(a);
     for(const [f,c] of [[high,cap],[x=>low(x).neg(),floor.neg()]]){
       const A=f(a),B=f(b);
       // tent intersection and cap intersections, in exact arithmetic.
       const x=B.sub(A).add(k.mul(h)).div(k.mul(2));
       for(const y of [x,c.sub(A).div(k),h.sub(c.sub(B).div(k))]){
        if(y.cmp(0)>0&&y.cmp(h)<0)knots.push(a.add(y));
       }
     }
   }
 }
 return {t,k,floor,cap,feasible,knots:uniq(knots),low,high};
}
function bound(vSpec,iSpec,start,end,refine=1){
 const v=channel(vSpec),i=channel(iSpec),a=q(start),b=q(end);
 if(!Number.isSafeInteger(refine)||refine<1||a.cmp(b)>=0||
 [v,i].some(c=>a.cmp(c.t[0])<0||b.cmp(c.t.at(-1))>0))throw Error('outside common support or invalid interval');
 if(!v.feasible||!i.feasible)return {feasible:false};
 const xs=uniq([a,b,...v.knots,...i.knots].filter(x=>x.cmp(a)>=0&&x.cmp(b)<=0));
 let lower=q(0),upper=q(0),subintervals=0;
 let signFixed=true;
 for(let j=1;j<xs.length;j++){
   const h=xs[j].sub(xs[j-1]).div(refine);
   for(let s=0;s<refine;s++){
    const x=xs[j-1].add(h.mul(s)),y=x.add(h);
    const vv=[[v.low(x),v.low(y)],[v.high(x),v.high(y)]],ii=[[i.low(x),i.low(y)],[i.high(x),i.high(y)]];
    // Each feasible instantaneous product lies between four corner products.
    // Each corner is a quadratic in Bernstein basis, with nonnegative weights.
    const cs=[];for(const [va,vb] of vv)for(const [ia,ib] of ii)
      cs.push([va.mul(ia),va.mul(ib).add(vb.mul(ia)).div(2),vb.mul(ib)]);
    let lo=q(0),hi=q(0);
    for(let r=0;r<3;r++){lo=lo.add(min(...cs.map(c=>c[r])));hi=hi.add(max(...cs.map(c=>c[r])));}
    lower=lower.add(lo.mul(h).div(3));upper=upper.add(hi.mul(h).div(3));subintervals++;
    const sign=c=>c.floor.cmp(0)>=0||c.cap.cmp(0)<=0;
    signFixed&&=sign(v)&&sign(i);
   }
 }
 return {feasible:true,lower,upper,signFixed,subintervals};
}
function view(x){return x.feasible?{feasible:true,lower_J:x.lower.toString(),upper_J:x.upper.toString(),signFixed:x.signFixed,subintervals:x.subintervals}:{feasible:false};}
function run(){
 const started=process.hrtime.bigint();let checks=0;const ck=(v,m)=>{checks++;if(!v)throw Error(m);};
 const eq=(x,y,m)=>ck(q(x).cmp(y)===0,m+': '+x+' vs '+y);
 // Enumerate all piecewise linear lattice paths independently, dt=.5,
 // V/I value spacing .5, each with K=1; integrate product exactly in units 1/48 J.
 function paths(lo,hi){let p=[];function rec(a){if(a.length===5){p.push(a);return;}
  for(let x=2*lo;x<=2*hi;x++){if(!a.length||Math.abs(x-a.at(-1))<=1)rec([...a,x]);}}rec([]);return p;}
 function allowed(p,ts,l,u){return ts.every((t,j)=>p[2*t]>=2*l[j]&&p[2*t]<=2*u[j]);}
 function extrema(vs,is){let lo=Infinity,hi=-Infinity,no=0;for(const v of vs)for(const i of is){
   let z=0;for(let j=1;j<5;j++)z+=2*v[j-1]*i[j-1]+v[j-1]*i[j]+v[j]*i[j-1]+2*v[j]*i[j];
   lo=Math.min(lo,z);hi=Math.max(hi,z);no++;
  }return {lo,hi,no};}
 const vt=[0,2],it=[0,1,2],iv=[[0,0],[0,1],[1,1]],pos=paths(0,1),signed=paths(-1,1);
 let positiveFixtures=0,positivePairs=0,signedFixtures=0,signedPairs=0,negativeFixtures=0,infeasible=0;
 const sp=(t,a,k=1,floor=0,cap=1)=>({t,l:a.map(x=>x[0]),u:a.map(x=>x[1]),k,floor,cap});
 for(const a of iv)for(const b of iv)for(const c of iv)for(const d of iv)for(const e of iv){
   const vs=sp(vt,[a,b]),is=sp(it,[c,d,e]),vpaths=pos.filter(p=>allowed(p,vt,vs.l,vs.u)),ipaths=pos.filter(p=>allowed(p,it,is.l,is.u));
   const ref=extrema(vpaths,ipaths),z=bound(vs,is,0,2);positiveFixtures++;
   ck(z.feasible===(ref.no>0),'nonnegative feasibility');if(!ref.no){infeasible++;continue;}
   positivePairs+=ref.no;
   eq(z.lower,[ref.lo,48],'nonnegative exact min');eq(z.upper,[ref.hi,48],'nonnegative exact max');
   const neg={...is,l:is.u.map(x=>-x),u:is.l.map(x=>-x),floor:-1,cap:0};
   const zn=bound(vs,neg,0,2);negativeFixtures++;
   eq(zn.lower,[-ref.hi,48],'negative exact min');eq(zn.upper,[-ref.lo,48],'negative exact max');
 }
 // General signed case: deterministic interval fixtures, compare complete lattice
 // path pairs when feasible, and check monotonicity when subdivided.
 const all=[[-1,-1],[-1,0],[-1,1],[0,0],[0,1],[1,1]];
 let state=1234567;const rand=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n;};
 for(let s=0;s<96;s++){
   const vs=sp(vt,[all[rand(6)],all[rand(6)]],1,-1,1),is=sp(it,[all[rand(6)],all[rand(6)],all[rand(6)]],1,-1,1);
   const vpaths=signed.filter(p=>allowed(p,vt,vs.l,vs.u)),ipaths=signed.filter(p=>allowed(p,it,is.l,is.u));
   const ref=extrema(vpaths,ipaths),z=bound(vs,is,0,2),r=bound(vs,is,0,2,4);signedFixtures++;
   ck(z.feasible===(ref.no>0)&&r.feasible===z.feasible,'signed feasibility');if(!ref.no){infeasible++;continue;}
   signedPairs+=ref.no;
   ck(z.lower.cmp([ref.lo,48])<=0&&z.upper.cmp([ref.hi,48])>=0,'signed outer range');
   ck(r.lower.cmp([ref.lo,48])<=0&&r.upper.cmp([ref.hi,48])>=0,'refined signed outer range');
   ck(r.lower.cmp(z.lower)>=0&&r.upper.cmp(z.upper)<=0,'refinement monotone');
 }
 const controls={};
 // Nonlocal contradiction, no extrapolation.
 const bad=sp([0,1,2],[[0,0],[0,3],[3,3]],1,0,3);
 ck(!bound(bad,sp(it,[[0,1],[0,1],[0,1]]),0,2).feasible,'nonlocal contradiction');
 try{bound(sp(vt,[[0,1],[0,1]]),sp(it,[[0,1],[0,1],[0,1]]),-1,2);throw Error('no refusal');}catch(e){ck(e.message.includes('outside common support'),'coverage');}
 // Voltage constant in [1,2], current uniquely ramps -1 to +1, all feasible actual integrals zero.
 const vconst={t:[0,2],l:[1,1],u:[2,2],floor:1,cap:2,k:0},
   iramp={t:[0,2],l:[-1,1],u:[-1,1],floor:-1,cap:1,k:1};
 const bipolar=bound(vconst,iramp,0,2,2);controls.signedOuterNotSharp=view(bipolar);
 eq(bipolar.lower,[-1,2],'signed conservative min');eq(bipolar.upper,[1,2],'signed conservative max');
 // False positive: every V reading 100 V at quarter-seconds, every I reading
 // 1 A at three-quarter-seconds. Nonoverlapping periodic triangular signals
 // with the declared slew bounds give pointwise P=0; constant signals give 100W.
 const ts=(first,n)=>Array.from({length:n},(_,j)=>[first+4*j,4]);
 const fixed=(t,p,k)=>({t,l:t.map(()=>p),u:t.map(()=>p),floor:0,cap:p,k});
 const fv=fixed(ts(-3,6),100,400),fi=fixed(ts(-1,6),1,4);
 const falsePositive=bound(fv,fi,0,4);eq(falsePositive.lower,0,'disjoint pulse lower');eq(falsePositive.upper,400,'constant upper');
 controls.falsePositive={...view(falsePositive),nominalPairedPower_W:100,nominalEnergy_J:400,admissibleDisjointPulseEnergy_J:0,admissibleConstantEnergy_J:400};
 // Hidden import: V 100V at half-integer peaks, I 0A at integers.
 // Aligned triangular true V=100 f, I=3 f, f=2min(x,1-x), has 100 J/s integral.
 // A constant 100V and upper I triangle has 150 J/s, zero current alternative gives zero.
 const hv=fixed(ts(-2,6),100,200),hi={t:[0,1,2,3,4],l:[0,0,0,0,0],u:[0,0,0,0,0],floor:0,cap:3,k:6};
 const hidden=bound(hv,hi,0,4);eq(hidden.lower,0,'hidden lower');eq(hidden.upper,600,'hidden upper');
 const actualInput=q(100).mul(3).mul([1,3]).mul(4);eq(actualInput,400,'aligned pulse exact input');
 const knownOutput=q(400);eq(knownOutput.sub(actualInput),0,'ordinary zero residual');
 controls.hiddenImport={...view(hidden),nominalPairedImport_W:0,knownOutput_W:100,knownOutput_J:400,
   actualCompatibleInput_J:actualInput.toString(),actualCompatibleNet_J:'0',residualLower_J:knownOutput.sub(hidden.upper).toString()};
 // Large cap/slew fixture, exact arithmetic (no V002 virtual-area subtraction).
 const extremeV={t:[0,1],l:[0,0],u:[0,0],floor:0,cap:1,k:'36028797018963968'},
   unitI={t:[0,1],l:[1,1],u:[1,1],floor:1,cap:1,k:0};
 const extreme=bound(extremeV,unitI,0,1);eq(extreme.upper,['36028797018963967','36028797018963968'],'extreme exact');
 controls.extremeCap=view(extreme);
 // Check fixed quadrants against exact numeric fixture, including both negative.
 const negV={...vconst,l:[-2,-2],u:[-1,-1],floor:-2,cap:-1};
 const negI={t:[0,2],l:[-3,-3],u:[-2,-2],floor:-3,cap:-2,k:0};
 const both=bound(negV,negI,0,2);eq(both.lower,4,'both negative min');eq(both.upper,12,'both negative max');
 controls.bothNegative=view(both);
 return {scope:'MIRA-ASYNC-VI-01',runtime:'Node '+process.version,checks,positiveFixtures,negativeFixtures,signedFixtures,
  enumeratedPositivePaths:pos.length,enumeratedSignedPaths:signed.length,positivePairs,signedPairs,infeasible,
  controls,elapsed_ms:Number(process.hrtime.bigint()-started)/1e6,allPassed:true};
}
if(require.main===module)console.log(JSON.stringify(run(),null,2));
module.exports={Q,channel,bound,run};

