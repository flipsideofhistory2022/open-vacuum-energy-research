// CODEX-II-014 independent event ledger; shared direct-form coefficients; stable SOS sensitivity.
function audit(raw,A){
 const check=(x,m)=>{if(!x)throw Error(m)};
 const b=[6.785770603854972e-15,4.071462362312983e-14,1.0178655905782459e-13,1.3571541207709945e-13,1.0178655905782459e-13,4.071462362312983e-14,6.785770603854972e-15],a=[1,-5.966282848987921,14.831982198156496,-19.665094243316933,14.666218073938742,-5.833667965419475,.9668447856295271];
 // Stable implementation of same ideal sixth-order Butterworth transfer function, independently derived from analog pole pairs.
 const K=Math.tan(Math.PI/720),sections=[0,1,2].map(k=>{let q=1/(2*Math.sin((2*k+1)*Math.PI/12)),d=1+K/q+K*K;return {b0:K*K/d,b1:2*K*K/d,b2:K*K/d,a1:2*(K*K-1)/d,a2:(1-K/q+K*K)/d}});
 let ts=[],ys=[[],[]],sos=[[],[]],z=[new Float64Array(6),new Float64Array(6)],s=[sections.map(()=>[0,0]),sections.map(()=>[0,0])],min=[Infinity,Infinity],max=[-Infinity,-Infinity],sosMin=[Infinity,Infinity],sosMax=[-Infinity,-Infinity],diff=[0,0],negative=[0,0],negSos=[0,0],dtmin=Infinity,dtmax=0,gaps=0,missingDayBoundaries=0;
 const lines=raw.trimEnd().split(/\r?\n/);check(raw.length===40253142&&lines.length===219704&&lines[0].startsWith("unix_time,v0,v1,v2,v3,v4,v5,"),"source coverage");
 for(let i=1;i<lines.length;i++){
 let c=lines[i].split(",");check(c.length===34&&c.slice(0,7).every(v=>v!==""&&Number.isFinite(+v)),"columns");let t=Math.trunc(+c[0]),j=i-1;if(j){let d=t-ts[j-1];check(d>0,"time");dtmin=Math.min(dtmin,d);dtmax=Math.max(dtmax,d);if(d>120)gaps++;missingDayBoundaries+=Math.max(0,Math.floor((t-ts[0])/86400)-Math.floor((ts[j-1]-ts[0])/86400)-1)}ts.push(t);
 let u=[(+c[1]+ +c[2]+ +c[3])/3,j<188750?(+c[4]+ +c[5]+ +c[6])/3:(+c[5]+ +c[6])/2];
 for(let h=0;h<2;h++){let v=b[0]*u[h]+z[h][0];for(let k=0;k<5;k++)z[h][k]=z[h][k+1]+b[k+1]*u[h]-a[k+1]*v;z[h][5]=b[6]*u[h]-a[6]*v;ys[h].push(v/1000);
 let w=u[h];for(let k=0;k<3;k++){let {b0,b1,b2,a1,a2}=sections[k],q=b0*w+s[h][k][0];s[h][k]=[s[h][k][1]+b1*w-a1*q,b2*w-a2*q];w=q}sos[h].push(w/1000);
 min[h]=Math.min(min[h],v);max[h]=Math.max(max[h],v);sosMin[h]=Math.min(sosMin[h],w);sosMax[h]=Math.max(sosMax[h],w);diff[h]=Math.max(diff[h],Math.abs(w-v));negative[h]+=v<0;negSos[h]+=w<0;}
 }
 let R=2000*((41.7/5.1-1)+(48.7/16.8-1)+(39.1/16.9-1))/3,Rv3=2000*((48.5/4.8-1)+(43.8/20.9-1)+(45.2/23.5-1))/3;
 let rows=[],maxArchive=0;
 const specs=[["advanced",2.4*.128*(2.5+.005)],["minimal",.9*.0048*.000888],["analog",.11*2.15e-6*.001]];
 // For round/floor discard the reset times and stored energies are identical. Audit both from one event stream.
 for(let typ of ["direct","sos"]){let y=typ==="direct"?ys:sos;for(let h=0;h<2;h++){let cell=h===0?"vertical V3":"planar V0",g=0,powers=[],negEnergy=0;for(let j=1;j<ts.length;j++){let dt=((ts[j]-ts[0])/86400-(ts[j-1]-ts[0])/86400)*86400,v=y[h][j],eta=(-292.25665*v**4+784.30311*v**3-770.71691*v**2+342.00502*v+15.83307)/100;check(eta>0&&eta<1,"efficiency");let input=eta*v*v/R*dt;g+=input;if(v<0)negEnergy+=input;powers.push([dt,input]);}
 for(let [load,E] of specs){let stored=0,leak=0,roundN=0,floorN=0,unfunded=0,over=0,under=0,carryStore=0,carryCount=0,carryLeak=0,roundDay=0,floorDay=0,carryDay=0,rd=[],fd=[],cd=[],maxDeficit=0;
 for(let j=0;j<powers.length;j++){let [dt,p]=powers[j],l=stored*1e-8*dt;leak+=l;stored+=p-l;let cl=carryStore*1e-8*dt;carryLeak+=cl;carryStore+=p-cl;
 if(stored>E){let q=stored/E,n=Math.floor(q),f=q-n,m=n+(f>.5||(f===.5&&n%2===1)?1:0);floorN+=n;roundN+=m;floorDay+=n;roundDay+=m;let d=stored-m*E;if(d<0){unfunded++;over-=d;maxDeficit=Math.max(maxDeficit,-d)}else under+=d;stored=0;}
 if(carryStore>=E){let n=Math.floor(carryStore/E);carryStore-=n*E;carryCount+=n;carryDay+=n}
 if(Math.floor((ts[j+1]-ts[0])/86400)!==Math.floor((ts[j]-ts[0])/86400)){rd.push(roundDay);fd.push(floorDay);cd.push(carryDay);roundDay=floorDay=carryDay=0}
 }
 let roundDiscard=under-over,floorDiscard=roundDiscard+(roundN-floorN)*E,ledger=g-leak-roundN*E-roundDiscard-stored,carryLedger=g-carryLeak-carryCount*E-carryStore;
 check(roundN-floorN===unfunded&&over<=.5*E*unfunded+1e-10&&Math.abs(ledger)<1e-7&&Math.abs(carryLedger)<1e-7,"ledger");
 if(typ==="direct"){for(let [rule,count,days] of [["round-discard",roundN,rd],["floor-discard",floorN,fd],["floor-carry",carryCount,cd]]){let old=A.cases.find(x=>x.cell===cell&&x.load===load&&x.rule===rule);check(old.count===count&&old.days.length===days.length&&days.every((v,i)=>v===old.days[i]),"archive count "+cell+" "+load+" "+rule);maxArchive=Math.max(maxArchive,Math.abs(old.gross-g));if(rule==="round-discard")check(old.overEvents===unfunded&&Math.abs(old.over-over)<1e-10,"archive over");}}
 rows.push({filter:typ,cell,load,E,gross_J:g,negative_voltage_modeled_J:negEnergy,roundN,floorN,carryCount,unfunded,unfunded_J:over,maxDeficit_J:maxDeficit,floorDiscard_J:floorDiscard,roundDiscard_J:roundDiscard,ledger_J:ledger,carryLedger_J:carryLedger,roundCompleted:rd.reduce((a,b)=>a+b,0),floorCompleted:fd.reduce((a,b)=>a+b,0),carryCompleted:cd.reduce((a,b)=>a+b,0),days:rd.length,roundDays:rd,floorDays:fd,carryDays:cd});
 }
 }}
 return {status:"PASS_SCOPED",rows:ts.length,span_s:ts.at(-1)-ts[0],dtmin,dtmax,gapsOver120s:gaps,skippedDayBoundaries:missingDayBoundaries,Rv0_ohm:R,Rv3_ohm:Rv3,coefficient_DC_gain_direct:b.reduce((s,x)=>s+x,0)/a.reduce((s,x)=>s+x,0),sections,min,max,sosMin,sosMax,maxFilterDifference_mV:diff,negative,negSos,maxArchiveGrossDifference_J:maxArchive,results:rows};
}
const fs=require('fs'),crypto=require('crypto'),raw=fs.readFileSync(process.argv[2]);if(crypto.createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex')!=='0d8fc6c695ffd0dcc5ee1d9d78526eadf764d9ca')throw Error('source blob mismatch');console.log(JSON.stringify(audit(raw.toString('utf8'),JSON.parse(fs.readFileSync(process.argv[3],'utf8'))),null,2));
