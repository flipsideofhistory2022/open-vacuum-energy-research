function run(log){
 const a=[3,12,75],d=[5.3,3.3,1.4],p=a.map((x,i)=>x*d[i]);
 const R=8.314462618,T=298.15,ch=500,cl=10,cm=(ch+cl)/2;
 const e=2*R*T*(ch*Math.log(ch/cm)+cl*Math.log(cl/cm));
 log("Area mm2, measured gross density W/m2, calculated gross power uW");
 a.forEach((x,i)=>log(`${x} ${d[i]} ${p[i].toFixed(4)}`));
 log(`3 mm2 effective on 169 mm2 support: ${(p[0]/169).toFixed(6)} W/m2 support gross`);
 log(`25 independent 3 mm2 units on 75 mm2 effective area: ${(25*p[0]).toFixed(4)} uW vs ${p[2].toFixed(4)} uW; gross ratio ${(25*p[0]/p[2]).toFixed(6)}`);
 log("Pairwise crossovers smaller vs larger: b_max mm2 at h=0; h_max uW at b=0");
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const z=p[i]*a[j]-p[j]*a[i];log(`${a[i]} vs ${a[j]}: ${(z/(p[j]-p[i])).toFixed(6)} ${(z/(a[j]-a[i])).toFixed(6)}`)}
 for(const b of [0,3,10,30,166])for(const h of [0,5,15]){
 const v=a.map((x,i)=>(p[i]-h)/(x+b));let k=v.indexOf(Math.max(...v));log(`b=${b} mm2 h=${h} uW: ${v.map(x=>x.toFixed(4)).join(" ")} W/m2; winner ${a[k]} mm2`);
 }
 log(`Ideal dilute-solution equal-volume mixing free energy ${e.toFixed(3)} J per m3 of each feed; ${(e/3.6e6).toFixed(6)} kWh per m3 fresh feed; ${(e/7.2e6).toFixed(6)} kWh per m3 total feed`);
 for(const eta of [1,.25,.1])log(`1 kW gross at ${eta} of mixing exergy: each feed ${(1000/e/eta*3600).toFixed(6)} m3/h`);
 let seed=48;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let k=0;k<10000;k++){
 const b=200*u(),h=30*u(),i=Math.floor(2*u()),j=i+1;
 const delta=(p[i]-h)/(a[i]+b)-(p[j]-h)/(a[j]+b);
 const z=p[i]*a[j]-p[j]*a[i]-b*(p[j]-p[i])-h*(a[j]-a[i]);
 if(Math.abs(delta-z/((a[i]+b)*(a[j]+b)))>1e-12)throw Error("crossover");
 const c1=1+1000*u(),c2=1+1000*u(),m=(c1+c2)/2,E=2*R*T*(c1*Math.log(c1/m)+c2*Math.log(c2/m));
 if(E< -1e-8)throw Error("mix entropy");
 }
 log("PASS 10000 crossover and nonnegative mixing-exergy checks");
}
run(console.log);
