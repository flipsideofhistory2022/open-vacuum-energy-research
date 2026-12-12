function calculate(){
 const E=.0283,V=.01383,I=.0009,r=3,P=12.44e-6;
 const ri=(E-V)/I,rs=V/I-r,rt=ri+rs;
 const useful=x=>E**2*x/(rt+x)**2;
 const total=x=>E**2*(rs+x)/(rt+x)**2;
 const maxUseful=E**2/(4*rt);
 const maxTotal=E**2/(4*ri);
 let checks=0;
 const check=(x)=>{if(!x)throw Error("failed check "+checks);checks++};
 const near=(x,y)=>Math.abs(x-y)<1e-12;
 check(near(E/(rt+r),I));check(near(useful(r),I*I*r));check(near(total(r),V*I));
 check(near(total(r)-useful(r),I*I*rs));check(useful(0)===0);
 check(near(useful(rt),maxUseful));check(useful(rt/2)<maxUseful);check(useful(2*rt)<maxUseful);
 check(near(total(ri-rs),maxTotal));check(ri-rs>0);
 const rounded={Vmin:.013825,Vmax:.013835,Imin:.00085,Imax:.00095,rmin:2.5,rmax:3.5};
 const impliedMin=rounded.Vmin/rounded.Imax,impliedMax=rounded.Vmax/rounded.Imin;
 const fractionMax=rounded.rmax*rounded.Imax/rounded.Vmin;
 check(impliedMin>rounded.rmax);check(fractionMax<.25);
 return {inputs:{E,V,I,r,P},ri,rs,rt,usefulAtReportedLoad_W:useful(r),totalAtReportedLoad_W:total(r),parasiticAtReportedLoad_W:total(r)-useful(r),usefulFraction:useful(r)/total(r),maxUseful_W:maxUseful,optimalUsefulLoad_ohm:rt,maxTotal_W:maxTotal,optimalTotalAdjustableLoad_ohm:ri-rs,maxUsefulFractionOfReported:maxUseful/P,rounded,impliedMin,impliedMax,fractionMax,checks};
}
console.log(JSON.stringify(calculate(),null,2));
