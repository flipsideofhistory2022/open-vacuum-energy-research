// Node.js dependency-free.
function run(){
 const ck=(x,m)=>{if(!x)throw Error(m)},H=6.62607015e-34*1e12/1.380649e-23;
 // b=h*1THz/(kBT). y interval for log observed emission/absorption after independent errors.
 function fit(rows,blo=0,bhi=Infinity,glo=-Infinity,ghi=Infinity){
 let lower=rows.map(x=>[x.l,x.a]),upper=rows.map(x=>[x.u,x.b]);if(Number.isFinite(glo))lower.push([glo,0]);if(Number.isFinite(ghi))upper.push([ghi,0]);
 for(let [l,a] of lower)for(let [u,b] of upper){let d=a-b,c=u-l;if(d>0)bhi=Math.min(bhi,c/d);else if(d<0)blo=Math.max(blo,c/d);else if(c<0)return null;}
 if(blo>bhi+1e-12)return null;
 let v=Number.isFinite(bhi)?(blo+bhi)/2:blo+1,gl=Math.max(...lower.map(([l,a])=>l+a*v)),gu=Math.min(...upper.map(([u,b])=>u+b*v));ck(gl<=gu+1e-10,"gain witness");
 return {blo,bhi,Tmin:H/bhi,Tmax:blo>0?H/blo:Infinity,g:(gl+gu)/2};
 }
 const bands=[1,3,6],gain=.03;
 function rows(temps,width,err){return bands.map((f,i)=>{let y=gain-H*f/temps[i];return {a:f-width,b:f+width,l:y-err,u:y+err}})}
 let lines=["Theo 042 — equilibrium KMS feasibility with arbitrary common log gain and matched band responses; synthetic ratios, not measured noise.","h*1THz/kB="+H];
 for(let f of [.001,.01,.1,1,3,6,10,30,100]){let b=H*f/300;lines.push(`f_THz=${f} ratio=${Math.exp(-b)} asymmetry=${Math.tanh(b/2)}`)}
 for(let [label,ts,w,er] of [["equilibrium",[300,300,300],.02,.005],["middle warmer",[300,330,300],.02,.005],["wider bands",[300,330,300],.2,.005],["larger errors",[300,330,300],.02,.03]]){let r=rows(ts,w,er),a=fit(r);lines.push(label+" "+JSON.stringify(a));if(label==="equilibrium")ck(a&&a.Tmin<=300&&a.Tmax>=300,"equilibrium");if(label==="middle warmer")ck(!a,"reject");if(label==="larger errors")ck(a,"uncertain");}
 let l=0,u=.1;for(let j=0;j<70;j++){let m=(l+u)/2;if(fit(rows([300,330,300],.02,m)))u=m;else l=m}lines.push("minimum common per-band log error allowance to admit null="+u);
 // Independent construction: positive random weights for in-band equilibrium spectra.
 let seed=723,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296},n=0;
 for(let j=0;j<4000;j++){let T=50+550*rand(),b=H/T,g=2*rand()-1,rs=[];for(let f of bands){let w=.001+.3*rand(),A=0,E=0;for(let k=0;k<20;k++){let x=f-w+2*w*rand(),a=rand();A+=a;E+=a*Math.exp(-b*x)}let er=.001+.05*rand(),y=g+Math.log(E/A)+(2*rand()-1)*er;rs.push({a:f-w,b:f+w,l:y-er,u:y+er});}let z=fit(rs,0,Infinity,-1,1);ck(z&&z.blo<=b+1e-10&&z.bhi>=b-1e-10,"true equilibrium retained");n++;}
 // constructive false positive: asymmetric relative transfer with equilibrium input can mimic alternative spectrum.
 let a=rows([300,330,300],.02,.005),delta=H*3*(1/300-1/330);ck(!fit(a)&&fit(a.map((v,i)=>i===1?{...v,l:v.l-delta,u:v.u-delta}:v)),"gain confound");
 lines.push("middle-band differential log gain that mimics synthetic alternative="+delta+"; multiplicative gain="+Math.exp(delta));
 // Independent uniform beta/gain feasible-set grid (only test witnesses, not use grid to certify infeasibility).
 let grid=0;for(let ts of [[300,300,300],[300,330,300]]){let rs=rows(ts,.02,.005),z=fit(rs);for(let i=0;i<=300;i++){let b=.1+i*.0004;for(let j=0;j<=200;j++){let g=-.1+j*.001;let ok=rs.every(r=>g>=r.l+b*r.a&&g<=r.u+b*r.b);if(ok)ck(z&&b>=z.blo-1e-12&&b<=z.bhi+1e-12,"grid witness");grid++;}}}
 lines.push(`PASS ${n} random equilibrium mixtures, ${grid} grid witness comparisons, synthetic rejection and differential gain counterexample.`);return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
