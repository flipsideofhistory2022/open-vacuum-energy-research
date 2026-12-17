"use strict";
const D=Math.PI**4/15, mirror=4/(3*Math.sqrt(3)), slack=1e-10;
const check=b=>{if(!b)throw Error("test failed")};
function H(z){
  let sum=0;
  for(let k=1;k*z<=45;k++) sum+=Math.exp(-k*z)*(z*z+2*z/k+2/k**2)/k;
  return sum;
}
function scan(step){
  const rows=Array.from({length:11},(_,N)=>({N,q:0,lower:0,upper:0}));
  for(let i=0;i<Math.round(29.99/step);i++){
    const q=.01+i*step;
    let sum=0;
    for(const r of rows){
      if(r.N)sum+=H(q*r.N);
      const value=q*sum/D;
      if(value>r.lower){r.lower=value-slack;r.q=q}
      r.upper=Math.max(r.upper,(q+step)*sum/D+slack);
    }
  }
  for(const r of rows){
    r.upper=Math.max(r.upper,.01*r.N*3/D,30*r.N*962*Math.exp(-30)/(1-Math.exp(-30))/D);
    check(r.upper-r.lower<.001 && (r.lower>mirror || r.upper<mirror));
  }
  return rows;
}
function quadrature(N,q){
  let sum=0;
  for(let m=1;m<=N;m++){
    const a=m*q,b=m===N?50:(m+1)*q,h=(b-a)/20000;
    for(let j=0;j<20000;j++){
      const x=a+(j+.5)*h;
      sum+=h*m*q*x*x/Math.expm1(x);
    }
  }
  return sum/D;
}
const coarse=scan(.0004),rows=scan(.0002);
for(const r of rows){
  const c=coarse[r.N];
  check(c.upper>=r.lower && r.upper>=c.lower);
  check(Math.abs(quadrature(r.N,r.q)-r.lower)<1e-7);
  r.period_um=r.q?1e6*6.62607015e-34*299792458/(1.380649e-23*5778*r.q):null;
}
const a=Math.asin(1/Math.sqrt(3));
check(Math.abs(2*Math.cos(a)**2*Math.sin(a)-mirror)<1e-14);
check(rows[0].lower===0 && Math.min(1,Math.floor(1/.99))*.99>mirror);
console.log(JSON.stringify({mirror,rows},null,2));
