function verify(raw,archive){
const ck=(b,m)=>{if(!b)throw Error(m)};
function sha1(s){const bytes=[];for(const c of s){const u=c.codePointAt(0);if(u<128)bytes.push(u);else if(u===0xfeff)bytes.push(239,187,191);else throw Error("unexpected nonASCII");}
const prefix=Array.from("blob "+bytes.length+"\0",c=>c.charCodeAt(0));bytes.unshift(...prefix);
const bit=bytes.length*8;bytes.push(128);while(bytes.length%64!==56)bytes.push(0);for(let i=7;i>=0;i--)bytes.push(Math.floor(bit/2**(8*i))%256);
let h=[0x67452301,0xefcdab89,0x98badcfe,0x10325476,0xc3d2e1f0];const rot=(x,n)=>(x<<n)|(x>>>(32-n));
for(let i=0;i<bytes.length;i+=64){let w=[];for(let j=0;j<16;j++){let k=i+4*j;w.push((bytes[k]<<24)|(bytes[k+1]<<16)|(bytes[k+2]<<8)|bytes[k+3])}for(let j=16;j<80;j++)w[j]=rot(w[j-3]^w[j-8]^w[j-14]^w[j-16],1);
let [a,b,c,d,e]=h;for(let j=0;j<80;j++){let f,k;if(j<20){f=(b&c)|(~b&d);k=0x5a827999}else if(j<40){f=b^c^d;k=0x6ed9eba1}else if(j<60){f=(b&c)|(b&d)|(c&d);k=0x8f1bbcdc}else{f=b^c^d;k=0xca62c1d6}let t=(rot(a,5)+f+e+k+w[j])|0;e=d;d=c;c=rot(b,30);b=a;a=t}h=h.map((x,j)=>(x+[a,b,c,d,e][j])|0)}return h.map(x=>(x>>>0).toString(16).padStart(8,"0")).join("")}
ck(sha1("")==="e69de29bb2d1d6434b8b29ae775ad8c2e48c5391","empty Git blob control");
const hashes=raw.map(sha1);for(let i=0;i<4;i++)ck(hashes[i]===archive.inputs[i].blob_sha,"blob mismatch "+i);
const parse=s=>s.trim().split(/\r?\n/).map(line=>{let a=line.split(",");ck(a.length===2&&a.every(x=>x.trim()!==""&&Number.isFinite(Number(x))),"CSV numeric schema");return a.map(Number)});
const [pl,eqe,iv,fluence]=raw.map(parse);ck(pl.length===601&&eqe.length===79&&iv.length===46&&fluence.length===13,"counts");const hc=1239.841984;
ck(pl.every(([x,y],i)=>x===1000+i&&y>=0),"PL grid");ck(eqe.every(([x,y])=>x>0&&y>=0&&y<=1),"EQE bounds");
const byEnergy=eqe.slice().sort((a,b)=>a[0]-b[0]),byWave=eqe.map(([e,q])=>[hc/e,q]).sort((a,b)=>a[0]-b[0]);
for(const a of [byEnergy,byWave])ck(a.every((p,i)=>!i||p[0]>a[i-1][0]),"unique coordinate");
function interp(x,a,step=false){if(x<a[0][0]||x>a.at(-1)[0])return 0;let lo=0,hi=a.length-1;while(hi-lo>1){let m=(lo+hi)>>1;if(a[m][0]<=x)lo=m;else hi=m}if(x===a[hi][0])return a[hi][1];let [u,v]=a[lo],[w,z]=a[hi];return step?v:((w-x)*v+(x-u)*z)/(w-u)}
const mpp=iv.reduce((best,x)=>x[0]>=0&&x[1]>=0&&x[0]*x[1]>best[0]*best[1]?x:best,[0,0]);
const band=[400,...byWave.filter(x=>x[0]>400&&x[0]<590).map(x=>x[0]),590],direct=Math.min(...band.map(l=>interp(l,byWave)))*mpp[0];
let maxErr=0,nCompare=0;const near=(v,b)=>{nCompare++;maxErr=Math.max(maxErr,Math.abs(v-b));ck(Math.abs(v-b)<1e-10,"archive numerical difference")};
near(mpp[0],archive.results.mpp.v);near(mpp[1],archive.results.mpp.j);near(direct,archive.results.direct.proxy_eV_per_incident_if_EQE_at_load);
const cases=[0,1].map((energy,i)=>{
const integrand=(l,y)=>y*(energy?l:1);
function integral(f){let s=0;for(let j=1;j<pl.length;j++){let [l0,y0]=pl[j-1],[l1,y1]=pl[j];s+=(l1-l0)*(integrand(l0,y0)*f(l0)+integrand(l1,y1)*f(l1))/2}return s}
const norm=integral(()=>1),mean=integral(l=>hc/l)/norm,overlap=integral(l=>interp(l,byWave))/norm,overlapEnergy=integral(l=>interp(hc/l,byEnergy))/norm,overlapStep=integral(l=>interp(hc/l,byEnergy,true))/norm;
const yield17=.17*mean,yield19=.19*mean,crit=direct/mean;
const b=archive.results.cases[i];for(const [v,x] of [[mean,b.mean_eV],[overlap,b.si_EQE],[yield17,b.ideal_energy_at_17pct_eV],[yield19,b.ideal_energy_at_19pct_eV],[crit,b.threshold_PLQE_ideal],[crit*2,b.threshold_PLQE_at_50pct_receiver],[100/(80*yield17),b.area_100W_ideal_m2],[100/(80*direct),b.area_100W_reference_m2]])near(v,x);
return {interpretation:energy?"energy density":"photon density",mean_eV:mean,si_EQE_wavelength_linear:overlap,si_EQE_energy_linear:overlapEnergy,si_EQE_energy_left_step:overlapStep,ideal_work_at_17pct_eV:yield17,ideal_work_at_19pct_eV:yield19,break_even_yield_ideal:crit,break_even_yield_half_receiver:2*crit,max_fraction_of_direct_proxy_that_can_be_displaced_at_17pct:yield17/direct,max_fraction_at_19pct:yield19/direct,required_direct_proxy_reduction_at_17pct:1-yield17/direct,ideal_branch_W_m2:80*yield17,direct_proxy_W_m2:80*direct,area_100W_branch_m2:100/(80*yield17),area_100W_direct_proxy_m2:100/(80*direct)}
});
near(fluence.at(-1)[1]/fluence[0][1],archive.results.fluence.relative_change);
const supportUpper=.19*hc/1000;near(supportUpper,archive.results.worst_case_19pct_spectrum_support_eV);
ck(cases.every(c=>c.ideal_work_at_19pct_eV<direct&&c.break_even_yield_ideal>.6),"conditional rejection");
return {status:"PASS_SCOPED",hashes,counts:[pl.length,eqe.length,iv.length,fluence.length],archive_numeric_checks:nCompare,max_absolute_difference:maxErr,mpp:{v:mpp[0],j:mpp[1]},direct_proxy_eV:direct,fluence_endpoint_ratio:fluence.at(-1)[1]/fluence[0][1],support_upper_at_19pct_eV:supportUpper,cases,physical_status:"HOLD",scope:"author modelling CSVs, independently hashed; interpolations and conditional photon energy ceiling, not measured system"};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");const args=process.argv.slice(2);const a=JSON.parse(fs.readFileSync(args[0],"utf8"));console.log(JSON.stringify(verify(args.slice(1).map(p=>fs.readFileSync(p,"utf8")),a),null,2))}
