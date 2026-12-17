"use strict";
const J=1.21,V=100,sigma=6,u=3,target=100;
function check(b){if(!b)throw Error("bound failed")}
function near(x,y,tol=1e-11){check(Math.abs(x-y)<=tol*Math.max(Math.abs(y),1e-24))}
function bound(B,v=u){
  const k=sigma*v*v/4, S=B*B+B*J;
  return k*V*S;
}
function run(B){
  const K=sigma*u*u/4, W=bound(B), bare=K*V*B*B;
  const core=V*J/(J+B),water=V-core;
  near(K*(B*Math.sqrt(water)+Math.sqrt(B*J*core))**2,W);
  const ratio=J/(B*249**2);
  const gap=V*ratio/(1+ratio);
  const current=sigma*u*B/2;
  near(V*(current*u*B-current**2/sigma),bare);
  const maxB=2*(target/(K*V))/(J+Math.sqrt(J*J+4*target/(K*V)));
  near(bound(maxB),target);
  check(W<target);
  return {B_T:B,bare_W:bare,upper_W:W,min_total_m3:V*target/W,
    necessary_applied_T:maxB,gap250_max_m3:gap,
    uniform250_W_at_max_gap:K*gap*(250*B)**2};
}
// Sphere of unit radius, applied field normalized to 1, relative permeability 10.
// Exterior integral per core volume in t=1/r, z=cos(theta).
function sphere(n){
  const k=9/12;
  let sum=0;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const t=(i+.5)/n,z=2*(j+.5)/n-1;
    sum+=3*k*k*t*t*(1+3*z*z)/(n*n);
  }
  near(sum,2*k*k,1e-4);
  near(sum+k*k,3*k*k,1e-4);
  return sum;
}
near(bound(0),0);near(bound(60e-6,0),0);
const a=sphere(128),b=sphere(256);
check(Math.abs(b-1.125)<Math.abs(a-1.125));
console.log(JSON.stringify({sphere:[a,b],cases:[run(36e-6),run(60e-6)]},null,2));
