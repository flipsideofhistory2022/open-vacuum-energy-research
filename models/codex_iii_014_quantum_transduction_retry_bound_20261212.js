function audit(a){
let checks=0,maxerr=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m)},near=(x,y)=>{const e=Math.abs(x-y)/Math.max(1,Math.abs(y));maxerr=Math.max(maxerr,e);ck(e<1e-11,"archive mismatch")};
const src=[[5.213,192.81,.912,.540,11,.1066],[6.461,197.75,.6146,.5,9.56,.0837]];
const rows=src.map(([fm,fo,ee,eo,Ce,f],i)=>{
const z=a.rows[i],D=1+Ce,K=fo*1000/fm-1,lim=ee*eo*Ce/D;
for(const [x,y] of [[fm,z.fm_GHz],[fo,z.fo_THz],[ee,z.eta_e],[eo,z.eta_o],[Ce,z.Ce],[f,z.reported_f],[K,z.K],[lim,z.conditional_single_pass_ceiling],[f*lim,z.reported_forward_optimized_receiver_product],[100*K/lim,z.at_100W_gross_with_reported_forward_and_optimized_reverse.pump_event_turnover_W],[1e6*lim/(100*K),z.at_100W_gross_with_reported_forward_and_optimized_reverse.max_fraction_pump_energy_loss_ppm]])near(x,y);
function ports(Co){
const denom=D+Co;
// optical input only, normalized photon flux. Derive loss channels from
// internal optical and electrical coupling fractions and mechanical bath.
const R=(1-2*eo*D/denom)**2,T=4*ee*eo*Ce*Co/denom**2;
const Lo=4*eo*(1-eo)*D**2/denom**2,Le=4*(1-ee)*eo*Ce*Co/denom**2,Lm=4*eo*Co/denom**2;
near(R+T+Lo+Le+Lm,1);ck(Math.min(R,T,Lo,Le,Lm)>=0,"passive ports");
const eventual=T/(T+Lo+Le+Lm),analytic=ee*Ce/D*Co/(Co+(1-eo)*D);
near(eventual,analytic);ck(eventual<=ee*Ce/D+1e-12,"recycle ceiling");
return {Co,R,T,loss_optical:Lo,loss_electrical:Le,loss_mechanical:Lm,ideal_incoherent_reflection_retry_success:eventual};
}
const opt=ports(D);near(opt.T,lim);
const roots=z.compatible_Co_roots.map(Co=>{const p=ports(Co);near(p.T,f);return p});
const cap=ee*Ce/D;
const p2=2e-6/K; // upper input microwave energy represented by newly consumed pump photons, no pump reuse.
return {device:z.id,K,single_pass_max:lim,at_single_pass_optimum:opt,compatible_roots:roots,optimistic_reflection_retry_supremum:cap,reported_forward_times_retry_supremum:f*cap,ideal_pump_event_turnover_at_100W_retry_supremum_W:100*K/cap,allowed_pump_loss_ppm_at_100W_retry_supremum:1e6*cap/(100*K),no_return_2uW_pump_microwave_component_bound_W:p2};
});
return {status:"PASS_SCOPED",checks,max_scaled_error:maxerr,rows,physical_status:"HOLD",scope:"nominal passive linear three-port scattering with independent incoherent reflection retries; no coherent feedback, no collection of internal loss ports, no physical pump recovery or power scaling"};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(audit(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))),null,2))}
