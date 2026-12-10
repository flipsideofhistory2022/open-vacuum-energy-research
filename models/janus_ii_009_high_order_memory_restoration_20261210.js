function run(){
 const ln2=Math.log(2),kb=1.380649e-23;let checks=0;
 const parity=x=>{let p=0;while(x){p^=1;x&=x-1;}return p};
 const pop=x=>{let p=0;while(x){p++;x&=x-1;}return p};
 const out=["JANUS-II-009: parity correlation work inventory, exact integer marginal tests."];
 for(let n=2;n<=10;n++){
 const N=1<<n,half=N/2,mask=N-1;
 let support=0;const dest=new Set();
 for(let x=0;x<N;x++){if(parity(x)===0){support++;let y=(x>>1)<<1|parity(x);if(y&1)throw Error("parity decode");dest.add(y)}}
 if(support!==half||dest.size!==half)throw Error("bijection");
 for(let m=0;m<mask;m++){let count=new Int32Array(N);
 for(let x=0;x<N;x++)if(parity(x)===0)count[x&m]++;
 let expected=half/(1<<pop(m));for(let x=0;x<N;x++)if((x&m)===x){if(count[x]!==expected)throw Error("marginal");checks++;}
 }
 let si=Math.log(half),sf=Math.log(N);if(Math.abs(sf-si-ln2)>1e-12)throw Error("entropy");
 out.push(`n=${n}: support ${support}/${N}, all proper subsets identical; depletion/kBT=${(sf-si).toFixed(12)}; reversible parity decode verified`);
 }
 for(const k of [1,2,4,8,16,32]){const blocks=1000,n=blocks*(k+1);out.push(`k=${k}, N=${n}, blocks=${blocks}, k-wise identical; depletion/kBT=${(blocks*ln2).toFixed(9)}, at 300K J=${(blocks*ln2*kb*300).toExponential(9)}`)}
 for(const eps of [0,.01,.05,.1,.5]){let h=eps===0?0:-eps*Math.log(eps)-(1-eps)*Math.log(1-eps);out.push(`parity error=${eps}, max initial correlation work/kBT=${(ln2-h).toFixed(12)}`)}
 out.push(`PASS ${checks} exact proper-subset probability cells; 9 parity-decoding bijections; analytic block construction.`);
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
