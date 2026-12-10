function audit(){
 const C=.01,q=5/4095,V=3,P=21e-9,R=V*V/P;
 const assert=(x,m)=>{if(!x)throw Error(m)}, rows=[];
 for(const t of [300,900,1800,3600]){
  const exactV=V*Math.exp(-t/(R*C)), energy=.5*C*(V*V-exactV*exactV), constant=P*t;
  const gap=.5*C*((V+q/2)**2-(V-q/2)**2);
  const p4=2*gap/t;
  assert(Math.abs(gap-C*V*q)<1e-16,"code width");
  assert(energy<=constant&&energy>0,"passive");
  assert(Math.abs(energy/P/t-(1-Math.exp(-2*t/(R*C)))/(2*t/(R*C)))<1e-10,"mean");
  rows.push({seconds:t,energy_uJ:energy*1e6,voltage_drop_uV:(V-exactV)*1e6,drop_codes:(V-exactV)/q,paired_endpoint_error_scale_nW:p4*1e9});
 }
 const pLeak=.1*P,RLeak=V*V/pLeak, I=P/V;
 const T=2*C*V*q/P;
 assert(Math.abs(RLeak/R-10)<1e-12,"shunt");
 assert(Math.abs((V*V/R)-P)<1e-22,"reference");
 const codes=[1638,2457,2703,2512].map(n=>({code:n,linear_V:5*n/4095,inverted_printed_V:5*4095/n}));
 return {C_F:C,nominal_code_width_mV:q*1000,R_reference_Mohm:R/1e6,I_nA:I*1e9,illustrative_10pct_leakage_R_Gohm:RLeak/1e9,illustrative_10pct_leakage_nA:pLeak/V*1e9,paired_endpoint_quantization_scale_crossing_s:T,rows,codes,assertions:14};
}
console.log(JSON.stringify(audit(),null,2));
