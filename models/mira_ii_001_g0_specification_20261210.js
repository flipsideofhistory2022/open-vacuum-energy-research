// MIRA-II-001: arithmetic and synthetic unequal-injection check; no physical data.
function calculate(){
 const lines=[];const log=s=>lines.push(s);const f=x=>x.toFixed(6);
 const Dmin=1.85791; // rounded published Mira015 lower endpoint, planning only
 for(const R of [680,2200]){
  const V=Math.sqrt(.5*R*1.001)+2;
  log(`R=${R} ohm; signed threshold=${f(V)} uV; at threshold nominal current=${f(1000*V/R)} nA`);
  const g=1/R+1/280-2*50*4e-6,H=100,b=10e-9;
  const cap=H*b*b/(2*g**3);
  // unequal orientation currents +b and -b+delta, with delta bounded in A
  const delta=1e-9, drift=.2e-6;
  const total=cap+delta/(2*g)+drift/2;
  log(`  illustrative equal-bias curvature cap=${f(cap*1e6)} uV; unequal-bias addition=${f(delta/(2*g)*1e6)} uV; offset-difference addition=${f(drift/2*1e6)} uV; total=${f(total*1e6)} uV`);
 }
 log(`Conditional Mira015 difference error target strictly below ${f(Dmin/2)} uV`);
 for(const rho of [-1,0,.9,1]){
  const u=.4;const Ud=2*Math.sqrt(Math.max(0,2*u*u*(1-rho)));
  log(`illustrative u1=u2=0.4 uV, k=2, rho=${rho}: U_difference=${f(Ud)} uV`);
 }
 // independent blind reference comparison, conservative deterministic transfer guardband
 for(const e of [1.2,1.8]){
  const B=e+.3+.2;
  log(`illustrative |blind residual|=${f(e)} uV, ref cap=0.3, transfer cap=0.2: bound=${f(B)} uV; ${B<=2?'within':'outside'} 2 uV`);
 }
 if(!(Math.sqrt(.5*680*1.001)+2>20.448 && Dmin/2<.93))throw Error("threshold check");
 // independently check reverse response bound using monotone root and chosen signed mismatch
 for(const R of [680,2200]){
 const g=1/R+1/280-2*50*4e-6; const H=100,b=10e-9,d=1e-9;
 const F=j=>{let a=-4e-6,z=4e-6;const h=v=>(1/R+1/280)*v+50*v*v; if(h(a)>j||h(z)<j)throw Error("range");for(let n=0;n<80;n++){const m=(a+z)/2;if(h(m)<j)a=m;else z=m;}return(a+z)/2;};
 for(const s of [-1,1]){const A=(F(b)+F(-b+s*d))/2;const cap=H*b*b/(2*g**3)+d/(2*g);if(Math.abs(A)>cap)throw Error("injection bound");}
 }
 log("PASS: directional threshold, rounded contrast target and unequal-injection root checks (synthetic only).");
 return lines.join("\n")+"\n";
}
process.stdout.write(calculate());
