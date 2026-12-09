function run(log){
 const kB=1.380649e-23,e=1.602176634e-19,L0=Math.PI**2/3*(kB/e)**2,S=18.4e-6,z0=.0115,zWF=S*S/L0;
 const z=(s,a,b)=>4*s*s/(L0*(Math.sqrt(a)+Math.sqrt(b))**2);
 log(`Sommerfeld L0=${L0.toExponential(9)} W ohm/K^2; reported S=${S*1e6} microV/K; nominal paper zT=${z0}`);
 log(`Both electronic Lorenz ratios at L0, zero phonon heat: zT=${zWF.toFixed(9)}, nominal improvement ${(100*(zWF/z0-1)).toFixed(4)}%`);
 log(`Effective total Lorenz mean inferred from published definition: ${(S*S/z0).toExponential(8)}, ratio ${(S*S/z0/L0).toFixed(8)}`);
 log(`One axis at L0, other tends to zero: supremum zT=${(4*zWF).toFixed(9)}`);
 log("Target zT | equal total Lorenz ratios L/L0 | required reduction vs L0 (%) | S at L0 (microV/K)");
 for(const t of [.02,.05,.1,.2,.5,1])log([t,(zWF/t).toFixed(8),(100*(1-zWF/t)).toFixed(4),(1e6*Math.sqrt(t*L0)).toFixed(4)].join(" | "));
 const phi=z=>z/(4*(1+Math.sqrt(1+z))**2);
 log(`Theo 054 illustrative contact-matched power at zWF ${(20**2/(300*.001)*phi(zWF)).toFixed(8)} W/m2`);
 let seed=55;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let j=0;j<10000;j++){
 const r1=10**(-8+4*rand()),r2=10**(-8+4*rand()),T=200+300*rand(),s=1e-6+50e-6*rand(),a=.1+2*rand(),b=.1+2*rand(),p1=2*rand(),p2=2*rand();
 const k1=(a+p1)*L0*T/r1,k2=(b+p2)*L0*T/r2,zz=4*s*s*T/(Math.sqrt(r1*k1)+Math.sqrt(r2*k2))**2;
 if(Math.abs(zz-z(s,a+p1,b+p2))>1e-10*Math.max(1,zz)||zz>z(s,a,b)+1e-12||z(s,a,b)>s*s/(L0*Math.min(a,b))+1e-12)throw Error("check");
 const w=rand(),u=1+rand(),v=1+rand(),p=z(s,u,v);if(p>s*s/L0+1e-12||z(s,1,w)>4*s*s/L0+1e-12)throw Error("bound");
 }
 log("PASS 10000 formula, nonnegative phonon monotonicity and Lorenz floor checks");
}
run(console.log);
