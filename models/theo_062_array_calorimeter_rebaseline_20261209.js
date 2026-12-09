function run(log){
const L=2.443e-8,T=300,G=150e-9,eta=.8;
const cases=[["single comparator",1.15e-6,5.1e-9,1],["staggered array",3.55e-6,20e-9,16],["series-parallel array",3.7e-6,24e-9,16]];
function rise(N,p,r){const a=4*L*T/(N*r),x=Math.min(Math.sqrt(a/G),1/eta-1),P=N*p/(1+x),Gl=a/x;return {P,dt:P/(G+Gl),x,Gl};}
function minimum(p,r,target){let lo=0,hi=1;while(rise(hi,p,r).dt<target)hi*=2;while(hi-lo>1){let m=Math.floor((hi+lo)/2);if(rise(m,p,r).dt>=target)hi=m;else lo=m;}return hi;}
for(const [name,v,i,n] of cases){
 const p=v*i/4/n,r=v/i;
 log(`${name}: V=${v*1e6} uV I=${i*1e9} nA; affine total ${(p*n*1e15).toFixed(4)} fW; equivalent per junction ${(p*1e15).toFixed(5)} fW; r=${r.toFixed(5)} ohm (4x4 same r only under identical-cell model)`);
 const a=rise(16,p,r);log(`  hypothetical reconfigured 16 all series: ${ (a.P*1e15).toFixed(5)} fW load, ${(a.dt*1e6).toFixed(6)} uK rise`);
 for(const t of [10,30,50,100]){const N=minimum(p,r,t*1e-6),a=rise(N,p,r);log(`  ${t} uK: minimum N ${N}, matched load ${(N*r*(1+a.x)).toFixed(3)} ohm, P ${(a.P*1e12).toFixed(6)} pW, lead fraction ${a.x.toFixed(6)}, achieved ${(a.dt*1e6).toFixed(6)} uK`);}
}
const p=1.4e-12,r=1000;log(`Prior illustrative best-specimen comparator: N50uK=${minimum(p,r,50e-6)}, N100uK=${minimum(p,r,100e-6)}`);
log(`Existing 16-array nominal 22.2 fW: no-added-lead rise ${(22.2e-15/G*1e6).toFixed(6)} uK; no-added-lead G needed for 50 uK ${(22.2e-15/50e-6*1e9).toFixed(6)} nW/K`);
let seed=62;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let j=0;j<1000;j++){const p=10**(-16+4*u()),r=100+10000*u(),target=(1+100*u())*1e-6,N=minimum(p,r,target),a=rise(N,p,r);if(a.dt<target||N>1&&rise(N-1,p,r).dt>=target||a.P<N*p*eta*(1-1e-12)||a.dt>N*p/G)throw Error("check");}
log("PASS 1000 minimal array count, retention and thermal upper bound tests");
}
run(console.log);
