function run(){
 const Th=12,Tc=4.2,T0=300,w=1-Tc/Th,qc=1-w,ret=.0006488261894830316/.0013443039888946199;
 const out=["JANUS-II-018: existing cryogenic service, stage-specific opportunity cost; synthetic marginal efficiencies."];
 function calc(fh,fc,retention,where){
 const mh=(T0/Th-1)/fh,mc=(T0/Tc-1)/fc,L=w*(1-retention),lh=where==="hot"?L:0,lc=where==="cold"?L:0,la=where==="ambient"?L:0,W=w-L;
 const h=1-lh,c=qc+lc;
 const baseline=Math.min(mh,mc),cost=-mh*lh+mc*c-W; // hot service heat 1, absorbed by engine, only returned heat lh at hot; actual cost computed below
 const facility=mh*lh+mc*c-W,benefit=baseline-facility;
 if(Math.abs(1-(W+lh+c+la))>1e-12)throw Error("ledger");
 return {fh,fc,retention,where,mh,mc,baseline,work:W,hotReturn:lh,coldReturn:c,ambientLoss:la,facility,benefit,relativeToHot:mh-facility};
 }
 for(const [fh,fc] of [[1,1],[.3,.3],[.15,.3],[.3,.15],[.1,.3]]){
 const ideal=calc(fh,fc,1,"cold"),loss=calc(fh,fc,ret,"cold"),base=ideal.baseline;
 out.push(JSON.stringify({ideal,daedalusRetentionCold:loss,daedalusRetentionAmbient:calc(fh,fc,ret,"ambient"),minimumRetentionCold:(ideal.mc-base)/(w*(1+ideal.mc))}));
 }
 let seed=1818,maxErr=0;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){
 const h=5+100*u(),c=h*(.05+.9*u()),amb=h+100*u()+1,qh=1+10*u(),wi=qh*(1-c/h),qci=qh-wi,mh=amb/h-1,mc=amb/c-1;
 const g=wi+mh*qh-mc*qci;maxErr=Math.max(maxErr,Math.abs(g));if(Math.abs(g)>1e-10)throw Error("reversible equality");
 const L=wi*u(),a=u(),b=u()*(1-a),lh=L*a,lc=L*b,la=L-lh-lc,wo=wi-L;
 const gf=wo+mh*(qh-lh)-mc*(qci+lc);
 if(Math.abs(gf+ (1+mh)*lh+(1+mc)*lc+la)>1e-10||gf>1e-10)throw Error("loss ledger");
 const f=.05+.95*u(),common=wi+mh/f*qh-mc/f*qci;
 if(Math.abs(common-wi*(1-1/f))>1e-9)throw Error("common fraction");
 }
 out.push(`PASS 10000 seeded reversible stage equality, loss-location and common-fraction checks; max reversible residual ${maxErr.toExponential(8)}.`);
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
