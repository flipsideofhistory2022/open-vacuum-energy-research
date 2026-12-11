// MAXWELL-012: two-port diagonal passive load attainable maximum.
function solve(M,e){
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1],mv=(A,x)=>A.map(r=>dot(r,x));
 if(Math.abs(M[0][1]-M[1][0])>1e-13*Math.max(1,...M.flat().map(Math.abs)))throw Error("asymmetric");
 let c=(M[0][1]+M[1][0])/2;M=[[M[0][0],c],[c,M[1][1]]];
 const det=M[0][0]*M[1][1]-c*c,inv=x=>[(M[1][1]*x[0]-c*x[1])/det,(M[0][0]*x[1]-c*x[0])/det];
 if(!(M[0][0]>0&&det>0))throw Error("SPD");
 const u=inv(e).map(x=>x/2),pmax=dot(u,e)/2,lines=[{n:[1,0],c:0,k:"I0=0"},{n:[0,1],c:0,k:"I1=0"},{n:M[0],c:e[0],k:"V0=0"},{n:M[1],c:e[1],k:"V1=0"}];
 let candidates=[{I:u,k:"interior"},{I:[0,0],k:"open"}];
 for(let l of lines){let w=inv(l.n),f=(l.c-dot(l.n,u))/dot(l.n,w);candidates.push({I:u.map((x,i)=>x+f*w[i]),k:l.k});}
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let a=lines[i],b=lines[j],d=a.n[0]*b.n[1]-a.n[1]*b.n[0];if(Math.abs(d)>1e-14)candidates.push({I:[(a.c*b.n[1]-a.n[1]*b.c)/d,(a.n[0]*b.c-a.c*b.n[0])/d],k:a.k+";"+b.k});}
 let best=null;for(let c of candidates){let V=mv(M,c.I).map((x,i)=>e[i]-x),powers=c.I.map((x,i)=>x*V[i]),P=powers[0]+powers[1];if(powers.some(x=>x< -1e-12))continue;if(!best||P>best.P)best={...c,V,powers,P};}
 if(!best||best.P>pmax+1e-12)throw Error("bound");
 return {unconstrained:{I:u,P:pmax,powers:u.map((x,i)=>x*e[i]/2)},passive:best,ratio:pmax>0?best.P/pmax:1};
}
function run(baseline){
 const ck=(x,m)=>{if(!x)throw Error(m)},dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
 function effective(S,R,K,r,T,D){let a=1+r*K;return {M:R.map((row,i)=>row.map((x,j)=>x+(r*T/a)*(S[i]*S[j]))),e:S.map(x=>x*D/a)};}
 function loadPower(M,e,x,y){let I;if(x===Infinity&&y===Infinity)I=[0,0];else if(x===Infinity)I=[0,e[1]/(M[1][1]*(1+y))];else if(y===Infinity)I=[e[0]/(M[0][0]*(1+x)),0];else{let a=M[0][0]*(1+x),b=M[1][1]*(1+y),c=M[0][1],d=a*b-c*c;I=[(b*e[0]-c*e[1])/d,(a*e[1]-c*e[0])/d];}return I.map((v,i)=>v*(e[i]-dot(M[i],I))).reduce((s,x)=>s+x,0);}
 let fixture=baseline.example,base=effective(fixture.S,fixture.R0,fixture.K,fixture.r,fixture.T,fixture.D),drag=effective(fixture.S,fixture.R,fixture.K,fixture.r,fixture.T,fixture.D);let example={baseline:solve(base.M,base.e),drag:solve(drag.M,drag.e)};ck(Math.abs(example.drag.passive.P-fixture.drag.P)<1e-12,"archive example");
 let seed=7281,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),negative=0,strict=0,gridExcess=0,pureDragExcess=0,baseGap=0,gridCount=0,worst=null;
 const loads=[0,.01,.1,.25,.5,1,2,4,10,100,Infinity];
 for(let i=0;i<2000;i++){
 const S=[2*rand()-1,2*rand()-1],a=.1+3*rand(),b=.1+3*rand(),R0=[[a,0],[0,b]],v=[2*rand()-1,2*rand()-1],l=3*rand(),R=R0.map((row,j)=>row.map((x,k)=>x+l*(v[j]*v[k]))),K=.1+3*rand(),r=.1+3*rand(),T=.2+2*rand(),D=.01*T;
 let q=effective(S,R0,K,r,T,D),z=effective(S,R,K,r,T,D),x=solve(q.M,q.e),y=solve(z.M,z.e);
 if(y.unconstrained.powers.some(p=>p< -1e-12))negative++;
 if(y.unconstrained.P-y.passive.P>1e-12)strict++;
 baseGap=Math.max(baseGap,x.unconstrained.P-x.passive.P);pureDragExcess=Math.max(pureDragExcess,y.passive.P-x.passive.P);
 for(let u of loads)for(let v of loads){gridExcess=Math.max(gridExcess,loadPower(z.M,z.e,u,v)-y.passive.P);gridCount++;}
 if(!worst||y.ratio<worst.solution.ratio)worst={case:i,S,R0,R,K,r,T,D,...z,solution:y};
 }
 ck(negative===baseline.checks.unconstrained_optimum_negative_port_power_cases,"negative ports archive");
 ck(gridExcess<1e-12&&pureDragExcess<1e-12&&baseGap<1e-12,"comparators");
 const controls={zero:solve([[1,.2],[.2,1]],[0,0]),diagonal:solve([[2,0],[0,3]],[1,-1]),negativePort:solve([[1,.8],[.8,1]],[1,.2])};
 ck(controls.zero.passive.P===0&&Math.abs(controls.diagonal.ratio-1)<1e-12&&controls.negativePort.ratio<1,"controls");
 return {status:"PASS",cases:2000,grid_controls:gridCount,negative_ports:negative,strict_penalty_cases:strict,max_grid_excess:gridExcess,max_drag_excess:pureDragExcess,max_uncoupled_gap:baseGap,worst,example,controls};
}
const fs=require('node:fs'),crypto=require('node:crypto');
const bytes=fs.readFileSync(process.argv[2]||'results/daedalus_ii_011_counterflow_drag_20261211.json');
const blob=crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');if(blob!=='75e26580c8eec0d7e25ec67de56c077d345a9406')throw Error('Input blob mismatch');
console.log(JSON.stringify({experiment:'MAXWELL-012',input_blob:blob,node:process.version,...run(JSON.parse(bytes))},null,2));
