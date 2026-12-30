// ASTER-V-008 owner check of pinned source-return receipt, not a model replay.
function checkOwner(receipt){
 let n=0,max=0;const ck=(c,m)=>{n++;if(!c)throw Error(m)},eq=(a,b,m)=>{const err=Math.abs(a-b);max=Math.max(max,err);ck(err<=2e-12*Math.max(1,Math.abs(a),Math.abs(b)),m)};
 const c=2000,v=3600,pc=.255,ph=.814;
 const E=[-480,-576,1116,420],W=E[0]-E[1]+E[2]-E[3],Qh=E[2]-E[1],reject=E[3]-E[0];
 // Exact integer extrema in Hz: each component rounding uncertainty .005 yields energy +/-[10,18,18,10].
 const [ec,eh]=[c/200,v/200],Qmin=Qh-2*eh,Qmax=Qh+2*eh,Rmin=reject-2*ec,Rmax=reject+2*ec;
 const Wmin=Qmin-Rmax,Wmax=Qmax-Rmin,etaMin=1-Rmax/Qmin,etaMax=1-Rmin/Qmax;
 eq(W,receipt.exp.Wout,"central W");eq(Qh,receipt.exp.Qh,"central Qh");eq(-reject,receipt.exp.Qc,"central Qc");
 eq(W/Qh,receipt.exp.eta,"central ratio");eq(Wmin,receipt.roundingOnly.Wout[0],"W min");eq(Wmax,receipt.roundingOnly.Wout[1],"W max");
 eq(etaMin,receipt.roundingOnly.eta[0],"eta min");eq(etaMax,receipt.roundingOnly.eta[1],"eta max");
 eq(Qmin,receipt.roundingOnly.Qh[0],"Q min");eq(Qmax,receipt.roundingOnly.Qh[1],"Q max");
 const Wad=(v-c)*(ph-pc),etaOtto=1-c/v;
 eq(Wad,receipt.Wadi,"ideal work");eq(etaOtto,receipt.otto,"Otto ratio");
 ck(etaMin<=etaOtto+1e-15&&etaMax>etaOtto,"rounded ratio can tie");ck(Wmax<Wad,"rounding robust lower work");
 const a=1-2*pc,b=2*ph-1,s=a+b;
 const workSlope=c*b-v*a;
 const etaAt=(a,b,xi)=>{
  const Q=v*((a+b)/2-xi*a),W=(v-c)*(a+b)/2+xi*(c*b-v*a);
  const delta=(c/v)*(2*xi*(b-a))/(a+b-2*xi*a);
  return {Q,W,eta:W/Q,delta,workChange:xi*(c*b-v*a)};
 };
 let positive=etaAt(a,b,.1),noStroke=etaAt(a,b,0),equal=etaAt(.4,.4,.1),both=etaAt(.2,.8,.1);
 eq(positive.eta,receipt.eta2,"corrected source expression");eq(positive.eta-etaOtto,positive.delta,"efficiency difference");
 eq(positive.W-Wad,positive.workChange,"work slope identity");ck(positive.delta>0&&positive.workChange<0,"opposite signs actual population params");
 eq(noStroke.eta,etaOtto,"adiabatic eta");eq(noStroke.W,Wad,"adiabatic W");
 eq(equal.delta,0,"equal inversion magnitude");ck(equal.workChange<0,"equal magnitude work loss");
 ck(both.delta>0&&both.workChange>0,"distinct algebraic both-gain control");
 ck(Math.abs(receipt.eta1-positive.eta)>1e-3,"inherited equation caution");
 return {checks:n,max_absolute_residual:max,central:{W,Qh,reject,eta:W/Qh},rounding:{Qmin,Qmax,Rmin,Rmax,Wmin,Wmax,etaMin,etaMax},matched:{Wad,etaOtto,minimumShortfall:Wad-Wmax,minimumRelativeShortfall:1-Wmax/Wad,centralRelativeShortfall:1-W/Wad},signDiagnostic:{a,b,b_over_a:b/a,gap_ratio:v/c,workSlope,xiIllustrative:.1,positive,noStroke,equal,both},scope:"owner arithmetic and analytic comparator check of inherited Hermes source receipt; not an execution of original V005 or Hermes model, fit, new data or independent review"}
}
if(typeof require==='function'&&require.main===module){const fs=require('node:fs'),path=require('node:path');const note=fs.readFileSync(path.join(__dirname,'../research/hermes_vi_002_negative_temperature_otto_evidence_20261230.md'),'utf8');const receipt=JSON.parse(note.match(/Actual captured output:\s*```json\s*([\s\S]+?)\s*```/)[1]);console.log(JSON.stringify(checkOwner(receipt),null,2));}
