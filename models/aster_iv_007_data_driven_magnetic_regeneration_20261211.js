"use strict";
function analyze(mtext,ctext){
 const tab=s=>s.trim().split(/\r?\n/).map(x=>x.trim().split(/\s+/).map(Number)),M=tab(mtext),C=tab(ctext),T=M[0].slice(1),B=M.slice(1).map(x=>x[0]),rho=6980;
 if(JSON.stringify(T)!==JSON.stringify(C[0].slice(1))||JSON.stringify(B)!==JSON.stringify(C.slice(1).map(x=>x[0]))||M.length!==22||T.length!==11||[...M.slice(1),...C.slice(1)].some(x=>x.length!==12||x.some(y=>!Number.isFinite(y))))throw Error("schema");
 const v=M.slice(1).map(x=>x.slice(1).map(y=>y/rho)),c=C.slice(1).map(x=>x.slice(1));let n=0,firstlaw=0,minEntropy=Infinity;
 function trap(x,y,i,j){let s=0;for(let k=i;k<j;k++)s+=(x[k+1]-x[k])*(y[k]+y[k+1])/2;return s}
 const avg=x=>x.reduce((a,b)=>a+b,0)/x.length;
 function fit(lo,hi){const F=T.map((_,j)=>trap(B,v.map(x=>x[j]),lo,hi)),d=T.map((_,j)=>c[hi][j]-c[lo][j]),G=[0],Gp=[0];for(let j=0;j<T.length-1;j++){let x=T[j],y=T[j+1],h=y-x,k=(d[j+1]-d[j])/h,b=d[j]-k*x;G.push(G[j]+Gp[j]*h+k*h*h/2+b*(y*Math.log(y/x)-h));Gp.push(Gp[j]+k*h+b*Math.log(y/x));}
 const X=T.map(x=>x-T[0]),Y=F.map((y,j)=>y-G[j]),xm=avg(X),ym=avg(Y),slope=X.reduce((s,x,j)=>s+(x-xm)*(Y[j]-ym),0)/X.reduce((s,x)=>s+(x-xm)**2,0),intercept=ym-slope*xm;
 const pred=G.map((y,j)=>y+intercept+slope*X[j]),der=Gp.map(y=>y+slope),err=pred.map((y,j)=>y-F[j]);return {F,pred,der,rmse:Math.sqrt(avg(err.map(x=>x*x))),maxAbs:Math.max(...err.map(Math.abs)),d,lo,hi}}
 function integralMin(lo,hi,i,j){let s=0;for(let k=i;k<j;k++){let h=T[k+1]-T[k],a=c[lo][k],b=c[hi][k],A=c[lo][k+1],D=c[hi][k+1];if((a-b)*(A-D)<0){let f=(a-b)/((a-b)-(A-D)),y=a+(A-a)*f;s+=h*(f*(Math.min(a,b)+y)+(1-f)*(y+Math.min(A,D)))/2;}else s+=h*(Math.min(a,b)+Math.min(A,D))/2;}return s}
 function cycle(f,i,j,rec,ell,Tc,Th,cap){let W=f.pred[i]-f.pred[j],raw=f.F[i]-f.F[j],hotS=-T[j]*f.der[j],coldS=-T[i]*f.der[i],qh0=trap(T,c[f.hi],i,j)+hotS,qc0=trap(T,c[f.lo],i,j)+coldS,H=integralMin(f.lo,f.hi,i,j),qh=qh0-rec*H,qc=qc0-rec*H;let loss=ell*(f.F[i]+f.F[j]),net=W-loss,entropy=(qc+loss)/Tc-qh/Th,res=qh-qc-W;
 if(hotS<0||coldS<0||W<0||qh<=0||qc<0)return null;
 firstlaw=Math.max(firstlaw,Math.abs(res));minEntropy=Math.min(minEntropy,entropy);if(Math.abs(res)>1e-7||entropy< -1e-8)throw Error("thermo");n++;
 const active=Math.min(1,cap/qh);return{lo:B[f.lo],hi:B[f.hi],t0:T[i],t1:T[j],W,raw,fitRmse:f.rmse,fitMax:f.maxAbs,hotS,coldS,qh0,qc0,H,qh,qc,loss,net,eff:net/qh,active,netInstalled:Math.max(0,net*active),heatInstalled:qh*active,entropy}}
 const fits=[];for(let lo=0;lo<B.length-1;lo++)for(let hi=lo+1;hi<B.length;hi++)fits.push(fit(lo,hi));
 const Tc=270,Th=290,cap=5000,etaTE=(1-Tc/Th)*(Math.sqrt(2)-1)/(Math.sqrt(2)+Tc/Th),rows=[];
 for(let ell of [0,.01,.05])for(let rec of [0,.5,.8,.9,.95,1]){let best={netInstalled:0},bestEff={eff:0};for(const f of fits)for(let i=0;i<T.length-1;i++)for(let j=i+1;j<T.length;j++)if(T[i]>=Tc&&T[j]<=Th){let a=cycle(f,i,j,rec,ell,Tc,Th,cap);if(a&&a.netInstalled>best.netInstalled)best=a;if(a&&a.eff>bestEff.eff)bestEff=a}rows.push({rec,ell,best,bestEff});}
 const full=fits.find(f=>f.lo===0&&f.hi===20),i=T.indexOf(Tc),j=T.indexOf(Th);
 const fixed=[0,.5,.8,.9,.95,1].map(rec=>({rec,...cycle(full,i,j,rec,.01,Tc,Th,cap)}));
 const noRec=rows.find(x=>x.ell===.01&&x.rec===0).best,ref=cap*etaTE,base=fixed[0];
 const requiredRecovery=(base.qh0-base.net/etaTE)/base.H,requiredRecoveryForCap=(base.qh0-cap)/base.H;
 const required=[];for(let gain of [1,1.1]){let best=null;for(const f of fits)for(let i=0;i<T.length-1;i++)for(let j=i+1;j<T.length;j++)if(T[i]>=Tc&&T[j]<=Th){const a=cycle(f,i,j,0,.01,Tc,Th,cap);if(!a||a.net<gain*ref||a.H<=0)continue;const rec=Math.max(0,(a.qh0-a.net/(gain*etaTE))/a.H);if(rec<=1&&(!best||rec<best.rec))best={rec,gain,...a}}required.push(best)}
 const design=fixed.filter(x=>x.rec>=.8).map(a=>{let Erec=a.rec*a.H,GammaEntropy=Erec*Erec/(Th*Th*a.entropy),Gamma2K=Erec/2;return{r:a.rec,Erec,GammaEntropy,Gamma2K,UA60s_entropy:GammaEntropy/60,UA60s_2K:Gamma2K/60,marginAtSameHeat:a.net-etaTE*a.qh,marginAtCap:a.netInstalled-ref,heatFor100W:100/a.eff,massFor100W_10s:1000/a.net,massFor100W_60s:6000/a.net}});
 const coarse=T.map((_,k)=>{let s=0;for(let h=0;h<20;h+=2)s+=(B[h+2]-B[h])*(v[h][k]+v[h+2][k])/2;return s});
 const checks={equalTemperature:full.F[i]-full.F[i],zeroField:trap(B,v.map(x=>x[i]),0,0),coarseWork:coarse[i]-coarse[j],fineWork:full.F[i]-full.F[j]};
 if(checks.equalTemperature!==0||checks.zeroField!==0||design.some(x=>x.GammaEntropy<0)||required.some(x=>!x))throw Error("control");
 return {rho,T,B,Tc,Th,cap,etaTE,checks:n,firstlaw,minEntropy,fullFit:full,rows,fixed,reference:{ref,noRec,requiredRecovery,requiredRecoveryForCap,required,cycleDurationRatioNoRec:fixed[2].netInstalled/noRec.netInstalled,cycleDurationRatioTEG:fixed[2].netInstalled/ref,gapEnergy:1/(2*4*Math.PI*1e-7*rho)},design,controls:checks};
}
const fs=require("node:fs");
if(process.argv.length!==4)throw Error("provide pinned magnetization and cp text files");
console.log(JSON.stringify(analyze(fs.readFileSync(process.argv[2],"utf8"),fs.readFileSync(process.argv[3],"utf8")),null,2));
