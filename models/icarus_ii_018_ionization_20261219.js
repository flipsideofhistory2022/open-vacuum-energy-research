"use strict";
const supply=250000,U=20000*25.5/3.6,R=(25.5/3.6-1)*1e9,p=U/supply;
const up=p/R,down=(1-p)/R,base=U**2/(4*R);
const check=b=>{if(!b)throw Error("check failed")};
const near=(x,y)=>check(Math.abs(x-y)<=1e-10*Math.max(1e-16,Math.abs(y)));
function circuit(f,g){
 const a=f*up,b=g*down,load=a+b;
 const v=supply*a/(a+b+load);
 const input=supply*(supply-v)*a,heat=(supply-v)**2*a+v*v*b;
 near(input,heat+v*v*load);
 return {load_W:v*v*load,source_W:input,heat_W:heat};
}
near(circuit(0,1).load_W,0);near(circuit(1,1).load_W,base);
near(circuit(1,1).load_W,.8247716894977168);
const t=100/base,F=(t*p+Math.sqrt((t*p)**2+4*t*(1-p)))/2;
near(circuit(F,1).load_W,100);
const e=1.602176634e-19,H=550*(1-p)/p;
function run(n_cm3){
 const n=n_cm3*1e6,sigma=e*n*3e-4,A=550*down/sigma;
 near(A*sigma/H,up);
 const B=33.97*e*1.7e-12*n*n*A*H;
 const f=Math.sqrt(1+1/B), atCap=circuit(f,1);
 near(atCap.load_W,base*f*f/(p*f+1-p));
 const need_W=B*(F*F-1);
 check(need_W>1 && atCap.load_W<100 && atCap.load_W-1>base);
 return {n_cm3,A_km2:A/1e6,B,f,atCap,incrementalNet_W:atCap.load_W-1-base,
 need_W,maxEffectiveHeight_m:H/Math.sqrt(need_W)};
}
const costParity=(base+1)/base;
const Feven=(costParity*p+Math.sqrt((costParity*p)**2+4*costParity*(1-p)))/2;
near(circuit(Feven,1).load_W,base+1);
const rows=[200,500,2500].map(run);
check(circuit(1,2).load_W<base);
console.log(JSON.stringify({base,p,H,up,down,F,Feven,minimumAffectedFraction:1-1/F,lowerDouble_W:circuit(1,2).load_W,
 upperDouble_W:circuit(2,1).load_W,rows},null,2));
