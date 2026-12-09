function main(){
 const F=96485.33212,a=4.0897,b=5.6200,g=(b/a)**3,R=36,mean=17.5e-6,peak=348e-6,T=90*86400,E=mean*T;
 const qmin=E/Math.sqrt(R*peak),qmax=T*Math.sqrt(mean/R);
 const o=["VULCAN-016 | Ag/AgCl dense solid volume ratio from measured lattice parameters","AgCl/Ag volume ratio "+g.toFixed(8),"percent dense expansion "+((g-1)*100).toFixed(6),"initial porosity required in ideal fixed envelope, no binder or strain"];
 for(const x of [.1,.25,.5,.75,1])o.push([x,x*(g-1)/(1+x*(g-1))].map(v=>v.toFixed(8)).join(" | "));
 o.push("90-day approximation to reported outdoor mean, 36 ohm, assuming reported sampled peak bounds same sampled interval");
 o.push("energy J "+E.toFixed(6)+" | rms voltage V "+Math.sqrt(R*mean).toFixed(8)+" | peak voltage V "+Math.sqrt(R*peak).toFixed(8));
 o.push("absolute terminal charge C lower/upper "+qmin.toFixed(6)+" | "+qmax.toFixed(6));
 o.push("relative to 54 C formation charge (not measured capacity or cycle count) "+(qmin/54).toFixed(6)+" | "+(qmax/54).toFixed(6));
 o.push("if purely Ag/AgCl Faradaic: cumulative converted Ag equivalent g per electrode "+(qmin/F*107.8682).toFixed(6)+" | "+(qmax/F*107.8682).toFixed(6));
 let n=0;for(let i=1;i<=10000;i++){const f=i/10000,p=f*(g-1)/(1+f*(g-1));if(Math.abs((1-p)*(1+f*(g-1))-1)>1e-12)throw Error("volume");const d=i/10000,pm=peak*d,lo=pm/Math.sqrt(R*peak),hi=Math.sqrt(pm/R),truth=d*Math.sqrt(peak/R);if(lo>truth+1e-12||truth>hi+1e-12)throw Error("charge");n++}
 o.push("PASS "+n+" volume and rectangular-pulse charge bound checks; no raw trace or physical validation.");return o.join("\n")+"\n";
}
console.log(main().trimEnd());
