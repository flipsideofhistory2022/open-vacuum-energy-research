function calc(){
 let checks=0;const ck=(x,m)=>{if(!x)throw Error(m);checks++};
 function row(N,p){const C=[1];for(let m=1;m<=N;m++)C.push(C[m-1]*(N-m+1)/m);const P=Array(N+1).fill(0),src=Array(N+1).fill(0);let input=0,conditionalSum=0;
 for(let m=0;m<=N;m++){let prob=C[m]*p**m*(1-p)**(N-m),remaining=1;input+=m*prob;for(let k=0;k<=m&&remaining>1e-15;k++){let f=Math.min(remaining,C[k]/C[m]);P[m-k]+=prob*f;src[k]+=prob*f;remaining-=f}ck(Math.abs(remaining)<1e-12,"rank allocation");conditionalSum+=prob}
 let E=P.reduce((s,x,i)=>s+i*x,0),S=P.reduce((s,x)=>s-(x>0?x*Math.log(x):0),0),pass=[...P].sort((a,b)=>b-a).reduce((s,x,i)=>s+i*x,0),Es=src.reduce((s,x,i)=>s+i*x,0);
 let F=p<.5?E-S/Math.log((1-p)/p):null;
 ck(Math.abs(conditionalSum-1)<1e-11,"input norm");ck(Math.abs(P.reduce((s,x)=>s+x,0)-1)<1e-11,"output norm");ck(Math.abs(E+Es-input)<1e-9,"energy");ck(E<=input+1e-9,"bound");ck(E-pass>=-1e-10,"ergotropy");if(F!==null)ck(F<=1e-9,"free energy");
 return {N,p,input,energy:E,source_residual:Es,entropy:S,ergotropy:Math.max(0,E-pass),passive_energy:pass,free_energy_change_at_source_T:F,linear_independent_capture_energy:input,linear_independent_capture_ergotropy:N*Math.max(0,2*p-1),output:P}
 }
 let rows=[];for(let N of [2,4,8,16,32,64,128,256])for(let p of [.1,.25,.4,.5,.6,.75,.9])rows.push(row(N,p));
 let n2=rows.filter(r=>r.N===2);for(let r of n2)ck(Math.abs(r.energy-r.p*(1+r.p))<1e-12,"N2");
 for(let N=1;N<=8;N++){let counts=Array(N+1).fill(0);for(let x=0;x<2**N;x++){let m=x.toString(2).replace(/0/g,"").length;counts[m]++}for(let p of [.25,.5,.75]){let B=0;for(let m=0;m<=N;m++){let allowed=[];for(let x=0;x<2**N;x++){let k=x.toString(2).replace(/0/g,"").length;if(k<=m)allowed.push(m-k)}allowed.sort((a,b)=>b-a);B+=allowed.slice(0,counts[m]).reduce((s,v)=>s+v,0)*p**m*(1-p)**(N-m)}ck(Math.abs(B-row(N,p).energy)<1e-10,"brute rank")}}
 const limits=[.1,.25,.4,.45].map(p=>{let r=p/(1-p),j=1,L=0;while(r**j/(1-r)>=1){L++;j++}L+=r**j/(1-r)**2;return {p,r,saturated_terms:j-1,limiting_energy:L}});
 for(let N of [2,16,64,256])for(let p of [.1,.25,.4]){let a=rows.find(r=>r.N===N&&r.p===p),b=rows.find(r=>r.N===N&&Math.abs(r.p-(1-p))<1e-12);ck(Math.abs(b.energy-a.energy-N*(1-2*p))<1e-9,"complement symmetry")}
 return {model:"N independent equal-gap source qubits; one nondegenerate N+1-level ladder initially ground; optimal energy-conserving unitary, arbitrary controls",rows,limits,checks}
}
console.log(JSON.stringify(calc(),null,2));
