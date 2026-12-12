// Replay: node models/mira_iii_011_mfc_offset_sensitivity_20261212.js results/mnemosyne_iv_007_mfc_voltage_trace_energy_20261212.json
function analyze(a) {
 const R=100,b=.001;let checks=0;
 const rows=a.cases.map(c=>{const E=c.energy_J,Q=c.charge_C,T=c.last_nonzero_h*3600,h=T/R,up=2*b*Q+b*b*h,lo=-2*b*Q+b*b*h,lim=.01*E/(Q+Math.sqrt(Q*Q+h*.01*E));
 if(Q*Q>E*h+1e-9||Math.abs(2*lim*Q+lim*lim*h-.01*E)>1e-10||up<Math.abs(lo))throw Error("bound");checks+=3;
 return {index:c.index,header:c.header,T_h:c.last_nonzero_h,E_J:E,Q_C:Q,mean_V:Q/h,rms_V:Math.sqrt(E/h),one_mV_worst_pct:100*up/E,one_pct_energy_offset_mV:lim*1000};});
 const stats=k=>{let v=rows.map(r=>r[k]).sort((a,b)=>a-b),n=v.length;return{min:v[0],median:(v[(n-1)>>1]+v[n>>1])/2,max:v[n-1]}};
 return {checks,nominal_R_ohm:R,hypothetical_constant_offset_V:b,stats:{mean_V:stats("mean_V"),rms_V:stats("rms_V"),one_mV_worst_pct:stats("one_mV_worst_pct"),one_pct_energy_offset_mV:stats("one_pct_energy_offset_mV")},numOver1pct:rows.filter(r=>r.one_mV_worst_pct>1).length,numOver5pct:rows.filter(r=>r.one_mV_worst_pct>5).length,rows};
}
const a=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8')); const r=analyze(a); if(r.checks!==168||r.numOver1pct!==56||r.numOver5pct!==16) throw Error("archive check"); console.log(JSON.stringify(r,null,2));
