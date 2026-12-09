function run(print) {
 const L=2.443e-8,T=300,r0=1000,p0=1.4e-12,G0=150e-9,eta=.8;
 const assert=(c)=>{if(!c)throw Error("check failed")};
 function solve(N,m,g=G0,ret=eta) {
  const n=N/m,r=r0*m/n,E=m*Math.sqrt(4*p0*r0),a=4*L*T/r;
  const x=Math.min((1-ret)/ret,Math.sqrt(a/g)),s=x*r,R=r+s,I=E/(r+s+R),P=I*I*R,G=4*L*T/s;
  return {N,m,n,r,E,s,R,I,P,G,dT:P/(g+G),drift:.1*P/G,lead:I*I*s,internal:I*I*r};
 }
 print("T=300 K; per-device illustrative P=1.4 pW, r=1000 ohm; G0=150 nW/K; retention >=0.8");
 print("N series parallel | lead ohm | load ohm | load pW | lead nW/K | useful rise uK | lead-end drift cap uK (10% load) | lead heat pW");
 for(const [N,m] of [[1,1],[4,4],[8,8],[16,1],[16,2],[16,4],[16,8],[16,16],[64,64]]) {
  const v=solve(N,m);print([N,m,v.n,"|",v.s.toFixed(3),v.R.toFixed(3),(v.P*1e12).toFixed(4),(v.G*1e9).toFixed(4),(v.dT*1e6).toFixed(4),(v.drift*1e6).toFixed(4),(v.lead*1e12).toFixed(4)].join(" "));
 }
 for(const target of [10,50,100]) {let N=1;while(solve(N,N).dT*1e6<target)N++;print("minimum ideal series count for "+target+" uK: "+N);}
 let seed=43117;const rng=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 for(let j=0;j<500;j++) {
  const N=1+Math.floor(rng()*100),g=10**(-9+4*rng()),ret=.1+.89*rng(),v=solve(N,N,g,ret),max=(1-ret)/ret;
  assert(v.P>=ret*N*p0*(1-1e-12));assert(Math.abs(v.E*v.I-v.P-v.lead-v.internal)<1e-12*v.E*v.I);
  for(let k=1;k<=100;k++) {
   const x=max*k/100,s=x*v.r,R=(v.r+s)*10**(4*rng()-2),I=v.E/(v.r+s+R),rise=I*I*R/(g+4*L*T/s);
   if(I*I*R>=ret*N*p0)assert(rise<=v.dT*(1+1e-12));
   const w=.01+.98*rng(),G=L*T*(1/(w*s)+1/((1-w)*s));assert(G>=4*L*T/s*(1-1e-12));
  }
 }
 print("PASS 500 first-law/retention checks and 50,000 randomized load/lead-split comparisons");
}
run(console.log);
