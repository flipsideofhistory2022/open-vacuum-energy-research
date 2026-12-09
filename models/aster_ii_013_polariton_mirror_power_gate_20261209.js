function main(){
const vt=8.617333262e-5*300,rows=[[60,0,1,.198,.47],[60,20,.878,.190,.492],[60,30,.667,.182,.489],[80,0,.73,.175,.45],[80,20,.50,.170,.47],[80,30,.36,.158,.46]],f=x=>x.toFixed(8),ck=(x,m)=>{if(!x)throw Error(m)};
function recover(j,v,ff,target,n){const j0=j/Math.expm1(v/(n*vt));let lo=j,hi=Math.max(j,target/(ff*v));for(let i=0;i<70;i++){let m=(lo+hi)/2;if(ff*m*n*vt*Math.log1p(m/j0)<target)lo=m;else hi=m}return (lo+hi)/2}
let o=["ASTER-II-013: published 2024 Table 1 rounded Jsc/Voc/FF; conditional restoration models, 300 K.","P3HT nm | Ag nm | P mW/cm2 | ratio to reference | fixed V/FF required J gain | required J gain allowing diode voltage feedback n=1 | n=2 | FF needed at existing J,V"];
for(let [d,m,j,v,ff] of rows){let [_,__,jr,vr,fr]=rows.find(a=>a[0]===d&&a[1]===0),p=jr*vr*fr,pr=j*v*ff; o.push([d,m,pr,pr/p,p/pr-1,recover(j,v,ff,p,1)/j-1,recover(j,v,ff,p,2)/j-1,p/(j*v)].map(f).join(" "))}
let seed=129,r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};for(let i=0;i<10000;i++){let j=.01+20*r(),v=.1+r(),ff=.2+.6*r(),n=1+r(),p=j*v*ff*(1+3*r()),z=recover(j,v,ff,p,n),j0=j/Math.expm1(v/(n*vt));ck(Math.abs(z*ff*n*vt*Math.log1p(z/j0)-p)<1e-10,"root");ck(z>=j&&z<=p/(v*ff)+1e-10,"bracket")}
o.push("PASS 10000 randomized break-even root and bracket checks.");return o.join("\n")+"\n"
}
console.log(main().trimEnd());
