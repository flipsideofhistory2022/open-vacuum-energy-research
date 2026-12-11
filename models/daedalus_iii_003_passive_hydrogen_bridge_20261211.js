// DAEDALUS-III-003; node models/daedalus_iii_003_passive_hydrogen_bridge_20261211.js
function run(){
 const F=96485.33212,R=8.314462618,T=298.15,kw=1e-14,C=1000,BH=237130,EH=360000,eta=.6,head=20000,fixed=.2,P=100,base=10300;
 const B=R*T*(Math.log(1/kw)-2)*C/3600;
 function evaluate(V0,phi,ratio,leak,dp=head){
  const dV=R*T/(2*F)*Math.log(ratio),V=V0-dV;
  if(V<=0||phi<=0||phi>1||leak<0||ratio<1)throw Error("inputs");
  const I=P/V,qH=I/(2*F),Q=I/(F*phi*C),pump=2*Q*dp/eta,makeup=leak*qH*EH,aux=pump+fixed+makeup,gasLoss=I*dV,externalH2=leak*qH*BH,acidExergy=B*3600*Q,baseGross=base*3600*Q,margin=P-baseGross,phiMin=base*3600/(F*C*V),lambdaMax=Math.max(0,(1-pump-fixed)/(qH*EH));
  if(Math.abs(Q*C*phi-I/F)>1e-10||P+gasLoss>acidExergy+1e-8||Math.abs((P+gasLoss)-I*V0)>1e-10)throw Error("ledger");
  return{V0,phi,ratio,leak,dp,V,I,Q_each_L_h:Q*3.6e6,H2_mol_s:qH,H2_L_min:qH*R*T/1e5*60000,pump_W:pump,fixed_W:fixed,makeup_W:makeup,aux_W:aux,net_W:P-aux,acid_exergy_W:acidExergy,H2_makeup_exergy_W:externalH2,gas_pressure_loss_W:gasLoss,gross_Wh_m3_acid:P/(Q*3600),reference_gross_W:baseGross,margin_gross_W:margin,phiMin,lambdaMax,headMax_at_leak_Pa:Math.max(0,(1-fixed-makeup)*eta/(2*Q)),targetMet:aux<=1,beats_reference_gross:margin>0};
 }
 let rows=[];for(let V0 of [61/130,.5,.55])for(let phi of [.7,.8,.9,1])for(let ratio of [1,1.05,1.2])for(let leak of [0,.001,.003,.01])rows.push(evaluate(V0,phi,ratio,leak));
 const a=evaluate(61/130,.8,1.05,.001),b=evaluate(.55,.85,1.05,.001),noLeak=evaluate(61/130,.8,1,0);
 const at=evaluate(a.V0,a.phi,a.ratio,a.lambdaMax);
 if(Math.abs(at.aux_W-1)>1e-10||noLeak.gas_pressure_loss_W!==0)throw Error("threshold");
 let seed=9821,rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed+.5)/4294967296},minGap=Infinity,checks=0;
 for(let i=0;i<1000;i++){let q=[rand(),rand(),rand()],k=[rand(),rand(),rand()],Q=q.reduce((a,b)=>a+b),K=k.reduce((a,b)=>a+b),p=1;let opt=Q*Math.log1p(Q/(p*K)),test=q.reduce((s,v,j)=>s+v*Math.log1p(v/(p*k[j])),0);if(test<opt-1e-12)throw Error("allocation");minGap=Math.min(minGap,test-opt);checks++}
 return{inputs:{F,R,T,kw,C,BH,EH,eta,head,fixed,P,base,ideal_acid_Wh_m3:B},a,b,noLeak,threshold:at,rows,checks:{cases:rows.length,gas_allocation_cases:checks,minGap,seed_initial:9821}};
}
console.log(JSON.stringify(run(),null,2));
