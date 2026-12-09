// Node.js; no dependencies.
function main(){
 const roots=["thermal","radiation","rf","conducted","mechanical","chemical_feed","other_joint_resources"],ck=(x,m)=>{if(!x)throw Error(m)},finite=x=>typeof x==="number"&&Number.isFinite(x),nonneg=x=>finite(x)&&x>=0;
 // Every numeric bound is an externally justified simultaneous bound, not a measurement inferred by this program.
 function audit(x){
  const bad=[],add=m=>bad.push(m),used=new Set(),get=(b,name,positive=false)=>{
   if(!b||!nonneg(b.value)||(positive&&b.value<=0)||typeof b.evidence!=="string"||!b.evidence.trim()||!x.coverage||!Object.hasOwn(x.coverage,b.coverage)){add(name);return null}
   used.add(b.coverage);return b.value
  };
  if(!finite(x.duration_s)||x.duration_s<=0)add("duration");
  if(!nonneg(x.margin_J))add("margin");
  if(x.boundary_reviewed!==true)add("boundary completeness");
  if(!["synthetic","prospective"].includes(x.status))add("status");
  let elapsed=0,L=0;
  if(!Array.isArray(x.blocks)||!x.blocks.length)add("blocks");
  for(const [i,b] of (x.blocks||[]).entries()){
   if(!finite(b.start_s)||Math.abs(b.start_s-elapsed)>1e-8||!finite(b.end_s)||b.end_s<=b.start_s){add("block chronology "+i);continue}
   let dt=b.end_s-b.start_s;elapsed=b.end_s;
   const v=get(b.voltage_abs_lower_V,"voltage "+i),r=get(b.resistance_upper_ohm,"resistance "+i,true),n=get(b.adverse_full_time_W,"net-port correction "+i);
   if(!nonneg(b.valid_s)||b.valid_s>dt||b.dc_model_reviewed!==true){add("block scope "+i);continue}
   if(v!==null&&r!==null&&n!==null)L+=b.valid_s*v*v/r-dt*n;
  }
  if(Math.abs(elapsed-x.duration_s)>1e-8)add("uncovered time");
  let F=get(x.finite_depletion_upper_J,"finite inventory"),C=0,seen=new Set();
  for(const g of (x.groups||[])){
   if(!Array.isArray(g.members)||!g.members.length||g.members.some(k=>!roots.includes(k)||seen.has(k))||new Set(g.members).size!==g.members.length){add("overlapping/invalid resource group");continue}
   let cap=get(g.upper_W,"aggregate "+g.members.join(","));for(const k of g.members)seen.add(k);
   // Optional leaf caps can tighten but are not required when a verified group covers every member.
   let sum=0,all=true;for(const k of g.members){if(x.roots?.[k]==null){all=false;continue}let v=get(x.roots[k],"root "+k);if(v===null)all=false;else sum+=v}
   if(cap!==null)C+=all?Math.min(cap,sum):cap;
  }
  for(const k of roots)if(!seen.has(k)){let v=get(x.roots?.[k],"root "+k);if(v!==null)C+=v}
  for(const k of Object.keys(x.roots||{}))if(!roots.includes(k))add("unrecognized root "+k);
  let alpha=0;for(const id of used){const p=x.coverage[id];if(!p||!nonneg(p.alpha)||p.alpha>1||typeof p.scope!=="string"||!p.scope.trim()){add("coverage "+id);continue}alpha+=p.alpha}
  if(!nonneg(x.alpha_max)||x.alpha_max>1||alpha>x.alpha_max+1e-12)add("joint coverage");
  if(bad.length)return {status:"INCOMPLETE",blockers:[...new Set(bad)]};
  const U=F+x.duration_s*C,residual=L-U;
  return {status:x.status==="synthetic"?"SYNTHETIC_ONLY":residual>x.margin_J?"CONDITIONAL_RESIDUAL":"NOT_EXCLUDED",L_J:L,U_J:U,residual_J:residual,meets_margin:residual>x.margin_J,joint_alpha_upper:alpha,continuous_upper_W:C};
 }
 const m=Math.sqrt(14000),g=.01,R=10100,N=.03,du=50/60,cap=.68,F=3,t=4,M=1,err=1;
 // uV²/ohm -> pW; pW*h -> 3.6 nJ
 function power(e,d,r=R,gain=g){return d*(Math.max(0,m-e)/(1+gain))**2/r-N}
 function design(hours,margin,c=cap,f=F,d=du){
  const req=c+(f+margin)/(3.6*hours)+N;
  const emax=m-(1+g)*Math.sqrt(R*req/d);
  const duty=req*R*(1+g)**2/(m-err)**2;
  return {emax,duty,capmax:power(err,d)-(f+margin)/(3.6*hours),Fmax:3.6*hours*(power(err,d)-c)-margin};
 }
 const lines=["Theo 023 — synthetic calibration requirements; NOT measured data.","Aster 018 benchmark: 10 kohm load, 118.321596 uV, 1% gain, 10100 ohm upper, .03 pW adverse full-time allowance.","hours margin_nJ max_total_error_uV min_valid_seconds_per_60 max_input_pW max_finite_nJ (other inputs fixed)"];
 let n=0;for(let h of [1,2,4,8,24])for(let margin of [0,1,2]){
  const z=design(h,margin);
  if(z.emax>=0&&z.emax<=m)ck(Math.abs(3.6*h*(power(z.emax,du)-cap)-F-margin)<1e-10,"inverse voltage");
  if(z.duty<=1)ck(Math.abs(3.6*h*(power(err,z.duty)-cap)-F-margin)<1e-10,"inverse duty");
  ck(Math.abs(3.6*h*(power(err,du)-z.capmax)-F-margin)<1e-10,"inverse cap");
  ck(Math.abs(3.6*h*(power(err,du)-cap)-z.Fmax-margin)<1e-10,"inverse store");
  lines.push([h,margin,z.emax,60*z.duty,z.capmax,z.Fmax].map(v=>v.toFixed(9)).join(" "));n++;
 }
 const bound=(value,coverage="all")=>({value,evidence:"SYNTHETIC assumption, not calibration",coverage});
 const x={status:"synthetic",duration_s:14400,margin_J:1e-9,alpha_max:.05,boundary_reviewed:true,coverage:{all:{alpha:0,scope:"synthetic exact assumptions"}},finite_depletion_upper_J:bound(3e-9),blocks:[{start_s:0,end_s:14400,valid_s:12000,dc_model_reviewed:true,voltage_abs_lower_V:bound((m-1)/(1+g)*1e-6),resistance_upper_ohm:bound(10100),adverse_full_time_W:bound(.03e-12)}],roots:{thermal:bound(.20e-12),radiation:bound(.18e-12),rf:bound(.22e-12),conducted:bound(.10e-12),mechanical:bound(.05e-12),chemical_feed:bound(0),other_joint_resources:bound(0)},groups:[{members:["rf","conducted"],upper_W:bound(.25e-12)}]};
 const z=audit(x);ck(z.status==="SYNTHETIC_ONLY"&&z.meets_margin&&Math.abs(z.residual_J*1e9-2.807458933)<1e-8,"Aster benchmark");lines.push("Synthetic reference "+JSON.stringify(z));
 const clone=x=>JSON.parse(JSON.stringify(x));let tests=0;
 function test(name,edit,expected){let a=clone(x);edit(a);let q=audit(a);ck(expected(q),name);lines.push(name+" "+JSON.stringify(q));tests++}
 const incomplete=q=>q.status==="INCOMPLETE";
 test("missing ungrouped source",a=>delete a.roots.chemical_feed,incomplete);
 test("missing grouped leaf but complete aggregate",a=>delete a.roots.rf,q=>q.status==="SYNTHETIC_ONLY"&&Math.abs(q.U_J-z.U_J)<1e-20);
 test("missing aggregate",a=>a.groups[0].upper_W=null,incomplete);
 test("overlapping aggregate",a=>a.groups.push({members:["rf","radiation"],upper_W:bound(.2e-12)}),incomplete);
 test("missing final interval",a=>a.blocks[0].end_s=14399,incomplete);
 test("missing backflow correction",a=>delete a.blocks[0].adverse_full_time_W,incomplete);
 test("unknown boundary",a=>a.boundary_reviewed=false,incomplete);
 test("coverage exceeded",a=>a.coverage.all.alpha=.051,incomplete);
 test("negative port lower retained",a=>a.blocks[0].voltage_abs_lower_V=bound(0),q=>q.L_J<0&&!q.meets_margin);
 test("duty 40s/60s",a=>a.blocks[0].valid_s=9600,q=>q.status==="SYNTHETIC_ONLY"&&!q.meets_margin);
 test("no shared cap",a=>a.groups=[],q=>q.status==="SYNTHETIC_ONLY"&&q.U_J>z.U_J);
 test("unknown source id",a=>a.roots.mystery=bound(0),incomplete);
 // Monotonic checks across synthetic calibration changes.
 let grid=0;for(let e of [0,.5,1,2,4,8])for(let d of [.5,2/3,5/6,1])for(let c of [.3,.68,1])for(let f of [0,3,6]){
  const res=3.6*t*(power(e,d)-c)-f;
  ck(3.6*t*(power(e+.1,d)-c)-f<=res+1e-12,"error monotonic");
  ck(3.6*t*(power(e,d)-c-.1)-f<=res+1e-12,"source monotonic");
  ck(3.6*t*(power(e,d)-c)-f-.1<=res+1e-12,"store monotonic");grid++;
 }
 lines.push(`PASS ${n} inverse design rows, ${tests} audit controls, ${grid} monotonicity cases; Aster 018 numerical benchmark reproduced.`);
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
