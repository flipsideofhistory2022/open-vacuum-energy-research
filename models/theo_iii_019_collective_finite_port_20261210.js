function run(log){
 const h=6.62607015e-34,k=1.380649e-23,f0=5e9,Th=.2,Tc=.1,a=10e6,b=10e6,g=1e6;
 const n=(f,T)=>1/Math.expm1(h*f/(k*T));
 const bw=(a,b,G,D=0)=>{let z=(a+b)/2,c=2*G*G*z/(z*z+D*D);return 2*Math.PI*c/(1+c*(1/a+1/b));};
 const trans=(f,a,b,G,D=0)=>{let x=f-f0-D/2,y=f-f0+D/2;return a*b*G*G/((a*b/4-x*y+G*G)**2+(a*y/2+b*x/2)**2);};
 const heat=(a,b,G,N,DT=0)=>{let lo=f0-5e8,hi=f0+5e8,df=(hi-lo)/N,s=0,t=0;for(let j=0;j<N;j++){let f=lo+(j+.5)*df,p=trans(f,a,b,G,DT);s+=p*h*f*(n(f,Th)-n(f,Tc));t+=p;}return [s*df,t*df];};
 let p1=h*f0*(n(f0,Th)-n(f0,Tc))*bw(a,b,g);
 const cap=Math.PI**2*k*k/(6*h)*(Th*Th-Tc*Tc);
 log(`Th=${Th}K Tc=${Tc}K f0=${f0}Hz, single passive bosonic channel full-band heat bound=${cap.toExponential(9)} W`);
 log(`bare single near-resonance heat=${p1.toExponential(9)} W; collective port cap=${(h*f0*(n(f0,Th)-n(f0,Tc))*2*Math.PI*a*b/(a+b)).toExponential(9)} W`);
 for(let N of [1,4,16,25,64,100,256]){
 let G=g*Math.sqrt(N),C=bw(a,b,G),same=N*bw(a/N,b/N,g),full=N*bw(a,b,g),p=h*f0*(n(f0,Th)-n(f0,Tc))*C;
 log(`N=${N}: common port heat=${p.toExponential(9)} W; gain_vs_one=${(p/p1).toFixed(9)}; vs_N_full_ports=${(C/full).toFixed(9)}; vs_N_split_width_ports=${(C/same).toFixed(9)}; cap_fraction=${(C/(2*Math.PI*a*b/(a+b))).toFixed(9)}`);
 if([1,16,100].includes(N)){let x=heat(a,b,G,20000),y=heat(a,b,G,40000);log(`  finite-band Planck heat=${y[0].toExponential(9)} W; ratio_to_center=${(y[0]/p).toFixed(9)}; integrated transmission/analytic=${(y[1]/C).toFixed(9)}; refinement=${Math.abs(x[0]-y[0]).toExponential(6)} W`);}
 }
 let seed=1919;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);let err=0;
 for(let j=0;j<10000;j++){let a=10**(3+5*u()),b=10**(3+5*u()),g=10**(2+6*u()),N=1+Math.floor(100*u()),D=(2*u()-1)*1e8,f=f0+(2*u()-1)*1e8;
 let z=bw(a,b,Math.sqrt(N)*g),v=bw(a,b,g),s=N*bw(a/N,b/N,g),lim=2*Math.PI*a*b/(a+b);
 if(z>N*v*(1+1e-12)||z>s*(1+1e-12)||z>lim*(1+1e-12)||bw(a,b,g,D)>v*(1+1e-12)||trans(f,a,b,g,D)>1+1e-12)throw Error("port bound");
 let analytic=lim*4*N*g*g/(a*b+4*N*g*g);err=Math.max(err,Math.abs(z-analytic)/lim);}
 log(`PASS 10000 randomized port, comparator, detuning, transmission and analytic identities; max normalized residual=${err.toExponential(6)}`);
}
run(console.log);
