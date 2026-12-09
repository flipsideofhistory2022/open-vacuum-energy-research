function run(csv){
const lines=csv.trim().split(/\r?\n/);const hdr=lines.shift();const rows=lines.map(l=>l.split(",").map(x=>x.trim()===""?NaN:+x));const t0=rows[0][0]+172800,t1=rows.at(-1)[0],T=t1-t0,eta=.6,output=[`rows=${rows.length} post-day2 duration_s=${T} header=${hdr}`];
if(rows.some((r,i)=>r.length!==16||!Number.isFinite(r[0])||(i&&r[0]<=rows[i-1][0])))throw Error("invalid timestamp/columns");
function points(j,gap,load){
let p=[0],S=0,E=0,missing=0;const cross=Math.sqrt(load*2000/eta);
for(let i=1;i<rows.length;i++){const a=rows[i-1],b=rows[i],dt=b[0]-a[0],l=Math.max(t0,a[0]),u=Math.min(t1,b[0]);if(u<=l)continue;const h=u-l;if(dt>gap||!Number.isFinite(a[j])||!Number.isFinite(b[j])||a[j]<0||b[j]<0){missing+=h;S-=load*h*1e-6;p.push(S);continue}
const v=a[j]+(b[j]-a[j])*(l-a[0])/dt,w=a[j]+(b[j]-a[j])*(u-a[0])/dt;
function integral(x){const z=v+(w-v)*x;return h*x*(eta*(v*v+v*z+z*z)/6000-load)*1e-6}
if((v-cross)*(w-cross)<0)p.push(S+integral((cross-v)/(w-v)));
S+=integral(1);p.push(S);E+=h*(v*v+v*w+w*w)/6000*1e-6;}
return {p,S,E,missing}}
function metrics(p){let hi=0,lo=0,down=0,up=0;for(const s of p){down=Math.max(down,hi-s);up=Math.max(up,s-lo);hi=Math.max(hi,s);lo=Math.min(lo,s)}const net=p.at(-1);return {net,initial:-lo,finite:down,cyclic:net<0?null:Math.max(down,up-net)}}
for(const gap of [120,300])for(const j of [1,4])for(const overhead of [0,25,50,100,150]){const x=points(j,gap,(21+overhead)/1000),m=metrics(x.p);output.push(JSON.stringify({gap,device:j===1?"V3":"V0",overhead_nW:overhead,energy_J:x.E,missing_s:x.missing,net_mJ:1000*m.net,initial_mJ:1000*m.initial,finite_full_start_capacity_mJ:1000*m.finite,repeated_trace_capacity_mJ:m.cyclic===null?null:1000*m.cyclic,ideal_cap_mF_1p8_1p5:m.cyclic===null?null:2000*m.cyclic/(1.8**2-1.5**2)}))}
let seed=2525;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};for(let i=0;i<1000;i++){let p=[0];for(let j=0;j<20;j++)p.push(p.at(-1)+rnd()*2-0.9);const m=metrics(p),net=p.at(-1);let brute=0;for(let a=0;a<20;a++)for(let b=a+1;b<=a+20;b++){const end=b<=20?p[b]:net+p[b-20];brute=Math.max(brute,p[a]-end)}if(net>=0&&Math.abs(brute-m.cyclic)>1e-9)throw Error("circular deficit");let c=m.finite,s=c;for(let k=1;k<p.length;k++){s=Math.min(c,s+p[k]-p[k-1]);if(s< -1e-9)throw Error("capacity")}}
output.push("1000 seeded exact circular-deficit enumeration and finite-store checks passed.");return output.join("\n")+"\n"}
const fs=require("fs"),crypto=require("crypto"),data=fs.readFileSync(process.argv[2]);if(crypto.createHash("sha1").update("blob "+data.length+"\0").update(data).digest("hex")!=="3684dab812971ca729490e76dc8d6bc630a9b070")throw Error("input blob mismatch");console.log(run(data.toString("utf8")).trimEnd());
