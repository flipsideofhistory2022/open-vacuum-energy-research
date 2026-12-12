function experiment(d){
const begin=Date.now(),H=d.source_W;let checks=0,maxres=0;const ck=(p,m)=>{checks++;if(!p)throw Error(m)},eq=(a,b)=>{maxres=Math.max(maxres,Math.abs(a-b));ck(Math.abs(a-b)<1e-8,"identity")};
function solve(v){
const {e,t,s,aMax}=v,k=4*e/(1+e)**2,xs=(1+e)/2,c=s*aMax*aMax/(1-k*xs),h=x=>k*x*(1-x)/(1-k*x);
const xl=(1-t/c)/k,x=Math.max(.5,Math.min(xs,xl)),a=Math.min(aMax,Math.sqrt(t*(1-k*xs)/(s*(1-k*x)))),f=Math.min(1,c*(1-k*x)/t),P=H*t*f*h(x);
const bypass=(1-f)*H,transformerLoss=f*H*(1-t),membraneLoss=f*H*t-P;
eq(H,P+bypass+transformerLoss+membraneLoss);
ck(a<=aMax+1e-12&&f>=0&&f<=1&&P>=0&&P<=H*t*e+1e-9,"bounds");
eq(f,s*a*a*(1-k*x)/(t*(1-k*xs)));
eq(P,H*Math.min(t*h(x),c*k*x*(1-x)));
let grid=0;for(let j=0;j<=10000;j++){const y=j/10000;grid=Math.max(grid,H*Math.min(t*h(y),c*k*y*(1-y)))}
ck(P>=grid-1e-8,"analytic global optimum");
return {x,pressure_ratio:a,source_fraction:f,gross_W:P,net_at_1W_aux_W:P-1,bypass_W:bypass,transformer_loss_W:transformerLoss,membrane_loss_W:membraneLoss,ordinary_recovery_on_bypass_not_credited:true,grid_max_W:grid,grid_gap_W:P-grid,meets_gross:P>=d.target,all_flow_owner_gross_W:v.gross_W??null,increment_vs_full_flow_W:v.gross_W==null?null:P-v.gross_W};
}
const cases={main:solve(d.main),low:solve(d.low),tight:solve(d.tight)};
eq(cases.main.gross_W,d.main.gross_W);eq(cases.low.gross_W,d.low.gross_W);ck(cases.tight.gross_W>d.tight.gross_W,"bypass benefit");
const v=d.tight,k=v.k,xs=(1+v.e)/2;const hhalf=k*.25/(1-k*.5);
const minPressure=Math.sqrt(d.target*(1-k*xs)/(H*v.s*k*.25));
ck(H*v.t*hhalf>d.target,"area bound reachable at half load");
const at=solve({...v,aMax:minPressure,gross_W:null});eq(at.gross_W,d.target);
const down=solve({...v,aMax:minPressure*(1-1e-6),gross_W:null});ck(down.gross_W<d.target,"strict pressure boundary");
const small=solve({...v,aMax:1,gross_W:null});ck(small.source_fraction<1&&small.gross_W>0,"nonzero partial throughput");
return {status:"PASS",environment:"ECMAScript isolate",runtime_ms:Date.now()-begin,checks,grid_evaluations:6*10001,max_energy_or_identity_residual_W_or_dimensionless:maxres,cases,inverse:{min_pressure_ratio_for_100W_ideal:minPressure,minimum_membrane_pressure_bar:minPressure*d.source.p/1e5,boundary:at,below_boundary:down},partial_control:small,physical_status:"HOLD: no measured joint source/transport/transformer or bypass service data"};
}
const fs=require('fs');console.log(JSON.stringify(experiment(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
