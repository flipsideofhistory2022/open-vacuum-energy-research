// Geiger et al. 2018 PRL 120, 213201; author arXiv:1803.02456v1
// Figure 2c,d (printed p.2) and 3c (p.3) manually read marker centers and tick anchors
// from 1187x1536 page screenshots. Plot-derived approximate points, never raw data.
// A +/-2 px interval per marker coordinate and tick anchor is an assumed reading sensitivity,
// not authors' statistical error, confidence interval, or instrument uncertainty.
const source="https://arxiv.org/pdf/1803.02456";
const data={
 c:{x:[670,836,20,50],y:[711.5,494.8,0,100],points:[[676.5,530.5],[737,593],[777,614],[809,624],[840,646]]},
 d:{x:[938,1066,0.5,1.5],y:[711.5,494.8,0,100],points:[[916.5,671.5],[932.5,664],[955.5,645],[988.5,615.5],[1011,601],[1039,580],[1072,545]]},
 fig3c:{x:[168,327,0,60],y:[367,525,0.35,0.5],start:[168,508],turn:[224,356]}
};
const read=(px,a)=>a[2]+(px-a[0])*(a[3]-a[2])/(a[1]-a[0]);
const delta=2;
const range=(p,a)=>{const out=[];for(const dp of [-delta,delta])for(const da0 of [-delta,delta])for(const da1 of [-delta,delta])out.push(read(p+dp,[a[0]+da0,a[1]+da1,a[2],a[3]]));return [Math.min(...out),Math.max(...out)];};
const latticeUm=0.532, nominalAmp=(JHz,FHz)=>2*JHz/FHz*latticeUm;
function panel(name){
 const v=data[name], predicted=x=>name==="c"?nominalAmp(1549,x):nominalAmp(1000*x,23);
 const values=v.points.map(([px,py])=>{const x=read(px,v.x),y=read(py,v.y),xBounds=range(px,v.x),yBounds=range(py,v.y),p=predicted(x),
   pBounds=xBounds.map(predicted).sort((a,b)=>a-b),ratioBounds=[yBounds[0]/pBounds[1],yBounds[1]/pBounds[0]];
   return {px,py,x,y,xBounds,yBounds,predictedUm:p,residualUm:y-p,ratio:y/p,ratioBounds,digitizationIntervalsOverlap:ratioBounds[0]<=1&&ratioBounds[1]>=1};});
 return {name,values,rmseUm:Math.sqrt(values.reduce((a,p)=>a+p.residualUm**2,0)/values.length),meanResidualUm:values.reduce((a,p)=>a+p.residualUm,0)/values.length,relativeDeviationRangePct:[100*(Math.min(...values.map(x=>x.ratio))-1),100*(Math.max(...values.map(x=>x.ratio))-1)],overlapCount:values.filter(x=>x.digitizationIntervalsOverlap).length};
}
function run(){
 const c=panel("c"),d=panel("d"),v=data.fig3c;
 const t=read(v.turn[0],v.x),start=read(v.start[1],v.y),turn=read(v.turn[1],v.y);
 // For difference, the ordinate origin cancels; bound pixel separations with independent +/-2 px perturbations.
 const width=(v.start[1]-v.turn[1]),span=v.y[1]-v.y[0],scale=1000*(v.y[3]-v.y[2])/2;
 const halfSwing=scale*width/span,halfSwingBounds=[scale*(width-2*delta)/(span+2*delta),scale*(width+2*delta)/(span-2*delta)];
 const nominal=nominalAmp(1549,23),halfPeriod=1000/(2*23);
 const checks={twoPanels:c.values.length===5&&d.values.length===7,positive:c.values.concat(d.values).every(x=>x.x>0&&x.y>0&&x.predictedUm>0),trends:c.values.every((p,i)=>!i||p.y<c.values[i-1].y)&&d.values.every((p,i)=>!i||p.y>d.values[i-1].y),bounds:c.values.concat(d.values).every(x=>x.ratioBounds[0]<=x.ratio&&x.ratio<=x.ratioBounds[1]),centralAmplitude:halfSwingBounds[0]<=halfSwing&&halfSwing<=halfSwingBounds[1],unitIdentity:Math.abs(nominal*2*Math.PI*23*1e-6-0.010355544)<1e-9};
 if(!Object.values(checks).every(Boolean))throw Error(JSON.stringify(checks));
 return {source,data,assumedPixelReadSensitivity:delta,checks,fig2c:c,fig2d:d,fig3c:{startMm:start,turnMm:turn,turnTimeMs:t,turnTimeBoundsMs:range(v.turn[0],v.x),halfSwingUm:halfSwing,halfSwingBoundsUm:halfSwingBounds,nominalAmpUm:nominal,pointDifferencePct:100*(halfSwing/nominal-1),nominalHalfPeriodMs:halfPeriod,nominalIncluded:halfSwingBounds[0]<=nominal&&nominal<=halfSwingBounds[1]},limitations:"No raw records/error/covariance, fitted amplitude and observed half-swing differ, no pooled statistics, no load or closed source cycle."};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
