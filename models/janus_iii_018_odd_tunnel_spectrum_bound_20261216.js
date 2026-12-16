// JANUS-III-018 synthetic odd spectral tunnelling envelope, not measured asymmetry.
function run(){
 const R=7500,D=230,g=.023,k=86.17333262,Th=.35,Tc=.05,aVals=[0,.001,.01,.1,1],targetGap=.015;
 const checks=[];function check(x,name){if(!x)throw Error(name);checks.push(name)}
 function dos(E){const u=E*E-g*g-D*D,v=2*E*g,r=Math.hypot(u,v),b=u<0?Math.sqrt((r-u)/2):v/(2*Math.sqrt((r+u)/2)),a=u<0?v/(2*b):Math.sqrt((r+u)/2);return Math.abs((E*a+g*b)/(a*a+b*b))}
 const f=x=>1/(1+Math.exp(x));
 function integrator(step,cut,hot=Th,cold=Tc){
  const n=Math.round(cut/step),E=new Float64Array(n),w=new Float64Array(n),fc=new Float64Array(n),hh=k*hot,cc=k*cold,unit=1000/R;
  let thermal=0,conductance=0;
  for(let i=0;i<n;i++){const e=(i+.5)*step;E[i]=e;w[i]=dos(e)*step*unit;fc[i]=f(e/cc);const h=f(e/hh);thermal+=2*w[i]*(h-fc[i]);conductance+=2*w[i]*h*(1-h)/hh}
  function evalV(V,a,heat=false){
   let I=0,Qh=0,Qc=0,minKernel=Infinity;
   for(let i=0;i<n;i++){
    const e=E[i],p=f((e+V)/hh)-fc[i],m=fc[i]-f((e-V)/hh);
    const jp=w[i]*(1+a)*p,jm=w[i]*(1-a)*m;
    I+=jp+jm;
    if(heat){Qh+=(e+V)*jp+(-e+V)*jm;Qc+=e*(jp-jm);minKernel=Math.min(minKernel,p-m)}
   }
   const P=I*V;
   return {V_uV:V,I_nA:I,P_fW:P,...(heat?{Qh_fW:Qh,Qc_fW:Qc,entropy_fW_K:Qc/cold-Qh/hot,residual_fW:Qh-Qc-P,minOddKernel:minKernel}: {})};
  }
  function optimize(a){
   if(a===0){return {a,Voc_uV:0,low_fW:0,upper_fW:0,at:evalV(0,a,true),meshGapRelative:0,adaptiveIntervals:0}}
   let hi=1;while(evalV(hi,a).I_nA>0&&hi<4096)hi*=2;
   if(evalV(hi,a).I_nA>0)throw Error("unbracketed open circuit");
   let lo=0;
   for(let j=0;j<40;j++){const mid=(lo+hi)/2;if(evalV(mid,a).I_nA>0)lo=mid;else hi=mid}
   const Voc=hi, left=evalV(0,a),right=evalV(Voc,a);
   const interval=(l,r)=>({l,r,upper:r.V_uV*Math.max(0,l.I_nA)});
   let intervals=[interval(left,right)],best=left,upper=Infinity,steps=0;
   for(;steps<5000;steps++){
    let j=0;for(let i=1;i<intervals.length;i++)if(intervals[i].upper>intervals[j].upper)j=i;
    const x=intervals[j];upper=x.upper;
    if(best.P_fW>0&&(upper-best.P_fW)/best.P_fW<targetGap)break;
    const m=evalV((x.l.V_uV+x.r.V_uV)/2,a);if(m.P_fW>best.P_fW)best=m;
    intervals.splice(j,1,interval(x.l,m),interval(m,x.r));
   }
   const at=evalV(best.V_uV,a,true);
   return {a,Voc_uV:Voc,low_fW:at.P_fW,upper_fW:upper,at,meshGapRelative:(upper-at.P_fW)/at.P_fW,adaptiveIntervals:intervals.length,refinements:steps};
  }
  return {thermal,conductance,evalV,optimize,step,cut};
 }
 const coarse=integrator(.02,1000),fine=integrator(.01,1200),rows=[];
 for(const a of aVals){
  const x=coarse.optimize(a),y=fine.optimize(a);
  if(a>0){
   check(y.low_fW>0&&y.at.I_nA>0,`positive power a=${a}`);
   check(Math.abs(y.low_fW-x.low_fW)/y.low_fW<.01,`quadrature a=${a}`);
   check(y.meshGapRelative<.02&&x.meshGapRelative<.02,`voltage bound a=${a}`);
   check(Math.abs(y.at.residual_fW)<1e-8&&y.at.entropy_fW_K>=-1e-8&&y.at.Qh_fW>0&&y.at.P_fW/y.at.Qh_fW<=1-Tc/Th+1e-10,`energy entropy Carnot a=${a}`);
   check(y.at.minOddKernel>=-1e-12,`odd kernel a=${a}`);
  }else check(y.at.I_nA===0&&fine.evalV(1,0).I_nA<0&&fine.evalV(-1,0).I_nA>0,"symmetric null");
  rows.push({...y,coarsePower_fW:x.low_fW,coarseMeshUpper_fW:x.upper_fW,coarseIntervals:x.adaptiveIntervals,efficiency:y.at.Qh_fW>0?y.at.P_fW/y.at.Qh_fW:null});
 }
 const ratio=rows[2].low_fW/rows[1].low_fW;check(Math.abs(ratio/100-1)<.03,"quadratic small-asymmetry scaling");
 const eq=integrator(.02,1000,Th,Th);check(eq.evalV(0,1,true).I_nA===0&&eq.evalV(1,1).P_fW<0,"equal-temperature null and passive bias");
 return {input:{R_ohm:R,gap_ueV:D,Dynes_ueV:g,Th_K:Th,Tc_K:Tc,adaptiveTargetGap:targetGap,coarse:{step_ueV:.02,cutoff_ueV:1000},fine:{step_ueV:.01,cutoff_ueV:1200}},Ith_nA:fine.thermal,G0_nA_per_uV:fine.conductance,linearCoefficient_fW:fine.thermal**2/(4*fine.conductance),small_asymmetry_ratio:ratio,rows,checks:checks.length,check_names:checks,status:"PASS_SCOPED_FIXED_EVEN_SPECTRUM_ENVELOPE"};
}
console.log(JSON.stringify(run(),null,2));
