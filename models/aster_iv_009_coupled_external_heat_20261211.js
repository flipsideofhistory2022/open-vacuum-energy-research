"use strict";
function analyze(mtext,ctext,old){
 const tab=s=>s.trim().split(/\r?\n/).map(x=>x.trim().split(/\s+/).map(Number)),M=tab(mtext),C=tab(ctext),T=M[0].slice(1),B=M.slice(1).map(x=>x[0]),rho=6980,mu=4*Math.PI*1e-7,N=.27,Nd=.14;
 if(JSON.stringify(T)!==JSON.stringify(C[0].slice(1))||JSON.stringify(B)!==JSON.stringify(C.slice(1).map(x=>x[0]))||M.length!==22||T.length!==11)throw Error("schema");
 const v=M.slice(1).map(x=>x.slice(1)),c=C.slice(1).map(x=>x.slice(1)),nodes=T.filter(x=>x>=270&&x<=290),lo=old.rows.find(x=>x.N===N).low,hi=1,R=old.R,cap=5000;let checks=0;
 function fieldState(t,a){let j=T.findIndex((x,k)=>k>0&&x>=t);if(j<1)throw Error("T");j--;let h=T[j+1]-T[j],f=(t-T[j])/h,m=v.map(x=>x[j]+f*(x[j+1]-x[j])),as=m.map((x,k)=>B[k]+mu*N*x);
 let k=as.findIndex((x,k)=>k>0&&x>=a-1e-12);if(k<1)throw Error("field");k--;let q=(a-as[k])/(as[k+1]-as[k]);if(q< -1e-9||q>1+1e-9)throw Error("support");
 let mt=((1-q)*(v[k][j+1]-v[k][j])+q*(v[k+1][j+1]-v[k+1][j]))/h,mb=(m[k+1]-m[k])/(B[k+1]-B[k]),cp=(1-q)*(c[k][j]+f*(c[k][j+1]-c[k][j]))+q*(c[k+1][j]+f*(c[k+1][j+1]-c[k+1][j]));
 const D=n=>t*mu*n*mt*mt/(rho*(1+mu*n*mb));checks++;
 return {a,b:B[k]+q*(B[k+1]-B[k]),M:m[k]+q*(m[k+1]-m[k]),cp,DN:D(N),Dold:D(Nd),A:cp-D(N),B:cp+D(Nd)-D(N)};
 }
 function fieldIntegral(t){let j=T.indexOf(t),xs=B.map((x,k)=>x+mu*N*v[k][j]),cuts=[lo,...xs.filter(x=>x>lo&&x<hi),hi],sum=0;for(let k=1;k<cuts.length;k++)sum+=(cuts[k]-cuts[k-1])*(fieldState(t,cuts[k]).M+fieldState(t,cuts[k-1]).M)/(2*rho);return sum}
 const F=nodes.map(fieldIntegral),direct=F[0]-F.at(-1);if(Math.abs(direct-old.rows.find(x=>x.N===N).W)>1e-9)throw Error("archive");
 function calc(mode,step,anchor){
 let arr=[],G=[0],Gp=[0],S0=0,S1=0,min=Infinity;for(let j=0;j<nodes.length-1;j++){let x=nodes[j],y=nodes[j+1],n=Math.ceil((y-x)/step),h=(y-x)/n;for(let k=0;k<n;k++){let l=x+k*h,u=x+(k+1)*h,t=(l+u)/2,L=fieldState(t,lo)[mode],H=fieldState(t,hi)[mode];if(Math.min(L,H)<=0)throw Error("cp");min=Math.min(min,L,H);let delta=H-L;G.push(G.at(-1)+Gp.at(-1)*(u-l)+delta*(u*Math.log(u/l)-(u-l)));Gp.push(Gp.at(-1)+delta*Math.log(u/l));S0+=L*(u-l);S1+=H*(u-l);arr.push({l,u,L,H});} }
 let idx=[0],z=0;for(let j=0;j<nodes.length-1;j++){z+=Math.ceil((nodes[j+1]-nodes[j])/step);idx.push(z)}
 let X=nodes.map(t=>t-nodes[0]),Y=F.map((f,j)=>f-G[idx[j]]),xm=X.reduce((s,x)=>s+x,0)/X.length,ym=Y.reduce((s,x)=>s+x,0)/Y.length,slope=anchor?(Y.at(-1)-Y[0])/X.at(-1):X.reduce((s,x,j)=>s+(x-xm)*(Y[j]-ym),0)/X.reduce((s,x)=>s+(x-xm)**2,0),intercept=anchor?Y[0]:ym-slope*xm,pred=idx.map((k,j)=>G[k]+intercept+slope*X[j]),der=idx.map(k=>Gp[k]+slope),res=pred.map((x,j)=>x-F[j]),W=pred[0]-pred.at(-1),loss=.01*(F[0]+F.at(-1)),net=W-loss,Q0=S1-290*der.at(-1),Qc0=S0-270*der[0],resid=Q0-Qc0-W;
 if(Math.abs(resid)>1e-6||der[0]>0||der.at(-1)>0||(anchor&&Math.abs(W-direct)>1e-9))throw Error("closure or signs");
 const edges=[arr[0].l,...arr.map(x=>x.u)],CL=[0],CH=[0];for(const a of arr){CL.push(CL.at(-1)+a.L*(a.u-a.l));CH.push(CH.at(-1)+a.H*(a.u-a.l))}
 function cum(t,col){let z=t<=270?0:t>=290?arr.length:-1,cs=col==="L"?CL:CH;if(z!==-1)return cs[z];let l=0,h=edges.length-1;while(h-l>1){let k=(l+h)>>1;if(edges[k]<=t)l=k;else h=k}return cs[l]+arr[l][col]*(t-edges[l])}
 function pinch(delta){let cuts=[270,290,...edges,...edges.map(x=>x-delta).filter(x=>x>=270&&x<=290)],Q=Math.min(...cuts.map(t=>CL.at(-1)-cum(t+delta,"L")+cum(t,"H")));return Q;}
 const rows=[0,2,3,6,20].map(d=>{let Q=pinch(d),Qh=Q0-Q,Qc=Qc0-Q+loss,f=Math.min(1,cap/Qh),margin=f*net-R,entropy=Qc/270-Qh/290;if(Qh<=0||Qc<0||entropy< -1e-7||Q< -1e-7)throw Error("entropy");checks++;return{delta:d,Q,Qh,Qc,f,netInstalled:f*net,margin,entropy}});
 const required=Q0-cap*net/R,root=(()=>{if(net<=R||rows[0].Q<=required)return null;let a=0,b=20;for(let k=0;k<55;k++){let m=(a+b)/2;if(pinch(m)>required)a=m;else b=m}return(a+b)/2})();
 if(Math.abs(rows.at(-1).Q)>1e-7||rows.some((x,i)=>i&&x.Q>rows[i-1].Q+1e-7))throw Error("pinch controls");checks+=2;
 return {mode,step,anchor,F,pred,der,rmse:Math.sqrt(res.reduce((s,x)=>s+x*x,0)/res.length),W,loss,net,Q0,Qc0,closure:resid,minCp:min,requiredRecovery:required,maxApproach:root,rows};
 }
 const coarse=["A","B"].map(x=>calc(x,.1,true)),fine=["A","B"].map(x=>calc(x,.025,true)),finer=["A","B"].map(x=>calc(x,.00625,true)),ls=["A","B"].map(x=>calc(x,.00625,false));
 const conv=finer.map((x,i)=>({mode:x.mode,deltaWork:x.W-fine[i].W,deltaHeat:x.Q0-fine[i].Q0,deltaMargin:x.rows[2].margin-fine[i].rows[2].margin}));if(conv.some(x=>Math.abs(x.deltaHeat)>.2))throw Error("quadrature");
 return {rho,N,Nd,lo,hi,cap,R,direct,checks,coarse,fine,finer,ls,conv};
}
const fs=require("node:fs");
console.log(JSON.stringify(analyze(fs.readFileSync(process.argv[2],"utf8"),fs.readFileSync(process.argv[3],"utf8"),JSON.parse(fs.readFileSync(process.argv[4],"utf8"))),null,2));
