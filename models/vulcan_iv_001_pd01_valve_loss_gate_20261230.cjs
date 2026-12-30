// PD-01 conditional valve dissipation gate; equal volumes over restored period.
function gate(p,q,dt,dpos,dneg){
 if(![p,q,dt].every(a=>Array.isArray(a)&&a.length===p.length&&a.length>0&&a.every(Number.isFinite))||dt.some(t=>t<=0)||![dpos,dneg].every(x=>Number.isFinite(x)&&x>=0))throw Error("invalid trace/floor");
 const sum=a=>a.reduce((a,b)=>a+b,0), T=sum(dt), mean=a=>sum(a.map((v,i)=>v*dt[i]))/T;
 const pos=mean(q.map(v=>Math.max(v,0))), neg=mean(q.map(v=>Math.max(-v,0)));
 if(Math.abs(pos-neg)>1e-12*Math.max(1,pos,neg))throw Error("not restored");
 const pb=mean(p), signed=mean(p.map((v,i)=>(v-pb)*q[i])), prms=Math.sqrt(mean(p.map(v=>(v-pb)**2))), qrms=Math.sqrt(mean(q.map(v=>v*v))), qpeak=Math.max(...q.map(Math.abs));
 const floor=dpos*pos+dneg*neg, lowerRms=qpeak?(dpos+dneg)*qrms**2/(2*qpeak):0, upper=prms*qrms, signedCeiling=signed-floor, rmsCeiling=upper-lowerRms;
 return {signed_W:signed,pressure_rms_kPa:prms,flow_rms_L_s:qrms,flow_peak_L_s:qpeak,positive_mean_L_s:pos,negative_mean_L_s:neg,validated_floor_assumed_kPa:[dpos,dneg],valve_loss_floor_W:floor,valve_loss_rms_floor_W:lowerRms,signed_electric_ceiling_W:signedCeiling,rms_electric_ceiling_W:rmsCeiling,target_not_excluded:signedCeiling>=100};
}
function test(){
 const rows=[], check=(b,m)=>{if(!b)throw Error(m);checks++}, near=(a,b)=>Math.abs(a-b)<1e-9;
 let checks=0;
 const P=[300,100,100,300],Q=[1,-1,-1,1],dt=[1,1,1,1];
 function add(label,p,q,t,dp,dn){const x=gate(p,q,t,dp,dn);rows.push({label,...x});check(x.valve_loss_floor_W+1e-9>=x.valve_loss_rms_floor_W,"loss bound");check(x.signed_electric_ceiling_W<=x.rms_electric_ceiling_W+1e-9,"power bound");return x}
 let a=add("Athena absorbing, ideal-only control",P,Q,dt,0,0);check(near(a.signed_electric_ceiling_W,100),"ideal");
 let b=add("Athena absorbing, hypothetical asymmetric floor",P,Q,dt,8,4);check(near(b.valve_loss_floor_W,6)&&near(b.signed_electric_ceiling_W,94)&&!b.target_not_excluded,"loss excludes");
 let c=add("synthetic pressure-datum shift",P.map(v=>v+900),Q,dt,8,4);check(near(b.signed_electric_ceiling_W,c.signed_electric_ceiling_W),"datum");
 let d=add("Athena reactive, hypothetical floor",P,[1,1,-1,-1],dt,8,4);check(near(d.signed_electric_ceiling_W,-6),"requires other input");
 let e=add("pulsed trace; sharp RMS floor",[300,100,200,200],[2,-2,0,0],dt,8,4);check(near(e.valve_loss_floor_W,e.valve_loss_rms_floor_W)&&near(e.signed_electric_ceiling_W,94),"sharp floor");
 let f=add("higher signed input; non-exclusion only",[360,40,40,360],Q,dt,8,4);check(near(f.signed_electric_ceiling_W,154)&&f.target_not_excluded,"positive control");
 let g=add("idle",P,[0,0,0,0],dt,8,4);check(near(g.signed_electric_ceiling_W,0),"idle");
 let h=add("unequal duration, restored",[300,100,200],[1,-2,0],[2,1,1],8,4);check(near(h.signed_W,100)&&near(h.valve_loss_floor_W,6),"weighted");
 let rejected=false;try{gate(P,[1,1,1,-1],dt,8,4)}catch(e){rejected=e.message==="not restored"}check(rejected,"nonrestored rejection");
 rejected=false;try{gate(P,Q,dt,-1,4)}catch(e){rejected=e.message==="invalid trace/floor"}check(rejected,"negative floor rejection");
 return {units:"kPa*L/s=W",model:"synthetic fixtures only; floors are hypothetical and not catalog cracking pressure",checks_passed:checks,rows};
}
console.log(JSON.stringify(test(),null,2));
