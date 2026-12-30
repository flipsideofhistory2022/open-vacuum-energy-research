'use strict';
// MIRA-V-002 | exact continuous piecewise-linear envelopes, binary64 demonstration.
// Replay: node models/mira_v_002_intersample_energy_20261230.cjs
function upperKnots(t,u,k) {
  const a=u.slice();
  for(let i=1;i<a.length;i++) a[i]=Math.min(a[i],a[i-1]+k*(t[i]-t[i-1]));
  for(let i=a.length-2;i>=0;i--) a[i]=Math.min(a[i],a[i+1]+k*(t[i+1]-t[i]));
  return a;
}
function upperGap(a,b,h,k,cap) {
  if(k===0) return h*a;
  const d=b-a, peak=(a+b+k*h)/2, above=Math.max(0,peak-cap);
  return h*(a+b)/2+(k*h*h-d*d/k)/4-above*above/k;
}
function bounds(t,lo,hi,k,floor=-Infinity,cap=Infinity) {
  if(t.length<2||lo.length!==t.length||hi.length!==t.length||
    !Number.isFinite(k)||k<0||!(floor<=cap)||floor===Infinity||cap===-Infinity||
    t.some((x,i)=>!Number.isFinite(x)||(i>0&&x<=t[i-1]))||
    lo.some((x,i)=>!Number.isFinite(x)||!Number.isFinite(hi[i])||x>hi[i]))
    throw Error('invalid contract');
  const l=lo.map(x=>Math.max(x,floor)),u=hi.map(x=>Math.min(x,cap));
  if(l.some((x,i)=>x>u[i])) return {feasible:false};
  const U=upperKnots(t,u,k),negL=upperKnots(t,l.map(x=>-x),k);
  const L=negL.map(x=>-x);
  if(l.some((x,i)=>x>U[i])) return {feasible:false};
  let upper=0,lower=0;
  for(let i=0;i<t.length-1;i++){
    const h=t[i+1]-t[i];
    upper+=upperGap(U[i],U[i+1],h,k,cap);
    lower-=upperGap(negL[i],negL[i+1],h,k,-floor);
  }
  return {feasible:true,lower,upper,L,U};
}
// Independent direct all-sample envelopes, no recursive knot or area formula.
function direct(t,l,u,k,floor,cap,x) {
  return [Math.max(floor,...l.map((v,i)=>v-k*Math.abs(x-t[i]))),
    Math.min(cap,...u.map((v,i)=>v+k*Math.abs(x-t[i])))];
}
function run(){
  const start=process.hrtime.bigint(); let count=0,maxMeshError=0,maxExactError=0;
  function ok(v,msg){count++;if(!v)throw Error(msg);}
  function eq(a,b,msg,tol=1e-10){const e=Math.abs(a-b);maxExactError=Math.max(maxExactError,e);ok(e<=tol,msg+' '+a+' != '+b);}
  // Lattice verifier: half-second steps, half-watt levels; K=1 W/s.
  // Samples/range integer: every exact cone kink lies on this grid.
  // Enumerate all feasible piecewise-linear paths independently, integrate via trapezoids.
  const configs=[[0,1,2],[0,1,3],[0,2,3]];
  const intervals=[];
  for(let l=-1;l<=2;l++)for(let u=l;u<=2;u++)intervals.push([l,u]);
  let fixtures=0,feasibleFixtures=0,infeasibleFixtures=0,enumeratedPaths=0;
  for(const t of configs){
    const paths=[],n=2*t[t.length-1];
    function visit(a){
      if(a.length===n+1){
        // scaled values are integer, actual W=a/2, dt=1/2s -> exact J=(a+b)/8.
        let e8=0;for(let i=1;i<a.length;i++)e8+=a[i-1]+a[i];
        paths.push({s:t.map(x=>a[2*x]),e8});return;
      }
      for(let p=-2;p<=4;p++)if(!a.length||Math.abs(p-a[a.length-1])<=1)visit([...a,p]);
    }
    visit([]);enumeratedPaths+=paths.length;
    for(const a of intervals)for(const b of intervals)for(const c of intervals){
      const l=[a[0],b[0],c[0]],u=[a[1],b[1],c[1]];
      let mn=Infinity,mx=-Infinity;
      for(const p of paths)if(p.s.every((v,i)=>v>=2*l[i]&&v<=2*u[i])){
        mn=Math.min(mn,p.e8);mx=Math.max(mx,p.e8);
      }
      const z=bounds(t,l,u,1,-1,2);fixtures++;
      ok(z.feasible===(mx!==-Infinity),'lattice feasibility');
      if(z.feasible){feasibleFixtures++;eq(z.lower,mn/8,'lattice min');eq(z.upper,mx/8,'lattice max');}
      else infeasibleFixtures++;
    }
  }
  // Deterministic randomized feasible case generation; exact dyadic inputs avoid
  // boundary-roundoff in feasibility; independent direct envelope + quadrature.
  let state=111;
  const random=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n;};
  const meshCases=240,N=512;let meshPoints=0;
  for(let s=0;s<meshCases;s++){
    const n=3+random(6),t=[0],base=[(random(17)-8)/4],k=(1+random(12))/4;
    for(let i=1;i<n;i++){
      const h=(1+random(8))/4;t.push(t[i-1]+h);
      base.push(base[i-1]+k*h*(random(9)-4)/4);
    }
    const floor=Math.min(...base)-random(5)/4,cap=Math.max(...base)+random(5)/4;
    const l=base.map(x=>x-random(9)/4),u=base.map(x=>x+random(9)/4);
    const z=bounds(t,l,u,k,floor,cap);
    ok(z.feasible,'generated feasible');
    for(let i=0;i<n;i++){
      const p=direct(t,l,u,k,floor,cap,t[i]);
      eq(z.L[i],p[0],'direct knot L');eq(z.U[i],p[1],'direct knot U');
      ok(z.L[i]>=l[i]-1e-10&&z.U[i]<=u[i]+1e-10,'sample bounds');
    }
    let qL=0,qU=0,err=0;
    for(let i=0;i<n-1;i++){
      const h=t[i+1]-t[i],step=h/N;err+=k*h*h/(4*N);
      for(let j=0;j<=N;j++){
        const x=t[i]+j*step,p=direct(t,l,u,k,floor,cap,x),w=(j===0||j===N)?0.5:1;
        qL+=w*step*p[0];qU+=w*step*p[1];meshPoints++;
        ok(p[0]<=p[1]+1e-10,'pointwise ordered');
        if(j!==0){
          const prev=direct(t,l,u,k,floor,cap,x-step);
          ok(Math.abs(p[0]-prev[0])<=k*step+1e-10,'L Lipschitz');
          ok(Math.abs(p[1]-prev[1])<=k*step+1e-10,'U Lipschitz');
        }
      }
    }
    maxMeshError=Math.max(maxMeshError,Math.abs(qL-z.lower),Math.abs(qU-z.upper));
    ok(Math.abs(qL-z.lower)<=err+1e-9,'mesh L certified error');
    ok(Math.abs(qU-z.upper)<=err+1e-9,'mesh U certified error');
  }
  const controls={};
  controls.exactRamp=bounds([0,2],[0,2],[0,2],1);
  eq(controls.exactRamp.lower,2,'ramp lower');eq(controls.exactRamp.upper,2,'ramp upper');
  controls.zeroSlew=bounds([0,2,5],[-3,1,0],[2,3,4],0,-5,5);
  eq(controls.zeroSlew.lower,5,'constant lower');eq(controls.zeroSlew.upper,10,'constant upper');
  controls.nonlocalConflict=bounds([0,1,2],[0,0,3],[0,3,3],1);
  ok(!controls.nonlocalConflict.feasible,'nonlocal conflict');
  controls.clipped=bounds([0,2],[0,0],[0,0],2,-0.5,1);
  eq(controls.clipped.upper,1.5,'cap clipped');eq(controls.clipped.lower,-0.875,'floor clipped');
  controls.signed=bounds([0,1],[-1,-1],[-1,-1],4);
  eq(controls.signed.lower,-2,'signed lower');eq(controls.signed.upper,0,'signed upper');
  controls.globalTightening=bounds([0,1,2],[0,-5,0],[0,5,0],1);
  eq(controls.globalTightening.lower,-1,'global lower');eq(controls.globalTightening.upper,1,'global upper');
  const t=Array.from({length:11},(_,i)=>i),sample=t.map(()=>1);
  const input=bounds(t,sample,sample,396,0);
  const output=bounds(t,t.map(()=>100),t.map(()=>100),0,0);
  const nominalInputJ=10,actualOutputJ=1000;
  eq(input.upper,1000,'hidden input upper');eq(output.lower,1000,'known output lower');
  const netLower=output.lower-input.upper,netUpper=output.upper-input.lower;
  eq(netLower,0,'net lower');ok(netUpper>0,'other traces possible');
  // Restored ideal buffer for a single repeated tent, initial SoC=12.375 J.
  // P_in=1+396*min(t,1-t); P_out=100; integrate at min/max and endpoint.
  function delta(x){return x<=.5?-99*x+198*x*x:delta(.5)+297*(x-.5)-198*(x*x-.25);}
  const deltas=[0,.25,.5,.75,1].map(delta);
  eq(deltas[1],-12.375,'buffer min');eq(deltas[3],12.375,'buffer max');eq(deltas[4],0,'restored');
  const hidden={seconds:10,samplePeriod_s:1,observedInput_W:1,certifiedHypotheticalSlew_W_per_s:396,
    inputBounds_J:[input.lower,input.upper],knownOutput_J:actualOutputJ,
    naiveInput_J:nominalInputJ,naiveApparentGain:actualOutputJ/nominalInputJ,
    naiveResidual_J:actualOutputJ-nominalInputJ,correctedNetInterval_J:[netLower,netUpper],
    admissibleTentPeak_W:199,idealBufferCapacity_J:Math.max(...deltas)-Math.min(...deltas),
    idealBufferStartEnd_J:12.375,exampleActualNet_J:0};
  return {scope:'MIRA-INTERSAMPLE-01',runtime:'Node '+process.version,assertions:count,fixtures,feasibleFixtures,infeasibleFixtures,enumeratedPaths,meshCases,meshPoints,meshSubintervalsPerGap:N,maxExactError,maxMeshError,controls,hidden,elapsed_ms:Number(process.hrtime.bigint()-start)/1e6,allPassed:true};
}
if(require.main===module)console.log(JSON.stringify(run(),null,2));
module.exports={bounds,run};

