// node models/theo_iv_016_swac_residual_exergy_20261211.js
function run(){
 const H=301.15,K=4000,ck=(x,m)=>{if(!x)throw Error(m)};
 function bound(h,c,kh,kc,cap){
 if(!(h>=c&&c>0&&kh>0&&kc>0&&cap>=c))throw Error("domain");
 const teq=Math.exp((kh*Math.log(h)+kc*Math.log(c))/(kh+kc));
 const co=Math.min(cap,teq),ho=h*Math.exp(kc/kh*Math.log(c/co));
 const p=kh*(h-ho)-kc*(co-c);
 ck(p>=-1e-8&&ho+1e-9>=co&&Math.abs(kh*Math.log(ho/h)+kc*Math.log(co/c))<1e-8,"ledger");
 return {coldInC:c-273.15,capC:cap-273.15,coldOutC:co-273.15,hotOutC:ho-273.15,workW:Math.max(0,p),coldHeatW:kc*(co-c)};
 }
 const unconstrained=bound(H,279.15,K,K,H),rows=[];
 for(const C of [9,9.5,10])for(const cap of [C,12,15,28]){
 let a=bound(H,C+273.15,K,K,cap+273.15);rows.push({...a,retainedFraction:a.workW/unconstrained.workW});
 }
 let checks=0;
 for(const c of [279.15,282.15,283.15])for(const kh of [2000,4000,8000])for(const kc of [2000,4000,8000]){
 const a=bound(H,c,kh,kc,H);let last=-1;
 for(let i=0;i<=100;i++){const b=bound(H,c,kh,kc,c+(H-c)*i/100);ck(b.workW>=last-1e-8&&b.workW<=a.workW+1e-8,"monotone ceiling");last=b.workW;checks++;}
 if(kh===kc)ck(Math.abs(a.workW-kh*(Math.sqrt(H)-Math.sqrt(c))**2)<1e-8,"equal flow formula");
 }
 return {status:"PASS",warmInC:28,preCoolingColdInC:6,heatCapacityRateEach:K,unconstrained,rows,checks};
}
console.log(JSON.stringify(run(),null,2));
