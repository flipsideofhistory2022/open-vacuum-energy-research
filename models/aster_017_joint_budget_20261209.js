// ASTER-017: Node.js, no dependencies.
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},k=1.380649e-23,R=10000,target=1.4e-12,V=Math.sqrt(target*R);
 // Synthetic design targets, not measured quantities. Units pW, nJ, hours, microvolt.
 function lower(yplus,yminus,err,gain,Rhi,noise){const d=Math.abs((yplus-yminus)/2),v=Math.max(0,d-err)/(1+gain);return Math.max(0,v*v/Rhi-noise);}
 // Physical energy caps for disjoint root resources. RF and conducted branches share a certified aggregate cap.
 function budget(c,shared){if(c.some(x=>!Number.isFinite(x))||!Number.isFinite(shared))return Infinity;return c[0]+c[1]+Math.min(c[2]+c[3],shared)+c[4];}
 const yplus=V*1e6+2,yminus=-V*1e6+2,c=[.20,.18,.22,.10,.05],shared=.25,finite=3,noise=.03;
 let Plo=lower(yplus,yminus,3,.01,10100,noise),Pup=budget(c,shared),threshold=finite/(3.6*(Plo-Pup)),lines=["ASTER-017; SYNTHETIC prospective test, not experimental data; pW, nJ, h, microvolt.","Nominal target "+(target*1e12).toFixed(9)+" pW; R=10000 ohm; observed +/- polarity "+yplus.toFixed(9)+" "+yminus.toFixed(9)+" uV.",
 "DC lower before negative fluctuation allowance "+lower(yplus,yminus,3,.01,10100,0).toFixed(9)+" pW",
 "net port lower "+Plo.toFixed(9)+" pW; independent root caps "+c.join(",")+"; certified RF+conducted shared cap "+shared+" pW; total "+Pup.toFixed(9)+" pW",
 "finite stored available work cap "+finite+" nJ; crossing duration "+threshold.toFixed(9)+" h (strictly longer required).",
 "duration_h output_lower_nJ conventional_upper_nJ residual_lower_nJ"];
 for(let t of [.25,1,2,4,8,24]){let out=3.6*t*Plo,up=finite+3.6*t*Pup;lines.push([t,out,up,out-up].map(x=>x.toFixed(9)).join(" "));}
 // Exhaustive bounded measurement corners, model y_s=(1+g_s)*s*v+common+e_s
 let count=0,maxOver=0;
 for(let u of [-V*1e6,0,10,V*1e6,300])for(let off of [-50,0,50])for(let gp of [-.01,.01])for(let gm of [-.01,.01])for(let ep of [-3,3])for(let em of [-3,3])for(let r of [9900,10100]){
  let yp=(1+gp)*u+off+ep,ym=-(1+gm)*u+off+em,lo=lower(yp,ym,3,.01,10100,0),trueP=u*u/r;maxOver=Math.max(maxOver,lo-trueP);ck(lo<=trueP+1e-12,"reversal lower bound");count++;}
 // Joint resource caps: every feasible root allocation satisfies bound; attain the bound explicitly.
 let alloc=0,highest=0;
 for(let i=0;i<=22;i++)for(let j=0;j<=10;j++)if(i+j<=25){let p=c[0]+c[1]+i/100+j/100+c[4];ck(p<=Pup+1e-12,"shared cap");highest=Math.max(highest,p);alloc++;}
 ck(Math.abs(highest-Pup)<1e-12,"tight cap");
 // Two same-polarity independent EMFs in same resistive device: isolated max power not additive.
 let cases=0;
 for(let r of [100,10000,1e6])for(let e1 of [-1,0,1,2].map(x=>x*V))for(let e2 of [-1,0,1,2].map(x=>x*V)){
  let i=(e1+e2)/(2*r),p=i*i*r,src=(e1+e2)*i;ck(Math.abs(src-2*p)<1e-21,"Kirchhoff power");ck(p<=(Math.abs(e1)+Math.abs(e2))**2/(4*r)+1e-21,"combined amplitude");cases++;
 }
 let e=Math.sqrt(4*R*.35e-12),i=e/R;lines.push("EMF counterexample: standalone each .35 pW, sum .70 pW, combined matched "+(i*i*R*1e12).toFixed(9)+" pW, total source work "+(2*e*i*1e12).toFixed(9)+" pW.");
 // Classical matched equal-temperature resistors exchange equal noise powers kTB, no net.
 for(let B of [1,1e3,1e6,1e9]){let p=k*300*B;lines.push("Johnson matched bandwidth "+B+" Hz: each direction "+(p*1e12).toExponential(8)+" pW; gross terminal V^2/R "+(2*p*1e12).toExponential(8)+" pW; net 0.");}
 ck(budget([.2,.18,Infinity,.1,.05],.25)===Infinity,"missing source fail closed");ck(lower(2,2,3,.01,10100,0)===0,"offset only");
 // joint coverage union bound example, no independence assumed.
 lines.push("10 bounds at individual failure probability .005 -> joint coverage at least "+(1-10*.005).toFixed(3)+", only if individual bounds justified.");
 lines.push("PASS "+count+" measurement corner controls, "+alloc+" resource allocations, "+cases+" circuit power balances; max lower-bound overshoot "+maxOver.toExponential(3)+" pW; missing-source and offset-only controls.");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
