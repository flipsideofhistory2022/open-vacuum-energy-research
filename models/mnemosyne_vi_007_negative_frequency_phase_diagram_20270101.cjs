// Rousseaux et al. NJP 10:053015 (2008); DOI 10.1088/1367-2630/10/5/053015.
// Source author PDF arXiv:0711.4767v3, Fig.7 on PDF index 9.
// Manual approximate plot read-offs; no raw run records or author uncertainty.
// Fig.7 x axis (T s): px 388→853 = 0→3; y axis (Umax m/s): 630→234 = 0→1.2.
// Open circles (no negative reported), and the separately annotated negative b run.
// Avoid overlapping red/square points; not an exhaustive classification of all runs.
const source="https://arxiv.org/pdf/0711.4767";
const axes={x:[388,853,0,3],y:[630,234,0,1.2]};
const open=[[481,532],[481,561],[481,581],[481,607],[512,532],[512,561],[512,581],[512,607],[543,532],[543,607],[667,491],[698,491],[698,512],[698,532],[775,491],[775,532],[775,581]];
const b=[775,321];
const pxSensitivity=2;
const read=(p,a)=>a[2]+(p-a[0])*(a[3]-a[2])/(a[1]-a[0]);
function bounds(p,a){const z=[];for(const dp of [-2,2])for(const da of [-2,2])for(const db of [-2,2])z.push(read(p+dp,[a[0]+da,a[1]+db,a[2],a[3]]));return [Math.min(...z),Math.max(...z)];}
const g=9.81,rho=1000,sigma=.0728,k0=Math.sqrt(rho*g/sigma),c0=(4*g*sigma/rho)**.25;
const H=q=>Math.sqrt((q+q*q*q)/2);
const Hp=q=>(1+3*q*q)/(4*H(q));
function gate(T){const w=2*Math.PI/(T*c0*k0),balance=q=>q*(q*q-1)/(4*H(q));let lo=1,hi=2;while(balance(hi)<w)hi*=2;for(let i=0;i<100;i++){const mid=(hi+lo)/2;if(balance(mid)<w)lo=mid;else hi=mid;}const q=(hi+lo)/2;return {U:c0*Hp(q),q,frequencyHz:1/T,rootResidual:balance(q)-w};}
function point(p,observed){const T=read(p[0],axes.x),U=read(p[1],axes.y),Tb=bounds(p[0],axes.x),Ub=bounds(p[1],axes.y),r=gate(T),Gb=[gate(Tb[1]).U,gate(Tb[0]).U],margin=U-r.U;
 const range=[Ub[0]-Gb[1],Ub[1]-Gb[0]];
 return {px:p,T_s:T,Umax_mps:U,observedNegative:observed,TreadBounds_s:Tb,UreadBounds_mps:Ub,nominalGate:r,gateReadBounds_mps:Gb,margin_mps:margin,marginReadBounds_mps:range,class:range[0]>0?"ABOVE":range[1]<0?"BELOW":"AMBIGUOUS"};}
function run(){const rows=open.map(p=>point(p,false)),caseA=rows.find(x=>x.px[0]===698&&x.px[1]===512),caseB=point(b,true);
 const counts={above:rows.filter(x=>x.class==="ABOVE").length,below:rows.filter(x=>x.class==="BELOW").length,ambiguous:rows.filter(x=>x.class==="AMBIGUOUS").length};
 const checks={count:rows.length===17&&new Set(open.map(x=>x.join(","))).size===17,gateResidual:rows.concat(caseB).every(x=>Math.abs(x.nominalGate.rootResidual)<1e-12),critical:rows.concat(caseB).every(x=>x.nominalGate.U>c0&&x.nominalGate.q>1),bounds:rows.concat(caseB).every(x=>x.marginReadBounds_mps[0]<=x.margin_mps&&x.margin_mps<=x.marginReadBounds_mps[1]),partition:Object.values(counts).reduce((a,b)=>a+b,0)===rows.length,matchedExamples:caseA.class==="ABOVE"&&caseB.class==="ABOVE"};
 if(!Object.values(checks).every(Boolean))throw Error(JSON.stringify(checks));
 return {source,axes,pxSensitivity,constants:{g,rho,sigma,k0,c0},checks,counts,caseA,caseB,rows,limitations:"No local contemporaneous surface flow at reflected wave, calibrated sigma, raw spectra, uncertainty, intrinsic E or output/load measurement. Umax is a no-wave reference maximum, not actual local uniform flow. Above-gate does not predict scattering or observed modes; below-gate classification is conditional, not proof of absence. Read-only +/-2 px sensitivity is not statistical uncertainty."};}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
