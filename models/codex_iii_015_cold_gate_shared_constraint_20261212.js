function verify(t,d){
let checks=0,maxerr=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m)},near=(x,y)=>{const e=Math.abs(x-y)/Math.max(1e-30,Math.abs(x),Math.abs(y));maxerr=Math.max(maxerr,e);ck(e<1e-10,"mismatch "+x+" "+y)};
const kb=.08617333262,ev=1.602176634e-22;
function setup(E,D,W,Th,Tc){const h=1/(1+Math.exp(E/(kb*Th))),g=1/(1+Math.exp(D/(kb*Tc))),e=1/(1+Math.exp(-(E+D-W)/(kb*Tc))),fc=1/(1+Math.exp((E-W)/(kb*Tc))),delta=h-fc;
// Independent stationary elimination: pL=(a p0-J)/b; pR=(f p0+J)/e.
// For the ring current, sum the three two-edge tree weights by omitted edge.
const A=g*e+1-e, Q=e+(1-h)*(1-e),L=1-g+h*g,M=g*e+(1-g)*(1-e),K=M*delta;
const S=Math.sqrt(A)+Math.sqrt(Q),Cstar=Math.sqrt(L)/(S+Math.sqrt(L));
return {h,g,e,delta,A,Q,L,M,K,S,Cstar};
}
function directStation(s,H,G,C){const a=H*s.h,b=H*(1-s.h),c=G*s.g,d=G*(1-s.g),e=C*s.e,f=C*(1-s.e);
// solve two linear equations for pL,pR after substituting p0=1-pL-pR
const aa=a+b+c,bb=a-d,cc=f-c,dd=f+d+e,det=aa*dd-bb*cc;
const pL=(a*dd-bb*f)/det,pR=(aa*f-cc*a)/det,p0=1-pL-pR;
return {J:a*p0-b*pL,p0,pL,pR,closure:Math.max(Math.abs(a*p0-b*pL-c*pL+d*pR),Math.abs(c*pL-d*pR-e*pR+f*p0))};
}
const x=t.source_case,B=x.budget_per_s,s=setup(x.E_meV,x.D_meV,x.W_meV,x.Th,x.Tc),W=x.W_meV*ev;
const H=(1-s.Cstar)*Math.sqrt(s.A)/s.S,G=(1-s.Cstar)*Math.sqrt(s.Q)/s.S, C=s.Cstar;
const Jstar=B*s.K/(s.S+Math.sqrt(s.L))**2,Jdir=B*s.delta/4;
near(Jstar*W,t.optimized_W);near(Jdir*W,t.unrestricted_direct_W);near(H*B,t.optimized_rates_H_G_C_per_s[0]);near(G*B,t.optimized_rates_H_G_C_per_s[1]);near(C*B,t.optimized_rates_H_G_C_per_s[2]);
const equal=directStation(s,1/3,1/3,1/3);near(equal.J*B,d.example.J);
const tie=2*(Jstar/(B*s.delta))/(1+Math.sqrt(1-4*Jstar/(B*s.delta)));near(tie,t.direct_cold_cap_threshold_fraction);
function atCap(s,cap){
const c=Math.min(cap,s.Cstar),h=(1-c)*Math.sqrt(s.A)/s.S,g=(1-c)*Math.sqrt(s.Q)/s.S;
const gated=c===0?0:s.K/(s.S*s.S/(1-c)+s.L/c);
const v=Math.min(.5,cap),direct=s.delta*v*(1-v);
if(c>0){const z=directStation(s,h,g,c);near(z.J,gated);ck(z.closure<1e-12,"stationarity");}
return {cap,gated,direct,gated_cold_fraction:c};
}
const rows=[.01,.05,tie,.1,.2,.5,1].map(cap=>{const z=atCap(s,cap);ck(z.direct>z.gated,"same cap dominance");return {shared_cold_cap_fraction:cap,gated_fW:z.gated*B*W*1e15,direct_fW:z.direct*B*W*1e15,gated_over_direct:z.gated/z.direct}});
let seed=981;const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/2**32};
for(let i=0;i<500;i++){const Tc=250+150*rand(),Th=Tc*(1.05+rand()),E=1+100*rand(),W=E*(1-Tc/Th)*(.1+.8*rand()),D=100*rand(),p=setup(E,D,W,Th,Tc),cap=.001+.999*rand();
ck(p.delta>0&&p.L>=p.M&&p.S*p.S>p.M,"analytic sufficient condition");const z=atCap(p,cap);ck(z.direct>z.gated,"common cap dominance");}
return {status:"PASS_SCOPED",checks,max_relative_error:maxerr,case:x,coefficients:s,original_asymmetric_cap_tie:tie,optimized_gated_fW:Jstar*W*1e15,unrestricted_direct_fW:Jdir*W*1e15,shared_cap:rows,physical_status:"HOLD",scope:"positive detuning, cold gate thermal equilibrium with cold contact, fixed E/W, stipulated reallocatable kinetic budget and identical upper bound on cold edge rate sum; not a universal device comparison"};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(verify(...process.argv.slice(2).map(p=>JSON.parse(fs.readFileSync(p,"utf8")))),null,2))}
