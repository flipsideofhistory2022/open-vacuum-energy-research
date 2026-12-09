function run(){
 const lines=[],say=x=>lines.push(x),M=2,n=6;
 function interval(a,b,ma,mb){return [(a-b-M*(ma+mb))/n,(a-b+M*(ma+mb))/n]}
 for(let k=2;k<=6;k++){const z=interval(k*1.5,0,n-k,n-k);say(`valid_each=${k}/${n} observed_survivor_difference_pW=1.5 bounded_all_site_contrast_pW=[${z[0].toFixed(6)},${z[1].toFixed(6)}]`)}
 const y=[1.5,1.5,0,0,-1.5,-1.5],a=[0,1],d=[4,5];say(`sharp_zero_effect_selection_example full_means=${y.reduce((s,x)=>s+x,0)/6} each, observed_difference=${a.reduce((s,i)=>s+y[i],0)/2-d.reduce((s,i)=>s+y[i],0)/2} pW, equal_yield=2/6`);
 const perm=(a)=>a.length?a.flatMap((v,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[v,...p])):[[]];
 const p=perm([3,2,1,0]),s1=p.map(v=>v[0]-(v[1]+v[2]+v[3])/3),s2=p.map(v=>v[0]-v[3]);say(`24 chip-label permutations, max A-vs-rest tie count=${s1.filter(x=>x===Math.max(...s1)).length}, min_p=${s1.filter(x=>x===Math.max(...s1)).length/24}; max A-vs-D tie count=${s2.filter(x=>x===Math.max(...s2)).length}, min_p=${s2.filter(x=>x===Math.max(...s2)).length/24}`);
 let seed=2121;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<10000;i++){let a=0,b=0,fa=0,fb=0,ma=0,mb=0;for(let j=0;j<n;j++){let x=M*(2*rand()-1),y=M*(2*rand()-1);fa+=x;fb+=y;if(rand()<.5)ma++;else a+=x;if(rand()<.5)mb++;else b+=y;}let z=interval(a,b,ma,mb),v=(fa-fb)/n;if(v<z[0]-1e-12||v>z[1]+1e-12)throw Error("bound");}
 say("10000 random bounded missing-outcome checks passed; all 24 chip permutations enumerated.");
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
