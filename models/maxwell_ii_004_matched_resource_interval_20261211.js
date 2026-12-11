function experiment(){
const k=3,b=1,source=1,cmin=1,cmax=9,Rfix=Math.sqrt(cmin*cmax)*Math.sqrt(1+k);
function evaluate(c,R){const g=Math.sqrt(k*b*c),a=c+R;const F=Math.sqrt(source*(b*a+g*g)/a),v=F*a/(b*a+g*g),i=g*v/a;return {gross:R*i*i,source:F*v,coil:c*i*i,damping:b*v*v,F};}
let residual=0, minFixed=Infinity,minAdaptive=Infinity,minPaired=Infinity,maxFixed=0,maxAnalyticError=0;
for(let j=0;j<=8000;j++){const c=1+j/1000;const f=evaluate(c,Rfix),a=evaluate(c,2*c);for(const z of [f,a])residual=Math.max(residual,Math.abs(z.source-source),Math.abs(z.source-z.gross-z.coil-z.damping));const q=Rfix/c;maxAnalyticError=Math.max(maxAnalyticError,Math.abs(f.gross-k*q/((1+q)*(1+q+k))));minFixed=Math.min(minFixed,f.gross);maxFixed=Math.max(maxFixed,f.gross);minAdaptive=Math.min(minAdaptive,a.gross);minPaired=Math.min(minPaired,a.gross-.04-f.gross);}
const exactFixed=9/35,exactAdaptive=1/3,threshold=exactAdaptive-exactFixed;
const controls={unequal_baseline:{difference_of_minima:.15-.10,paired_lower:Math.min(.15-.10,.19-.20)},impossible_target_W:.34,impossible: .34>exactAdaptive,zero_coupling_formula:0};
if(residual>1e-12||maxAnalyticError>1e-12||Math.abs(minFixed-exactFixed)>1e-12||Math.abs(minAdaptive-exactAdaptive)>1e-12||Math.abs(minPaired+.04)>1e-12||!(controls.unequal_baseline.paired_lower<0)||!controls.impossible)throw Error("acceptance");
return {status:"PASS",interval:{c_ohm:[1,9],b_Ns_m:b,k,source_W:source,provenance:"synthetic correlated family g^2=3bc"},grid_states:8001,fixed_R_ohm:Rfix,certified_fixed_worst_W:exactFixed,adaptive_gross_W:exactAdaptive,break_even_worst_service_aux_W:threshold,adaptive:[.04,.08].map(aux=>({aux_W:aux,worst_net_W:exactAdaptive-aux,worst_service_increment_W:threshold-aux,paired_lower_W:-aux,internal_efficiency:(exactAdaptive-aux)/source,external_efficiency:exactAdaptive/(source+aux)})),grid:{minFixed,maxFixed,minAdaptive,minPaired,maxAnalyticError,residual},controls};
}
console.log(JSON.stringify(experiment(),null,2));
