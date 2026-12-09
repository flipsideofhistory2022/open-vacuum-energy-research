function run(log){
 const H=[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]],y=[0,400,20,60],delta=2,eps=.02;
 const norm=x=>x.reduce((s,v)=>s+Math.abs(v),0),mul=(A,x)=>A.map(r=>r.reduce((s,v,j)=>s+v*x[j],0)),inv=y=>mul(H,y).map(v=>v/4);
 const corners=Array.from({length:16},(_,i)=>Array.from({length:4},(_,j)=>((i>>j)&1)?1:-1));
 const K=Math.max(...corners.map(v=>norm(inv(v))));
 const B=Math.max(...corners.map(v=>norm(inv(y.map((a,i)=>a+delta*v[i])))));
 log(`Synthetic warm-band currents nA: ${inv(y)}; aggregate ${y[0]} nA; absolute sum ${norm(inv(y))} nA`);
 log(`Exact ideal matrix calibration box maximum ${B} nA; inverse inf-to-1 norm ${K}`);
 const C=B/(1-K*eps);
 log(`Conservative coefficient uncertainty ${eps} per entry: absolute sum <=${C.toFixed(9)} nA`);
 for(const d of [.1,1,5,10])log(`Residual brightness +/-${d} K at warm span 100 K: covered-current bound ${(d/100*C).toFixed(9)} nA; assuming fixed sign within each covered band`);
 log(`Direct individual calibration with same component error and zero coefficient uncertainty: ${norm(inv(y))+4*delta} nA`);
 log(`Broadband aggregate alone: no finite signed-band bound (null vector [a,-a,0,0])`);
 let seed=60;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){
  const e=Array.from({length:4},()=>delta*(2*u()-1)),x=inv(y.map((a,j)=>a+e[j]));
  if(norm(x)>B+1e-9||norm(inv(e))>K*delta+1e-9)throw Error("box");
  // Random true coefficient perturbations, synthetic readout from arbitrary x; check general theorem.
  const xx=Array.from({length:4},()=>200*(2*u()-1)),E=H.map(r=>r.map(()=>eps*(2*u()-1))),yy=mul(H.map((r,j)=>r.map((v,k)=>v+E[j][k])),xx).map((v,j)=>v+e[j]);
  const bb=Math.max(...corners.map(v=>norm(inv(yy.map((a,j)=>a+delta*v[j])))));
  if(norm(xx)>bb/(1-K*eps)+1e-8)throw Error("robust");
 }
 log("PASS 10000 ideal-box and uncertain-matrix tests");
}
run(console.log);
