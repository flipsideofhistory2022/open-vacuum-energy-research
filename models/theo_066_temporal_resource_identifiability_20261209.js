function run(log){
 function db(k){const a=Array(2*k+1).fill(0),s=[];function f(t,p){if(t>k){if(k%p===0)for(let j=1;j<=p;j++)s.push(a[j]);return;}a[t]=a[t-p];f(t+1,p);for(let j=a[t-p]+1;j<2;j++){a[t]=j;f(t+1,t)}}f(1,1);return s}
 function dist(s,m){const d=new Map();for(let i=0;i<s.length;i++){let w="";for(let j=0;j<m;j++)w+=s[(i+j)%s.length];d.set(w,(d.get(w)||0)+1)}return d}
 const H=(d,n)=>Array.from(d.values()).reduce((h,x)=>h-x/n*Math.log2(x/n),0);
 const hb=p=>p===0||p===1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p);
 const k=8,s=db(k);
 log(`Order ${k}: period ${s.length}; exact word counts over all uniformly random phases`);
 for(const m of [1,2,4,8,9,12,16,32,64]){const d=dist(s,m),h=H(d,s.length);log(`m=${m} H=${h.toFixed(8)} bits, free-energy deficit per physical bit ${(1-h/m).toFixed(8)} kBTln2`)}
 let tests=0;for(let k=1;k<=12;k++){const s=db(k);for(let m=1;m<=2*k+2;m++){const d=dist(s,m),h=H(d,s.length);if(d.size!==2**Math.min(k,m)||Math.abs(h-Math.min(k,m))>1e-8||Array.from(d.values()).some(x=>x!==2**Math.max(0,k-m)))throw Error("pattern check");tests++}}
 for(const p of [0,.01,.1,.25,.5]){let h=hb(p);log(`flip probability ${p}: entropy rate ${h.toFixed(9)}, asymptotic free-energy fraction ${(1-h).toFixed(9)}; 64-symbol lower bound ${(Math.max(0,1-h-k/64)).toFixed(9)}`)}
 const w=db(4),p=.1;
 for(let m=1;m<=10;m++){const d=dist(w,m),P=Array(2**m).fill(0);for(const [a,c] of d){const x=parseInt(a,2);for(let b=0;b<P.length;b++){let y=x^b,n=0;while(y){n+=y&1;y>>=1}P[b]+=c/w.length*p**n*(1-p)**(m-n)}}let h=P.reduce((s,q)=>s-(q>0?q*Math.log2(q):0),0);if(Math.abs(P.reduce((a,b)=>a+b,0)-1)>1e-10||h<m*hb(p)-1e-10||h>Math.min(m,4+m*hb(p))+1e-10||m<=4&&Math.abs(h-m)>1e-10)throw Error("noise");log(`noisy order4 m=${m} exact entropy ${h.toFixed(9)} bits`);tests++}
 const bit=1.380649e-23*300*Math.LN2;
 log(`At 300 K, ideal 1e9 physical symbols/s ceiling ${bit*1e9*1e12} pW; flip .1 ceiling ${bit*1e9*(1-hb(.1))*1e12} pW. No transduction costs included.`);
 log(`PASS ${tests} exhaustive block-distribution and exact noisy-entropy checks`);
}
run(console.log);
