function run(){
 const pi=Math.PI,w=1000,F=.01,Rw=1,Rl=3,L=.012;
 function calc(a,b,phi,w,F,Rw,Rl,L,N=256){let R=Rw+Rl,s=[0,0,0,0,0], c=b/2;for(let j=0;j<N;j++){let t=2*pi*(j+.5)/N,x=a+b*Math.cos(2*t+phi),xd=-2*b*w*Math.sin(2*t+phi),lt=-F*x*Math.sin(t),lx=F*Math.cos(t);let i=0;for(const [n,amp,p] of [[1,a,0],[1,c,phi],[3,c,phi]]){let X=n*w*L;i+=F*amp*n*w*(R*Math.sin(n*t+p)-X*Math.cos(n*t+p))/(R*R+X*X)}let pr=i*lt*w,pa=-i*lx*xd;s[0]+=pr/N;s[1]+=pa/N;s[2]+=Rl*i*i/N;s[3]+=Rw*i*i/N;s[4]+=(pr-pa+R*i*i)/N}return s}
 function analytic(a,b,p,w,F,Rw,Rl,L){let R=Rw+Rl,X=w*L,c=b/2,den=R*R+X*X,den3=R*R+9*X*X;let i2=F*F*w*w/2*((a*a+c*c+2*a*c*Math.cos(p))/den+9*c*c/den3);let pr=-F*F*w*w/2*((R*(a*a-c*c)+2*a*c*Math.sin(p)*X)/den+3*R*c*c/den3);return [pr,pr+R*i2,Rl*i2,Rw*i2]}
 const fmt=x=>x.map(z=>Number(z.toPrecision(12)));
 let lines=["THEO-III-014C / OVER-ROT-002 supplementary cross-check","Hypothetical units W, order rotor field work out, actuator work in, load dissipation, winding heat, closure residual"];
 for(const [label,a,b,p] of [["static full",1,0,0],["modulated no phase lag",.5,.5,0],["forward torque",.5,.5,-pi/2],["opposite phase",.5,.5,pi/2]])lines.push(label+" "+JSON.stringify(fmt(calc(a,b,p,w,F,Rw,Rl,L))));
 let z=calc(.5,.5,-pi/2,w,F,Rw,Rl,L);lines.push("forward actuator fraction to load="+(z[2]/z[1]).toPrecision(12)+"; shaft output="+z[0].toPrecision(12)+" W; net load after ideal actuator="+(z[2]-z[1]).toPrecision(12)+" W; load minus net external input if shaft work perfectly recycled="+(z[2]-(z[1]-z[0])).toPrecision(12)+" W");
 let seed=98152,rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),max=0,positive=0,maxgrid=0;
 for(let k=0;k<2000;k++){let a=rnd(),b=Math.min(a,1-a)*rnd(),p=2*pi*rnd(),w=100+2000*rnd(),F=.001+.02*rnd(),Rw=.1+5*rnd(),Rl=.1+5*rnd(),L=.0001+.05*rnd();let s=calc(a,b,p,w,F,Rw,Rl,L,128),v=analytic(a,b,p,w,F,Rw,Rl,L),scale=Math.max(1,...s.map(Math.abs),...v.map(Math.abs));for(let j=0;j<4;j++)max=Math.max(max,Math.abs(s[j]-v[j])/scale);max=Math.max(max,Math.abs(s[4])/scale);if(s[0]>0){positive++;if(s[1]+1e-10<s[0]+s[2]+s[3])throw Error("closure")}if(s[2]-(s[1]-s[0])>1e-9)throw Error("net export");}
 if(max>1e-11)throw Error("analytic/ledger residual");
 for(let j=0;j<360;j++){let p=2*pi*j/360,v=analytic(.5,.5,p,w,F,Rw,Rl,L);maxgrid=Math.max(maxgrid,v[0]);}
 lines.push("2000 seeded cases: positive mean rotor torque="+positive+"; max normalized analytic/ledger residual="+max.toExponential(9)+"; no positive net electrical output after net external work; 360 phase sample max rotor mechanical output="+maxgrid.toPrecision(12)+" W (not global optimization)");
 return lines.join("\n")+"\n";
}
console.log(run());
