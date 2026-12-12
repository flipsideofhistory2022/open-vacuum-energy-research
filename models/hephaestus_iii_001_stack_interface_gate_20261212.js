// Conditional electrical-interface check; not a physical stack model.
// Run from repo root: node models/hephaestus_iii_001_stack_interface_gate_20261212.js
const fs=require('fs');
function evaluate(data){
 let checks=0;function check(v){if(!v)throw Error("assertion "+(checks+1));checks++;}
 function near(a,b){return Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(a),Math.abs(b));}
 let rows=[];
 for(const key of ["a","b"]){
 const c=data[key],P=100,H=1-c.aux_W,V=c.V,I=c.I;
 check(near(P,V*I));check(H>0);check(near(P-c.aux_W,99+H));
 for(const N of [1,10]){
 const terminalI=I/N,terminalV=N*V;
 const tap=Array.from({length:N},(_,i)=>i*V),mean=tap.reduce((s,x)=>s+x,0)/N;
 const S=tap.reduce((s,x)=>s+(x-mean)**2,0),closed=V*V*N*(N*N-1)/12;
 check(near(S,closed));check(near(terminalV*terminalI,P));check(near(tap.reduce((s,x)=>s+x-mean,0),0));
 const Rbus=H/terminalI**2,Rheader=S/H;
 check(near(terminalI**2*Rbus,H));if(S>0){check(near(S/Rheader,H));check(near(terminalI**2*(Rbus/2)+S/(2*Rheader),H));}
 rows.push({case:key,N,ideal_terminal_voltage_V:terminalV,ideal_terminal_current_A:terminalI,headroom_to_99W_net_W:H,bus_loop_max_ohm_if_only_added_loss:Rbus,one_floating_header_sum_squared_tap_volts:S,one_header_min_branch_ohm_if_only_added_loss:Rheader,two_identical_header_min_branch_ohm_if_only_added_loss:2*Rheader,bus_loop_max_ohm_half_budget:Rbus/2,one_header_min_branch_ohm_half_budget:2*Rheader});
 }}
 return {scope:"Conditional fixed upstream 100 W, 99 W net floor diagnostic; not delivery-target compliance or hardware sizing",rows,checks};
}
console.log(JSON.stringify(evaluate(JSON.parse(fs.readFileSync('results/daedalus_iii_003_passive_hydrogen_bridge_20261211.json','utf8'))),null,2));
