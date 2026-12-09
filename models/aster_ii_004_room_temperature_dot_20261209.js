function main(){
const k=1.380649e-23,hbar=1.054571817e-34,e=1.602176634e-19,T=300,Th=350,t=Th/T,kt=k*T,rate=.01*kt/hbar,scale=rate*kt*1e12, f=x=>1/(1+Math.exp(x)),ck=(x,s)=>{if(!x)throw Error(s)},fmt=x=>x.toFixed(9);
function calc(u,v,l,t){let a=f((-u+v)/2),b=f((-u-v)/2),F=(1-l)*a+l*b,H=f(-u/(2*t)),j=(F-H)/4,q=u*j,J=(1-2*l)*j-l*(1-l)*(b-a),p=v*J;return {p,q,J,j,A:(2-F-H)/4,B:(F+H)/4}}
function opt(u,l,t){let a=0,b=u*(1-1/t);for(let i=0;i<75;i++){let x=(2*a+b)/3,y=(a+2*b)/3;if(calc(u,x,l,t).p<calc(u,y,l,t).p)a=x;else b=y}let v=(a+b)/2;return {...calc(u,v,l,t),v,u}}
function optU(l){let a=.001,b=25;for(let i=0;i<75;i++){let x=(2*a+b)/3,y=(a+2*b)/3;if(opt(x,l,t).p<opt(y,l,t).p)a=x;else b=y}return opt((a+b)/2,l,t)}
let o=["ASTER-II-004: room-temperature symmetric four-state screen, hypothetical design.",`Tc=${T} K Th=${Th} K rate=${rate.toExponential(9)} per s; hbar*rate/kBTc=.01; kBTc meV=${fmt(kt/e*1000)}; power scale pW=${fmt(scale)}`,"wrong fraction | U meV | V mV | power pW | hot heat pW | eta | Gpar pW/K for 50% electronic eta"];
for(let l of [0,.01,.05,.1,.2])for(let u of [2,10,70,100].map(x=>x*e/1000/kt).concat([optU(l).u])){let z=opt(u,l,t);o.push([l,u*kt/e*1000,z.v*kt/e*1000,z.p*scale,z.q*scale,z.p/z.q,z.q*scale/(Th-T)].map(fmt).join(" "))}
let z=optU(.1);o.push(`10% leakage optimum with 20 pW/K bypass: eta=${fmt(z.p*scale/(z.q*scale+20*(Th-T)))}; power unchanged at fixed baths.`);o.push(`10% leakage 2 meV interaction: idealized high-rate scale ratio vs best ${fmt(opt(2*e/1000/kt,.1,t).p/z.p)}`);
let seed=7431,r=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};for(let i=0;i<10000;i++){let u=.01+20*r(),l=.5*r(),t=.5+2*r(),v=6*r()-3,z=calc(u,v,l,t),a=f((-u+v)/2),b=f((-u-v)/2),F=(1-l)*a+l*b,H=f(-u/(2*t));ck(Math.abs(F*z.A-(1-F)*z.B-z.j)<1e-12&&Math.abs(H*z.A-(1-H)*z.B+z.j)<1e-12,"stationarity");ck(Math.abs(2*z.A+2*z.B-1)<1e-12&&z.A>=0&&z.B>=0,"prob");ck(z.q*(1-1/t)-z.p>=-1e-12,"entropy");let eq=calc(u,0,l,1);ck(Math.abs(eq.J)+Math.abs(eq.q)<1e-12,"eq")}
for(let l of [0,.01,.05,.1,.2]){let z=optU(l);for(let i=1;i<=1000;i++)ck(opt(i*.025,l,t).p<=z.p+1e-12,"grid max")}
o.push("PASS 10000 stationary/entropy/equilibrium checks and 5000 sampled interaction comparisons.");return o.join("\n")+"\n"
}
console.log(main().trimEnd());
