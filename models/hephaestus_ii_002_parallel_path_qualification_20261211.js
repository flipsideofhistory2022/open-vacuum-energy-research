function evaluate(){
  const N=4, A=50, budget=2;
  const C=[[0,.02,-.02,0],[-.02,0,.02,0],[.02,-.02,0,0],[0,0,0,0]];
  const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
  const err=x=>C.map(row=>dot(row,x));
  const baseline=err(Array(N).fill(0)), equal=err(Array(N).fill(A));
  const recovered=Array.from({length:N},()=>Array(N).fill(0));
  let checks=0;
  const check=x=>{if(!x)throw Error("check failed");checks++};
  for(let j=0;j<N;j++){
    const plus=Array(N).fill(0),minus=Array(N).fill(0);plus[j]=A;minus[j]=-A;
    const p=err(plus),m=err(minus);
    for(let i=0;i<N;i++){recovered[i][j]=(p[i]-m[i])/(2*A);check(Math.abs(recovered[i][j]-C[i][j])<1e-12);}
  }
  const worst=C.map((row,i)=>{
    const x=row.map(v=>v>=0?A:-A);const bound=A*row.reduce((s,v)=>s+Math.abs(v),0);
    const observed=err(x)[i];
    let enumerated=0;
    for(let k=0;k<2**N;k++){let x=Array.from({length:N},(_,j)=>k&(1<<j)?A:-A);enumerated=Math.max(enumerated,Math.abs(err(x)[i]));}
    check(Math.abs(bound-observed)<1e-12);check(Math.abs(bound-enumerated)<1e-12);
    return {victim:i+1,worst_uV:bound,observed_uV:observed,exhaustive_uV:enumerated,remaining_total_allowance_uV:budget-bound};
  });
  check(baseline.every(v=>v===0));check(equal.every(v=>v===0));
  const planning=[1,2,4,8].map(n=>({qualified_independent_paths:n,ideal_lower_bound_hours:Math.max(24,384/n)}));
  return {assumptions:"illustrative signed affine voltage coupling, 50 uV aggressor envelope; not apparatus data, actual crosstalk allowance or approved test amplitude",C,baseline_uV:baseline,equal_uV:equal,recovered,worst,planning,checks};
}
console.log(JSON.stringify(evaluate(),null,2));
