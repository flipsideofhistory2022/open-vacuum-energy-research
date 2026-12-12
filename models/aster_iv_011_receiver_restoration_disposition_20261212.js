"use strict";
function run(maxwell,janus){
 const H=p=>p===0?0:-p*Math.log(p),sum=a=>a.reduce((s,x)=>s+x,0),kl=(p,t)=>sum(p.map((v,i)=>v===0?0:v*Math.log(v/t[i])));let checks=0,maxResidual=0;
 const ck=(v)=>{checks++;if(!v)throw Error("check")};
 const eq=(a,b)=>{maxResidual=Math.max(maxResidual,Math.abs(a-b));ck(Math.abs(a-b)<1e-11)};
 const cases=maxwell.cases.map(c=>{
 const {q,lambda:l}=c,x=-Math.log(q),p=n=>(1-q)*q**n,b=q/(1+q),t=[(1-b)**2,b*(1-b),b*(1-b),b*b],w=l*p(0)*t[1],z=l*p(0)*t[3],y=l*p(1)*t[0];
 const labels=[[0,0],[0,1],[1,0],[0,2],[1,1],[2,0]],orig=labels.map(([i,j])=>(1-l)*p(i)*p(j)+(i===j?l*p(i):0)),base=orig.slice();base[0]-=2*w+z;base[4]-=y;base[1]+=w;base[2]+=w;
 const receiver=t.slice();receiver[0]+=2*w+z;receiver[1]-=w;receiver[2]-=w;receiver[3]-=z;receiver.forEach((v,i)=>eq(v,c.joint.distribution[i]));
 const F=kl(receiver,t)/x,dsC=sum(receiver.map(H))-sum(t.map(H)),dU=receiver[1]+receiver[2]+2*receiver[3]-2*b;
 eq(F,c.joint.F);const jj=janus.cases.find(z=>z.q===q&&z.lambda===l);eq(F,jj.conditionalTotal);
 const rows=[];
 for(const Z of [3,4,5])for(const Y of [3,4,5])if(Z!==Y){
 const f=base.slice();f[Z]+=z;f[Y]+=y;ck(Math.min(...f)>=0);eq(sum(f),sum(orig));const dsF=sum(f.map(H))-sum(orig.map(H)),duF=sum(f.map((v,i)=>(v-orig[i])*sum(labels[i]))),I=dsF+dsC,rest=duF*(-1)+dsF/x;
 eq(duF,-dU);eq(rest,F+I/x);ck(I>=-1e-11);
 rows.push({zDestination:labels[Z],yDestination:labels[Y],sourceMarginalChangedEntries:f,sourceEnergyIncrease_E:duF,sourceEntropyIncrease_nats:dsF,receiverFreeEnergy_E:F,receiverEntropyChange_nats:dsC,finalMutualInformation_nats:I,independentSourceRestoreLower_E:rest,receiverWorkMinusIndependentRestoreUpper_E:-I/x});
 }
 const min=rows.reduce((a,b)=>a.independentSourceRestoreLower_E<b.independentSourceRestoreLower_E?a:b),max=rows.reduce((a,b)=>a.independentSourceRestoreLower_E>b.independentSourceRestoreLower_E?a:b);
 for(const row of rows){if(row.yDestination[0]===1&&row.yDestination[1]===1)eq(row.independentSourceRestoreLower_E,min.independentSourceRestoreLower_E);if(row.zDestination[0]!==1&&row.yDestination[0]!==1)eq(row.independentSourceRestoreLower_E,max.independentSourceRestoreLower_E)}
 const sourceExcess=l===1?(-Math.log(1-q)-q/(1-q)*Math.log(q))/x:null;
 return {q,lambda:l,receiver,initialChangedEntries:orig,F,local:c.local.F,conditional:jj.conditionalTotal,sourceExcess_E:sourceExcess,rows,min,max,restorationSpread_E:max.independentSourceRestoreLower_E-min.independentSourceRestoreLower_E};
 });
 return {checks,maxResidual,cases};
}
const fs=require("node:fs");
console.log(JSON.stringify(run(JSON.parse(fs.readFileSync(process.argv[2],"utf8")),JSON.parse(fs.readFileSync(process.argv[3],"utf8"))),null,2));
