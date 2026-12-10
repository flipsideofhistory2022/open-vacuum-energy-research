function run(log){
const e=1.602176634e-19,k=1.380649e-23,gap=186e-6,R=25700,gh=.004,Vh=2.16*gap,Vc=1.08*gap,th=200e-9,tc=300e-9,cyc=600e-9,W=.023e-6*e,Q=4.22e-6*e;
const I0=(v,g=0)=>{let x=v*v-(g*gap)**2-gap**2,y=2*v*g*gap;return Math.sign(v)*Math.sqrt(Math.max(0,(Math.hypot(x,y)+x)/2))/R;};
const f=x=>x>40?Math.exp(-x):x< -40?1:1/(1+Math.exp(x));
function finite(v,T,N){let z=0,kt=k*T/e,du=6/N;for(let i=0;i<N;i++){let u=(i+.5)*du,E=gap*Math.cosh(u);z+=E*(f((E-v)/kt)-f((E+v)/kt))*du;}return z/R;}
log(`qubit first-cycle W=${W.toExponential(12)} J Qh=${Q.toExponential(12)} J, ratio=${(W/Q).toPrecision(8)}, cycle power=${(W/cyc).toExponential(12)} W, paper rounded power=${(.039*e).toExponential(12)} W`);
log(`hot V=${(Vh*1e6).toFixed(6)} uV cold V=${(Vc*1e6).toFixed(6)} uV; weighted voltage-time=${(Vh*th+Vc*tc).toExponential(12)} V s; optimistic common in-phase current budget=${(W/(Vh*th+Vc*tc)).toExponential(12)} A`);
log(`single net downhill electron at hot amplitude costs ${(Vh*e).toExponential(12)} J, ${(Vh*e/W).toFixed(6)} times qubit work; hot electron budget=${(W/(Vh*e)).toExponential(9)} per cycle (ensemble mean)`);
function report(name,ih,ic){let a=Vh*ih*th,b=Vc*ic*tc,tot=a+b;log(`${name}: Ih=${(ih*1e9).toFixed(9)} nA Ic=${(ic*1e9).toFixed(9)} nA Ehot=${a.toExponential(9)} J Ecold=${b.toExponential(9)} J total=${tot.toExponential(9)} J, input/qubit=${(tot/W).toExponential(9)}, Pbias=${(tot/cyc).toExponential(9)} W`);}
report("T=0 BCS ideal",I0(Vh),I0(Vc));report("T=0 Dynes proxy",I0(Vh,gh),I0(Vc,gh));
for(let T of [.04,.16,.30]){let a=finite(Vh,T,4096),b=finite(Vc,T,4096),a2=finite(Vh,T,8192),b2=finite(Vc,T,8192);report(`ideal BCS quasi-static TN=${T} K`,a2,b2);log(`  refinement absolute=${Math.max(Math.abs(a-a2),Math.abs(b-b2)).toExponential(6)} A`);}
let max=0,seed=1717;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);for(let j=0;j<5000;j++){let v=(2*u()-1)*1e-3,g=.02*u(),i=I0(v,g),im=I0(-v,g);let err=Math.abs(i+im);max=Math.max(max,err);if(err>1e-18||v*i<0)throw Error("passive IV");}let tol=Math.abs(finite(Vh,.0001,32768)-I0(Vh));log(`PASS 5000 odd-IV and nonnegative-power checks; max odd residual=${max.toExponential(6)} A; finite-temperature cold-limit hot-current discrepancy=${tol.toExponential(6)} A`);
}
run(console.log);
