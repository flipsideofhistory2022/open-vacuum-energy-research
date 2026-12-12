function experiment(data){
const start=Date.now(),F=96485.33212,M=32000,coef=4*F/M;let checks=0;const ck=(b,m)=>{checks++;if(!b)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0),stats=a=>{const b=[...a].sort((x,y)=>x-y),n=b.length;return {min:b[0],median:(b[(n-1)>>1]+b[n>>1])/2,max:b[n-1]}};
ck(data.cases.length===56,"count");
const cases=data.cases.map(c=>{
const {index,BOD_mg:m,energy_J:E,charge_C:Q,peak_V,header}=c;
ck([m,E,Q,peak_V].every(x=>Number.isFinite(x)&&x>0),"valid");
const oxygen_equiv_C=coef*m,ratio=Q/oxygen_equiv_C,Vbar=E/Q,Wh_m3=E/(3600*0.00006);
ck(Vbar<=peak_V+1e-12,"charge weighted voltage bounded by peak");
ck(Math.abs(E-oxygen_equiv_C*ratio*Vbar)<1e-10,"factorization");
return {index,BOD5_mg:m,visible_date_label:header.match(/\d{1,2}-\d{1,2}/)?.[0]??null,charge_C:Q,energy_J:E,oxygen_equivalent_charge_C:oxygen_equiv_C,apparent_charge_to_BOD5_ratio:ratio,charge_weighted_V:Vbar,nominal_gross_Wh_per_m3_injected:Wh_m3};
});
const groups=new Map();for(const c of cases){const k=c.BOD5_mg;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(c)}
const repeated=[...groups].filter(([m,g])=>g.length>1).map(([m,g])=>{const a=[...g].sort((x,y)=>x.energy_J-y.energy_J),lo=a[0],hi=a.at(-1),r=hi.energy_J/lo.energy_J;ck(Math.abs(r-(hi.charge_C/lo.charge_C)*(hi.charge_weighted_V/lo.charge_weighted_V))<1e-10,"ratio");return {BOD5_mg:m,n:g.length,energy_ratio:r,min_trace:lo.index,max_trace:hi.index,min_energy_J:lo.energy_J,max_energy_J:hi.energy_J,charge_ratio_of_energy_extrema:hi.charge_C/lo.charge_C,voltage_ratio_of_energy_extrema:hi.charge_weighted_V/lo.charge_weighted_V,visible_date_labels:[...new Set(g.map(c=>c.visible_date_label))]};}).sort((a,b)=>b.energy_ratio-a.energy_ratio);
const totalQ=sum(cases.map(c=>c.charge_C)),totalE=sum(cases.map(c=>c.energy_J)),totalB=sum(cases.map(c=>c.BOD5_mg));
const countAbove=cases.filter(c=>c.apparent_charge_to_BOD5_ratio>1).length;ck(Math.abs(totalE-data.group_and_temporal_audit.sum_separate_trace_J)<1e-8,"energy aggregate");
const worst=repeated[0];
return {status:"PASS",runtime_ms:Date.now()-start,environment:"ECMAScript isolate",checks,coefficient_C_per_mg_O2:coef,scope:"derived measured-voltage trace integrals, not raw data replay; BOD5 is not consumed COD or total chemical free energy",summary:{charge_ratio:stats(cases.map(c=>c.apparent_charge_to_BOD5_ratio)),charge_weighted_V:stats(cases.map(c=>c.charge_weighted_V)),nominal_injected_volume_gross_Wh_m3:stats(cases.map(c=>c.nominal_gross_Wh_per_m3_injected)),above_unity_count:countAbove,pooled_apparent_charge_ratio:totalQ/(coef*totalB),pooled_charge_weighted_V:totalE/totalQ,repeated_BOD_labels:repeated.length,traces_in_repeated_labels:sum(repeated.map(x=>x.n)),largest_same_BOD_energy_ratio:worst},cases,repeated,physical_status:"HOLD; actual substrate removal, all chemical inventory and matched treatment/load absent"};
}
const fs=require('fs');console.log(JSON.stringify(experiment(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
