function run(log){
 const h=6.62607015e-34,k=1.380649e-23,c=299792458,Td=300,Th=723.15,P=80e-6;
 const n=(l,t)=>1/Math.expm1(h*c/(l*1e-6*k*t));
 const delta=(l,t)=>Math.abs(n(l,t)-n(l,Td));
 function bounds(t,lo=7,hi=8.5,N=1500){let mn=Infinity,mx=0;for(let i=0;i<N;i++){let a=lo+(hi-lo)*i/N,b=lo+(hi-lo)*(i+1)/N;mn=Math.min(mn,delta(a,t)/delta(b,Th));mx=Math.max(mx,delta(b,t)/delta(a,Th));}return [mn,mx]}
 log("Assumed nonnegative fixed spectral current kernel confined to 7–8.5 um; diode held at 300 K, hot calibration 723.15 K.");
 log("source K | absolute I/Ihot enclosure | fixed-G matched-power density enclosure uW/m2 | maximum G/Ghot for 1 uW/m2 (optimistic)");
 for(const t of [250,270,290,300,310,330,350,400,500,Th]){
  const [a,b]=bounds(t);log(`${t} | ${a.toPrecision(7)} ${b.toPrecision(7)} | ${(P*a*a*1e6).toPrecision(7)} ${(P*b*b*1e6).toPrecision(7)} | ${(P*b*b/1e-6).toPrecision(7)}`);
 }
 log(`Measured peak output for 9 mm2: ${P*9e-6*1e9} nW`);
 const sigma=5.670374419e-8;log(`Unit-view blackbody net incident flux at calibration (not measured absorbed heat): ${(sigma*(Th**4-Td**4)).toFixed(5)} W/m2`);
 let seed=58;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<1000;i++){let t=200+500*u(),[a,b]=bounds(t,7,8.5,100),num=0,den=0;for(let j=0;j<30;j++){const l=7+1.5*u(),w=u();num+=w*delta(l,t);den+=w*delta(l,Th);}const r=num/den;if(r<a-1e-12||r>b+1e-12)throw Error("bound");}
 log("PASS 1000 positive spectral-weight enclosure tests; equal-temperature null exact");
}
run(console.log);
