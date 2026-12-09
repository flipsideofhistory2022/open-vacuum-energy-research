// Node.js; no dependencies.
function run(){
 const ck=(x,m)=>{if(!x)throw Error(m)},kb=1.380649e-23,eps0=8.8541878128e-12,target=1.4e-12;
 function solve(A,b){let n=b.length;for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;[A[i],A[p]]=[A[p],A[i]];[b[i],b[p]]=[b[p],b[i]];ck(Math.abs(A[i][i])>1e-15,"pivot");for(let j=i+1;j<n;j++){let z=A[j][i]/A[i][i];for(let k=i;k<n;k++)A[j][k]-=z*A[i][k];b[j]-=z*b[i]}}for(let i=n-1;i>=0;i--){for(let j=i+1;j<n;j++)b[i]-=A[i][j]*b[j];b[i]/=A[i][i]}return b}
 // Dimensionless unit test: kB=1, mass and capacitance arbitrary positive.
 function covariance(m,k,C,g,G,a,Tm,Te){let M=[[0,1,0],[-k/m,-g/m,a/m],[0,-a/C,-G/C]],D=[0,2*g*Tm/(m*m),2*G*Te/(C*C)],A=[],b=[];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){let row=Array(9).fill(0);for(let l=0;l<3;l++){row[3*l+j]+=M[i][l];row[3*i+l]+=M[j][l]}A.push(row);b.push(i===j?-D[i]:0)}
 let s=solve(A.map(r=>r.slice()),b.slice());for(let i=0;i<9;i++)ck(Math.abs(A[i].reduce((v,x,j)=>v+x*s[j],0)-b[i])<1e-9,"Lyapunov residual");
 let z=s[5],Qe=G*(s[8]-Te/C),Qm=g*(s[4]-Tm/m),den=k*C/(m*G)+g/m+G/C+a*a/(m*G)+a*a/(C*g),pred=a*a*(Tm-Te)/(m*C*den);
 ck(Math.abs(Qe-pred)<1e-10&&Math.abs(Qe+Qm)<1e-10&&Math.abs(Qe+a*z)<1e-10,"heat identity");ck(Qe/Te+Qm/Tm>=-1e-10,"entropy");if(Tm===Te)ck(Math.abs(s[0]-Tm/k)<1e-10&&Math.abs(s[4]-Tm/m)<1e-10&&Math.abs(s[8]-Te/C)<1e-10,"equipartition");return {Qe,gross:G*s[8],back:G*Te/C};
 }
 let n=0;for(let m of [.5,2])for(let k of [.2,1,5])for(let C of [.1,1,5])for(let g of [.2,2])for(let G of [.1,1,10])for(let a of [0,.2,2])for(let [Tm,Te] of [[1,1],[2,1],[1,2]]){covariance(m,k,C,g,G,a,Tm,Te);n++}
 let lines=["Theo 026: reciprocal linear electromechanical transducer. Thermal test units kB=1; physical scenario SI.","Tm Te net_heat_to_resistor gross_dissipation resistor_backflow"];
 for(let [Tm,Te] of [[1,1],[2,1],[1,2]]){let z=covariance(1,1,1,1,1,1,Tm,Te);lines.push([Tm,Te,z.Qe,z.gross,z.back].map(x=>x.toFixed(9)).join(" "))}
 lines.push("Illustrative parallel plate: d=33 nm, relative permittivity 3, effective bias 1 V unless stated, ideal prescribed sinusoidal motion; target 1.4 pW AC only.","area_um2 freq_Hz bias_V C_F matched_R_ohm required_rms_nm x_rms/d small_signal_valid");
 let count=0;
 for(let area of [.02,1,100])for(let f of [1e3,1e6,1e8])for(let V of [.1,1]){let d=33e-9,C=eps0*3*area*1e-12/d,a=V*C/d,w=2*Math.PI*f,R=1/(w*C),x=Math.sqrt(2*C*target/(a*a*w)),r=x/d;let power=G=>G*a*a*w*w*x*x/(G*G+w*w*C*C),opt=power(1/R);ck(Math.abs(opt/target-1)<1e-12,"power inversion");for(let h of [.01,.1,.5,1,2,10,100])ck(power(h/R)<=opt*(1+1e-12),"matched load");lines.push([area,f,V,C,R,x*1e9,r].map(y=>y.toExponential(8)).join(" ")+" "+(Math.SQRT2*r<=.1?"YES":"NO"));count++}
 // In a separate prescribed-motion case, charge-transfer phase yields exact mechanical-to-electrical power.
 for(let w of [.1,1,10])for(let G of [.1,1,10]){let C=1,a=.7,x=.3,Vre=-a*w*w*C*x/(G*G+w*w*C*C),Vim=-a*w*G*x/(G*G+w*w*C*C),P=G*(Vre*Vre+Vim*Vim),Pmech=-a*w*x*Vim;ck(Math.abs(P-Pmech)<1e-12,"reciprocal drive work")}
 lines.push(`PASS ${n} covariance cases, ${count} physical scenarios, ${count*7} load comparisons and 9 mechanical work checks.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
