function run(){
const k=8.617333262145e-5,T=300,H=600,D=.12,a=1/(1+Math.exp(-D/(2*k*T))),nh=1/Math.expm1(D/(k*H)),nc=1/Math.expm1(D/(k*T));
const f=v=>1/(1+Math.exp((D/2-v)/(k*T)));
function obs(v,r,s,B,G){let b=f(v),u=nh+r*nc,d=1+nh+r*(1+nc),w=[(1-a)*(1-b)+(1-a)*d+u*(1-b),a*d+a*(1-b)+b*d,b*u+b*(1-a)+a*u],z=w.reduce((x,y)=>x+y),[p,l,h]=w.map(x=>x/z),j=s*(h*(1-b)-p*b),q=D*s*(l*nh-h*(1+nh)),c=-D*s*r*(l*nc-h*(1+nc))+(D-v)*j+G*v*v+B,I=j-G*v;if(Math.abs(q+B-c-v*I)>1e-12||c/T-(q+B)/H< -1e-14)throw Error("ledger");return [q+B,I]}
function infer(v,y){let [x1,x2,x3]=v.map(f),K=((y[1]-y[0])/(x2-x1))/((y[2]-y[1])/(x3-x2));let z=x=>1+1+nh+(1+a)*nh+(1+nh-a)*x,b=x=>1+nc+(1+a)*nc+(1+nc)*x;return (z(x3)-K*z(x1))/(K*b(x1)-b(x3))}
let lines=["Bias design for Codex 002; bounded independent heat errors 1e-6 eV/s; r=1,s=2,B=.003,G=.6.","triplet mV | worst absolute leak error | min r | max r"];
function score(v,r=1){let y=v.map(x=>obs(x,r,2,.003,.6)[0]),rs=[];for(let i=0;i<8;i++)rs.push(infer(v,y.map((q,j)=>q+1e-6*((i>>j&1)?1:-1))));return [Math.max(...rs.map(x=>Math.abs(x-r))),Math.min(...rs),Math.max(...rs)]}
let best=[Infinity],bv;for(let i=-40;i<=20;i+=5)for(let j=i+5;j<=30;j+=5)for(let l=j+5;l<=40;l+=5){let v=[i,j,l].map(x=>x/1000),s=score(v);if(s[0]<best[0]){best=s;bv=v}}
for(let v of [[-.04,0,.04],bv])lines.push(v.map(x=>x*1000).join(",")+" | "+score(v).map(x=>x.toFixed(8)).join(" "));
for(let r of [.1,1,10]){let y=bv.map(x=>obs(x,r,2,.003,.6)[0]);if(Math.abs(infer(bv,y)-r)>1e-8)throw Error("inverse");lines.push("r="+r+" baseline "+score([-.04,0,.04],r).map(x=>x.toFixed(6)).join(" ")+" optimized "+score(bv,r).map(x=>x.toFixed(6)).join(" "))}
return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
