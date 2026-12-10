function run(log){
 const h=6.62607015e-34, f1=4.1e9,f2=4.8e9,B=1e5;
 function calc(dm,dp){let l=10**(dm/10),p=10**(dp/10),A=(l+p)/2,M=(p-l)/2,D=Math.sqrt(l*p),d=M*M/(2*(A+D)),N=A-1;return {l,p,A,M,D,d,N,r:.25*Math.log(p/l),W:h*(f1+f2)*d,frac:2*d/N}}
 let z=calc(-.09,.25);log(JSON.stringify(z));log(`symmetric input energy=${(h*(f1+f2)*z.N/2).toExponential(9)} J per pair; ideal inverse-squeeze work=${(z.W*B/1e-18).toFixed(9)} aW at assumed 100k independent pairs/s; symmetric fraction=${(100*z.frac).toFixed(9)}%`);
 log(`energy-weighting bounds at fixed total occupation: fractions=${(100*z.W/(h*f2*z.N)).toFixed(9)} to ${(100*z.W/(h*f1*z.N)).toFixed(9)}% (not necessarily attainable)`);
 for(let dm of [-.11,-.07])for(let dp of [.23,.27]){let x=calc(dm,dp);log(`dB corner ${dm},${dp}: ideal W=${x.W.toExponential(9)} J, symmetric fraction=${(100*x.frac).toFixed(6)}%, physical symmetric determinant=${x.D.toFixed(9)}`)}
 for(let m of [0,.005,.01,.02,Math.sqrt(.01*1.01)]){let A=1.02,D=Math.sqrt(A*A-4*m*m),d=2*m*m/(A+D);log(`n=.01 each m=${m.toFixed(9)} separable=${m<=.01} work fraction=${(d/.01).toFixed(9)}`);}
 let seed=10;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);let err=0;
 for(let i=0;i<10000;i++){let a=u()*2,b=u()*2,r=u()*1.5,ch=Math.cosh(r),sh=Math.sinh(r),n1=ch*ch*a+sh*sh*(b+1),n2=ch*ch*b+sh*sh*(a+1),m=ch*sh*(a+b+1),A=1+n1+n2,D=Math.sqrt(A*A-4*m*m),d=2*m*m/(A+D),n1f=ch*ch*n1+sh*sh*(n2+1)-2*ch*sh*m,n2f=ch*ch*n2+sh*sh*(n1+1)-2*ch*sh*m;let e=Math.max(Math.abs(n1f-a),Math.abs(n2f-b),Math.abs(n1-d-a),Math.abs(n2-d-b));err=Math.max(err,e);if(e>1e-10||d<0||d>Math.min(n1,n2)+1e-10)throw Error("ledger");}
 log(`PASS 10000 inverse transformation and energy checks; max abs residual ${err.toExponential(6)}`);
}
run(console.log);
