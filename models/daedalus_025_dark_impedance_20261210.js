/* DAEDALUS-025: node models/daedalus_025_dark_impedance_20261210.js */
function run(){
const out=[],log=(...x)=>out.push(x.join(" ")),f=x=>x.toPrecision(9),h=1,k=.1,lb=.1,ld=.05,A=h+lb,B=k+ld;
function direct(x){return h*k/(x*x+(A+k)**2/4);}
function pair(x,g){return h*k*g*g/((A*B/4+g*g-x*x)**2+x*x*(A+B)**2/4);}
function integ(fun,b,N=2048){let s=0;for(let i=0;i<=N;i++){let t=Math.PI/2*i/N,v=i===N?0:fun(b*Math.tan(t));s+=(i===0||i===N?1:i%2?4:2)*v;}return b*s/(6*N);}
function white(g){let K=4*g*g/(A+B);return h*k*K/(A*B+K*(A+B));}
const gp=Math.sqrt(A*B)/2;
log("hot_rate",h,"receiver_rate",k,"bright_internal_loss",lb,"dark_internal_loss",ld,"peak_match_g",f(gp),"direct_peak",f(direct(0)),"pair_peak_at_match",f(pair(0,gp)),"white_direct",f(h*k/(A+k)),"white_pair_supremum",f(h*k/(A+B)));
for(let b of [.01,.05,.1,.25,.5,1,3,10]){
let d=h*k*b/((A+k)*(b+(A+k)/2)),best={val:-1};
for(let i=0;i<=600;i++){let g=.005*Math.exp(Math.log(600)*i/600),val=integ(x=>pair(x,g),b);if(val>best.val)best={g,val};}
let fine=integ(x=>pair(x,best.g),b,8192),di=integ(direct,b,8192);
log("filter_HWHM_over_hot_rate",b,"direct_integral",f(d),"direct_check_error",f(Math.abs(d-di)),"best_g",f(best.g),"pair_integral",f(fine),"ratio",f(fine/d),"grid_error",f(Math.abs(best.val-fine)),"peak_matched_ratio",f(integ(x=>pair(x,gp),b,8192)/d));
}
let seed=22,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),max=0;for(let i=0;i<10000;i++){let a=.01+3*rand(),b=.01+3*rand(),l=.001+rand(),m=.001+rand(),g=3*rand(),x=4*(rand()-.5),A=a+l,B=b+m,p=a*b*g*g/((A*B/4+g*g-x*x)**2+x*x*(A+B)**2/4),K=4*g*g/(A+B),j=a*b*K/(A*B+K*(A+B));if(p>1+1e-12||j>a*b/(A+b)+1e-12)throw Error("passivity");max=Math.max(max,p);}
log("random_passivity_and_white_bound_checks",10000,"max_transmission",f(max));return out.join("\n")+"\n";
}
process.stdout.write(run());
