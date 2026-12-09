/* DAEDALUS-002: node models/daedalus_002_snap_gate_20261209.js */
function run(){
const C=12*8.8541878128e-12*.01/28e-6,B=1.5e-6,D=2*B,T=86400,w=2*Math.PI/T,E=D*D/C;
const f=x=>x.toPrecision(8),out=[],log=(...a)=>out.push(a.join(" "));
function pulse(g,l,r){
 const G=g+l,x=G*r/C,y=G*(T/2-r)/C,a=Math.exp(-x),b=Math.exp(-y),z=-Math.expm1(-x)/x,v0=b*z/(1+a*b);
 // dimensionless integral of voltage over ramp; stable series for (1-z)/x
 const k=x<.01? .5-x/6+x*x/24-x**3/120+x**4/720-x**5/5040:(1-z)/x;
 const input=2*E*(k-v0*z);
 return {input,load:input*l/G,leak:input*g/G,v0,x,y};
}
function opt(g,r){let lo=-18,hi=0; for(let i=0;i<150;i++){let a=lo+(hi-lo)/3,b=hi-(hi-lo)/3;if(pulse(g,10**a,r).load<pulse(g,10**b,r).load)lo=a;else hi=b;}let l=10**((lo+hi)/2);return {...pulse(g,l,r),l};}
function sine(g){return T*w*w*B*B/(4*(g+Math.hypot(g,w*C)));}
log("C_F",f(C),"charge_step_C",f(D),"ideal_step_cycle_J",f(E),"ideal_step_W",f(E/T));
for(const R of [Infinity,1e12,1e11,1e10,1e9,1e8,1e7]){
 const g=1/R;
 for(const r of [.1,1,10,100,1000]){
 const p=opt(g,r);log("leak_R",R,"ramp_s",r,"load_R",f(1/p.l),"cycle_uJ",f(p.load*1e6),"mean_nW",f(p.load/T*1e9),"ratio_vs_sine",f(p.load/sine(g)),"input_uJ",f(p.input*1e6));
 }}
let err=0,checks=0;
for(let i=0;i<100;i++){
 const r=10**(-1+(i%13)/3),g=10**(-13+(i%9)/2),l=g*(.1+(i%7)),p=pulse(g,l,r);
 // independent numerical Simpson integration of input over ramp; exact hold dissipation + numerical ramp dissip.
 const N=4096,z=-Math.expm1(-p.x)/p.x;let int=0,heat=0;
 for(let k=0;k<=N;k++){let u=k/N,v=p.v0*Math.exp(-p.x*u)+Math.expm1(-p.x*u)/p.x,weight=(k===0||k===N?1:k%2?4:2);int+=weight*v;heat+=weight*v*v;}
 int/=3*N;heat/=3*N;
 let end=p.v0*Math.exp(-p.x)-z;
 let win=-2*E*int, diss=2*E*(p.x*heat+.5*end*end*(-Math.expm1(-2*p.y)));
 err=Math.max(err,Math.abs(win-p.input)/E,Math.abs(diss-p.input)/E);
 if(p.load>E*(1+1e-10)||p.load<0)throw Error("bound");checks++;
}
log("quadrature_cases",checks,"max_abs_ledger_error_normalized_by_E",f(err));
if(err>1e-5)throw Error("ledger");
const p=opt(1e-10,1);log("example_R10G_1s_sine_uJ",f(sine(1e-10)*1e6),"snap_uJ",f(p.load*1e6),"max_extra_loss_uJ",f((p.load-sine(1e-10))*1e6),"actuator_input_floor_uJ",f(p.input*1e6));
log("daily_two_snap_prior_prototype_storage_nW",f(2*4.5e-6/T*1e9),"daily_1uW_required_snap_mJ",f(1e-6*T/2*1000));
return out.join("\n")+"\n";
}
process.stdout.write(run());
