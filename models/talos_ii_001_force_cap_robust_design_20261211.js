function experiment(){
const start=Date.now();
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d===0n)throw Error("zero denominator");if(d<0n){n=-n;d=-d}const z=gcd(n,d);return [n/z,d/z]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,q(-b[0],b[1])),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],min=(a,b)=>cmp(a,b)<0n?a:b,max=(a,b)=>cmp(a,b)>0n?a:b;
const zero=q(0),one=q(1),two=q(2),sq=a=>mul(a,a),num=a=>Number(a[0])/Number(a[1]),fmt=a=>({fraction:a.join("/"),decimal:num(a)}),tol=q(1,10000000);
function parse(v){if(typeof v!=="string"||!/^[-]?\d+(\/[1-9]\d*)?$/.test(v))throw Error("require exact rational string");return q(...v.split("/"))}
function sqrtLower(a){if(cmp(a,zero)<0n)throw Error("sqrt");const s=10n**12n,n=a[0]*s*s/a[1];let lo=0n,hi=n+1n;while(hi-lo>1n){const m=(hi+lo)/2n;if(m*m<=n)lo=m;else hi=m}return q(lo,s)}
function prepare(config,policy){
if(!["internal","external"].includes(policy.plane))throw Error("plane");
const aux=parse(policy.aux_W),l=parse(config.R_min_ohm),h=parse(config.R_max_ohm);
if(cmp(aux,zero)<0n||cmp(l,zero)<=0n||cmp(h,l)<0n||!config.states.length)throw Error("invalid config");
const ids=new Set();
return config.states.map(z=>{
if(!z.id||ids.has(z.id))throw Error("state id");ids.add(z.id);
const [b,c,g,S0,F2]=["b_Ns_m","c_ohm","g2_N2_A2","total_W","Fmax2_N2"].map(k=>parse(z[k]));
if([b,c,S0,F2].some(v=>cmp(v,zero)<=0n)||cmp(g,zero)<0n)throw Error("nonphysical input");
const S=policy.plane==="external"?sub(S0,aux):S0, debit=policy.plane==="internal"?aux:zero;
if(cmp(S,zero)<=0n)return {id:z.id,impossible:"nonpositive mechanical budget"};
const delta=sub(F2,mul(S,b));let low=l;
if(cmp(delta,zero)<0n||(cmp(delta,zero)===0n&&cmp(g,zero)>0n))return {id:z.id,impossible:"force cap"};
if(cmp(g,zero)>0n)low=max(l,sub(div(mul(S,g),delta),c));
if(cmp(low,h)>0n)return {id:z.id,impossible:"load bounds"};
return {id:z.id,b,c,g,S,S0,F2,aux,debit,low,high:h,plane:policy.plane};
});
}
function evaluate(z,R){
const a=add(z.c,R),d=add(mul(z.b,a),z.g),den=mul(a,d);
const gross=div(mul(mul(z.S,z.g),R),den),coil=div(mul(mul(z.S,z.g),z.c),den),damping=div(mul(mul(z.S,z.b),a),d),F2=div(mul(z.S,d),a),out=sub(gross,z.debit);
const mechanical=add(add(gross,coil),damping);
if(cmp(mechanical,z.S)!==0n||cmp(F2,z.F2)>0n||cmp(R,z.low)<0n||cmp(R,z.high)>0n||cmp(add(add(add(out,coil),damping),z.aux),z.S0)!==0n)throw Error("exact ledger or feasibility");
return {out,gross,coil,damping,F2,eff:div(out,z.S0)};
}
function upper(z,l,h){
const peak2=div(mul(z.c,add(mul(z.b,z.c),z.g)),z.b);
if(cmp(sq(h),peak2)<=0n)return evaluate(z,h).out;
if(cmp(sq(l),peak2)>=0n)return evaluate(z,l).out;
// P/S = g2/[bR+2bc+g2+c(bc+g2)/R]; AM-GM lower denominator.
const root=sqrtLower(mul(z.b,mul(z.c,add(mul(z.b,z.c),z.g))));
return sub(div(mul(z.S,z.g),add(add(mul(two,mul(z.b,z.c)),z.g),mul(two,root))),z.debit);
}
let nodes=0,checks=0;
function solve(states){
if(states.some(z=>z.impossible))return {status:"INFEASIBLE",reason:states.filter(z=>z.impossible).map(z=>[z.id,z.impossible])};
const l=states.map(z=>z.low).reduce(max),h=states.map(z=>z.high).reduce(min);
if(cmp(l,h)>0n)return {status:"INFEASIBLE",reason:"empty common domain"};
const val=R=>{checks+=states.length;return states.map(z=>evaluate(z,R).out).reduce(min)};
const ub=(a,b)=>states.map(z=>upper(z,a,b)).reduce(min);
let R=l,best=val(l);
function sample(x){const v=val(x);if(cmp(v,best)>0n){best=v;R=x}}
sample(h);sample(div(add(l,h),two));
let work=[[l,h]],discarded=best,count=0;
while(work.length){
const [a,b]=work.pop(),bound=ub(a,b);nodes++;count++;
if(count>100000)throw Error("node limit");
if(cmp(bound,add(best,tol))<=0n){discarded=max(discarded,bound);continue}
const m=div(add(a,b),two);sample(m);
if(cmp(m,a)===0n||cmp(m,b)===0n)throw Error("stagnation");
work.push([a,m],[m,b]);
}
const high=max(best,discarded);
if(cmp(sub(high,best),tol)>0n)throw Error("certificate gap");
return {status:"PASS",R,best,high,domain:[l,h],nodes:count};
}
function show(s){return s.status!=="PASS"?s:{status:s.status,R_ohm:fmt(s.R),lower_W:fmt(s.best),upper_W:fmt(s.high),gap_W:fmt(sub(s.high,s.best)),domain_ohm:s.domain.map(fmt),nodes:s.nodes}}
const state=(id,b,c,g,total,Fmax)=>({id,b_Ns_m:b,c_ohm:c,g2_N2_A2:g,total_W:total,Fmax2_N2:Fmax});
const fixture={R_min_ohm:"1/10",R_max_ohm:"20",states:[state("A","1","1","3","1","2"),state("B","1","4","8","1","3/2")]};
const ref={plane:"internal",aux_W:"0"};
const fixedStates=prepare(fixture,ref),fixed=solve(fixedStates);
if(fixed.status!=="PASS"||cmp(fixed.R,q(12))!==0n||cmp(fixed.best,q(9,52))!==0n)throw Error("analytic cap optimum");
const cases=[];
for(const plane of ["internal","external"]){
const policy={plane,aux_W:"1/50"},ss=prepare(fixture,policy),sol=ss.map(z=>solve([z]));
if(sol.some(z=>z.status!=="PASS"))throw Error("adaptive infeasible");
const lo=sol.map(z=>z.best).reduce(min),hi=sol.map(z=>z.high).reduce(min);
const base=fixedStates.map(z=>evaluate(z,fixed.R).out);
const pairLo=sol.map((s,i)=>sub(s.best,base[i])).reduce(min),pairHi=sol.map((s,i)=>sub(s.high,base[i])).reduce(min);
cases.push({policy,states:ss.map((z,i)=>({id:z.id,...show(sol[i]),force2_N2:fmt(evaluate(z,sol[i].R).F2),efficiency:fmt(evaluate(z,sol[i].R).eff)})),worst_service_W:[fmt(lo),fmt(hi)],difference_of_optimal_minima_W:[fmt(sub(lo,fixed.high)),fmt(sub(hi,fixed.best))],paired_lower_at_fixed_witness_W:[fmt(pairLo),fmt(pairHi)]});
}
if(!(cases[0].difference_of_optimal_minima_W[0].decimal>0&&cases[0].paired_lower_at_fixed_witness_W[1].decimal<0))throw Error("paired regression");
const uncapped={...fixture,states:fixture.states.map(s=>({...s,Fmax2_N2:"100"}))};
const unc=solve(prepare(uncapped,ref));
const impossible=solve(prepare({...fixture,states:[{...fixture.states[0],Fmax2_N2:"1"}]},ref));
const zeroCase=solve(prepare({...fixture,states:[{...fixture.states[0],g2_N2_A2:"0",Fmax2_N2:"1"}]},ref));
const known=solve(prepare({...fixture,states:[state("X","1","1","3","1","100"),state("Y","1","9","27","1","100")]},ref));
if(impossible.status!=="INFEASIBLE"||cmp(zeroCase.best,zero)!==0n||cmp(known.best,q(9,35))>0n||cmp(known.high,q(9,35))<0n||cmp(unc.best,fixed.high)<=0n)throw Error("controls");
let invalid=false;try{prepare({...fixture,states:[fixture.states[0],fixture.states[0]]},ref)}catch(e){invalid=true}if(!invalid)throw Error("duplicate id accepted");
return {status:"PASS",runtime_ms:Date.now()-start,environment:"ECMAScript isolate, exact BigInt rational arithmetic",tolerance_W:fmt(tol),fixture,fixed:show(fixed),adaptive:cases,controls:{no_force_cap:show(unc),infeasible_force:impossible,zero_coupling:show(zeroCase),known_maxwell_interval_endpoints:show(known),duplicate_id_rejected:invalid},nodes,exact_witness_checks:checks};
}
console.log(JSON.stringify(experiment(),null,2));
