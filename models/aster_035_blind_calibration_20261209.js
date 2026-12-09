// ASTER-035 dependency-free Node.js
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},fmt=x=>x.toFixed(9);
 // kOhm*nA=uV; uV*nA/1000=pW.
 const L=.002,rl=2.5,rh=10,err=.2,g=.01,u=.1;
 function solve(v0,R,b){let v=v0;for(let i=0;i<100;i++)v=v0+R*b(v);ck(Math.abs(v-v0-R*b(v))<1e-10,"fixed point");return v;}
 function node(D){let dv=(Math.abs(D)+2*err)/(1-g),B=((1+rl*L)*dv+2*u)/(rh-rl);return (1+rh*L)*B+L*u;}
 function cal(b,points,read){return points.map((v,i)=>{let x=read(v,rl,i,0),y=read(v,rh,i,1);return {v,cap:node(y-x)};});}
 function envelope(rows,v){return Math.min(...rows.map(x=>x.cap+L*Math.abs(v-x.v)));}
 function uniform(rows,a,z){let points=[a,z,...rows.map(x=>x.v).filter(x=>x>=a&&x<=z)];for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){let x=rows[i],y=rows[j],v=(y.cap-x.cap+L*(x.v+y.v))/(2*L);if(v>=x.v&&v<=y.v&&v>=a&&v<=z)points.push(v);}return Math.max(...points.map(v=>envelope(rows,v)));}
 const b=v=>.15+.001*v+.03*Math.sin(v/30);
 const read=(v,R,i,j)=>1.005*solve(v+u*Math.sin(i*3+j),R,b)+4+err*.75*Math.cos(i*5+j);
 let lines=["ASTER-035: two-impedance calibration and synthetic known-source challenge. Not lab measurements.",`R_low=${rl} kOhm R_high=${rh} kOhm; readout error ${err} uV, gain ±${g}, source-reference error ${u} uV; assumed independently verified Lipschitz ${L} nA/uV.`];
 let selected;
 for(let step of [150,75,50,25,10]){
  let points=Array.from({length:300/step+1},(_,i)=>-150+i*step),rows=cal(b,points,read),B=uniform(rows,-150,150);
  let grid=0;for(let i=0;i<=6000;i++){let v=-150+i*.05;ck(Math.abs(b(v))<=envelope(rows,v)+1e-12&&envelope(rows,v)<=B+1e-12,"envelope");grid=Math.max(grid,envelope(rows,v));}
  ck(B-grid<=L*.05+1e-12,"grid");lines.push(`spacing_uV=${step} points=${points.length} uniform_cap_nA=${fmt(B)} actual_sampled_max_nA=${fmt(Math.max(...Array.from({length:6001},(_,i)=>Math.abs(b(-150+i*.05)))) )}`);
  if(step===50)selected={rows,B};
 }
 lines.push("50 uV calibration points: nominal voltage, local cap nA");for(let x of selected.rows)lines.push(`${x.v} ${fmt(x.cap)}`);
 const B=selected.B,R=10000,t=4,d=5/6,F=4.0001,C=.68,noise=.03;
 function residual(y,B){let v=Math.max(0,Math.abs(y)-3)/1.01,r=Math.max(v,R*1.01*B*.001/2);return 3.6*t*(d*(r*r/(R*1.01)-.001*B*r)-noise-C)-F;}
 lines.push(`ASTER-034 nominal 1.4 pW readout, uniform cap ${fmt(B)} nA -> illustrative residual ${fmt(residual(Math.sqrt(14000),B))} nJ`);
 lines.push("known source nominal pW | polarity | actual voltage uV | load pW | meter pW | net load-minus-meter pW | source supply pW | series heat pW | conservative net lower pW");
 let challenge=0;
 for(let P of [0,.35,1.4,2])for(let sign of P===0?[1]:[-1,1]){
  let v0=sign*Math.sqrt(P*10000),v=solve(v0,5,b),E=2*v0,I=(E-v)/10,p=v*v/10000,pMeter=v*b(v)/1000,src=E*I/1000,heat=I*I*10/1000,net=p-pMeter;
  ck(Math.abs(src+pMeter-p-heat)<1e-12&&Math.abs(net-(src-heat))<1e-12,"ledger");
  let y=1.005*v+.15,vl=Math.max(0,Math.abs(y)-3)/1.01,r=Math.max(vl,10100*B*.001/2),lo=r*r/10100-B*.001*r;
  ck(Math.abs(v)<=150&&Math.abs(b(v))<=B&&lo<=net+1e-12,"challenge bound");if(P===0)ck(lo<=0&&net<=0,"null");else ck(lo>0,"known source detection");challenge++;
  lines.push([P,sign,v,p,pMeter,net,src,heat,lo].map(fmt).join(" "));
 }
 let seed=810,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;},n=0;
 for(let j=0;j<2000;j++){
  let b0=(2*rand()-1)*.4,s=(2*rand()-1)*L*.6,a=(2*rand()-1)*L*.4*30,o=(2*rand()-1)*50,gg=(2*rand()-1)*g,fun=v=>b0+s*v+a*Math.sin(v/30);
  let rows=cal(fun,[-150,-100,-50,0,50,100,150],(v,R)=> (1+gg)*solve(v+u*(2*rand()-1),R,fun)+o+err*(2*rand()-1)),cap=uniform(rows,-150,150);
  for(let i=0;i<20;i++){let v=-150+300*rand();ck(Math.abs(fun(v))<=envelope(rows,v)+1e-12&&envelope(rows,v)<=cap+1e-12,"random envelope");n++;}
 }
 let r=5,bias=.8;ck(r*bias-4===0,"single impedance confound");
 let spike=v=>2*Math.sin(Math.PI*v/50)**2;ck([-150,-100,-50,0,50,100,150].every(x=>spike(x)<1e-25)&&spike(25)===2,"blind spot");
 lines.push(`PASS ${n} random envelope checks, ${challenge} source/null ledgers, five dense grid comparisons, exact single-impedance and hidden-spike witnesses. Synthetic challenge not blinded physical experiment.`);
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
