// Node.js dependency-free.
function run(){
 const ck=(x,m)=>{if(!x)throw Error(m)},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function solve(A,b){let M=A.map((r,i)=>[...r,b[i]]),n=b.length;for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;[M[i],M[p]]=[M[p],M[i]];let d=M[i][i];ck(Math.abs(d)>1e-14,"pivot");for(let k=i;k<=n;k++)M[i][k]/=d;for(let j=0;j<n;j++)if(j!==i){let f=M[j][i];for(let k=i;k<=n;k++)M[j][k]-=f*M[i][k];}}return M.map(r=>r[n])}
 let lines=["Theo 040 — fixed heat-current vector, SPD collision operator and added positive scattering. Dimensionless synthetic benchmark, not PbTe prediction.","rank-one normalized strength lambda | overlap p | lattice suppression | ZT ratio at lattice fraction .7, unchanged electronic coefficients"];
 for(let l of [.1,1,10,100,10000])for(let p of [.001,.01,.1,.3,.8]){let d=p*l/(1+l);lines.push([l,p,d,1/(1-.7*d)].map(x=>x.toPrecision(9)).join(" "))}
 lines.push("target ZT ratio | lattice fraction | required lattice suppression | min overlap for infinite strength | min mean normalized added scattering");
 for(let R of [1.1,1.25,1.5,2])for(let f of [.3,.5,.7,.9]){let d=(1-1/R)/f;lines.push([R,f,d,d,d<1?d/(1-d):Infinity].map(x=>x.toPrecision(9)).join(" "))}
 let seed=901,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296},vec=n=>Array.from({length:n},()=>2*rand()-1),count=0,maxerr=0;
 for(let j=0;j<2500;j++){let n=5,L=Array.from({length:n},()=>vec(n)),C=L.map((r,i)=>L.map((s,k)=>dot(r,s)+(i===k?.5:0))),b=vec(n),v=vec(n),u=vec(n),y=solve(C,b),k0=dot(b,y),z=solve(C,v),a=10**(-3+6*rand()),l=a*dot(v,z),p=dot(v,y)**2/(k0*dot(v,z));
 let D=C.map((r,i)=>r.map((x,k)=>x+a*v[i]*v[k])),k1=dot(b,solve(D,b)),pred=1-p*l/(1+l);ck(p>=-1e-12&&p<=1+1e-12&&Math.abs(k1/k0-pred)<1e-9,"rank-one");maxerr=Math.max(maxerr,Math.abs(k1/k0-pred));
 let c=10**(-3+6*rand()),E=D.map((r,i)=>r.map((x,k)=>x+c*u[i]*u[k])),k2=dot(b,solve(E,b)),m=(a*dot(v,y)**2+c*dot(u,y)**2)/k0;
 ck(k2/k0>=1/(1+m)-1e-9&&k2<=k1+1e-9&&k1<=k0+1e-9,"Jensen/monotonicity");
 let zn=solve(C,u),g00=dot(v,z),g01=dot(v,zn),g11=dot(u,zn),q0=dot(v,y),q1=dot(u,y),det=g00*g11-g01*g01,proj=(g11*q0*q0-2*g01*q0*q1+g00*q1*q1)/(det*k0);
 ck(proj<=1+1e-9&&k2/k0>=1-proj-1e-9,"subspace bound");
 // dissipative variational ledger for linear response: x^T C x=b^T x.
 let x=solve(E,b);ck(Math.abs(dot(x,E.map(r=>dot(r,x)))-k2)<1e-9&&k2>0,"positive dissipation");
 count++;
 }
 // same normalized eigenvalues but different alignment; negative perturbation also permissible if final SPD.
 let l=100;for(let p of [.01,.8])lines.push(`same lambda=${l}, p=${p}, k_ratio=${1-p*l/(1+l)}`);
 ck(Math.abs(dot([1,0],solve([[.5,0],[0,1]],[1,0]))-2)<1e-12,"weaker scattering raises k");
 lines.push(`PASS ${count} independent direct-solve rank-one/two collision cases; max rank-one discrepancy ${maxerr}; weakening counterexample.`);return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
