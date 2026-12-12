// Fixed archive conditional analog; not an apparatus model.
// Run node models/hephaestus_iii_002_pressure_transfer_qualification_20261212.js from repository root.
const fs=require('fs');
function evaluate(d){
 const H=d.source_W,e=d.etaM,P=d.target,a=d.main.pressure_ratio,t=d.main.t;
 const near=(x,y)=>Math.abs(x-y)<1e-9*Math.max(1,Math.abs(x),Math.abs(y));
 let checks=0;const check=x=>{if(!x)throw Error("check "+(checks+1));checks++};
 const tmin=P/(H*e),q0=d.source.Q,p=a*d.source.p;
 const etaPM=a/4;
 const tflow=delta=>a*(1-delta)/(4-delta);
 const deficit=target=>(a-4*target)/(a-target);
 const minimumFlow=P/(e*p);
 const rows=[{name:"equal branch flows",delta:0},{name:"owner nominal hydraulic efficiency",delta:deficit(t)},{name:"100W ideal gross threshold",delta:deficit(tmin)}].map(({name,delta})=>{
  const qLow=q0/(4-delta),qHigh=(1-delta)*qLow,transfer=p*qHigh,actualEfficiency=transfer/H;
  check(near(qHigh+3*qLow,q0));check(near(actualEfficiency,tflow(delta)));check(transfer<=H+1e-9);
  return {name,delta,high_flow_L_s:1000*qHigh,pressure_metric:etaPM,actual_power_efficiency:actualEfficiency,membrane_input_W:transfer,ideal_gross_ceiling_W:e*transfer,loss_W:H-transfer}
 });
 check(near(tmin,d.eta_transformer_min));check(near(rows[1].actual_power_efficiency,t));check(near(rows[2].ideal_gross_ceiling_W,P));check(near(rows[2].high_flow_L_s,1000*minimumFlow));check(near(rows[0].actual_power_efficiency,etaPM));check(tflow(deficit(tmin)+.001)<tmin);
 const margin=d.main.membrane_input_W-P/e;check(near(e*margin,d.main.gross_W-P));
 return {scope:"Conditional necessary power-transfer bound, same-fluid flow divider analog only, not actual isolated transformer",source_W:H,pressure_ratio:a,pressure_metric:etaPM,ideal_membrane_efficiency_assumption:e,required_transfer_efficiency:tmin,minimum_high_flow_L_s:1000*minimumFlow,owner_hydraulic_margin_W:margin,rows,checks};
}
console.log(JSON.stringify(evaluate(JSON.parse(fs.readFileSync('results/daedalus_iii_004_pressure_transformer_20261212.json','utf8'))),null,2));
