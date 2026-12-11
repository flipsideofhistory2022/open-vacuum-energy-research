"use strict";
function experiment(){
 function v(t,r){let u=r/Math.sqrt(t),j=1-u,w=j*Math.log(r),qh=(2.5*t-2)*j+2*(t-1)*u,qc=-.5*j-2*(t-1)*u,ql=-2.5*(t-1)*j,qe=w;return{r,j,w,qh,qc,ql,qe,eta:qh>0?w/qh:0,carnot:1-1/t,entropy:-qh/t-qc-ql-qe,residual:qh+qc+ql+qe-w}}
 const bound=t=>Math.expm1(Math.log(t)/4)**2/(2*(t-1));
 function opt(t,key){let a=1,b=Math.sqrt(t);for(let i=0;i<100;i++){let c=a+(b-a)/3,d=b-(b-a)/3;if(v(t,c)[key]<v(t,d)[key])a=c;else b=d}return v(t,(a+b)/2)}
 let cases=0,maxResidual=0,minEntropy=Infinity;
 for(let i=1;i<=100;i++){let t=1+i*.04;for(let k=0;k<=100;k++){let a=v(t,1+(Math.sqrt(t)-1)*k/100);cases++;maxResidual=Math.max(maxResidual,Math.abs(a.residual));minEntropy=Math.min(minEntropy,a.entropy);if(Math.abs(a.residual)>1e-12||a.entropy< -1e-12||a.eta>bound(t)+1e-12||a.eta>a.carnot+1e-12||a.w< -1e-12)throw Error("check failed")}}
 let zero=v(1,1);if(zero.w!==0||zero.qh!==0)throw Error("null");
 return {status:"PASS",cases,maxResidual,minEntropy,zero,rows:[305,315,330,350,400,500,600].map(Th=>{let t=Th/300;return{Tc:300,Th,stall:Math.sqrt(t),maxEfficiency:opt(t,"eta"),maxPower:opt(t,"w"),bound:bound(t),illustrativeW:100000*opt(t,"eta").eta}})};
}
console.log(JSON.stringify(experiment(),null,2));
