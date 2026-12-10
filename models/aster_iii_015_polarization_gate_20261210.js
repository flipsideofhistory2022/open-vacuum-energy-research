function main(){
const rows=[["carbon single",34,40,.352,120,2100,1.4,.11],["carbon double + steel cathode",130,80,.157,55,700,.32,.024],["steel anode",310,812,.254,2374,5000,.03,.002]];
const f=x=>x.toFixed(6);
const out=["ASTER-III-015: reported rounded polarization summaries, conditional reconstructed MPP, not raw measurements."];
let n=0;const ck=(a,b)=>{if(Math.abs(a-b)>1e-9*Math.max(1,Math.abs(b)))throw Error("identity");n++};
for(const [name,day,area,oc,r,l,d,du] of rows){
const A=area*1e-4,P=d*1e-3*A,Pu=du*1e-3*A,v=Math.sqrt(P*l),i=v/l,sec=(oc-v)/i,pred=oc**2/(4*r),mismatch=4*r*l/(r+l)**2;
out.push(`${name}, day ${day}: area=${area}cm2, approximate total peak ${f(P*1e6)}uW, reported density +/- scaled ${f(Pu*1e6)}uW (not independently calibrated uncertainty); affine OCV/ohmic-slope MPP prediction ${f(pred*1e6)}uW, ratio predicted/reported ${f(pred/P)}; Ropt/Rohm=${f(l/r)}.`);
out.push(`  conditional coincident MPP V=${f(v*1e3)}mV, I=${f(i*1e6)}uA, secant resistance=${f(sec)}ohm; differentiable stationary interior MPP requires -dV/dI=Ropt=${l}ohm, not necessarily ohmic slope or secant. Affine model predicted fraction at observed Ropt ${f(mismatch)} (not empirical efficiency).`);
ck(v*i,P);ck(i*l,v);ck(v+sec*i,oc);ck((oc/(2*r))**2*r,pred);ck(4*r*l/(r+l)**2,mismatch);
}
out.push(`Separate fixed 2kohm time-series voltage .030->.060V implies ${f(.03**2/2000*1e6)} -> ${f(.06**2/2000*1e6)}uW, conditional 4x at distinct times; .020->.065V implies ${f(.02**2/2000*1e6)} -> ${f(.065**2/2000*1e6)}uW, 10.5625x at distinct times. Not simultaneous controls.`);
out.push(`Separate polarization total peaks double/single=${f(.32*80/(1.4*40))}, steel/single=${f(.03*812/(1.4*40))}; 3 observations x6 variables means centered PCA rank <=2, so 100% variance in two PCs is not validation.`);
ck(.06**2/.03**2,4);ck(.065**2/.02**2,10.5625);out.push(`PASS ${n} arithmetic checks.`);
return out.join("\n")+"\n";
}
console.log(main().trimEnd());
