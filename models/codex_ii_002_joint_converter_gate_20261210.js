// CODEX-II-002; original author CSV required, no dependencies beyond Node.
// Replay: node models/codex_ii_002_joint_converter_gate_20261210.js outdoor_deployment.csv
function audit(csv) {
  const lines=csv.trim().split(/\r?\n/);
  if(!lines[0].startsWith("unix_time,V3_voltage,V3_current,V3_power,")) throw Error("header");
  const rows=lines.slice(1).map(l=>l.split(",").slice(0,4).map(Number));
  if(rows.length!==48383 || rows.some((r,i)=>!Number.isFinite(r[0])||!Number.isFinite(r[1])||(i&&r[0]<=rows[i-1][0]))) throw Error("rows");
  const start=rows[0][0]+172800, end=rows.at(-1)[0], post=rows.filter(r=>r[0]>=start);
  const R=2000, V=.057, P=20e-6, I=P/V, ir=I*R;
  if(!(ir>V)) throw Error("point order");
  let coverage=0,above=0,maxGap=0,maxRun=0,run=0,peak=0,segments=0;
  for(let i=1;i<rows.length;i++){
    const [a,x]=rows[i-1], [b,y]=rows[i];
    if(b<=start) continue;
    if(b-a>300){run=0;continue;}
    const lo=Math.max(a,start), dt=b-lo, va=x+(y-x)*(lo-a)/(b-a), vb=y;
    maxGap=Math.max(maxGap,b-a); coverage+=dt; segments++;
    peak=Math.max(peak,va,vb);
    let f=0;
    if(va>=57 && vb>=57)f=1;
    else if(va>=57 || vb>=57)f=(Math.max(va,vb)-57)/Math.abs(vb-va);
    above+=f*dt;
    if(va>=57){run+=f*dt;maxRun=Math.max(maxRun,run);if(vb<57)run=0;}
    else if(vb>=57){run=f*dt;maxRun=Math.max(maxRun,run);}
    else run=0;
  }
  if(coverage!==end-start) throw Error("coverage");
  const peakV=peak/1000;
  if(peakV>=ir)throw Error("different affine branch needed");
  const rs=(peakV-V)/(I-peakV/R);
  let checks=0;
  for(const v0 of [.004,.025,.056,.057,.06,.084,.2,.7]){
    for(const s of [0,1,10,100,2000,100000]){
      const predicted=(V+s*I)*R/(R+s);
      if(predicted<Math.min(V,ir)-1e-12||predicted>Math.max(V,ir)+1e-12)throw Error("convexity");
      const direct=(v0*(1+s/R)-s*I);
      const delta=(v0-predicted)*(1+s/R);
      if(Math.abs(direct-V-delta)>1e-10)throw Error("identity");
      checks++;
    }
  }
  return {rows:rows.length,postRows:post.length,start,end,coverage_s:coverage,maxGap_s:maxGap,segments,peak_mV:peak,point_V_mV:V*1000,point_P_uW:P*1e6,point_I_uA:I*1e6,point_R_ohm:V/I,alternative_reference_endpoint_mV:ir*1000,samples_at_or_above_57mV:post.filter(r=>r[1]>=57).length,linear_time_at_or_above_57mV_s:above,linear_time_fraction:above/coverage,longest_interpolated_qualifying_run_s:maxRun,max_affine_Rs_at_peak_ohm:rs,peak_fixed_resistor_power_uW:peakV**2/R*1e6,post_current_column_max_deviation_uA:Math.max(...post.map(r=>Math.abs(r[2]-r[1]/2))),checks};
}
if (typeof require !== "undefined" && require.main === module) {
  const fs = require("node:fs"), crypto=require("node:crypto");
  const buf=fs.readFileSync(process.argv[2]);
  const sha=crypto.createHash("sha1").update("blob "+buf.length+"\0").update(buf).digest("hex");
  if (sha!=="3684dab812971ca729490e76dc8d6bc630a9b070") throw Error("Unexpected Git blob "+sha);
  console.log(JSON.stringify(audit(buf.toString("utf8")),null,2));
}
