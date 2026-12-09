function run(log){
const k=1.380649e-23,T=300,kt=k*T,bit=kt*Math.LN2;
const h=e=>e===0||e===1?0:-e*Math.log(e)-(1-e)*Math.log1p(-e);
const cap=(e,d,R)=>e*R+kt*(e<=1-1/d?h(e)+e*Math.log(d-1):Math.log(d));
const capBits=(e,N)=>bit*(h(e)/Math.LN2+e*(N+Math.log1p(-Math.exp(-N*Math.LN2))/Math.LN2));
log("300 K, 1 pW continuous output, fixed degenerate catalyst; global endpoint trace distance <=0.01");
for(const n of [10,1000,1e6,1e9,1e12]){const c=capBits(.01,n);log(`N=${n} qubits: cap ${c.toExponential(9)} J, runtime ${ (c/1e-12).toExponential(9)} s`)}
const W=1e-12*86400;
log(`24h at 1 pW: W=${W.toExponential(9)} J; necessary degenerate log2(d) >= ${((W/bit-h(.01)/Math.LN2)/.01).toExponential(9)} (using log(d-1)<=log(d)); zero entropy budget energy range >= ${(W/.01).toExponential(9)} J`);
log("Endpoint vs per-cycle: use ONE endpoint bound for the entire run, not multiply it by number of cycles; actual accumulated trace distance may grow.");
let seed=67;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const H=a=>a.reduce((s,x)=>s+(x>0?-x*Math.log(x):0),0);
for(let i=0;i<10000;i++){
 const d=2+Math.floor(20*u()),e=u()*(1-1/d),R=kt*(.1+10*u()),a=[1,...Array(d-1).fill(0)],b=[1-e,...Array(d-1).fill(e/(d-1))];
 const exact=e*R+kt*(H(b)-H(a));
 if(Math.abs(exact-cap(e,d,R))>1e-12*kt)throw Error("sharpness");
 const norm=a=>{let s=a.reduce((s,x)=>s+x,0);return a.map(x=>x/s)};
 const x=norm(Array.from({length:d},()=>u()+.001)),y=norm(Array.from({length:d},()=>u()+.001)),E=x.map(()=>R*u()),D=x.reduce((s,a,j)=>s+Math.abs(a-y[j]),0)/2,W=x.reduce((s,a,j)=>s+(a-y[j])*E[j],0)+kt*(H(y)-H(x));
 if(W>cap(D,d,R)+1e-12*kt)throw Error("classical cap");
 const vec=()=>{const z=2*u()-1,a=2*Math.PI*u(),r=u();return [r*Math.sqrt(1-z*z)*Math.cos(a),r*Math.sqrt(1-z*z)*Math.sin(a),r*z]};
 const v=vec(),w=vec(),dd=Math.hypot(...v.map((a,j)=>a-w[j]))/2,ds=h((1+Math.hypot(...w))/2)-h((1+Math.hypot(...v))/2),df=R*(v[2]-w[2])/2+kt*ds;
 if(df>cap(dd,2,R)+1e-12*kt)throw Error("qubit cap");
}
log("PASS 10000 sharp commuting witnesses, 10000 diagonal state pairs, 10000 arbitrary Bloch qubit pairs");
}
run(console.log);
