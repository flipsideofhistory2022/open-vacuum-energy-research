function run(log){
 const k=1.380649e-23,T=300;
 for(const [R,lo,hi] of [[680,1.217,1.333],[2200,1.141,1.643]]){
 let v=Math.sqrt(lo*1e-12*R),w=Math.sqrt(hi*1e-12*R),noise=Math.sqrt(4*k*T*R);
 log(`R=${R} ohm: nominal predicted V ${ (v*1e6).toFixed(3)}-${(w*1e6).toFixed(3)} uV; I ${(v/R*1e9).toFixed(3)}-${(w/R*1e9).toFixed(3)} nA; Johnson ${ (noise*1e9).toFixed(3)} nV/sqrt(Hz)`);
 let target=Math.sqrt(.5e-12*R*1.001)+2e-6; log(`0.5 pW lower-bound screen needs ${(target*1e6).toFixed(3)} uV (2 uV error, .1% load)`);
 }
 const A=0.02,Ac=7;log(`Active area ${A} um2; cavity area ${Ac} um2; ratio ${Ac/A}; equivalent junction square ${(Math.sqrt(A)*1000).toFixed(3)} nm, cavity square ${Math.sqrt(Ac).toFixed(3)} um`);
 for(let p of [.5,.7,.9]){const q=1-(1-p)**2,complete=q**4;log(`Independent site yield ${p}: P(all four groups >=1 viable site per block)=${complete.toFixed(6)}, all six blocks=${(complete**6).toFixed(6)}`)}
 log(`6 independent fair sign blocks all positive: one-sided exact probability ${(2**-6).toFixed(6)}; batch-only n=3: ${(2**-3).toFixed(6)}`);
 const e=1.4e-12*86400;log(`1.4 pW over 24 h (hypothetical)=${(e*1e9).toFixed(3)} nJ`);
 let n=0;for(let i=1;i<=100;i++)for(let j=1;j<=100;j++){let R=680+(2200-680)*i/100,V=j*1e-6,err=2e-6,tol=.001,lo=Math.max(Math.abs(V)-err,0)**2/(R*(1+tol)),hi=(Math.abs(V)+err)**2/(R*(1-tol)),P=(V+(j%2?err:-err))**2/(R*(1+(i%2?tol:-tol)));if(P<lo-1e-25||P>hi+1e-25)throw Error("bound");n++}log(`${n} synthetic DC error-interval checks passed`);
}
run(console.log);
