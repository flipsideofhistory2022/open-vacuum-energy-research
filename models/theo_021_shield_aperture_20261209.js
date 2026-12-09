// Node.js; no dependencies.
function run(){
 const ck=(b,m)=>{if(!b)throw Error(m)},c=299792458,Z=376.730313668,P=1.4e-12,A=.02e-12;
 const lines=["Ambient plane-wave collection scenarios; NOT measured lab fields.","f_Hz gain net_eff Aeff_m2 Aeff/active Smin_W/m2 Erms_min_V/m"];
 let n=0;for(const f of [1e8,1e9,1e10,1e11,1e12,3e14])for(const gain of [1,1.64])for(const eta of [1,.01,1e-4]){let a=gain*(c/f)**2/(4*Math.PI),s=P/(eta*a),E=Math.sqrt(Z*s);ck(Math.abs(eta*a*E*E/Z/P-1)<1e-12,"power inversion");lines.push([f,gain,eta,a,a/A,s,E].map(x=>x.toExponential(7)).join(" "));n++}
 const atten=[[.99,.01,.2],[.01,.99,.2]],eps=[.5,.5]; // dimensionless power suppression, current errors nA
 // Dual: minimize eps dot w subject to w>=0 and w dot atten[:,i]>=1.
 function dual(a,e){let candidates=[];for(let i=0;i<a[0].length;i++){if(a[0][i]>0)candidates.push([1/a[0][i],0]);if(a[1][i]>0)candidates.push([0,1/a[1][i]]);for(let j=i+1;j<a[0].length;j++){let det=a[0][i]*a[1][j]-a[0][j]*a[1][i];if(Math.abs(det)>1e-14)candidates.push([(a[1][j]-a[1][i])/det,(a[0][i]-a[0][j])/det])}}let valid=candidates.filter(w=>w.every(x=>x>=-1e-12)&&a[0].every((x,i)=>x*w[0]+a[1][i]*w[1]>=1-1e-12));return valid.sort((w,z)=>w[0]*e[0]+w[1]*e[1]-z[0]*e[0]-z[1]*e[1])[0]}
 let w=dual(atten,eps),bound=w[0]*eps[0]+w[1]*eps[1];ck(Math.abs(bound-2.5)<1e-12,"dual");
 lines.push(`Same-sign example attenuation rows ${JSON.stringify(atten)}, uncertainty nA ${eps}, dual weights ${w}, bound ${bound} nA`);
 // feasible extremum, plus exhaustive coarse-grid competitors
 let count=0;for(let i=0;i<=50;i++)for(let j=0;j<=50;j++)for(let k=0;k<=50;k++){let x=[i/20,j/20,k/20],d=atten.map(a=>a.reduce((s,z,l)=>s+z*x[l],0));if(d.every((v,l)=>v<=eps[l]+1e-12)){ck(x.reduce((a,b)=>a+b)<=bound+1e-12,"dual certificate");count++}}
 ck(atten.every((a,i)=>Math.abs(a[2]*bound-eps[i])<1e-12),"tight");
 let signed=[-1,-1,5];let delta=atten.map(a=>a.reduce((s,z,i)=>s+z*signed[i],0));ck(delta.every(x=>Math.abs(x)<1e-12),"signed counterexample");
 lines.push(`Signed contributions ${signed} nA, total ${signed.reduce((a,b)=>a+b)} nA, shield changes ${delta}`);
 let blind=[[.99,.01,0],[.01,.99,0]];ck(dual(blind,eps)===undefined,"blind path");
 // Signed calibration example with known absolute bounds and 3 independent shields:
 // General bound |sum x| <= sum |w| eps + sum |1-(A^T w)_j| U_j
 let cases=0;for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++)for(let l=-10;l<=10;l++){let x=[i/10,j/10,l/10],a=atten.map(row=>row.reduce((s,z,k)=>s+z*x[k],0));let ww=[1,1],res=atten[0].map((z,k)=>1-z-atten[1][k]),B=Math.abs(a[0])+Math.abs(a[1])+res.reduce((s,z)=>s+Math.abs(z),0);ck(Math.abs(x.reduce((a,b)=>a+b))<=B+1e-12,"signed residual bound");cases++}
 lines.push(`PASS ${n} plane-wave scenarios, ${count} feasible same-sign grid competitors, ${cases} signed residual checks, tight bound and blind/cancellation controls.`);
 return lines.join("\n")+"\n"
}
console.log(run().trimEnd());
