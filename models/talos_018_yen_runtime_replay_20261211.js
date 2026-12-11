// TALOS-018: original Yen v3 runtime trace, isolate rounding accounting only.
function analyze(raw){
 const ck=(v,m)=>{if(!v)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0);
 const b=[6.785770603854972e-15,4.071462362312983e-14,1.0178655905782459e-13,1.3571541207709945e-13,1.0178655905782459e-13,4.071462362312983e-14,6.785770603854972e-15],a=[1,-5.966282848987921,14.831982198156496,-19.665094243316933,14.666218073938742,-5.833667965419475,.9668447856295271];
 const lines=raw.trimEnd().split(/\r?\n/),header=lines.shift();ck(raw.length===40253142&&lines.length===219703&&header.startsWith("unix_time,v0,v1,v2,v3,v4,v5,"),"input");
 let t=[],v=[[],[]],z=[Array(6).fill(0),Array(6).fill(0)],min=[Infinity,Infinity],max=[-Infinity,-Infinity],dtmin=Infinity,dtmax=0;
 for(let i=0;i<lines.length;i++){let c=lines[i].split(",");ck(c.length===34&&c.slice(0,7).every(s=>s!==""&&Number.isFinite(+s)),"columns");c=c.slice(0,7).map(Number);let time=Math.trunc(c[0]);if(i){let dt=time-t[i-1];ck(dt>0,"time");dtmin=Math.min(dtmin,dt);dtmax=Math.max(dtmax,dt)}t.push(time);let u=[(c[1]+c[2]+c[3])/3,i<188750?(c[4]+c[5]+c[6])/3:(c[5]+c[6])/2];for(let j=0;j<2;j++){let y=b[0]*u[j]+z[j][0];for(let k=0;k<5;k++)z[j][k]=z[j][k+1]+b[k+1]*u[j]-a[k+1]*y;z[j][5]=b[6]*u[j]-a[6]*y;v[j].push(y/1000);min[j]=Math.min(min[j],y);max[j]=Math.max(max[j],y)}}
 const R=2000*((41.7/5.1-1)+(48.7/16.8-1)+(39.1/16.9-1))/3;
 const round=x=>{let n=Math.floor(x),f=x-n;return f===.5?(n%2?n+1:n):Math.round(x)};ck(round(1.5)===2&&round(2.5)===2,"ties");
 const cases=[];for(let j=0;j<2;j++)for(let [load,E] of [["advanced",2.4*.128*(2.5+.005)],["minimal",.9*.0048*.000888],["analog",.11*2.15e-6*.001]])for(let rule of ["round-discard","floor-discard","floor-carry"]){
  let stored=0,gross=0,leak=0,discard=0,over=0,under=0,overEvents=0,count=0,daily=0,days=[],maxDeficit=0;
  for(let i=1;i<t.length;i++){let dt=( (t[i]-t[0])/86400-(t[i-1]-t[0])/86400)*86400,u=v[j][i],eta=(-292.25665*u**4+784.30311*u**3-770.71691*u**2+342.00502*u+15.83307)/100,g=eta*u*u/R*dt,l=1e-8*stored*dt;ck(eta>0&&eta<1&&g/dt<500e-6,"source guards");gross+=g;leak+=l;stored+=g-l;ck(stored>=0,"negative energy");
   if(rule==="floor-carry"?stored>=E:stored>E){let n=rule==="round-discard"?round(stored/E):Math.floor(stored/E),d=stored-n*E;count+=n;daily+=n;if(d<0){over+=-d;overEvents++;maxDeficit=Math.max(maxDeficit,-d)}else under+=d;if(rule==="floor-carry")stored=d;else{discard+=d;stored=0;}}
   if(Math.trunc((t[i]-t[0])/86400)!==Math.trunc((t[i-1]-t[0])/86400)){days.push(daily);daily=0;}
  }
  let residual=gross-leak-count*E-discard-stored;ck(Math.abs(residual)<1e-7*Math.max(1,gross)&&sum(days)+daily===count,"ledger");if(rule!=="round-discard")ck(overEvents===0&&discard>=0,"floor");cases.push({cell:j===0?"vertical V3":"planar V0",load,rule,E,count,completedDayCount:sum(days),days,partialDay:daily,gross,leak,discard,over,under,overEvents,maxDeficit,stored,residual});
 }
 return {status:"PASS",rows:t.length,span:t.at(-1)-t[0],dtmin,dtmax,minFiltered_mV:min,maxFiltered_mV:max,R,scipy:"1.17.0 coefficients actually generated in local Python; JS direct form II transposed replay",cases};
}
if(typeof require!=="undefined"){let fs=require("fs"),crypto=require("crypto"),raw=fs.readFileSync(process.argv[2]);if(crypto.createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex")!=="0d8fc6c695ffd0dcc5ee1d9d78526eadf764d9ca")throw Error("source hash");console.log(JSON.stringify(analyze(raw.toString("utf8")),null,2));}
