// THEO-VIII-001: finite identical-temperature replacement-channel switch.
// Executable with Node (node models/theo_viii_001_thermal_channel_switch_20261229.cjs).
// Hypothetical dimensionless beta*E and control visibility; no fitted data.
function run(){
 const log=Math.log, exp=Math.exp, h=p=>p<=0?0:-p*log(p), H=a=>a.reduce((s,p)=>s+h(p),0);
 let checks=0,maxResidual=0,rows=[];
 const eq=(a,b,label)=>{checks++;const d=Math.abs(a-b);maxResidual=Math.max(maxResidual,d);if(d>2e-12)throw Error(label+": "+a+" vs "+b)};
 const ge=(a,b,label)=>{checks++;if(a<b-2e-12)throw Error(label+": "+a+" < "+b)};
 for(const E of [[0,0],[0,1],[0,2],[0,8],[0,12],[0,.4,1.3],[0,1,2,4]])for(const vis of [0,.25,.75,1]){
  const d=E.length,w=E.map(x=>exp(-x)),Z=w.reduce((a,b)=>a+b,0),p=w.map(x=>x/Z);
  const plus=Array(d).fill(0),minus=Array(d).fill(0),cross=Array(d).fill(0),diag=Array(d).fill(0);
  // Trace out A,B after explicit two ordered permutations; each basis input (i,j,k).
  for(let i=0;i<d;i++)for(let j=0;j<d;j++)for(let k=0;k<d;k++){
   const q=p[i]*p[j]*p[k],u=[k,i,j],v=[j,k,i];
   diag[u[0]]+=q/2;diag[v[0]]+=q/2;
   if(u[1]===v[1]&&u[2]===v[2]){
    if(u[0]!==v[0])throw Error("unexpected cross-target coherence");
    cross[u[0]]+=q*vis;
   }
  }
  for(let i=0;i<d;i++){
   plus[i]=(diag[i]+cross[i])/2;minus[i]=(diag[i]-cross[i])/2;
   eq(diag[i],p[i],"thermal target marginal");eq(cross[i],vis*p[i]**3,"analytic interference");
   // Definitive order: energy-controlled flag rotation from initial Bloch visibility vis.
   const theta=Math.acos(p[i]**2),c=(1+vis*Math.cos(theta))/2;
   eq(plus[i],p[i]*c,"direct flagged comparator plus");eq(minus[i],p[i]*(1-c),"direct flagged comparator minus");
   ge(plus[i],0,"plus positive");ge(minus[i],0,"minus positive");
  }
  const qplus=plus.reduce((a,b)=>a+b,0),qminus=minus.reduce((a,b)=>a+b,0),S0=H([(1+vis)/2,(1-vis)/2]),Sf=H([qplus,qminus]),Sjoint=H([...plus,...minus]),Scond=Sjoint-H(p),I=Sf-Scond;
  eq(qplus+qminus,1,"probability");
  const excess=[plus,minus].reduce((a,arr)=>a+arr.reduce((s,j,i)=>s+(j>0?j*log(j/(arr.reduce((x,y)=>x+y,0)*p[i])):0),0),0);
  eq(excess,I,"conditional free energy");ge(Scond,S0,"reset deficit");ge(I,0,"mutual information");ge(Sf-S0,I,"control resource bound");
  const E0=p.reduce((a,x,i)=>a+x*E[i],0),Eplus=plus.reduce((a,x,i)=>a+x*E[i],0),Eminus=minus.reduce((a,x,i)=>a+x*E[i],0);
  eq(Eplus+Eminus,E0,"target energy balance");
  if(vis===0)eq(I,0,"incoherent null");if(E.every(x=>x===E[0]))eq(I,0,"uniform null");
  rows.push({betaE:E,visibility:vis,p,flag_minus:qminus,mean_betaE:E0,plus_betaE:Eplus/qplus,minus_betaE:qminus>0?Eminus/qminus:null,conditional_work_over_kBT:I,reset_cost_over_kBT:Sf-S0,net_over_kBT:S0-Scond,conditional_entropy:Scond});
 }
 return {scope:"normalized illustrative finite model, no measured parameters",cases:rows.length,assertions:checks,maxEqualityResidual:maxResidual,rows};
}
if(typeof module!=="undefined")module.exports=run;
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
