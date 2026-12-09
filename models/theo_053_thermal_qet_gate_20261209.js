function run(log){
function model(a,b,k,t,p=0){
 const S=a+b,B=a-b,R=Math.hypot(S,2*k),r=Math.hypot(B,2*k),be=1/t;
 const em=1,ep=Math.exp(-2*be*R),om=Math.exp(-be*(R-r)),op=Math.exp(-be*(R+r)),Z=em+ep+om+op;
 const de=(em-ep)/Z,do_= (om-op)/Z,pe=(em+ep)/Z,po=(om+op)/Z;
 const za=-S/R*de-B/r*do_,zb=-S/R*de+B/r*do_,xx=-2*k*(de/R+do_/r);
 const A=-a*za,C=-b*zb-2*k*xx,D=2*k*a*(de/R-do_/r),m=1-2*p,W=m*m*D*D/(Math.hypot(C,m*D)+C);
 const e0=(pe-S/R*de)/2,e1=(pe+S/R*de)/2,o0=(po-B/r*do_)/2,o1=(po+B/r*do_)/2,ce=-k/R*de,co=-k/r*do_;
 const l1=(pe-Math.hypot(e0-e1,2*co))/2,l2=(po-Math.hypot(o0-o1,2*ce))/2,neg=Math.max(0,-l1)+Math.max(0,-l2);
 const E=-R*de-r*do_,x=de/R,y=do_/r,bound=m*m*A*(x-y)**2/(2*(x+y)**2);
 return {A,C,D,W,neg,E,za,zb,xx,e0,e1,o0,o1,ce,co,bound};
}
log("a=b=k=1, t=kBT/energy unit; p=0. Temperature | Alice energy | Bob work | percent recovered | negativity | W/(t ln2)");
for(const t of [.01,.1,.25,.5,1,2,3,5,10,20,50,100]){const v=model(1,1,1,t);log([t,v.A.toExponential(6),v.W.toExponential(6),(100*v.W/v.A).toFixed(6),v.neg.toFixed(8),(v.W/(t*Math.LN2)).toExponential(5)].join(" "))}
let lo=.01,hi=10;for(let i=0;i<100;i++){let m=(lo+hi)/2;if(model(1,1,1,m).neg>1e-14)lo=m;else hi=m}
let s=model(1,1,1,hi);log(`PPT threshold t=${hi.toFixed(8)}; W=${s.W.toFixed(8)}; W/A=${(s.W/s.A).toFixed(8)}; W still positive above threshold`);
for(const t of [10,20,50,100,200]){const v=model(1,1,1,t);log(`t=${t} W*t^5=${(v.W*t**5).toFixed(8)}; high-T limit=${(2/45).toFixed(8)}`)}
let seed=53;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let i=0;i<10000;i++){
 const a=.2+3*u(),b=.2+3*u(),k=.1+3*u(),t=.05+10*u(),p=.5*u(),v=model(a,b,k,t,p);
 const theta=Math.atan2((1-2*p)*v.D,v.C),exact=v.C*(Math.cos(theta)-1)+(1-2*p)*v.D*Math.sin(theta);
 if(Math.abs(v.W-exact)>1e-12||v.A<0||v.W>v.bound+1e-12||v.bound>v.A/2+1e-12||v.neg>.50000001||Math.abs(v.e0+v.e1+v.o0+v.o1-1)>1e-12)throw Error("check");
 const after=b*(v.zb*Math.cos(theta)-(1-2*p)*v.xx*Math.sin(theta))+2*k*(v.xx*Math.cos(theta)+(1-2*p)*v.zb*Math.sin(theta));
 if(Math.abs(-v.C-after-v.W)>1e-12||Math.abs(v.E+v.A+v.C)>1e-12)throw Error("ledger");
}
log("PASS 10000 state normalization, rotation, mean energy ledger and analytic recovery bound checks");
}
run(console.log);
