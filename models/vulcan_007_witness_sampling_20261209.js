function main(){
 const a=.05;
 const n=(f,s)=>Math.ceil(Math.log(a)/Math.log1p(-f*s));
 const upper=(N,s)=>Math.min(1,-Math.expm1(Math.log(a)/N)/s);
 const rows=["VULCAN-007 witness sampling planning (iid uniform locations, calibrated sensitivity; NOT actual microscopy)","target defect area fraction | independent samples, sensitivity 1 | sensitivity .8"];
 for(const f of [.1,.05,.01,.001,.0001])rows.push([f,n(f,1),n(f,.8)].join(" | "));
 rows.push("zero detected | number of independent samples | upper 95% fraction s=1 | s=.8");
 for(const N of [10,30,100,300,1000,3000])rows.push([0,N,upper(N,1).toPrecision(8),upper(N,.8).toPrecision(8)].join(" | "));
 let checks=0;for(let i=1;i<=10000;i++){let f=i/10001,s=.8,N=n(f,s);if(N*Math.log1p(-f*s)>Math.log(a)+1e-12||(N-1)*Math.log1p(-f*s)<=Math.log(a)-1e-12)throw Error("minimal count");checks++}
 rows.push("PASS "+checks+" integer minimal-count checks. No physical samples acquired.");return rows.join("\n")+"\n";
}
console.log(main().trimEnd());
