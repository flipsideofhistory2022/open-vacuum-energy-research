// Reproduce node models/theo_iv_008_activation_measurement_gate_20261211.js
function run(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const plus=52/2401,minus=28/2401,delta=plus-minus,rate=plus+minus,q=plus/rate,alpha=.01,beta=.1;
 function tails(n,p){let a=Array(n+1).fill(0);let mode=Math.floor((n+1)*p);a[mode]=1;for(let k=mode;k>0;k--)a[k-1]=a[k]*k/(n-k+1)*(1-p)/p;for(let k=mode;k<n;k++)a[k+1]=a[k]*(n-k)/(k+1)*p/(1-p);let z=a.reduce((s,x)=>s+x,0),t=Array(n+2).fill(0);for(let k=n;k>=0;k--)t[k]=t[k+1]+a[k]/z;return t;}
 let ideal=null;for(let m=1;m<=1000;m++){let h=tails(m,.5),a=tails(m,q),cut=h.findIndex(x=>x<=alpha);if(a[cut]>=1-beta){ideal={m,cut,size:h[cut],power:a[cut],meanPairs:m/rate};break;}}
 check(ideal!==null&&ideal.size<=alpha&&ideal.power>=1-beta,"exact test");
 let robust=[0,.0005,.001,.002,.0024,.0025].map(eps=>{let gap=delta-4*eps;if(gap<=0)return {eps,gap,N:null};let N=Math.ceil(2*(Math.sqrt(Math.log(1/alpha))+Math.sqrt(Math.log(1/beta)))**2/gap**2),threshold=2*eps+Math.sqrt(2*Math.log(1/alpha)/N);check(delta-2*eps-threshold>=Math.sqrt(2*Math.log(1/beta)/N)-1e-14,"power");return {eps,gap,N,threshold};});
 let f=5e9,E=6.62607015e-34*f,work=delta*E,prepared=2*E,aligned=2*(1-Math.sqrt(.5))*E;
 return {status:"PASS",plus,minus,delta,rate,q,alpha,beta,ideal,robust,illustrative:{f,E,work,prepared,aligned,workAt1MHz:work*1e6,preparedAt1MHz:prepared*1e6,workFractionOfPreparation:work/prepared,ratioToAligned:work/aligned},battery:{mean:delta,entropy:-[plus,minus,1-rate].reduce((s,p)=>s+p*Math.log(p),0),deltaF_atKT_E_01:delta+.1*[plus,minus,1-rate].reduce((s,p)=>s+p*Math.log(p),0)}};
}
console.log(JSON.stringify(run(),null,2));
