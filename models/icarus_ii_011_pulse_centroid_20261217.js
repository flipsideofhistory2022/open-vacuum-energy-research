"use strict";
const c = 299792458;
function check(x) { if (!x) throw Error("closure"); }
function near(a,b) { check(Math.abs(a-b)<1e-10); }
function integrate(d,p,r,h) {
  const u=1/Math.hypot(1,r), v=r*u;
  let a=0,b=0,m=0,n=0;
  for(let i=-12/h;i<=12/h;i++) {
    const t=i*h, x=Math.sqrt(1-p)*Math.exp(-t*t/4),
          y=Math.sqrt(p)*Math.exp(-((t-d)**2)/4);
    const A=(u*x-v*y)**2*h/Math.sqrt(2*Math.PI);
    const B=(v*x+u*y)**2*h/Math.sqrt(2*Math.PI);
    a+=A; b+=B; m+=t*A; n+=t*B;
  }
  near(a+b,1); near(m+n,p*d);
  near(a,u*u*(1-p)+v*v*p-2*u*v*Math.sqrt(p*(1-p))*Math.exp(-d*d/8));
  near(m,d*(v*v*p-u*v*Math.sqrt(p*(1-p))*Math.exp(-d*d/8)));
  return [a,b,m,n];
}
function test(d,p,r) {
  const fine=integrate(d,p,r,.005), coarse=integrate(d,p,r,.01);
  fine.forEach((v,i)=>near(v,coarse[i]));
  const [a,b,m,n]=fine;
  return {d_ns:d,p,r,a_J:a,b_J:b,A_ns:m/a,B_ns:n/b,total_ns:m+n,
          shift_m:(m+n)*1e-9/c,weightedA_J_ns:m};
}
const s=Math.exp(-.1*.1/8), best=s/(1+Math.sqrt(1+s*s));
const rows=[test(0,.5,.9),test(.1,1,.9),test(.1,.5,.9),test(.1,.5,best)];
check(rows[2].A_ns<-.1);
near(rows[3].weightedA_J_ns,.1*(1-Math.sqrt(1+s*s))/4);
console.log(JSON.stringify(rows,null,2));
