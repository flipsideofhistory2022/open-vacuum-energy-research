function run(log){
 const I=.005,w=10000*2*Math.PI/60,E=I*w*w/2,c=299792458,mu0=4*Math.PI*1e-7,h=6.62607015e-34,k=1.380649e-23,m=10,dt=3600;
 for(const f of [3.85e-6,21.5e-6]){
 let g=2*Math.PI*f;
 log(`reported speed-decay gamma/2pi=${f*1e6} uHz; speed e-fold=${(1/g/3600).toFixed(9)} h; energy half-life=${(Math.log(2)/(2*g)/3600).toFixed(9)} h; energy fraction after 10h=${Math.exp(-2*g*36000).toFixed(9)}`);
 log(`IF transferred to reference kg rotor (not validated): initial loss=${(2*g*E).toFixed(9)} W; 1pW residual requires relative damping precision=${(1e-12/(2*g*E)).toExponential(9)}`);
 }
 const P=mu0*m*m*w**4/(6*Math.PI*c**3),tau=P/w;
 log(`isolated rotating transverse permanent dipole (assumed 10 Am2): classical radiation P=${P.toExponential(9)} W; braking torque=${tau.toExponential(9)} Nm; lambda=${(2*Math.PI*c/w).toFixed(3)} m`);
 for(const p of [1,1e-6,1e-12,P]){
 let t=p/w,change=t/I*dt,dp=60/(2*Math.PI)*change;
 log(`initial power-equivalent ${p.toExponential(6)} W torque=${t.toExponential(9)} Nm; ideal one-hour constant-torque speed change=${dp.toExponential(9)} RPM; relative=${(change/w).toExponential(9)}`);
 }
 const n=(f,T)=>1/Math.expm1(h*f/(k*T));
 log(`m=2 low-order superradiance balanced f=${(w/(2*Math.PI)).toFixed(6)} Hz; thermal occupation at 300K=${n(w/(2*Math.PI),300).toExponential(9)}; at 4.2K=${n(w/(2*Math.PI),4.2).toExponential(9)}; n<=.1 temperature=${(h*w/(2*Math.PI*k*Math.log(11))).toExponential(9)} K`);
 for(const f of [1e9,1e12,1e13]){let ratio=w/(2*Math.PI*f);log(`conditional single-angular-momentum emitted photon band f>=${f.toExponential(3)} Hz: Pmech/Prad<=${ratio.toExponential(9)}; Pmech/Qhot<=${(ratio/(1+ratio)).toExponential(9)} at Tcold=0 (emission-only model)`);}
 let seed=315;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);let err=0;
 for(let j=0;j<5000;j++){let g=.001+u(),t=.001+u()*5,w0=.01+u()*10,I=.001+u(),f=.001+u()*10,tau=(2*u()-1)*I*g*w0*.5;
 let w1=w0*Math.exp(-g*t)+tau/I*(-Math.expm1(-g*t))/g;
 let est=I*g*(w1-w0*Math.exp(-g*t))/(-Math.expm1(-g*t));let e=Math.abs(est-tau)/Math.max(1,Math.abs(tau));err=Math.max(err,e);if(e>1e-11)throw Error("inversion");
 let f2=f*(1+u()*5),R1=u()*100,R2=u()*100,sgn=1-2*Math.floor(2*u()),rad=h*(f*R1+f2*R2),M=h/(2*Math.PI)*(R1+sgn*R2),power=Math.abs(M)*w0;
 if(power>rad*w0/(2*Math.PI*f)+1e-35)throw Error("photon bound");
 }
 log(`PASS 5000 ringdown inversion and emission-only photon-angular-momentum checks; max normalized error=${err.toExponential(6)}`);
}
run(console.log);
