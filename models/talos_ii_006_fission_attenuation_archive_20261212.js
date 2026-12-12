function experiment(csv,nb,spectra){
const t=Date.now();let checks=0;const ck=(b,m)=>{checks++;if(!b)throw Error(m)};
const parse=(s,n)=>s.trim().split(/\r?\n/).map(line=>{const a=line.split(",").map(Number);ck(a.length===n&&a.every(Number.isFinite),"schema");return a});
const p=parse(csv,2),v=parse(spectra,8);ck(p.length===6&&p.every(([x,y],i)=>x>=0&&y>0&&y<=1&&(!i||x>p[i-1][0])),"loss points");ck(v.every((a,i)=>!i||Math.abs(a[0]-v[i-1][0]-1)<1e-9),"spectral grid");
ck(nb.includes("percentageloss.csv")&&nb.includes('"Transpose"')&&nb.includes('"pathlength"')&&nb.includes('"ints"'),"export linkage");
const integral=[2214117.682833167,2222663.0309387026,2160787.967771002,2188456.5289167953,2093173.8274035656,2073529.6780054295];
const notebookTokens=["2.214117682833167`*^6","2.2226630309387026`*^6","2.160787967771002`*^6","2.1884565289167953`*^6","2.0931738274035656`*^6","2.0735296780054295`*^6"];
ck(notebookTokens.every(s=>nb.includes(s)),"archived six integral outputs");
const max=Math.max(...integral);
const maxNormalizationError=Math.max(...p.map((a,i)=>Math.abs(a[1]-integral[i]/max)));ck(maxNormalizationError<1e-12,"normalization matches");
function fit(data,log){
const x=data.map(a=>a[0]),y=data.map(a=>log?Math.log(a[1]):a[1]),n=x.length,mean=a=>a.reduce((s,v)=>s+v,0)/a.length,mx=mean(x),my=mean(y);
const slope=x.reduce((s,v,i)=>s+(v-mx)*(y[i]-my),0)/x.reduce((s,v)=>s+(v-mx)**2,0),intercept=my-slope*mx;
return {slope,intercept,rmse:Math.sqrt(mean(x.map((v,i)=>(y[i]-(intercept+slope*v))**2))),relative_loss_per_unit:log?1-Math.exp(slope):-slope};
}
const linear=fit(p,false),log=fit(p,true),loo=p.map((_,i)=>fit(p.filter((_,j)=>j!==i),true).relative_loss_per_unit);
const first=p[0],last=p[p.length-1],dx=last[0]-first[0],ratio=last[1]/first[1],endpointLoss=1-Math.pow(ratio,1/dx),paperMax=.001,paperMinRatio=Math.pow(1-paperMax,dx);
ck(ratio<paperMinRatio&&log.relative_loss_per_unit>paperMax&&loo.every(z=>z>paperMax),"conditional mismatch");
const dup=[];for(let i=1;i<8;i++)for(let j=i+1;j<8;j++){if(v.every(a=>a[i]===a[j]))dup.push([i,j])}
ck(dup.length===1&&dup[0][0]===5&&dup[0][1]===6,"duplicate columns");
const trapezoids=Array.from({length:7},(_,j)=>v.slice(1).reduce((s,a,i)=>s+(a[0]-v[i][0])*(a[j+1]+v[i][j+1])/2,0));
return {status:"PASS",runtime_ms:Date.now()-t,checks,source_points:p.length,notebook_integral_normalization_max_error:maxNormalizationError,linear_fit:linear,log_fit:log,leave_one_out_loss_per_unit_range:[Math.min(...loo),Math.max(...loo)],endpoint:{distance_difference:dx,normalized_ratio:ratio,relative_decline:1-ratio,relative_loss_per_unit:endpointLoss,stated_point_one_percent_per_cm_retention_if_same_units:paperMinRatio,conditional_loss_factor:endpointLoss/paperMax},spectral_export:{rows:v.length,grid_start:v[0][0],grid_end:v.at(-1)[0],columns:8,identical_signal_columns_one_based_excluding_wavelength:dup,integral_diagnostic:trapezoids,warning:"not established mapping to six attenuation integrals; duplicate columns are not independent traces"},physical_status:"HOLD: processed archive and published rate not reconciled; no raw calibrated attenuation estimate"};
}
const fs=require('fs');console.log(JSON.stringify(experiment(...process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8'))),null,2));
