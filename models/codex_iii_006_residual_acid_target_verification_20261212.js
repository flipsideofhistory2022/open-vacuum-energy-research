function audit(d,t){
 const {F,R,T,kw,C,EH,eta,fixed,P,base}=d.inputs;let checks=0,maxRelative=0;
 const ck=(b,m)=>{checks++;if(!b)throw Error(m)};
 const close=(a,b,m)=>{const e=Math.abs(a-b)/Math.max(1,Math.abs(b));maxRelative=Math.max(maxRelative,e);ck(e<1e-11,m)};
 const chemicalYield=C*R*T*(Math.log(1/kw)-2)/3600;
 close(chemicalYield,d.inputs.ideal_acid_Wh_m3,"ideal chemical exergy");
 const rows=["a","b","noLeak"].map((name,i)=>{
 const x=d[name],z=t.rows[i],v=x.V0-R*T*Math.log(x.ratio)/(2*F);
 // Work per consumed mole of equivalents, then volume and resource demand.
 const molRate=P/(F*v*x.phi),q=molRate/C*3600,gas=molRate*x.phi/2;
 const pump=2*(q/3600)*x.dp/eta,makeup=gas*x.leak*EH,aux=fixed+pump+makeup;
 const grossYield=F*C*x.phi*v/3600,net=P-aux,G=q*base;
 const diff=net-G,threshold=-diff;
 const eqs=[[v,x.V],[q*1000,x.Q_each_L_h],[gas,x.H2_mol_s],[pump,x.pump_W],[makeup,x.makeup_W],[aux,x.aux_W],[net,x.net_W],[grossYield,x.gross_Wh_m3_acid],[q*chemicalYield,x.acid_exergy_W],[G,z.reference_estimated_gross_W],[threshold,z.comparator_aux_break_even_W],[diff,z.unknown_comparator_aux.lower_W],[99-G,z.both_aux_in_0_to_1W.lower_W],[101-G,z.both_aux_in_0_to_1W.upper_W],[net/q,z.comparator_yield_ceiling_with_zero_aux_Wh_m3]];
 for(const [a,b] of eqs)close(a,b,name);
 // At same fixed average residual flow, output is proportional to charge-weighted V*utilization.
 // The necessary lower product must cover both target and strict net comparator.
 const productTarget=3600*P/(F*C*q);
 const productGain0=3600*(G+aux)/(F*C*q);
 const productGain1=3600*(G+aux-1)/(F*C*q);
 const extraLossBudget=1-aux;
 // Independent duty discriminator: same active operating point, no credited shutdown output.
 const illustrativeDuty=.95;
 const volumeEach24h=q*24;
 const minOnPower=P/illustrativeDuty;
 ck(extraLossBudget>=0,"candidate hypothetical cap");
 ck(Math.abs(q*grossYield-P)<1e-8,"energy conversion identity");
 ck(P<q*chemicalYield,"chemical exergy");
 return {id:name,flow_each_L_h:q*1000,volume_each_L_per_24h:volumeEach24h*1000,ideal_chemical_exergy_W:q*chemicalYield,aux_W:aux,net_W:net,reference_gross_W:G,net_margin_reference_zero_aux_W:diff,comparator_aux_break_even_W:threshold,both_caps_net_margin_W:[99-G,101-G],remaining_candidate_operating_budget_W:extraLossBudget,required_product_phiV_for_100W_at_fixed_flow_V:productTarget,required_product_phiV_for_strict_gain_at_zero_comparator_aux_V:productGain0,required_product_phiV_for_strict_gain_at_1W_comparator_aux_V:productGain1,nominal_phiV_V:x.phi*v,gross_at_illustrative_95pct_duty_W:P*illustrativeDuty,active_gross_needed_for_100W_mean_at_95pct_duty_W:minOnPower,active_flow_each_L_h_if_linear_and_95pct_duty:q*1000/illustrativeDuty,chemical_exergy_to_gross_fraction:P/(q*chemicalYield)};
 });
 // Distinguish robust net advantage from merely achieving target at a single operating point.
 ck(rows[0].both_caps_net_margin_W[1]<0,"case a conditional reject");
 ck(rows[1].both_caps_net_margin_W[0]>0,"case b conditional pass");
 ck(rows[2].both_caps_net_margin_W[1]<0,"zero loss control");
 // Independent Jensen proof corroboration at one heterogeneous flow allocation.
 const flows=[1,3],K=[2,2],p=1;const diss=(qs,ks)=>qs.reduce((s,q,i)=>s+q*Math.log1p(q/(p*ks[i])),0);
 const opt=diss(flows,[1,3]),other=diss(flows,K),bound=4*Math.log1p(4/(p*4));close(opt,bound,"optimal proportional conductance");ck(other>opt,"nonoptimal allocation");
 return {status:"PASS_SCOPED",checks,max_relative_scaled_archive_error:maxRelative,ideal_chemical_exergy_Wh_per_m3_acid:chemicalYield,rows,controls:{proportional_conductance_loss_over_RT:opt,nonproportional_loss_over_RT:other},physical_status:"HOLD",scope:"independent model arithmetic and inverse necessary conditions, no new joint physical data"};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(audit(...process.argv.slice(2).map(p=>JSON.parse(fs.readFileSync(p,"utf8")))),null,2))}
