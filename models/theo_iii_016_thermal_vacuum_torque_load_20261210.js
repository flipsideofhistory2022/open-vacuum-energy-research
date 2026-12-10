function run(log){
const h=6.62607015e-34,k=1.380649e-23,e=1.602176634e-19,me=9.1093837139e-31;
const n=(x,t)=>t===0?0:1/Math.expm1(x/t);
function calc(d,th,tc,y){
let m=0,qc=0,qh=0,sigma=0;
for(let s of [-1,0,1]){const x=1+s*d,r=x**3*(n(x-s*y,th)-n(x,tc));m-=s*r;qc+=x*r;qh+=(x-s*y)*r;if(tc>0)sigma+=r*(x/tc-(x-s*y)/th);}
return {m,p:m*y,qc,qh,sigma,eta:m*y/qh};
}
function solve(d,th,tc){
let a=-(1-d)*.999999999,b=(1-d)*.999999999;if(!(calc(d,th,tc,a).m>0&&calc(d,th,tc,b).m<0))throw Error("root");
for(let j=0;j<100;j++){let mid=(a+b)/2;if(calc(d,th,tc,mid).m>0)a=mid;else b=mid;}
let stall=(a+b)/2,l=Math.min(0,stall),r=Math.max(0,stall);
for(let j=0;j<100;j++){let x=l+(r-l)/3,y=r-(r-l)/3;if(calc(d,th,tc,x).p<calc(d,th,tc,y).p)l=x;else r=y;}
let y=(l+r)/2,z=calc(d,th,tc,y);
let gridmax=0;for(let j=0;j<=10000;j++)gridmax=Math.max(gridmax,calc(d,th,tc,stall*j/10000).p);
if(gridmax>z.p*(1+1e-9))throw Error("grid");
return {m0:calc(d,th,tc,0).m,stall,y,...z,gridmax};
}
for(let t of [.1,.2,.4,1]) log(`paper Fig2 b=.8 t=${t}: M0/(hbar gamma0)=${calc(.4,t,0,0).m.toExponential(10)}`);
const f=1e13,th=k*350/(h*f),tc=k*300/(h*f),B=.48;
for(let mass of [1,.022]){let d=e*B/(4*Math.PI*me*mass*f),x=solve(d,th,tc);log(`illustrative 10THz 350/300K B=.48T mass=${mass}me half-splitting=${d.toExponential(10)} ${JSON.stringify(x)}`);log(`  stall Hz=${x.stall*f}; max-power Hz=${x.y*f}; P per gamma0=${(h*f*x.p).toExponential(10)} J; heat per gamma0=${(h*f*x.qh).toExponential(10)} J; efficiency percent=${100*x.eta}; 1uW heat gross work=${(1e-6*x.eta).toExponential(10)} W; hypothetical gamma0=1e6/s gross power=${(h*f*x.p*1e6).toExponential(10)} W`);
let at=calc(d,th,tc,Math.sign(x.stall)*10000/60/f);log(`  reference 10000rpm magnitude: eta=${at.eta.toExponential(10)}, P per gamma0=${(h*f*at.p).toExponential(10)} J`);}
let x=solve(.4,.2,0);log(`source-inspired fixed-T case d=.4 t=.2 Tc=0: ${JSON.stringify(x)}`);
let seed=616;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);let err=0;
for(let j=0;j<5000;j++){let d=.00001+.45*u(),th=.1+2*u(),tc=.1+2*u(),y=(2*u()-1)*(1-d)*.9;let v=calc(d,th,tc,y),rev=calc(-d,th,tc,-y),v2=calc(d,th,tc,y+1e-7);
let res=Math.abs(v.qh-v.qc-v.p)/Math.max(1,Math.abs(v.qh),Math.abs(v.qc),Math.abs(v.p));err=Math.max(err,res);if(res>1e-12||v.sigma<-1e-12||Math.abs(v.m+rev.m)>1e-11||v2.m>=v.m||Math.abs(calc(d,th,th,0).m)>1e-12)throw Error("ledger");}
log(`PASS 5000 energy, entropy, reversal, monotonicity and equilibrium checks, max normalized residual=${err.toExponential(6)}; 3 independent 10001-point power grid cross-checks`);
}
run(console.log);
