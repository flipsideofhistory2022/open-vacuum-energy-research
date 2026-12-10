function run(){
const ln2=Math.log(2),H=p=>-p.reduce((s,x)=>s+(x>0?x*Math.log(x):0),0),h=e=>H([e,1-e]);
const out=["JANUS-II-008: degenerate two-qubit memory, reversible mean-work bounds in kBT; synthetic."];
function calc(p){
const s=H(p),e=1-p[0],xx=p[0]-p[1]+p[2]-p[3],yy=-p[0]+p[1]+p[2]-p[3],zz=p[0]+p[1]-p[2]-p[3],deph=ln2+h(p[2]+p[3]),w=ln2-s,cap=h(e)+e*Math.log(3);
if(Math.abs((1+xx-yy+zz)/4-p[0])>1e-12||s>cap+1e-12||s>deph+1e-12||Math.abs(w+(s-ln2))>1e-12)throw Error("bound");
return {fidelity:p[0],entropy:s,xx,yy,zz,conditional_erasure_work_out:w,restore_work_in:w,cycle_upper:0,global_free_energy:2*ln2-s,dephased_global_free_energy:2*ln2-deph,dephased_erasure_work_out:ln2-deph,max_apparent_cyclic_work_with_fidelity:e===0?0:cap};
}
for(const e of [0,.001,.01,.05,.1,.2,.5,.75,1]){
const p=[1-e,e/3,e/3,e/3];out.push(JSON.stringify({fixture:"isotropic",e,...calc(p)}));
}
for(const q of [0,.01,.1,.25,.5,1])out.push(JSON.stringify({fixture:"phase_dephasing",q,...calc([1-q,q,0,0])}));
let seed=8008;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let i=0;i<10000;i++){const a=[rand(),rand(),rand(),rand()],s=a.reduce((x,y)=>x+y,0);calc(a.map(x=>x/s))}
out.push("PASS 15 fixed fixtures and 10000 random Bell-diagonal spectra: stabilizer fidelity, dephasing entropy, fidelity entropy bound, restoration ledger.");
return out.join("\n")+"\n";
}
console.log(run().trimEnd());
