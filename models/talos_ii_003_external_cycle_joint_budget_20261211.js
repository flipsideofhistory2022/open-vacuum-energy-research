function experiment(data){
const start=Date.now();let checks=0,maxResidual=0;const ck=(v,m)=>{checks++;if(!v)throw Error(m)},close=(a,b)=>{maxResidual=Math.max(maxResidual,Math.abs(a-b));ck(Math.abs(a-b)<1e-8,"archive or analytic mismatch")};
const C=data.cap,R=data.R;ck(C===5000&&R>0&&data.N===.27&&data.hi===1,"scope");
const states=data.finer;ck(states.length===2&&states.map(x=>x.mode).join(",")==="A,B","conventions");
function bound(s,row,t,e=1,L=0,H=0){ck(t>0&&e>=0&&e<=1&&L>=0&&H>=0,"valid control");const Q=row.Qh,W=s.W,effective=e*W-s.loss-L;const f=Math.min(1,C*t/Q),den=Math.max(t,Q/C);const P=f*effective/t-H;close(P,effective/den-H);return {P,margin:P-R,f,den,lossCeiling:e*W-s.loss-(R+H)*den,efficiencyFloor:(s.loss+L+(R+H)*den)/W,durationCeiling:effective/(R+H),heatCeiling:C*effective/(R+H)}}
const rows=[];for(const delta of [3,6]){
const per=states.map(s=>{const r=s.rows.find(z=>z.delta===delta);ck(s.anchor&&s.step===.00625&&r&&r.Qh>0&&r.Q>=0,"pinned case");close(s.Q0-r.Q,r.Qh);close(r.Qh-r.Qc,s.net);close(s.W-s.loss,s.net);ck(r.entropy>=0,"archive entropy");const at1=bound(s,r,1);close(at1.P,r.netInstalled);const speedFree=bound(s,r,r.Qh/C);const lossCeiling=at1.lossCeiling;const pct=lossCeiling/r.Q*100;const tests=[bound(s,r,at1.durationCeiling),bound(s,r,1,at1.efficiencyFloor<=1?at1.efficiencyFloor:1)];if(delta===3){close(tests[0].margin,0);close(tests[1].margin,0);ck(at1.lossCeiling>0,"positive upper margin")}else ck(speedFree.margin<0,"heat-limited rejection");return {mode:s.mode,recovered_J_per_active_kg:r.Q,hot_J_per_active_kg:r.Qh,baseline:at1,fastest_optimistic_ceiling: speedFree.P,loss_fraction_of_recovered_percent:pct,positive_loss_budget:lossCeiling>0};});
const worst=k=>Math.min(...per.map(k));rows.push({delta_K:delta,per,robust:{at_reference_margin:worst(x=>x.baseline.margin),speed_free_output_upper_for_both:worst(x=>x.fastest_optimistic_ceiling),max_extra_loss_J_per_active_kg_at_reference:worst(x=>x.baseline.lossCeiling),max_extra_loss_fraction_recovered_percent:worst(x=>x.loss_fraction_of_recovered_percent),min_required_receiver_efficiency:Math.max(...per.map(x=>x.baseline.efficiencyFloor)),max_duration_ratio_zero_extra_loss:worst(x=>x.baseline.durationCeiling),heat_ceiling_J_per_active_kg:worst(x=>x.baseline.heatCeiling)}})}
// Fixed costs per installed kg/reference period consume the same small advantage.
// Check one joint tradeoff as a boundary identity rather than a sweep.
const s=states[0],r=s.rows.find(z=>z.delta===3),L=1,H=.5;
const j=bound(s,r,1,1,L,H);close(j.margin,rows[0].per[0].baseline.margin-L-H);
const joint={additional_active_loss_J_kg:L,fixed_installed_cost_J_kg_period:H,at_reference:j,scope:"illustrative accounting control only"};
return {status:"PASS",environment:"ECMAScript isolate",runtime_ms:Date.now()-start,checks,maxResidual_J_kg:maxResidual,heat_rate_cap_J_kg_reference:C,reference_output_J_kg_reference:R,rows,joint_control:joint,physical_status:"HOLD; no measured full-cycle joint loss, conversion, duration or restoration bounds"};
}
const fs=require('fs');console.log(JSON.stringify(experiment(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
