// MAXWELL-V-007: cancellation-safe clipped intersample integral regression.
// Replay: node models/maxwell_v_007_clipped_envelope_gate_20261230.cjs
function review(ownerSource){
 const stop="function direct(",start="function upperGap(",end="function bounds(";
 if(!ownerSource.includes(stop)||!ownerSource.includes(start)||!ownerSource.includes(end))throw Error("owner interface changed");
 const prefix=ownerSource.slice(0,ownerSource.indexOf(stop));
 const original=Function(prefix+"\nreturn bounds;")();
 // In real arithmetic for finite cap, use the actually present ramp/plateau
 // durations instead of subtracting the area above the cap from a huge virtual tent.
 function stableUpperGap(a,b,h,k,cap){
  if(k===0)return h*a;
  if(Number.isFinite(cap)){
   const da=cap-a,db=cap-b,ta=da/k,tb=db/k;
   if(![da,db,ta,tb].every(Number.isFinite)||da<0||db<0)throw Error("indeterminate clipped-gap arithmetic");
   if(ta<=h-tb){
    const plateau=h-ta-tb;
    const area=(a/2+cap/2)*ta + cap*plateau + (b/2+cap/2)*tb;
    if(!Number.isFinite(area))throw Error("indeterminate clipped area");
    return area;
   }
  }
  // Preserve the original formula off the clipped branch; not a general certified solver.
  const d=b-a,peak=(a+b+k*h)/2,above=Math.max(0,peak-cap);
  const area=h*(a+b)/2+(k*h*h-d*d/k)/4-above*above/k;
  if(!Number.isFinite(area))throw Error("indeterminate unclipped area");
  return area;
 }
 const patched=prefix.slice(0,prefix.indexOf(start))+stableUpperGap.toString().replace("function stableUpperGap","function upperGap")+"\n"+prefix.slice(prefix.indexOf(end));
 const stable=Function(patched+"\nreturn bounds;")();
 let checks=0,maxControlResidual=0;
 function ck(x,msg){if(!x)throw Error(msg);checks++}
 function eq(a,b,msg){let err=Math.abs(a-b);maxControlResidual=Math.max(maxControlResidual,err);ck(err<=1e-12*Math.max(1,Math.abs(a),Math.abs(b)),msg+" "+a+" "+b)}
 const rows=[];
 function run(label,t,l,u,k,floor,cap,reference=null){
  const old=original(t,l,u,k,floor,cap),now=stable(t,l,u,k,floor,cap);
  const h=t[t.length-1]-t[0];
  ck(old.feasible===now.feasible,label+" unchanged knot feasibility");
  if(now.feasible){ck(Number.isFinite(now.lower)&&Number.isFinite(now.upper),label+" finite");ck(now.lower<=now.upper+1e-12*Math.max(1,Math.abs(now.upper),Math.abs(now.lower)),label+" ordered");if(Number.isFinite(cap))ck(now.upper<=cap*h+1e-12*Math.max(1,Math.abs(cap*h)),label+" upper amplitude");if(Number.isFinite(floor))ck(now.lower>=floor*h-1e-12*Math.max(1,Math.abs(floor*h)),label+" lower amplitude");}
  if(reference){eq(now.lower,reference[0],label+" reference lower");eq(now.upper,reference[1],label+" reference upper");}
  rows.push({label,t,l,u,k,floor:Number.isFinite(floor)?floor:null,cap:Number.isFinite(cap)?cap:null,old,stable:now,reference});return {old,now};
 }
 // Exact rational cap minus edge ramp areas: time/slew/height integers here.
 const H=1000000,K=1000000000,C=100;
 const exactNum=BigInt(C)*BigInt(H)*BigInt(K)-BigInt(C)*BigInt(C);
 const exactDen=BigInt(K);
 const ref=Number(exactNum)/Number(exactDen); // binary64 rounded reference; exact rational recorded.
 const large=run("long gap clipped input",[0,H],[0,0],[0,0],K,0,C,[0,ref]);
 const output_W=99.99,output_J=99990000;
 const oldResidual=output_J-large.old.upper,stableResidual=output_J-large.now.upper;
 // Ordinary nonnegative trapezoid: 100 s rise and fall at 1 W/s,
 // plateau 999800 s at 100 W. Actual equal-area service exactly 99,990,000 J.
 const ramp_s=100,plateau_s=H-2*ramp_s,actualInput_J=C*plateau_s+C*ramp_s;
 const bufferMin=-(output_W*output_W)/2,bufferMax=-bufferMin;
 ck(large.old.upper<actualInput_J,"owner underbounds explicit feasible input");
 ck(oldResidual>0&&stableResidual<0,"false positive residual discriminator");
 ck(actualInput_J===output_J,"ordinary restored equal-energy trace");
 ck(C/ramp_s<=K,"ordinary trace obeys declared slew");
 const extreme=run("loose slew 1 W cap",[0,1],[0,0],[0,0],2**55,0,1,[0,1]);
 ck(extreme.old.upper===0&&extreme.now.upper>.99,"complete clipped cancellation with loose bound");
 ck(extreme.old.upper<.5&&extreme.now.upper>.5,"ordinary 0.5 J triangle supplies known output");
 const reflect=run("signed reflected lower",[0,H],[0,0],[0,0],K,-C,0,[-ref,0]);
 ck(reflect.old.lower>-actualInput_J&&reflect.now.lower<=-actualInput_J,"old excludes feasible negative energy");
 // Owner's original named analytic controls, not its full random/exhaustive suite.
 const controls=[
  ["exact ramp",[0,2],[0,2],[0,2],1,-Infinity,Infinity,[2,2]],
  ["zero slew",[0,2,5],[-3,1,0],[2,3,4],0,-5,5,[5,10]],
  ["nonlocal conflict",[0,1,2],[0,0,3],[0,3,3],1,-Infinity,Infinity,null],
  ["clipped",[0,2],[0,0],[0,0],2,-.5,1,[-.875,1.5]],
  ["signed",[0,1],[-1,-1],[-1,-1],4,-Infinity,Infinity,[-2,0]],
  ["global tightening",[0,1,2],[0,-5,0],[0,5,0],1,-Infinity,Infinity,[-1,1]],
  ["hidden input",Array.from({length:11},(_,i)=>i),Array(11).fill(1),Array(11).fill(1),396,0,Infinity,[10/396,1000]]
 ];
 for(const [label,t,l,u,k,f,c,ref] of controls) {
  const x=run(label,t,l,u,k,f,c,ref);
  if(ref){eq(x.now.lower,x.old.lower,label+" owner lower preserved");eq(x.now.upper,x.old.upper,label+" owner upper preserved")}
  else ck(!x.now.feasible,label+" infeasible remains");
 }
 // Non-equal edges, exact trapezoid geometry: K=4, a=1,b=3, cap=5,
 // rise/fall 1,0.5 s; 2.5 s plateau; energy=3+12.5+2=17.5.
 const asymmetric=run("asymmetric capped upper",[0,4],[1,3],[1,3],4,0,5,[1.25,17.5]);
 ck(asymmetric.now.upper===17.5,"asymmetric exact clipped construction");
 return {checks,maxControlResidual,rows,longGap:{exactUpperNumerator:exactNum.toString(),exactUpperDenominator:exactDen.toString(),expectedUpper_J:ref,output_W,output_J,oldResidual_J:oldResidual,stableResidual_J:stableResidual,actualInput_J,actualNet_J:output_J-actualInput_J,ramp_s,plateau_s,actualSlew_W_per_s:C/ramp_s,idealBufferMinRelative_J:bufferMin,idealBufferMaxRelative_J:bufferMax,idealBufferCapacity_J:bufferMax-bufferMin},scope:"clipped branch technical regression; floating point not outward-rounded or interval-certified; unclipped formula and knot solver not revalidated"};
}
if(typeof require==="function"&&require.main===module){
 const fs=require("node:fs"),path=require("node:path");
 console.log(JSON.stringify(review(fs.readFileSync(path.join(__dirname,"mira_v_002_intersample_energy_20261230.cjs"),"utf8")),null,2));
}
