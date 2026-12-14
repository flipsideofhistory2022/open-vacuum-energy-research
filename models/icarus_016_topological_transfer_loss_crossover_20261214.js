function calc(){
 const N=7,M=N-1,seed=271828,losses=[0,.001,.005,.02,.05,.1],times=[...Array.from({length:57},(_,i)=>2+i*.5),...Array.from({length:85},(_,i)=>32+i*2)];
 let state=seed,checks=0;function ck(ok,msg){if(!ok)throw Error("check "+checks+" "+msg);checks++}function rand(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296}
 const samples=Array.from({length:80},()=>Array.from({length:M},()=>.6+.4*rand())),train=samples.slice(0,24),test=samples.slice(24),clean=Array(M).fill(1);
 const pst=Array.from({length:M},(_,i)=>Math.sqrt((i+1)*(N-i-1))/Math.sqrt(12));
 function prob(kind,T,fac,dt=.1){
   if(kind==="swap")return fac.reduce((p,a)=>p*Math.sin(a*T/M)**2,1);
   const steps=Math.ceil(T/dt),h=T/steps,y=new Float64Array(N);y[0]=1;
   function rot(i,a){let c=Math.cos(a),s=Math.sin(a),u=y[i],v=y[i+1];y[i]=c*u-s*v;y[i+1]=s*u+c*v}
   for(let l=0;l<steps;l++){let s=(l+.5)/steps,odd=kind==="ssh_cos"?(1-Math.cos(Math.PI*s))/2:Math.sin(Math.PI*s/2),even=kind==="ssh_cos"?1-odd:Math.cos(Math.PI*s/2);
    for(let i=0;i<M;i+=2)rot(i,h/2*fac[i]*(kind==="pst"?pst[i]:odd));
    for(let i=1;i<M;i+=2)rot(i,h*fac[i]*(kind==="pst"?pst[i]:even));
    for(let i=0;i<M;i+=2)rot(i,h/2*fac[i]*(kind==="pst"?pst[i]:odd));
   }
   let norm=y.reduce((s,x)=>s+x*x,0);ck(Math.abs(norm-1)<2e-11,"norm");
   return y[N-1]**2
 }
 function stats(kind,T,fac,dt){let a=fac.map(f=>prob(kind,T,f,dt)),mean=a.reduce((s,x)=>s+x,0)/a.length,sd=Math.sqrt(a.reduce((s,x)=>s+(x-mean)**2,0)/(a.length-1));return {mean,sd,min:Math.min(...a)}}
 const kinds=["ssh_cos","ssh_sin","pst","swap"],curves={};for(let kind of kinds)curves[kind]=times.map(T=>({T,kind,mean:stats(kind,T,train,.1).mean}));
 const rows=losses.map(gamma=>{let results={};for(let [label,cs] of [["ssh",[...curves.ssh_cos,...curves.ssh_sin]],["pst",curves.pst],["swap",curves.swap]]){let b=cs.reduce((a,b)=>b.mean*Math.exp(-gamma*b.T)>a.mean*Math.exp(-gamma*a.T)?b:a);
   let s=stats(b.kind,b.T,test,.025),fine=stats(b.kind,b.T,test,.0125);ck(Math.abs(s.mean-fine.mean)<.0005,"convergence");
   let survival=Math.exp(-gamma*b.T),yield0=fine.mean*survival,sd=fine.sd*survival;
   ck(yield0<=survival+1e-11,"survival");ck(yield0<=survival*Math.min(1,2*b.T/M)+1e-11,"speed");
   results[label]={kind:b.kind,T:b.T,training_conditional:b.mean,heldout_conditional:fine.mean,heldout_sd:fine.sd,heldout_min:fine.min,survival,mean_delivered:yield0,mean_lost:1-survival,mean_residual:survival-yield0,se:sd/Math.sqrt(test.length),refinement_difference:fine.mean-s.mean}
 }return {gamma_over_cap:gamma,results}});
 const t0=Math.PI*Math.sqrt(12)/2,cleanPST=prob("pst",t0,clean,.0125),cleanSwap=prob("swap",M*Math.PI/2,clean);
 ck(Math.abs(cleanPST-1)<1e-6,"PST clean");ck(Math.abs(cleanSwap-1)<1e-12,"swap clean");
 const pair=rows.map(r=>{let g=r.gamma_over_cap,a=r.results.ssh,b=r.results.pst,d=r.results.swap;return {gamma:g,comparisons:[["pst",b],["swap",d]].map(([name,q])=>{let dif=test.map(f=>prob(a.kind,a.T,f,.0125)*a.survival-prob(q.kind,q.T,f,.0125)*q.survival),mean=dif.reduce((s,x)=>s+x,0)/dif.length,se=Math.sqrt(dif.reduce((s,x)=>s+(x-mean)**2,0)/(dif.length*(dif.length-1)));return {reference:name,mean_difference:mean,paired_se:se,normal_approx_95pct:[mean-1.96*se,mean+1.96*se]}})}});
 const throughput=[.001,.005,.02].map(gamma=>{let results={};for(let [label,cs] of [["ssh",[...curves.ssh_cos,...curves.ssh_sin]],["pst",curves.pst],["swap",curves.swap]]){const score=x=>x.mean*Math.exp(-gamma*x.T)/x.T;let b=cs.reduce((a,b)=>score(b)>score(a)?b:a),s=stats(b.kind,b.T,test,.025),f=stats(b.kind,b.T,test,.0125);ck(Math.abs(s.mean-f.mean)<.0005,"throughput convergence");let delivered=f.mean*Math.exp(-gamma*b.T);results[label]={kind:b.kind,T:b.T,mean_delivered:delivered,ideal_throughput:delivered/b.T}}return {gamma,results}});
 return {model:"N=7 one-excitation nearest-neighbor chain; uniform loss; static independent bond attenuation",seed,training:train.length,heldout:test.length,times:{start:2,stop:200,grid:"2:.5:30,32:2:200"},coupling_cap:1,pst_nominal_time:t0,cleanPST,cleanSwap,rows,pair,throughput,checks}
}
console.log(JSON.stringify(calc(),null,2));
