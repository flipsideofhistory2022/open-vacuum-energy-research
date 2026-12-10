function run(){
 const H=p=>-p.reduce((s,x)=>s+(x>0?x*Math.log(x):0),0),h=p=>H([p,1-p]),L=Math.log(2);
 function calc(rows){
  const p=rows.flat().map(x=>x/2), joint=[0,1,2,3].map(i=>p[i]+p[i+4]),r=[joint[0]+joint[2],joint[1]+joint[3]],m=[joint[0]+joint[1],joint[2]+joint[3]];
  const hj=H(joint),hr=H(r),hm=H(m),hc=(H(rows[0])+H(rows[1]))/2,I=hj-hc,reset=hj-hr;
  const Ir=hr-(H([rows[0][0]+rows[0][2],rows[0][1]+rows[0][3]])+H([rows[1][0]+rows[1][2],rows[1][1]+rows[1][3]]))/2;
  const mis=I-reset,full=I-hj,meas=hc;
  if(Math.abs(mis-hr+hc)>1e-12||Math.abs(full+hc)>1e-12||Math.abs(meas+full)>1e-12||I<-1e-12||I>L+1e-12||Ir>I+1e-12||reset<-1e-12||hj>hm+hr+1e-12)throw Error("entropy identity");
  return {feedback_joint:I,feedback_R:Ir,conditional_reset_M:reset,reset_R:hr,joint_reset:hj,apparent_net:mis,net_zero_measurement_work:full,max_measurement_work:meas,upper_full_net:full+meas,info_lost_if_M_erased_before_feedback:I-Ir};
 }
 const rows=(e)=>[[ (1-e)**2,(1-e)*e,e*(1-e),e**2],[e**2,e*(1-e),(1-e)*e,(1-e)**2]];
 const out=["JANUS-II-007: synthetic degenerate binary system/memory; energies in k_B T; reversible ensemble bounds, not observed work."];
 for(let e of [0,.01,.05,.1,.15,.25,.5]){
  const v=calc(rows(e));if(Math.abs(v.joint_reset-(L+h(2*e*(1-e))))>1e-12||Math.abs(v.max_measurement_work-2*h(e))>1e-12)throw Error("binary check");out.push(JSON.stringify({e,...v}));}
 let lo=0,hi=.5;for(let i=0;i<80;i++){let x=(lo+hi)/2;if(L-2*h(x)>0)lo=x;else hi=x;}out.push("omitted-register apparent surplus crossover error="+(lo+hi)/2);
 let seed=7007;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){const rows=[0,1].map(()=>{const a=[u(),u(),u(),u()];const s=a.reduce((x,y)=>x+y,0);return a.map(x=>x/s)});calc(rows)}
 out.push("PASS 7 binary fixtures and 10000 seeded general joint-record channels; full reset/measurement identities and information inequalities.");
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
