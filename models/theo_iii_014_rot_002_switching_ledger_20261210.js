function run(log){
const J=.005,w0=10000*2*Math.PI/60,A=.002,C=.003,psi=.005,L=.002,Rc=1,Rl=10,R=Rc+Rl,b=1e-8;
const U=(q,s)=>s*(C-A*Math.cos(q));
function sim(phi,eta,loss,N,mode){
 let i0=psi*w0*(R*Math.sin(phi)-L*w0*Math.cos(phi))/(R*R+(L*w0)**2);
 let y=[w0,i0,0,0,0,0,0],s=1,q=phi,win=0,wrec=0,mag=0;
 function sw(){let du=U(q,-s)-U(q,s);mag+=du;win+=Math.max(du,0)+loss;wrec+=eta*Math.max(-du,0);s=-s;}
 function rhs(x,z){let [w,i]=z, f=psi*Math.sin(x),tau=mode==="switch"?-s*A*Math.sin(x):0,drag=b*w;
 return [(tau-f*i-drag)/(J*w),(f*w-R*i)/(L*w),Rl*i*i/w,Rc*i*i/w,b*w,tau,-f*i];}
 function step(h){let k1=rhs(q,y),k2=rhs(q+h/2,y.map((v,j)=>v+h*k1[j]/2)),k3=rhs(q+h/2,y.map((v,j)=>v+h*k2[j]/2)),k4=rhs(q+h,y.map((v,j)=>v+h*k3[j]));y=y.map((v,j)=>v+h*(k1[j]+2*k2[j]+2*k3[j]+k4[j])/6);q+=h;}
 for(let j=0;j<2;j++){if(mode==="switch")sw();for(let k=0;k<N;k++)step(Math.PI/N);}
 let dk=J*(y[0]-w0)*(y[0]+w0)/2,di=L*(y[1]-i0)*(y[1]+i0)/2,dU=mode==="switch"?U(q,s)-U(phi,1):0;
 let bus=win-wrec,swheat=bus-mag,net=y[2]-bus+dk+di+dU,err=net+y[3]+y[4]+swheat;
 return {load:y[2],copper:y[3],drag:y[4],bus,win,wrec,swheat,dk,di,dU,mag,mech:y[5],net,err};
}
const format=o=>JSON.stringify(Object.fromEntries(Object.entries(o).map(([k,v])=>[k,Number((1000*v).toPrecision(10))])));
for(let [name,phi,e,l,mode] of [["static reference",0,1,0,"static"],["ideal switching",0,1,0,"switch"],["91.8% return",0,.918,0,"switch"],["91.8% + assumed loss",0,.918,.0005,"switch"],["mistimed 90deg",Math.PI/2,.918,.0005,"switch"]]){
let x=sim(phi,e,l,512,mode),y=sim(phi,e,l,1024,mode);log(name+" mJ/turn "+format(y));log(`  refinement maximum absolute difference=${Math.max(...Object.keys(x).map(k=>Math.abs(x[k]-y[k]))).toExponential(6)} J`);
if(Math.abs(y.err)>1e-8)throw Error("balance");
}
let best=-Infinity,bestAngle=0,min=Infinity,maxerr=0;
for(let j=0;j<360;j++){let x=sim(j*Math.PI/180,.918,.0005,128,"switch");if(x.net>best){best=x.net;bestAngle=j;}min=Math.min(min,x.net);maxerr=Math.max(maxerr,Math.abs(x.err),Math.abs(x.mag-x.mech));if(x.net>1e-8||Math.abs(x.err)>1e-8)throw Error("sweep");}
log(`360 phase sweep: best restored net=${(best*1000).toFixed(9)} mJ at ${bestAngle}deg; worst=${(min*1000).toFixed(9)} mJ; max ledger/torque residual=${maxerr.toExponential(6)} J`);
let opt=Math.hypot(Rc,L*w0),P=x=>.5*(psi*w0)**2*x/((Rc+x)**2+(L*w0)**2);
log(`fixed speed RL maximum-power load=${opt.toFixed(9)} ohm; max load=${P(opt).toFixed(9)} W; at 10ohm=${P(10).toFixed(9)} W; hypothetical two 5.8mJ pulses/rev=${(2*.0058*w0/(2*Math.PI)).toFixed(9)} W (separate device scale only)`);
let seed=618;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);let er=0;
for(let j=0;j<10000;j++){let a=rand()*.1,c=(rand()-.5)*.3,p=rand()*2*Math.PI,e=rand(),l=rand()*.001,d1=2*(a*Math.cos(p)-c),d2=2*(a*Math.cos(p)+c),W=d1+d2,B=Math.max(d1,0)+Math.max(d2,0)-e*(Math.max(-d1,0)+Math.max(-d2,0))+2*l;let residual=Math.abs(B-W-((1-e)*(Math.max(-d1,0)+Math.max(-d2,0))+2*l));er=Math.max(er,residual);if(B<W-1e-12||residual>1e-12)throw Error("switch identity");}
log(`PASS 10000 signed switching checks, 360 dynamic phases and 5 refinement pairs; switch identity residual=${er.toExponential(6)} J`);
}
run(console.log);
