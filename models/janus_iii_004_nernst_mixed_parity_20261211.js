function run(){
let n=0,res=0;const ck=x=>{if(!x)throw Error("check "+n);n++};
const rows=[];
for(const e of [-1,-.5,0,.5,1])for(const o of [-2,-1,-.5,0,.5,1,2]){
const a=1,b=1,X=.05,T=1,c=e+o,d=e-o,Voc=T*c*X/a;
for(let k=0;k<=100;k++){const V=Voc*k/100,I=c*X-a*V/T,Q=b*X-d*V/T,P=V*I,S=Q*X-P/T,expected=a*(V/T)**2-2*e*V/T*X+b*X**2;res=Math.max(res,Math.abs(S-expected));ck(S>=-1e-14);ck(Math.abs(S-expected)<1e-14);ck(P>=-1e-14);}
const V=Voc/2,P=V*(c*X-a*V/T),DQ=-d*V/T;if(c!==0)ck(Math.abs(DQ-2*P/(T*X)*(o-e)/(o+e))<1e-14);
if(e>=0&&o===1)rows.push({e,o,Voc,P,DQ,ratio:c? -d/c:null});
}
return {status:"PASS",checks:n,maxEntropyResidual:res,rows};
}
console.log(JSON.stringify(run(),null,2));
