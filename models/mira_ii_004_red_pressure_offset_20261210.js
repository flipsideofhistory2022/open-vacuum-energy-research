function audit(){
 const b=10000,V=15e-6,te=60,tf=120;
 const rows=[1,2].map(n=>({streams:n,energy_bias_J:n*b*V,early_bias_mW:1000*n*b*V/te,full_bias_mW:1000*n*b*V/tf,contrast_bias_mW:1000*n*b*V*(1/te-1/tf)}));
 const assert=(v,m)=>{if(!v)throw Error(m)};let checks=0,maxErr=0;
 for(let k=1;k<=100;k++){
 const a=Array.from({length:5},(_,i)=>({dt:i+1,p:1000*(k+i),q:1e-7*(i-2+k%3)})),f=Array.from({length:7},(_,i)=>({dt:i+2,p:2000*(k+i),q:2e-7*(i-3+k%4)}));
 const avg=(xs,fn)=>xs.reduce((z,x)=>z+fn(x)*x.dt,0)/xs.reduce((z,x)=>z+x.dt,0);
 const exact=b*(avg(a,x=>x.q)-avg(f,x=>x.q)),diff=avg(a,x=>(x.p+b)*x.q)-avg(f,x=>(x.p+b)*x.q)-avg(a,x=>x.p*x.q)+avg(f,x=>x.p*x.q);
 maxErr=Math.max(maxErr,Math.abs(exact-diff));assert(Math.abs(exact-diff)<1e-14,"offset");checks++;
 for(const xs of [a,f]){const p=avg(xs,x=>x.p),q=avg(xs,x=>x.q),cov=avg(xs,x=>(x.p-p)*(x.q-q)),range=fn=>Math.max(...xs.map(fn))-Math.min(...xs.map(fn));assert(Math.abs(avg(xs,x=>x.p*x.q)-p*q-cov)<1e-14,"cov");assert(Math.abs(cov)<=range(x=>x.p)*range(x=>x.q)/4+1e-14,"range");checks+=2;}
 }
 for(let i=0;i<2;i++){assert(Math.abs(rows[i].contrast_bias_mW-(i+1)*1.25)<1e-12,"fixture");checks++}
 return {rows,checks,maxOffsetIdentityResidual_W:maxErr,scope:"synthetic arithmetic, no measured cycle or sensor bias"};
}
console.log(JSON.stringify(audit(),null,2));
