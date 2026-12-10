function run(log){
 const k=1.380649e-23,h=6.62607015e-34,T=300,f=160e3,m=7.6e-15,Q0=5e7,Q1=4.7e6,w=2*Math.PI*f,g0=w/Q0,g1=w/Q1;
 log(`conditional equal-frequency energy damping reference=${g0.toPrecision(10)} /s integrated=${g1.toPrecision(10)} /s; extra=${(g1-g0).toPrecision(10)} /s`);
 log(`energy ringdown times=${(1/g0).toFixed(6)}, ${(1/g1).toFixed(6)} s; extra damping fraction=${(1-g0/g1).toFixed(9)}`);
 log(`FDT one-sided PSD at assumed 300K/mass: ${(4*k*T*m*g0/1e-36).toFixed(9)}, ${(4*k*T*m*g1/1e-36).toFixed(9)} aN^2/Hz; ratio=${(g1/g0).toFixed(9)} vs reported 7`);
 log(`matched coherent load power ratio same force=${(g0/g1).toFixed(9)}; loss=${(100*(1-g0/g1)).toFixed(6)}%`);
 const F=1e-18;
 log(`illustrative peak drive 1aN: optimal coherent output=${(F*F/(8*m*g0)/1e-18).toFixed(9)}, ${(F*F/(8*m*g1)/1e-18).toFixed(9)} aW`);
 const n=t=>t===0?0:1/Math.expm1(h*f/(k*t));
 const J=(gh,gl,th,tl)=>h*f*gh*gl/(gh+gl)*(n(th)-n(tl));
 for(const tl of [300,295,290,0])log(`Th=300 Tl=${tl}; gamma_L=gamma_internal each case: thermal heat flux reference=${(J(g0,g0,300,tl)/1e-24).toFixed(9)}, integrated=${(J(g1,g1,300,tl)/1e-24).toFixed(9)} yW (not work)`);
 log(`apparent equilibrium one-way classical load loss at matched integrated damping=${(g1*k*T/1e-24).toFixed(9)} yW; reverse equal, net zero`);
 let seed=175;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);let err=0;
 for(let i=0;i<5000;i++){let a=.001+u()*10,b=.001+u()*10,L=.001+u()*10,Th=10+500*u(),Tc=10+500*u(),nh=n(Th),nc=n(Tc),ns=(a*nh+b*nh+L*nc)/(a+b+L),jhot=h*f*(a+b)*(nh-ns),jc=h*f*L*(ns-nc),exact=J(a+b,L,Th,Tc);
 const e=Math.abs(jhot-jc)/(h*f*(a+b+L)*Math.max(nh,nc));err=Math.max(err,e);if(e>1e-12||Math.abs(jc-exact)/(h*f*(a+b+L)*Math.max(nh,nc))>1e-12||jc*(1/Tc-1/Th)<-1e-30||L/(a+b+L)**2>1/(4*(a+b))+1e-12)throw Error("ledger");
 }
 log(`PASS 5000 bath-balance, entropy-sign, and optimal-load inequalities; max normalized residual=${err.toExponential(6)}`);
}
run(console.log);
