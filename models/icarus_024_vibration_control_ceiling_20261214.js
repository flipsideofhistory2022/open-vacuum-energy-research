function calc(){
 const pi=Math.PI;let checks=0;function ck(x,m){if(!x)throw Error(m+" "+checks);checks++}
 function solve(l){let a=pi/2;if(l<1){let lo=0,hi=pi/2;for(let i=0;i<80;i++){let m=(lo+hi)/2;if(Math.sin(m)-m*Math.cos(m)<l)lo=m;else hi=m}a=(lo+hi)/2}
 const P=l>=1?1:2/pi*(Math.sin(a)*Math.cos(a)-a*Math.cos(2*a));
 const v=Math.min(l,1),linear=2*v-v*v,upper=4/pi;
 const M=20000;let integral=0,travel=0;
 for(let i=0;i<M;i++){let t=-pi/2+pi*(i+.5)/M,u=l>=1?Math.cos(t):Math.max(0,Math.cos(t)-Math.cos(a));integral+=2*(2*Math.cos(t)*u-u*u)/M;travel+=u*pi/(2*M)}
 ck(Math.abs(P-integral)<1e-7,"quadrature");ck(Math.abs(travel-Math.min(l,1))<1e-8,"travel");ck(P>=linear-1e-12&&P<=upper*linear+1e-12&&P<=1+1e-12,"bound");
 return {lambda:l,alpha:a,normalized_ceiling:P,normalized_linear:linear,gain:P/linear,relative_gain_pct:100*(P/linear-1),quadrature:integral,travel}}
 const rows=[.0001,.001,.01,.05,.1,.2,.3141592653589793,.5,.75,.9,1,2].map(solve);
 const m=1,acc=1,f=5,w=2*pi*f,X=.01,b=.5,F=m*acc,l=2*b*w*X/F,p=solve(l),scale=F*F/(8*b),example={m,acc,f,X,b,F,lambda:l,linear_W:scale*p.normalized_linear,ceiling_W:scale*p.normalized_ceiling,lossless_W:2*F*w*X/pi,extra_over_linear_W:scale*(p.normalized_ceiling-p.normalized_linear),mass_min_101W_lossless:101*pi/(2*acc*w*X)};
 return {model:"harmonic prescribed base, one proof mass, stroke constraint, parasitic viscous loss, arbitrary ideal net work control",rows,example,checks}
}
console.log(JSON.stringify(calc(),null,2));
