// MAXWELL-V-005: finite-capacity forward-map review of HEPHAESTUS-V-001.
// Run node models/maxwell_v_005_storage_forward_gate_20261230.cjs
function review(ownerSource){
 const marker=" const defaults=";
 if(!ownerSource.includes("function study(){")||!ownerSource.includes(marker)) throw Error("pinned owner source interface changed");
 const ownerSolve=Function(ownerSource.slice(ownerSource.indexOf("function study(){"),ownerSource.indexOf(marker))+"\n return solve;\n}\nreturn study();")();
 let checks=0;
 function ck(ok,msg){if(!ok)throw Error(msg);checks++}
 function forward(phases,cfg){
  const {load_W:L,etaC,etaD,lambda_per_h:lam,chargeLimit_W,dischargeLimit_W,capacity_Wh:C}=cfg;
  if(!Number.isFinite(C)||C<0||!Number.isFinite(lam)||lam<0||!(etaC>0&&etaC<=1&&etaD>0&&etaD<=1)||!Number.isFinite(L)||L<0||!Number.isFinite(chargeLimit_W)||chargeLimit_W<0||!Number.isFinite(dischargeLimit_W)||dischargeLimit_W<0||!phases.length)throw Error("invalid fixed-capacity domain");
  let T=0,aux=0,U=C,Q=0,rateOK=true;const rows=[];
  for(const p of phases){
   if(![p.h,p.G,p.S,p.E,p.K].every(Number.isFinite)||p.h<=0||Math.min(p.G,p.S,p.E,p.K)<0)throw Error("invalid phase");
   const n=p.G-L-p.S,b=n>=0?etaC*Math.min(n,chargeLimit_W):n/etaD,k=p.K/etaD,r=Math.exp(-lam*p.h),phi=lam===0?p.h:-Math.expm1(-lam*p.h)/lam,a=b*phi,q=a-r*k;
   U=Math.min(C,r*U+q);Q=r*Q+q;T+=p.h;aux+=(p.S+p.E)*p.h+p.K;rateOK=rateOK&&-n<=dischargeLimit_W;rows.push({r,phi,b,k,a,n});
  }
  const loss=lam===0?0:-Math.expm1(-lam*T);
  const x0=lam===0?(Q>=0?U:null):Math.min(U,Q/loss);
  const numericOK=[T,aux,U,Q,loss].every(Number.isFinite)&&(x0===null||Number.isFinite(x0))&&rows.every(p=>[p.r,p.phi,p.b,p.k,p.a].every(Number.isFinite)&&p.phi>0);
  // A conservative result near a numerical boundary is not certified. The fixed tolerance
  // here only permits reporting the regression witness; all nonfinite values refuse classification.
  const tol=1e-9*Math.max(1,C),powerTol=1e-9*Math.max(1,L,chargeLimit_W,dischargeLimit_W);
  let x=x0,minReserve=null,maxState=null,closure=null,violation=null;
  if(!numericOK)violation="nonfinite or invalid arithmetic";
  else if(x===null)violation="negative lossless cycle drift";
  else if(x< -tol||x>C+tol)violation="initial state outside capacity";
  else if(!rateOK)violation="discharge power";
  else{
   minReserve=Infinity;maxState=x;
   for(const p of rows){
    const afterDebit=x-p.k;
    minReserve=Math.min(minReserve,afterDebit);
    if(afterDebit< -tol){violation="startup reserve";break}
    const y=Math.min(C,p.r*afterDebit+p.a);
    minReserve=Math.min(minReserve,y);maxState=Math.max(maxState,y);
    if(y< -tol||y>C+tol){violation="endpoint outside capacity";break}
    // For a charging phase, a constant curtailed rate can realize this endpoint.
    // For a deficit phase, the prescribed discharge must realize it.
    const bActual=(y-p.r*afterDebit)/p.phi;
    if(!Number.isFinite(bActual)|| (p.n>=0?(bActual< -powerTol||bActual>p.b+powerTol):Math.abs(bActual-p.b)>powerTol)){violation="phase rate reconstruction";break}
    x=y;
   }
   if(!violation){closure=x-x0;if(Math.abs(closure)>tol)violation="periodic closure";}
  }
  const storageOK=violation===null,auxOK=aux/T<=1;
  return {period_h:T,phase_count:phases.length,capacity_Wh:C,mean_aux_W:aux/T,q_Wh:Q,u_Wh:U,one_minus_R:loss,greatest_start_Wh:x0,minimum_reserve_Wh:minReserve,maximum_state_Wh:maxState,closure_error_Wh:closure,numericOK,storageOK,auxOK,conditional_service_gate:storageOK&&auxOK,violation};
 }
 function owner(phases,cfg){const x=ownerSolve(phases,cfg);return {conditional_service_gate:x.conditional_service_gate,cycleOK:x.cycleOK,min_usable_capacity_Wh:x.min_usable_capacity_Wh,nonfinite_map_count:x.maps.filter(m=>Object.values(m).some(v=>!Number.isFinite(v))).length};}
 const base={load_W:100,etaC:.95,etaD:.95,lambda_per_h:1,chargeLimit_W:300,dischargeLimit_W:120,capacity_Wh:100};
 const single=h=>[{h,G:101,S:1,E:0,K:0}];
 const pair=[{h:.5,G:300,S:.25,E:.15,K:.1},{h:.5,G:0,S:.25,E:.15,K:0}];
 const repeat=(p,n)=>Array.from({length:n},()=>p).flat();
 const orig={...base,lambda_per_h:.01,chargeLimit_W:200};
 const originalProfile=(G,n,K=.8)=>repeat([{h:12/n,G,S:.25,E:.15,K},{h:12/n,G:0,S:.25,E:.15,K:0}],n);
 const cases=[];
 function test(name,p,cfg,expected,ownerExpected,badMaps=false){
  const a=owner(p,cfg),b=forward(p,cfg);
  ck(a.conditional_service_gate===ownerExpected,name+" owner regression");
  ck(b.conditional_service_gate===expected,name+" forward regression");
  ck((a.nonfinite_map_count>0)===badMaps,name+" overflow classification");
  if(expected)ck(b.storageOK&&Number.isFinite(b.closure_error_Wh)&&Math.abs(b.closure_error_Wh)<1e-7,name+" finite witness");
  cases.push({name,owner:a,forward:b});return b;
 }
 test("direct_service_1h",single(1),{...base,capacity_Wh:0},true,true);
 test("direct_service_720h",single(720),{...base,capacity_Wh:0},true,false,true);
 const p1=test("loaded_1h",pair,base,true,true);
 const p700=test("identical_loaded_700h",repeat(pair,700),base,true,true);
 const p720=test("identical_loaded_720h",repeat(pair,720),base,true,false,true);
 ck(Math.abs(p1.greatest_start_Wh-p720.greatest_start_Wh)<1e-9,"representation-invariant start");
 ck(Math.abs(p700.greatest_start_Wh-p720.greatest_start_Wh)<1e-9,"representation-invariant long start");
 test("loaded_short_capacity_60Wh",pair,{...base,capacity_Wh:60},false,false);
 test("loaded_long_capacity_60Wh",repeat(pair,720),{...base,capacity_Wh:60},false,false,true);
 test("owner_230W_long_outage_1500Wh",originalProfile(230,1),{...orig,capacity_Wh:1500},true,true);
 test("owner_220W_long_outage",originalProfile(220,1),{...orig,capacity_Wh:1500},false,false);
 test("owner_220W_short_outage_220Wh",originalProfile(220,6),{...orig,capacity_Wh:220},true,true);
 test("owner_220W_short_outage_200Wh",originalProfile(220,6),{...orig,capacity_Wh:200},false,false);
 test("owner_230W_restart_aux_cap",originalProfile(230,6,3),{...orig,capacity_Wh:300},false,false);
 test("owner_230W_discharge_cap",originalProfile(230,6),{...orig,capacity_Wh:300,dischargeLimit_W:99},false,false);
 test("owner_lossless_ideal_capacity",[{h:12,G:200,S:0,E:0,K:0},{h:12,G:0,S:0,E:0,K:0}],{...orig,etaC:1,etaD:1,lambda_per_h:0,capacity_Wh:1200},true,true);
 return {checks,cases,scope:"fixed-capacity regression and alternative forward certificate; not a minimum-capacity solver or certified floating-point interval test",owner_solver_extraction:"unchanged function study prefix before const defaults, return solve injected"};
}
if(typeof require==="function"&&require.main===module){
 const fs=require("node:fs"),path=require("node:path");
 console.log(JSON.stringify(review(fs.readFileSync(path.join(__dirname,"hephaestus_v_001_periodic_storage_20261230.cjs"),"utf8")),null,2));
}
