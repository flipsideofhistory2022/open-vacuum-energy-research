"use strict";
function run(){
 const rows=[],gridRows=[];let checks=0,maxResidual=0;
 const ck=(v,msg)=>{checks++;if(!v)throw Error(msg)};
 const eq=(a,b,msg)=>{maxResidual=Math.max(maxResidual,Math.abs(a-b));ck(Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(a),Math.abs(b)),msg)};
 const ent=p=>p===0||p===1?0:-p*Math.log(p)-(1-p)*Math.log1p(-p);
 const diagonalCap=(eps,B,d)=>{const q=Math.min(eps,.5,B/(4*d*d));return Math.sqrt(q*B)-q*d};
 const energy=(p,e)=>p.reduce((v,x,i)=>v+x*e[i],0);
 for(const q of [0,1e-6,1e-3,.01,.1,.5]) for(const n of [1,2,10,1000,1000000]){
  const e=[0,1,n],p=n===1?[1-q,q,0]:[1-q,0,q];
  const E=energy(p,e),M2=energy(p,e.map(x=>x*x));
  // For n=1 the third coordinate is an unused degenerate level.
  const passive=energy([...p].sort((a,b)=>b-a),e);
  const W=E-passive;
  eq(E,q*n,"mean");eq(M2,q*n*n,"second moment");
  eq(passive,q,"passive state");eq(W,q*(n-1),"direct-discharge comparator");
  eq(W,Math.sqrt(q*M2)-q,"sharp diagonal bound");
  ck(W<=diagonalCap(q,M2,1)+1e-10,"unknown-q bound");
  // Coherent pure control: rotation maps amplitudes sqrt(1-q),sqrt(q) onto ground.
  const c=Math.sqrt(1-q),s=Math.sqrt(q);
  const out0=c*c+s*s,outN=-s*c+c*s;
  eq(out0,1,"rotation norm");eq(n*outN*outN,0,"pure final energy");
  eq(E,Math.sqrt(q*M2),"coherent sharp bound");
  rows.push({q,n,groundPopulation:1-q,diagonalTraceDistance:q,pureTraceDistance:Math.sqrt(q),initialMean:E,secondMoment:M2,passiveEnergy:passive,diagonalWork:W,pureWork:E,diagonalEntropyNats:ent(q),inverseResetWork:W});
 }
 // Exhaust all 24 permutations of four populations for 396 nonnegative grid fixtures.
 function perms(a){return a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]))}
 let fixtures=0;const e=[0,1,3,8];
 for(let q=0;q<=.5+1e-12;q+=.1)for(let i=0;i<=10;i++)for(let j=0;j<=10-i;j++){
  let p=[1-q,q*i/10,q*j/10,q*(10-i-j)/10], E=energy(p,e),M2=energy(p,e.map(x=>x*x));
  const passive=energy([...p].sort((a,b)=>b-a),e),brute=Math.min(...perms(p).map(x=>energy(x,e)));
  eq(passive,brute,"sorted vs enumerated permutations");
  ck(E<=Math.sqrt(q*M2)+1e-10,"arbitrary distribution moment");
  ck(passive>=q-1e-10,"passive gap");
  ck(E-passive<=diagonalCap(q,M2,1)+1e-10,"arbitrary distribution ergotropy");
  fixtures++;
 }
 // Independent grid approximation of cap maximum, compare to analytic extremum.
 for(const eps of [.0001,.01,.2,.5])for(const B of [.00001,.001,.1,10]){
  const upper=diagonalCap(eps,B,1),qhi=Math.min(eps,.5,B);
  let grid=0;for(let i=0;i<=10000;i++){const q=qhi*i/10000;grid=Math.max(grid,Math.sqrt(q*B)-q)}
  ck(grid<=upper+1e-12,"grid lower");ck(upper-grid<=1e-4*Math.max(1,upper),"grid agreement");
  gridRows.push({eps,B,analytic:upper,grid,gap:upper-grid});
 }
 return {checks,maxResidual,fixtures,units:"energy in level gap; second moment in gap squared",rows,gridRows,rareEvent:{q:1e-6,n:1000000,iidTrials:10000,pZero:Math.exp(10000*Math.log1p(-1e-6)),oneSided95UpperQ:-Math.expm1(Math.log(.05)/10000)}};
}
if(require.main===module) console.log(JSON.stringify(run(),null,2));
module.exports={run};
