// Node.js dependency-free.
function run(){
 const ck=(x,m)=>{if(!x)throw Error(m)};
 function swap(n,m,R){let a=2*n*R/1000,b=m,d=2*n-m,q=Math.exp(-a),j=q*(-Math.expm1(a-b))/(1+q);return {n,m,j,W:d*j,entropy:(b-a)*j}}
 function best(R,N){let ans={W:0,n:0,m:0,j:0,entropy:0},first=0,count=0;for(let n=1;n<=N;n++)for(let m=Math.floor(2*n*R/1000)+1;m<2*n;m++){if(1000*m<=2*n*R)continue;let v=swap(n,m,R);ck(v.W>0&&v.entropy>=0,"direction");if(!first)first=n;if(v.W>ans.W)ans=v;count++;}return {...ans,first,count}}
 function direct(n,m,R){let q=Math.exp(-2*R/1000),s=Math.exp(-1),j=0;for(let block=0;block<100;block++)for(let i=0;i<n;i++)for(let k=0;k<80;k++){let a=(1-q)*(1-s)*Math.exp(-2*R/1000*(2*block*n+i+n)-k),b=(1-q)*(1-s)*Math.exp(-2*R/1000*(2*block*n+i)-k-m);j+=a-b;}return (2*n-m)*j}
 let lines=["Theo 041: independent stationary geometric field modes, E_h=2 E_c, beta_c E_c=1; beta_h/beta_c=R/1000. Ideal cyclic pair permutations, NOT an autonomous load.", "r | first high-photon order | best n | best m | work/E_c | signed net pair probability | relative entropy | tail bound beyond n=250"];
 let count=0,maxerr=0;
 for(let R of [200,400,500,600,800,900,950,980,990,995,1000]){
  let z=best(R,250),r=R/1000,first=R===1000?0:Math.floor(500/(1000-R))+1;
  ck(z.first===first,"integer threshold");
  let tail=502*Math.exp(-2*r*251);
  if(R<1000){ck(z.W>tail,"tail global max");let d=direct(z.n,z.m,R);let err=Math.abs(d/z.W-1);ck(err<1e-9,"independent sum");maxerr=Math.max(maxerr,err);
  let hot=-2*z.n*z.j,cold=z.m*z.j;ck(Math.abs(hot+cold+z.W)<1e-12*Math.abs(hot)&&Math.abs(r*hot+cold-z.entropy)<1e-12*Math.abs(hot),"energy relative entropy");
  if(R>=500)ck(Math.exp(-2*r)<=Math.exp(-1)+1e-15,"linear mixing cannot lower energy");
  }else ck(z.W===0&&z.count===0,"common temperature");
  lines.push([r,z.first,z.n,z.m,z.W,z.j,z.entropy,tail].map(x=>x.toExponential(10)).join(" "));count+=z.count;
 }
 let n=3,m=5,R=800,N=30,p=[],E0=0,E1=0,S0=0,S1=0,total=0;
 for(let i=0;i<N;i++){p[i]=[];for(let j=0;j<N;j++){let a=Math.exp(-2*R/1000*i-j);p[i][j]=a;total+=a;}}
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){p[i][j]/=total;E0+=p[i][j]*(2*i+j);S0-=p[i][j]*Math.log(p[i][j]);}
 let work=0;for(let i=0;i+n<N;i++)if(Math.floor(i/n)%2===0)for(let j=0;j+m<N;j++){let a=p[i+n][j],b=p[i][j+m];work+=(2*n-m)*(a-b);p[i+n][j]=b;p[i][j+m]=a;}
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){E1+=p[i][j]*(2*i+j);S1-=p[i][j]*Math.log(p[i][j]);}
 ck(Math.abs(E0-E1-work)<1e-13&&Math.abs(S0-S1)<1e-13&&work>0,"finite permutation");
 lines.push(`finite 30x30 swap: work=${work}; energy decrease=${E0-E1}; entropy change=${S1-S0}`);
 lines.push(`PASS ${count} positive integer pairs, 10 direct geometric sums, common-temperature null, finite permutation and signed energy/relative-entropy checks. Max relative sum discrepancy ${maxerr}.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
