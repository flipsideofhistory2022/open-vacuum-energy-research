// DAEDALUS-III-005. Node: supply the four pinned CSV paths in order specified in result JSON.
const fs=require("node:fs");
const crypto=require("node:crypto");
const parse=s=>s.trim().split(/\r?\n/).map(l=>l.split(",").map(Number));
function calc(pl,eqe,iv,flu){
 const hc=1239.841984,ec=eqe.map(([e,q])=>[hc/e,q]).sort((a,b)=>a[0]-b[0]);
 const assert=(b,m)=>{if(!b)throw Error(m)};
 for(const [a,n] of [[pl,601],[eqe,79],[iv,46],[flu,13]])assert(a.length===n&&a.every(r=>r.length===2&&r.every(Number.isFinite)),"schema");
 assert(pl.every(([l,y],i)=>l===1000+i&&y>=0),"spectrum grid");assert(eqe.every(([e,q])=>e>0&&q>=0&&q<=1),"EQE bounds");
 function interp(x,a){if(x<a[0][0]||x>a[a.length-1][0])return 0;for(let i=1;i<a.length;i++)if(x<=a[i][0]){let [u,v]=a[i-1],[w,z]=a[i];return v+(z-v)*(x-u)/(w-u)}return a[a.length-1][1]}
 const mpp=iv.filter(([v,j])=>v>=0&&j>=0).reduce((b,a)=>a[0]*a[1]>b[0]*b[1]?a:b,[0,0]);
 const sample=[400,590,...ec.filter(a=>a[0]>400&&a[0]<590).map(a=>a[0])].map(l=>interp(l,ec));const direct=Math.min(...sample)*mpp[0];
 const weights=pl.map(([l,y],i)=>[l,y*((i===0||i===pl.length-1)?0.5:1)]);
 const cases=[false,true].map(energy=>{const a=weights.map(([l,w])=>[l,w*(energy?l:1)]);const sum=a.reduce((s,[l,w])=>s+w,0);const av=f=>a.reduce((s,[l,w])=>s+w*f(l),0)/sum;const avgE=av(l=>hc/l),si=av(l=>interp(l,ec));assert(Math.abs(av(()=>1)-1)<1e-12&&avgE>=hc/1600&&avgE<=hc/1000&&si>=0&&si<=1,"spectral bounds");let ideal=.17*avgE,refP=200/2.5*direct;return{interpretation:energy?"energy density converted to photon weights":"photon density",mean_eV:avgE,si_EQE:si,lambda_le_1100_fraction:av(l=>l<=1100?1:0),lambda_le_1240_fraction:av(l=>l<=1240?1:0),ideal_energy_at_17pct_eV:ideal,ideal_energy_at_19pct_eV:.19*avgE,ideal_Si_electrons_at_17pct:.17*si,threshold_PLQE_ideal:direct/avgE,threshold_PLQE_at_50pct_receiver:2*direct/avgE,illustrative_absorbed_band_W_m2:200,illustrative_photon_eV:2.5,ideal_route_W_m2:200/2.5*ideal,direct_proxy_W_m2:refP,area_100W_ideal_m2:100/(200/2.5*ideal),area_100W_reference_m2:100/refP}});
 assert(cases.every(c=>c.ideal_energy_at_19pct_eV<direct&&c.threshold_PLQE_ideal>0&&c.threshold_PLQE_at_50pct_receiver<2),"decision");
 return{mpp:{v:mpp[0],j:mpp[1],product:mpp[0]*mpp[1]},peak:pl.reduce((a,b)=>b[1]>a[1]?b:a),spectrum_points:pl.length,cases,direct:{min_EQE:Math.min(...sample),max_EQE:Math.max(...sample),proxy_eV_per_incident_if_EQE_at_load:direct},fluence:{first:flu[0],last:flu[flu.length-1],relative_change:flu[flu.length-1][1]/flu[0][1]},worst_case_19pct_spectrum_support_eV:.19*hc/1000};
}
const hashes=["951a91ab0e7c8bc18e1607084f2b5b095a77e53b","2a603b81cb96902c05e976dcb76ed332749bea9f","262bf7bddb2c1aba9201985e87bfe38e532377ab","f892a54e8760b137b169e5f071d345557487a612"];
const files=process.argv.slice(2);if(files.length!==4)throw Error("Need four CSV paths in order");
const arrays=files.map((p,i)=>{const b=fs.readFileSync(p);const h=crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");if(h!==hashes[i])throw Error("Input blob mismatch "+p);return parse(b.toString("utf8"))});
console.log(JSON.stringify(calc(...arrays),null,2));
