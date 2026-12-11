function audit(){
 const check=(b,m)=>{if(!b)throw Error(m)},close=(a,b)=>Math.abs(a-b)<1e-10;
 const Rlo=2.997,Rhi=3.003,e=.2;
 const minE=Math.sqrt(50*Rhi)+e,maxB=Math.sqrt(10*Rlo)-e;
 // Numerically check RMS extrema using constant and sign-aligned error waveforms, independent explicit vectors.
 const rms=a=>Math.sqrt(a.reduce((s,x)=>s+x*x,0)/a.length);
 const p=(a,R)=>rms(a)**2/R;
 const mE=[minE,minE],mB=[maxB,-maxB],vE=mE.map(x=>x-e),vB=mB.map(x=>x+Math.sign(x)*e);
 check(close(p(vE,Rhi),50),"exposed extremum");check(close(p(vB,Rlo),10),"blocked extremum");
 const dwell=[0,10],flat=[5,5];check(close(p(flat,3),25/3)&&close(p(dwell,3),50/3),"dwell control");
 const q=10*Rlo-5.2**2;check(close(q,2.93),"variance allowance");
 // E, B are covered-time load powers. Missing-power bounds refer to the same wall window.
 function gate({c,LE,UE,LB,UB,ME=0,MB=null,IE=0,IB=0}){
 // IE/IB are upper bounds on measurement-supplied *equivalent load energy per wall duration*, under additive decomposition only.
 // Need nonnegative harvest and nonnegative injection with energy attribution independently established.
 const elo=Math.max(0,c*LE-IE),ehi=ME===null?null:c*UE+(1-c)*ME;
 const blo=Math.max(0,c*LB-IB),bhi=MB===null&&c<1?null:c*UB+(1-c)*(MB??0);
 const margin=bhi===null?null:.2*elo-bhi;
 const pass=elo>=50&&margin!==null&&margin>=-1e-12;
 const fail=(ehi!==null&&ehi<50)||(ehi!==null&&blo>.2*ehi);
 return {elo,ehi,blo,bhi,margin,status:pass?"PASS_SUFFICIENT":fail?"FAIL_SUFFICIENT":"INCONCLUSIVE"}
 }
 const edge={c:.95,LE:50,UE:50,LB:10,UB:10,ME:50,MB:100};
 const sameCovered=gate(edge);check(close(sameCovered.elo,47.5)&&close(sameCovered.bhi,14.5)&&sameCovered.status==="INCONCLUSIVE","gap edge");
 const unknown=gate({...edge,LE:60,UE:60,LB:5,UB:5,ME:null,MB:null});check(unknown.bhi===null&&unknown.status==="INCONCLUSIVE","unbounded gap");
 const noGap=gate({c:1,LE:50,UE:50,LB:10,UB:10});check(noGap.status==="PASS_SUFFICIENT","exact thresholds");
 const injected=gate({c:1,LE:50,UE:50,LB:10,UB:10,IE:1});check(injected.status==="INCONCLUSIVE"&&close(injected.elo,49),"measurement equivalent injection");
 const eReq=50/.95, bCap=(.2*.95*60-.95*5)/.05;
 const bounded=gate({c:.95,LE:60,UE:60,LB:5,UB:5,ME:60,MB:bCap});check(bounded.status==="PASS_SUFFICIENT","bounded gap boundary");
 // Counterexample to subtracting instrument-only dissipation: superposition has a cross term.
 const R=3,vs=10,vi=1,loaded=(vs+vi)**2/R,sourceOnly=vs**2/R,injectOnly=vi**2/R,naive=loaded-injectOnly;
 check(close(naive-sourceOnly,2*vs*vi/R),"cross term");
 // RMS upper bound on injection voltage waveform => norm triangle inequality, no additive-power assumption.
 const m=12.5,inj=.3;const trueLower=Math.max(0,m-e-inj)**2/Rhi;check(trueLower<50&&((m-e)**2/Rhi)>50,"voltage injection reversal");
 return {status:"PASS_SCOPED",checks:10,mira:{minE,maxB,q,flatPower:p(flat,3),fluctuatingPower:p(dwell,3)},wallClock:{sameCovered,unknown,noGap,injected,bounded,requiredCoveredExposed_uW:eReq,maxMissingBlocked_uW:bCap},injection:{R,vs,vi,loaded,sourceOnly,injectOnly,naive,naiveOverstatement:naive-sourceOnly,illustrativeMeasuredRMS_mV:m,illustrativeInjectionRMS_mV:inj,withoutInjectionLower_uW:(m-e)**2/Rhi,withInjectionLower_uW:trueLower}}
}
console.log(JSON.stringify(audit(),null,2));
