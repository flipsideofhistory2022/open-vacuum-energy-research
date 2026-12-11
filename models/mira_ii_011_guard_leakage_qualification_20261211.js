function audit(){
 const D=2e-6,loads=[680,2200],rows=[];let checks=0;
 function assert(b){if(!b)throw Error("check "+checks);checks++}
 // A grounded return, passive dummy R and a single ohmic path to a powered guard.
 for(const R of loads){
  const I=D/R, req=3.3*R/D-R;
  const entries=[{label:"published static insulation scale, illustrative 100 V guard",Rins:1e13,Vg:100},{label:"published bypass effective resistance scale, illustrative 100 V guard",Rins:3e12,Vg:100},{label:"illustrative unqualified leakage path at 3.3 V",Rins:1e9,Vg:3.3}].map(x=>{
   const v=x.Vg*R/(R+x.Rins),i=v/R,p=v*v/R,source=x.Vg*i,loss=i*i*x.Rins;
   assert(Math.abs(source-p-loss)<=Math.abs(source)*1e-12);assert(Math.abs(i-(x.Vg-v)/x.Rins)<=Math.abs(i)*1e-12);
   return {...x,v_nV:v*1e9,i_pA:i*1e12,p_W:p,source_W:source,voltage_budget_fraction:Math.abs(v)/D};
  });
  assert(Math.abs(3.3*R/(R+req)-D)<1e-15);
  rows.push({R,full_2uV_current_nA:I*1e9,min_Rins_at_3p3V_ohm:req,entries});
 }
 // Signed voltage source tracking v_g=a*v+b, exact KCL under stated model.
 const R=2200,Rins=1e9,b=3.3,a=1;
 const v=b*R/(Rins+(1-a)*R);assert(Math.abs(v/R-(a*v+b-v)/Rins)<1e-18);
 return {rows,tracking_example:{R,Rins,b,a,v_uV:v*1e6},checks,scope:"conditional circuit calculation; not actual OVER measurement, specification or approved allocation"};
}
console.log(JSON.stringify(audit(),null,2));
