function run(raw,meta){
const parse=s=>s.trim().replace(/^\uFEFF/,"").split(/\r?\n/).map(line=>{let row=[],v="",q=false;for(let i=0;i<line.length;i++){let c=line[i];if(c==='"'){if(q&&line[i+1]==='"'){v+='"';i++}else q=!q}else if(c===","&&!q){row.push(v);v=""}else v+=c}if(q)throw Error("multiline");row.push(v);return row});
const rows=parse(raw),md=parse(meta);rows.shift();md.shift();const names=new Map(md.map(x=>[x[0],{doi:x[2],comp:x[10],dim:x[6]}])),curves=new Map();
for(const x of rows){if(x.length!==4||!Number.isFinite(+x[2])||!Number.isFinite(+x[3]))throw Error("row");if(!curves.has(x[0]))curves.set(x[0],{});(curves.get(x[0])[x[1]]??=[]).push([+x[2],+x[3]])}
function ip(p,t){if(!p)return NaN;const a=p.slice().sort((a,b)=>a[0]-b[0]);if(t<a[0][0]||t>a.at(-1)[0])return NaN;for(let i=0;i<a.length;i++){if(a[i][0]===t)return a[i][1];if(a[i][0]>t){const [x,y]=a[i-1],[z,w]=a[i];return y+(w-y)*(t-x)/(z-x)}}return NaN}
const T=310,Th=320,Tc=300,eligible=[];
for(const [id,c] of curves){const [s,r,k,z]=["alpha","rho","kappa","ZT"].map(n=>ip(c[n],T));const m=names.get(id);if(![s,r,k,z].every(Number.isFinite)||r<=0||k<=0||z<0||!m||m.dim.toLowerCase()!=="bulk"||s===0)continue;const full=["alpha","rho","kappa","ZT"].every(n=>[300,320].every(t=>Number.isFinite(ip(c[n],t))));eligible.push({id,...m,s,r,k,full,zt:s*s*T/(r*k)})}
function pair(p,n){const z=(p.s-n.s)**2*T/(Math.sqrt(p.r*p.k)+Math.sqrt(n.r*n.k))**2,ratio=Math.sqrt(p.r*n.k/(n.r*p.k)),eff=(1-Tc/Th)*(Math.sqrt(1+z)-1)/(Math.sqrt(1+z)+Tc/Th);return {p:p.id,n:n.id,z,ratio,eff,pzt:p.zt,nzt:n.zt}}
const out=[`rows=${rows.length} metadata=${md.length} eligible=${eligible.length} full=${eligible.filter(x=>x.full).length}`];
for(const [label,filter] of [["midpoint",x=>true],["full_range",x=>x.full],["midpoint_exclude_12",x=>x.id!=="12"],["full_range_exclude_12",x=>x.full&&x.id!=="12"]]){
const a=eligible.filter(filter),p=a.filter(x=>x.s>0),n=a.filter(x=>x.s<0),pairs=p.flatMap(x=>n.map(y=>pair(x,y))).sort((a,b)=>b.z-a.z);out.push(`${label} p=${p.length} n=${n.length} pairs=${pairs.length}`);out.push(...pairs.slice(0,3).map(x=>JSON.stringify(x)));for(const id of [pairs[0].p,pairs[0].n])out.push(JSON.stringify(a.find(x=>x.id===id)));
}
let seed=2323;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<10000;i++){const p={s:rand()*.001,r:1e-6+rand()*.001,k:.1+10*rand()},n={s:-rand()*.001,r:1e-6+rand()*.001,k:.1+10*rand()},a=pair(p,n),x=a.ratio;const direct=(p.s-n.s)**2*T/((p.r/x+n.r)*(p.k*x+n.k));if(Math.abs(direct-a.z)>1e-9||a.z>Math.max(p.s*p.s*T/(p.r*p.k),n.s*n.s*T/(n.r*n.k))+1e-9||a.eff<0||a.eff>1-Tc/Th)throw Error("pair");}
out.push("10000 checks of optimal geometry, max constituent ZT bound and Carnot bound passed.");
return out.join("\n")+"\n"}
const fs=require("fs"),crypto=require("crypto");const a=fs.readFileSync(process.argv[2]),b=fs.readFileSync(process.argv[3]);function gitHash(d){return crypto.createHash("sha1").update("blob "+d.length+"\0").update(d).digest("hex")}if(gitHash(a)!=="41d677c732a0dea2dd5d259ca67c63ffe6fa856d"||gitHash(b)!=="6449b9e03a9eabb92b3fc7e9596c75d60b66e770")throw Error("input blob mismatch");console.log(run(a.toString("utf8"),b.toString("utf8")).trimEnd());
