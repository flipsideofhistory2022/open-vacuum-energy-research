function calc(){
 const c=299792458,M1=90,M2=10,M=M1+M2,mu=M1*M2/M,w0=2*Math.PI*10,gamma=.02*w0,F=1,s=M1/M;let checks=0;
 function ck(x){if(!x)throw Error("check "+checks);checks++}
 const norm=z=>Math.hypot(...z), add=(a,b)=>[a[0]+b[0],a[1]+b[1]],scale=(a,s)=>a.map(x=>x*s),div=(a,b)=>{let z=b[0]**2+b[1]**2;return [(a[0]*b[0]+a[1]*b[1])/z,(a[1]*b[0]-a[0]*b[1])/z]};
 const rows=[.5,.9,.95,.975,.99,1,1.01,1.05,1.5].map(ratio=>{let w=ratio*w0;const rel=div([(1-s)*F/mu,0],[w0*w0-w*w,-gamma*w]),ar=scale(rel,-w*w),a1=add([F/M,0],scale(ar,1-s)),a2=add([F/M,0],scale(ar,-s)),G=scale(a1,M/F),meff=div([F,0],a1),loss=mu*gamma*w*w*norm(rel)**2/2,v1=div(a1,[0,-w]),input=F*v1[0]/2,Kmean=mu*w*w*norm(rel)**2/4;
 ck(norm(add(add(scale(a1,M1),scale(a2,M2)),[-F,0]))<1e-12);ck(Math.abs(loss-input)<1e-13);ck(Math.abs(Kmean-norm(add(a1,[-F/M,0]))**2/(4*w*w*(1/M1-1/M)))<1e-13);
 return {frequency_Hz:w/(2*Math.PI),gain:G,abs_gain:norm(G),apparent_mass_kg:meff,com_accel_m_s2:F/M,inner_accel_m_s2:a2,relative_stroke_m:norm(rel),loss_W:loss,mean_internal_kinetic_J:Kmean};});
 let maxRatio=0;
 for(let i=1;i<=2048;i++){let m=[1+i%7,3+i%11,5+i%13],tot=m.reduce((x,y)=>x+y),v=m.map((_,j)=>Math.sin(i*.123+j*1.7)),avg=m.reduce((a,x,j)=>a+x*v[j],0)/tot,u=v.map(x=>x-avg),w=[.6,.3,.1],C=w.reduce((a,x,j)=>a+(x-m[j]/tot)**2/m[j],0),K=m.reduce((a,x,j)=>a+x*u[j]**2,0),read=w.reduce((a,x,j)=>a+x*u[j],0),r=read**2/(C*K);ck(r<=1+1e-12);maxRatio=Math.max(maxRatio,r)}
 return {model:"linear positive-mass electromechanical analogue; synthetic",M1,M2,M,mu,w0,gamma,F,rows,checks,max_multi_mass_Cauchy_ratio:maxRatio,relativity:{added_mass_1MJ_kg:1e6/c**2,energy_for_10pct_of_100kg_J:10*c*c}};
}
console.log(JSON.stringify(calc(),null,2));
