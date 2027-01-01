"use strict";
const assert=require("node:assert/strict");
const g=9.81,rho=1000,sigma=.0728,k0=Math.sqrt(rho*g/sigma),c0=(4*g*sigma/rho)**.25,w0=c0*k0;
const G=q=>Math.sqrt((q+q**3)/2), D=q=>(1+3*q*q)/(4*G(q)), F=(q,v)=>v*q-G(q);
const bisect=(fn,a,b)=>{let fa=fn(a);for(let i=0;i<100;i++){let m=(a+b)/2;if(m===a||m===b)return m;if(Math.sign(fn(m))===Math.sign(fa))a=m;else b=m;}return (a+b)/2;};
let checks=0;
function check(x,label){assert.ok(x,label);checks++;}
const near=(x,y,tol=1e-9)=>Math.abs(x-y)<=tol*Math.max(1,Math.abs(x),Math.abs(y));
function solve(v){
  if(v<=1)return {v,U_m_s:v*c0,maxPositiveHz:0,positiveBranches:0};
  const qp=v*v+Math.sqrt(v**4-1), qm=1/qp, qstar=bisect(q=>D(q)-v,1,qp), w=F(qstar,v);
  const qlo=bisect(q=>F(q,v)-w/2,qm,qstar), qhi=bisect(q=>F(q,v)-w/2,qstar,qp);
  // Signed canonical energy flux per unit transverse width at fixed positive
  // comoving wave energy density E (J/m^2): |P|/(E*c0)=F/G * |v-D|.
  // Numerical golden section on each continuous lobe, cross-check dense mesh.
  const flux=q=>Math.max(0,F(q,v))/G(q)*Math.abs(v-D(q));
  const maximize=(a,b)=>{const r=(Math.sqrt(5)-1)/2;let l=b-r*(b-a),h=a+r*(b-a);for(let i=0;i<100;i++){if(flux(l)<flux(h)){a=l;l=h;h=a+r*(b-a);}else{b=h;h=l;l=b-r*(b-a);}}let q=(a+b)/2;return {q,normalizedFlux:flux(q),speedEquivalent_m_s:c0*flux(q),labHz:F(q,v)*w0/(2*Math.PI)};};
  const fluxLobes=[maximize(qm,qstar),maximize(qstar,qp)];
  const depth=5/(k0*qm);
  // At kh>=5 throughout the deep-water positive band, reduction of intrinsic
  // frequency is bounded by 2 exp(-2kh); no global finite-depth claim.
  const bandErrorHz=2*G(qp)*w0*Math.exp(-10)/(2*Math.PI);
  return {v,U_m_s:c0*v,qminus:qm,qplus:qp,qstar,maxPositiveHz:w*w0/(2*Math.PI),w,
    halfBandHz:w*w0/(4*Math.PI),halfBandRoots:[qlo,qhi],groupVelocities_m_s:[c0*(v-D(qlo)),c0*(v-D(qhi))],
    fluxLobes,minimumDepthForKh5_m:depth,bandErrorBound_Hz:bandErrorHz,capillaryOnlyMaxHz:(8*v**3/27)*w0/(2*Math.PI),
    flowKineticFlux_W_m2:.5*rho*(c0*v)**3};
}
function inverse(hz){
 const w=hz*2*Math.PI/w0;
 let b=2;while(b*D(b)-G(b)<w)b*=2;
 const q=bisect(q=>q*D(q)-G(q)-w,1,b),v=D(q);
 return {hz,q,v,U_m_s:v*c0,identityResidual:F(q,v)-w};
}
const rows=[.75,1,1.001,1.01,1.05,1.1,1.25,1.5,2,3].map(solve);
const inverseRows=[.01,.1,.5,1,2,5,10,20].map(inverse);
for(let j=1;j<=100;j++){
 const v=1+j/100;
 const r=solve(v),{qminus:a,qplus:b,qstar:m,w}=r;
 check(near(a*b,1),"reciprocal endpoints");
 check(near(F(a,v),0)&&near(F(b,v),0),"zero-frequency endpoints");
 check(a<m&&m<b&&m>1&&w>0,"interior maximum");
 check(near(D(m),v),"stationarity");
 check(w<8*v**3/27,"capillary-only overestimate");
 check(r.groupVelocities_m_s[0]>0&&r.groupVelocities_m_s[1]<0,"opposite group signs");
 for(let i=0;i<=200;i++){
  const q=a+(b-a)*i/200, physical=c0*v*(q*k0)-Math.sqrt(g*q*k0+sigma/rho*(q*k0)**3);
  check(near(physical/w0,F(q,v)),"dimensional dispersion");
  check(F(q,v)<=w+1e-10,"sampled maximum");
  const flux=Math.max(0,F(q,v))/G(q)*Math.abs(v-D(q));
  check(flux<=Math.max(...r.fluxLobes.map(z=>z.normalizedFlux))+1e-10,"sampled fixed-energy flux maximum");
  const kh=q*k0*r.minimumDepthForKh5_m;
  const correction=(1-Math.sqrt(Math.tanh(kh)))*G(q)*w0/(2*Math.PI);
  check(correction>=0 && correction<=r.bandErrorBound_Hz+1e-12,"finite depth correction within deep band");
 }
 const ir=inverse(r.maxPositiveHz);
 check(near(ir.v,v),"inverse round trip");
}
for(const r of inverseRows){check(Math.abs(r.identityResidual)<1e-10,"inverse residual");check(near(solve(r.v).maxPositiveHz,r.hz),"target round trip");}
const asymptotic=[1e-2,1e-3,1e-4,1e-5].map(d=>{const r=solve(1+d);return {delta:d,peakQShiftOverDelta:(r.qstar-1)/d,excessBandwidthOverDeltaSquared:(r.w-d)/(d*d),widthOverSqrtDelta:(r.qplus-r.qminus)/Math.sqrt(d),fluxOverDeltaTo3Over2:r.fluxLobes.map(z=>z.normalizedFlux/d**1.5),scaledFluxOptima:r.fluxLobes.map(z=>(z.q-1)/(2*Math.sqrt(d)))};});
check(Math.abs(asymptotic.at(-1).peakQShiftOverDelta-2)<.001,"near-threshold peak shift");
check(Math.abs(asymptotic.at(-1).excessBandwidthOverDeltaSquared-1)<.001,"near-threshold bandwidth");
check(Math.abs(asymptotic.at(-1).widthOverSqrtDelta-4)<.001,"near-threshold width");
check(asymptotic.at(-1).fluxOverDeltaTo3Over2.every(x=>Math.abs(x-2/(3*Math.sqrt(3)))<.005),"fixed-energy flux scaling");
check(asymptotic.at(-1).scaledFluxOptima.every(x=>Math.abs(Math.abs(x)-1/Math.sqrt(3))<.005),"scaled flux optimum");
const high=solve(100);
check(near(high.w/(8*100**3/27),1,1e-6),"large speed capillary asymptote");
check(rows[0].positiveBranches===0&&rows[1].positiveBranches===0,"no positive negative-action branch at/below threshold");
console.log(JSON.stringify({scope:"ideal linear deep-water uniform current; representative water, not measured",parameters:{g,rho,sigma,k0_rad_m:k0,cmin_m_s:c0,lambda0_m:2*Math.PI/k0,frequencyScale_Hz:w0/(2*Math.PI)},rows,inverseRows,asymptotic,checks},null,2));
