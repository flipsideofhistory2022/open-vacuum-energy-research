function main(){
 const R=8.314462618,T=298.15,F=96485.33212;
 const commercial={r:3.3,a:2*(.92+.99)-2},lab={r:.67,a:2*(.96+.98)-2};
 const v=(a)=>R*T/F*Math.log(.5/.05)*a;
 const p=(a,r)=>v(a)**2/(8*r*1e-4);
 const out=["VULCAN-005: 0.05/0.5 M ideal concentration voltage, 298.15 K; measured membrane inputs, synthetic channel resistance","commercial alpha sum "+commercial.a.toFixed(5)+" | lab alpha sum "+lab.a.toFixed(5),"common extra R (ohm cm2/pair) | commercial gross W/m2 | lab gross W/m2 | ratio | max extra lab R for tie (ohm cm2/pair) | minimum lab uptime relative to commercial (gross-only)"];
 for(const x of [0,5,10,20,50,100]){
 let pc=p(commercial.a,commercial.r+x),pl=p(lab.a,lab.r+x),d=(lab.a/commercial.a)**2*(commercial.r+x)-(lab.r+x);
 out.push([x,pc,pl,pl/pc,d,pc/pl].map(n=>n.toFixed(6)).join(" | "))
 }
 let n=0;for(let i=0;i<10000;i++){let x=i/100,delta=(lab.a/commercial.a)**2*(commercial.r+x)-(lab.r+x);let pc=p(commercial.a,commercial.r+x);if(Math.abs(p(lab.a,lab.r+x+delta)/pc-1)>1e-12||p(lab.a,lab.r+x+delta+1)>=pc)throw Error("check");n++}
 out.push("PASS "+n+" equality and monotonicity checks; not experimental validation.");return out.join("\n")+"\n";
}
console.log(main().trimEnd());
