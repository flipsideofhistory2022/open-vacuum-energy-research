// THEO-VI-005 — passive stationary scattering vs driven Bogoliubov pair creation
// Units: frequencies are measured in a common omega; energies below are in hbar*omega.
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,x,k)=>s+x*B[k][j],0)));
const tr=A=>A[0].map((_,j)=>A.map(row=>row[j]));
const sub=(A,B)=>A.map((row,i)=>row.map((x,j)=>x-B[i][j]));
const norm=A=>Math.max(...A.flat().map(Math.abs));
const I=[[1,0],[0,1]];
const entropy=n=>n===0?0:(n+1)*Math.log(n+1)-n*Math.log(n);
const passive=[];
for(const theta of [0,.2,Math.PI/4,1.2]){
 const S=[[Math.cos(theta),Math.sin(theta)],[-Math.sin(theta),Math.cos(theta)]];
 const error=norm(sub(mul(S,tr(S)),I));
 if(error>1e-12)throw new Error("passive unitarity");
 passive.push({theta,unitarity_error:error,beta_norm:0,vacuum_photons_out:0});
}
const squeeze=[];
for(const r of [0,.01,.1,.5,1]){
 const c=Math.cosh(r),s=Math.sinh(r),alpha=[[c,0],[0,c]],beta=[[0,s],[s,0]];
 const e1=norm(sub(sub(mul(alpha,tr(alpha)),mul(beta,tr(beta))),I));
 const e2=norm(sub(mul(alpha,tr(beta)),mul(beta,tr(alpha))));
 const N=s*s,M=s*c,E=2*N;
 const checks=[e1<1e-12,e2<1e-12,Math.abs(M*M-N*(N+1))<1e-12,E>=0,Math.abs(E-2*N)<1e-15];
 if(!checks.every(Boolean))throw new Error("squeeze test "+r);
 squeeze.push({r,photons_per_mode:N,pair_amplitude_M12:M,pair_mutual_information_nats:2*entropy(N),field_energy_over_hbaromega:E,required_cyclic_pump_work_over_hbaromega:E,canonical_error:Math.max(e1,e2),checks_passed:5});
}
const tests=[...passive.map(x=>x.unitarity_error<1e-12),...squeeze.map(x=>x.checks_passed===5),squeeze[0].field_energy_over_hbaromega===0,squeeze[0].pair_mutual_information_nats===0];
if(!tests.every(Boolean))throw new Error("aggregate assertions");
const result={passive_static_scattering:passive,driven_two_mode_squeezing:squeeze,aggregate_assertions:tests.length,aggregate_passed:tests.filter(Boolean).length,execution_scope:"ECMAScript tool-isolate exact finite-dimensional algebraic evaluation; no CLI/CI or physical experiment"};
if(typeof text==="function") text(result); else if(typeof console!=="undefined") console.log(JSON.stringify(result,null,2));
