// Node.js, dependency-free.
function run(){
 const ck=(x,m)=>{if(!x)throw Error(m)};
 // Broad manually chosen reading brackets from Fig 4a; not experimental confidence intervals.
 const a={d:33,I:[70,85],U:[60,85]},b={d:79,I:[40,50],U:[145,185]};
 const lines=["Theo 030: Fig 4a visual brackets, NOT raw data or calibrated uncertainty. Current nA, |Voc| uV, conductance mS, power pW."];
 for(const z of [a,b]){
 const G=[z.I[0]/z.U[1],z.I[1]/z.U[0]],P=[z.I[0]*z.U[0]/4000,z.I[1]*z.U[1]/4000];lines.push(JSON.stringify({...z,G,P}));
 }
 const gap=b.U[0]-a.U[1],e=gap/2;ck(gap>0,"disjoint");
 lines.push(`Minimum additional symmetric voltage allowance to admit common emf: ${e} uV (each sample, independently varying).`);
 // Use central graphical estimates; signed convention I=G V + J with J>0 and Voc=-U.
 const x=[{I:77,U:73},{I:45,U:167}].map(z=>({...z,G:z.I/z.U}));
 const E=(x[0].I-x[1].I)/(x[0].G-x[1].G),J=x[0].I-E*x[0].G;
 for(const z of x)ck(Math.abs(z.I-E*z.G-J)<1e-10,"mixed offset");
 lines.push(`Illustrative two-point affine fit: E=${E.toFixed(8)} uV, J=${J.toFixed(8)} nA; not an inferred physical source.`);
 // Broad bracket implied slopes and mixed intercept; exact extrema over rectangle corners because G=I/U.
 let minE=Infinity,maxE=-Infinity,minJ=Infinity,maxJ=-Infinity,n=0;
 for(const i of a.I)for(const u of a.U)for(const j of b.I)for(const v of b.U){let g=i/u,h=j/v,ee=(i-j)/(g-h),jj=i-g*ee;ck(g>h&&ee>0&&jj>0,"corner sign");minE=Math.min(minE,ee);maxE=Math.max(maxE,ee);minJ=Math.min(minJ,jj);maxJ=Math.max(maxJ,jj);n++}
 // Monotonicity analytic: E=(I1-I2)/(I1/U1-I2/U2) and J=I1 I2(1/U1-1/U2)/(I1/U1-I2/U2).
 let count=0;for(let i=0;i<=20;i++)for(let j=0;j<=20;j++)for(let k=0;k<=20;k++)for(let l=0;l<=20;l++){let I=a.I[0]+(a.I[1]-a.I[0])*i/20,U=a.U[0]+(a.U[1]-a.U[0])*j/20,K=b.I[0]+(b.I[1]-b.I[0])*k/20,V=b.U[0]+(b.U[1]-b.U[0])*l/20,g=I/U,h=K/V,ee=(I-K)/(g-h),jj=I-g*ee;ck(ee>=minE-1e-9&&ee<=maxE+1e-9&&jj>=minJ-1e-9&&jj<=maxJ+1e-9,"box bounds");count++}
 lines.push(`Graphical-box mixed-fit ranges E=[${minE},${maxE}] uV, J=[${minJ},${maxJ}] nA.`);
 lines.push(`PASS ${n} corners, ${count} interior grid points, two central fit identities; common-emf interval test.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
