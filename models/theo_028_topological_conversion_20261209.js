// Node.js; no dependencies.
function run(){
 const pi=Math.PI,ck=(x,m)=>{if(!x)throw Error(m)};
 function d(m,x,y){return [Math.sin(x),Math.sin(y),m-Math.cos(x)-Math.cos(y)]}
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm=a=>Math.hypot(...a),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 function chern(m,N){let sum=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++){let x=2*pi*(i+.5)/N,y=2*pi*(j+.5)/N,z=d(m,x,y);sum+=dot(z,cross([Math.cos(x),0,Math.sin(x)],[0,Math.cos(y),Math.sin(y)]))/(2*norm(z)**3)}return sum*2*pi/N**2}
 function sim(m,w,sgn,N,dt,pol=1){let w2=sgn*Math.SQRT2*w,T=4*pi/w,n=Math.ceil(T/dt);dt=T/n;let W1=0,W2=0,DE=0,ex=0,maxres=0;
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){let x=2*pi*(i+.5)/N,y=2*pi*(j+.5)/N;let a=d(m,x,y),r=norm(a),s=a.map(z=>-pol*z/r),Ei=dot(a,s),u=0,v=0;
 for(let k=0;k<n;k++){let X=x+w*dt/2,Y=y+w2*dt/2,b=d(m,X,Y),B=norm(b),nx=b[0]/B,ny=b[1]/B,nz=b[2]/B;let sx=s[0],sy=s[1],sz=s[2],c=Math.cos(2*B*dt),si=Math.sin(2*B*dt),g=(nx*sx+ny*sy+nz*sz)*(1-c);u+=(b[0]-a[0])*sx+(Math.cos(x)-Math.cos(X))*sz;v+=(b[1]-a[1])*sy+(Math.cos(y)-Math.cos(Y))*sz;
 s=[c*sx+si*(ny*sz-nz*sy)+g*nx,c*sy+si*(nz*sx-nx*sz)+g*ny,c*sz+si*(nx*sy-ny*sx)+g*nz];
 let xx=x+w*dt,yy=y+w2*dt,e=d(m,xx,yy);u+=(e[0]-b[0])*s[0]+(Math.cos(X)-Math.cos(xx))*s[2];v+=(e[1]-b[1])*s[1]+(Math.cos(Y)-Math.cos(yy))*s[2];a=e;x=xx;y=yy;
 }
 let delta=dot(a,s)-Ei;maxres=Math.max(maxres,Math.abs(delta-u-v));ck(Math.abs(norm(s)-Math.abs(pol))<1e-8,"purity");W1+=u;W2+=v;DE+=delta;ex+=(1+dot(a,s)/norm(a))/2;
 }ck(maxres<1e-8,"first law");let sc=N*N*T;return {p1:W1/sc,p2:W2/sc,du:DE/sc,ex:ex/N**2,maxres}}
 let lines=["H=d.sigma, hbar=energy scale=1; positive power enters spin; phase ensemble, finite duration two cycles of drive 1."],checks=0;
 for(let m of [-3,-1,1,1.9,3]){let a=chern(m,96),b=chern(m,192),expected=Math.abs(m)>2?0:-Math.sign(m);ck(Math.abs(b-expected)<1e-6&&Math.abs(a-b)<.0001,"chern");lines.push(`C ${m} ${a} ${b}`)}
 for(let m of [1,1.9,3])for(let w of [.04,.08,.16]){let a=sim(m,w,1,8,.08),b=sim(m,w,1,12,.04),q=w*w*Math.SQRT2/(2*pi);ck(Math.abs(a.p1-b.p1)/q<.01&&Math.abs(a.p2-b.p2)/q<.02,"paired grid");ck(b.du>=-1e-8,"ensemble ground baseline");if(m===1)ck(Math.abs(b.p1/q-1)<.01&&Math.abs(b.p2/q+1)<.02,"topological plateau");if(m===1.9)ck(b.p1>0&&b.p2>0,"near gap both supply");if(m===3)ck(Math.abs(b.p1/q)<.01&&Math.abs(b.p2/q)<.01,"trivial");lines.push(JSON.stringify({m,w,coarse:a.p1/q,fine:b.p1/q,p2:b.p2/q,du:b.du/q,ex:b.ex,err:Math.abs(a.p1-b.p1)/q,ledger:b.maxres}));checks++}
 const g=sim(1,.08,1,8,.08),mix=sim(1,.08,1,8,.08,.5),zero=sim(1,.08,1,8,.08,0),reverse=sim(1,.08,-1,12,.04),single=sim(1,.08,0,8,.08),q=.08**2*Math.SQRT2/(2*pi);
 for(let key of ["p1","p2","du"]){ck(Math.abs(mix[key]-.5*g[key])<1e-12,"mixture linearity");ck(zero[key]===0,"maximally mixed")}
 ck(reverse.p1/q<-.98&&reverse.p2/q>.98,"reverse direction");ck(single.p2===0,"one drive absent");
 lines.push("controls "+JSON.stringify({mix,zero,reverse,single}));
 lines.push(`PASS ${checks} paired dynamics configurations, 5 paired Chern integrations, 4 additional drive/state controls; purity and first-law residual checks per trajectory.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
