// HEPHAESTUS-V-001; run node models/hephaestus_v_001_periodic_storage_20261230.cjs
function study(){
 const tol=1e-8;let checks=0,maxResidual=0;
 function ck(b,msg){if(!b)throw Error(msg);checks++}
 function near(a,b,msg){maxResidual=Math.max(maxResidual,Math.abs(a-b));ck(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),msg)}
 function solve(phases, cfg){
  const {load_W:L,etaC,etaD,lambda_per_h:lam,chargeLimit_W,dischargeLimit_W,capacity_Wh:C}=cfg;
  const n=phases.length,T=phases.reduce((s,p)=>s+p.h,0);
  const rows=phases.map(p=>{
   const net=p.G-L-p.S, required=Math.max(0,-net), b=net>=0?etaC*Math.min(net,chargeLimit_W):net/etaD;
   const r=Math.exp(-lam*p.h),phi=lam===0?p.h:-Math.expm1(-lam*p.h)/lam,k=p.K/etaD;
   return {...p,net,required,b,r,phi,k,a:b*phi};
  });
  const aux=rows.reduce((s,p)=>s+(p.S+p.E)*p.h+p.K,0)/T;
  const available=rows.reduce((s,p)=>s+p.G*p.h,0);
  const rateOK=rows.every(p=>p.required<=dischargeLimit_W+tol);
  const maps=rows.map((_,i)=>{
   let h=0,beta=1,delta=0;
   for(let z=n-1;z>=0;z--){const p=rows[(i+z)%n],v=1/p.r,d=p.k-p.a/p.r;h=Math.max(p.k,d+v*h);delta=d+v*delta;beta*=v;}
   const margin=h-(beta*h+delta);
   return {h,beta,delta,margin};
  });
  const cycleOK=maps.every(m=>m.margin>=-tol*Math.max(1,Math.abs(m.h),Math.abs(m.delta)));
  const minC=cycleOK&&rateOK?Math.max(...maps.map(m=>m.h)):null;
  const capacityOK=minC!==null&&(C===null||C>=minC-tol);
  let ledger=null,states=null;
  if(cycleOK&&rateOK){
   states=maps.map(m=>m.h);
   let leak=0,spill=0,conversion=0,internal=0,external=0,start=0,maxEndErr=0;
   for(let i=0;i<n;i++){
    const p=rows[i],before=states[i],after=states[(i+1)%n],x=before-p.k;
    ck(x>=-tol,"start reserve");
    const b=(after-p.r*x)/p.phi;
    if(p.net>=0){ck(b>=-tol&&b<=p.b+tol,"charge feasible");spill+=(p.net-b/etaC)*p.h;conversion+=b*(1/etaC-1)*p.h;}
    else {near(b,p.b,"deficit discharge");conversion+=(-b)*(1-etaD)*p.h;}
    const loss=b*p.h-(after-x);ck(loss>=-tol,"leak nonnegative");leak+=loss;conversion+=p.k-p.K;
    internal+=p.S*p.h;external+=p.E*p.h;start+=p.K;
    const end=p.r*x+b*p.phi;maxEndErr=Math.max(maxEndErr,Math.abs(end-after));
   }
   const useful=L*T;const residual=available-useful-internal-start-conversion-leak-spill;
   near(residual,0,"restored storage source energy closure");
   ledger={available_Wh:available,useful_Wh:useful,internal_running_aux_Wh:internal,startup_aux_Wh:start,external_aux_Wh:external,conversion_loss_Wh:conversion,leakage_Wh:leak,curtailment_Wh:spill,closure_residual_Wh:residual,max_endpoint_error_Wh:maxEndErr};
  }
  return {period_h:T,mean_available_bus_W:available/T,mean_all_aux_W:aux,cycleOK,rateOK,min_usable_capacity_Wh:minC,capacityOK,auxOK:aux<=1+tol,conditional_service_gate:capacityOK&&aux<=1+tol,phase_start_Wh:states,ledger,maps};
 }
 const defaults={load_W:100,etaC:.95,etaD:.95,lambda_per_h:.01,chargeLimit_W:200,dischargeLimit_W:120,capacity_Wh:null};
 function profile(G,count,K=.8,S=.25,E=.15){let p=[];for(let i=0;i<count;i++)p.push({h:12/count,G,S,E,K},{h:12/count,G:0,S,E,K:0});return p}
 const specimens=[
  ["12h_on_12h_off_230W",profile(230,1),{}],
  ["2h_on_2h_off_230W",profile(230,6),{}],
  ["12h_on_12h_off_220W",profile(220,1),{}],
  ["2h_on_2h_off_220W",profile(220,6),{}],
  ["2h_220W_storage_200Wh",profile(220,6),{capacity_Wh:200}],
  ["2h_230W_3Wh_restart",profile(230,6,3),{}],
  ["2h_230W_99W_discharge_cap",profile(230,6),{dischargeLimit_W:99}],
  ["no_input",profile(0,1,0),{}],
  ["lossless_ideal_200W",profile(200,1,0,0,0),{etaC:1,etaD:1,lambda_per_h:0}],
  ["constant_101W_self_aux",[{h:24,G:101,S:1,E:0,K:0}],{}],
  ["constant_100W_self_aux",[{h:24,G:100,S:1,E:0,K:0}],{}]
 ];
 const cases=specimens.map(([name,p,c])=>({name,...solve(p,{...defaults,...c})}));
 const find=n=>cases.find(c=>c.name===n);
 ck(find("12h_on_12h_off_230W").conditional_service_gate,"230 long");
 ck(find("2h_on_2h_off_230W").conditional_service_gate,"230 split");
 ck(find("12h_on_12h_off_230W").min_usable_capacity_Wh>find("2h_on_2h_off_230W").min_usable_capacity_Wh,"capacity cadence");
 ck(!find("2h_230W_3Wh_restart").auxOK,"restart cap");
 ck(!find("2h_230W_99W_discharge_cap").rateOK,"power cap");
 ck(!find("no_input").cycleOK,"no source");
 near(find("lossless_ideal_200W").min_usable_capacity_Wh,1200,"ideal capacity");
 ck(find("constant_101W_self_aux").conditional_service_gate,"port pass");
 ck(!find("constant_100W_self_aux").cycleOK,"port fail");
 // Independent finite-state enumeration, exact integer storage, no loss.
 let enumerated=0;const cc={load_W:2,etaC:1,etaD:1,lambda_per_h:0,chargeLimit_W:2,dischargeLimit_W:2,capacity_Wh:null};
 function brute(p,C){
  for(let start=0;start<=C;start++){
   let set=new Set([start]);
   for(const item of p){
    const out=new Set(),net=item.G-2;
    for(const x of set){if(x<item.K)continue;const y=x-item.K;
     if(net<0){if(y+net>=0&&-net<=2)out.add(y+net);}
     else for(let z=0;z<=Math.min(net,2);z++)if(y+z<=C)out.add(y+z);
    }set=out;
   }
   if(set.has(start))return true;
  }return false;
 }
 for(let g0=0;g0<=4;g0++)for(let g1=0;g1<=4;g1++)for(let k0=0;k0<=1;k0++)for(let k1=0;k1<=1;k1++){
  const p=[{h:1,G:g0,S:0,E:0,K:k0},{h:1,G:g1,S:0,E:0,K:k1}];
  const a=solve(p,cc);
  for(let C=0;C<=6;C++){const pred=a.min_usable_capacity_Wh!==null&&C>=a.min_usable_capacity_Wh-tol;ck(pred===brute(p,C),"enumerated periodic feasibility");enumerated++}
 }
 // Separate continuous solution control for zero-minimum rectangular pulse (no startup, ideal converters).
 const q=250,d=.5,T=24,lambda=.01,x=lambda*T;
 const Lmax=q*Math.exp(-x*(1-d))*(-Math.expm1(-x*d))/(-Math.expm1(-x));
 const burst=[{h:12,G:q,S:0,E:0,K:0},{h:12,G:0,S:0,E:0,K:0}];
 const bc={...defaults,etaC:1,etaD:1,chargeLimit_W:1000,dischargeLimit_W:1000,load_W:Lmax};
 ck(solve(burst,bc).cycleOK,"aster formula equality");
 ck(!solve(burst,{...bc,load_W:Lmax+1e-4}).cycleOK,"aster upper bound");
 return {units:"Wh, W, hours",assumptions:"synthetic fixtures, no physical device",checks,enumerated_periodic_integer_cases:enumerated,max_absolute_identity_residual_Wh:maxResidual,rectangular_control_Lmax_W:Lmax,cases};
}
console.log(JSON.stringify(study(),null,2));
