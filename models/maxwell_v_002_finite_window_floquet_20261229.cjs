"use strict";
// MAXWELL-V-002: finite-window Floquet count-ledger acceptance diagnostic.
// Uses Theo VIII002 strict static detuning and driven gap; no master-equation sweep.
function review(){
  let checks=0,maxResidual=0;
  const eq=(a,b,label)=>{checks++;const d=Math.abs(a-b);maxResidual=Math.max(maxResidual,d);if(!(d<=2e-12*Math.max(1,Math.abs(a),Math.abs(b))))throw Error(label+": "+a+" vs "+b)};
  const ck=(ok,label)=>{checks++;if(!ok)throw Error(label)};
  const gauges=[[0,0],[1,0],[3,-2],[-1,0]];
  // e_i in carrier-frequency units; counts may be pathwise integers or expected counts.
  function ledger(R,m,down,up){
    const eps=[R/2+m[0],-R/2+m[1]];
    const kd=1-m[0]+m[1],ku=1-m[1]+m[0];
    const nd=eps[0]-eps[1]+kd,nu=eps[1]-eps[0]+ku;
    const dpPlus=up-down,deltaQuasi=(eps[0]-eps[1])*dpPlus;
    const harmonic=kd*down+ku*up,photons=nd*down+nu*up;
    eq(nd,1+R,"down frequency");eq(nu,1-R,"up frequency");
    eq(harmonic-deltaQuasi,photons,"finite-window count identity");
    eq(harmonic-(down+up),(m[0]-m[1])*dpPlus,"gauge endpoint difference");
    return {gauge:m,downCount:down,upCount:up,deltaUpperPopulation:dpPlus,
      downHarmonic:kd,upHarmonic:ku,photonEnergy:photons,harmonicEnergy:harmonic,deltaQuasienergy:deltaQuasi};
  }
  const R=.15,omega0=1+R,decayed=-Math.expm1(-1);
  // No physical drive, initially excited, a single allowed spontaneous downward jump.
  const staticExpected=gauges.map(m=>{
    const r=ledger(R,m,decayed,0);
    const change=-omega0*decayed,physicalWork=r.photonEnergy+change;
    eq(physicalWork,0,"static expected physical work");
    return {...r,deltaPhysicalEnergy:change,physicalDriveWork:physicalWork};
  });
  const staticPath=gauges.map(m=>{
    const r=ledger(R,m,1,0);
    eq(r.photonEnergy,omega0,"single spontaneous photon");
    eq(r.photonEnergy-omega0,0,"static path physical drive");
    return {...r,deltaPhysicalEnergy:-omega0,physicalDriveWork:r.photonEnergy-omega0};
  });
  const nullRows=gauges.map(m=>{const r=ledger(R,m,0,0);eq(r.harmonicEnergy,0,"no-event harmonic null");eq(r.photonEnergy,0,"no-event photon null");return r});
  const drivenR=Math.hypot(-.15,.10);
  // A permitted down-up event pair returns the branch label in the driven model.
  const closedBranch=gauges.map(m=>{const r=ledger(drivenR,m,1,1);eq(r.harmonicEnergy,2,"closed branch harmonic invariance");eq(r.photonEnergy,2,"closed branch radiant energy");eq(r.deltaQuasienergy,0,"closed branch endpoint");return r});
  ck(staticPath[0].harmonicEnergy===1&&staticPath[1].harmonicEnergy===0&&staticPath[2].harmonicEnergy===-4,"same photon, different apparent drive");
  return {scope:"analytic conditional count ledger only, no calibrated state or device",units:"energy/hbar carrier frequency",static:{deltaOverCarrier:R,OmegaOverCarrier:0,windowOverLifetime:1,initialExcitedProbability:1,decayedProbability:decayed,expected:staticExpected,singleEvent:staticPath,null:nullRows},closedBranch,checks,maxResidual};
}
if(typeof module!=="undefined")module.exports={review};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(review(),null,2));
