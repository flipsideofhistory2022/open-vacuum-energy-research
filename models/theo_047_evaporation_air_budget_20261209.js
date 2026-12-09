function run(log){
const R=8.314462618,T=299.15,M=.01801528,p=101325,ps=3360,u=2.8,P=1.02,eta=.5,device=.00171/P,g=9.80665;
const x=y=>y/(1-y),F=(x,ys)=>x*Math.log(ys)-x*Math.log(x)+(1+x)*Math.log1p(x);
function calc(h,ratio,drop){
const ys=ps/p,yi=h*ys,xi=x(yi),xs=x(ys),nd=p*(1-yi)*u*ratio/(R*T);
const b=R*T*Math.log(1/h)/M, cap=nd*R*T*(F(xs,ys)-F(xi,ys));
const fan=drop*u*ratio/eta;
return {b,water:3600*P/b,cap,fan,net:P-fan,dp:eta*P/(u*ratio),satwater:3600*nd*(xs-xi)*M};
}
log(`Gong reported P=1.71 mW, P/A=1.02 W/m2; inferred area ${device.toFixed(8)} m2`);
log("RH | reversible J/kg | min kg/m2/h | ideal air exergy W/m2 at flow/collector area=.01 | max humidification kg/m2/h");
for(const h of [.2,.4,.6,.8,.9,.95,.99]){const v=calc(h,.01,10);log([h,v.b.toFixed(2),v.water.toFixed(6),v.cap.toFixed(6),v.satwater.toFixed(6)].join(" "))}
log("RH=.4, fan efficiency=.5, pressure rise=10 Pa: area ratio | fan W/m2 | best net W/m2 at fixed gross | break-even Pa");
for(const a of [.001,.005,.01,.02,.1,1]){const v=calc(.4,a,10);log([a,v.fan.toFixed(6),v.net.toFixed(6),v.dp.toFixed(6)].join(" "))}
for(const eff of [1,.1,.01]){const v=calc(.4,.01,10);log(`water at assumed chemical-exergy conversion ${eff}: ${(v.water/eff).toFixed(6)} kg/m2/h; maximum lift at ideal pump ${(v.b*eff/g).toFixed(2)} m if no other load`)}
const v=calc(.4,1,10);log(`Minimum flow area ratio if all finite-stream exergy converted: ${(P/v.cap).toFixed(8)}; max ratio at 10 Pa for positive fixed-output net: ${(eta*P/(10*u)).toFixed(8)}`);
let seed=47;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let k=0;k<1000;k++){const h=.01+.98*rand(),a=.001+rand(),d=100*rand(),v=calc(h,a,d),ys=ps/p,xi=x(h*ys),xs=x(ys),dx=(xs-xi)/1000;let sum=0;for(let j=0;j<1000;j++){let z=xi+(j+.5)*dx;sum+=Math.log(ys/(z/(1+z)))*dx;}
const exact=F(xs,ys)-F(xi,ys);if(Math.abs(sum-exact)>1e-5*exact||v.cap<0||v.cap>v.satwater/3600*v.b*(1+1e-10)||Math.abs(v.net+v.fan-P)>1e-12)throw Error("check");}
log("PASS 1000 finite-stream quadrature, inlet exergy upper bound and fan ledger checks");
}
run(console.log);
