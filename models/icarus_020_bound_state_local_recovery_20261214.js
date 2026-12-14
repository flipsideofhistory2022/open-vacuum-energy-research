function calc(){
 let checks=0;function ck(x,m){if(!x)throw Error(m+" "+checks);checks++}
 function params(g){let s=g*g,B=s>2?(s-2)/(s-1):0;if(Math.abs(s-2)<1e-13)B=0;return {g,B,omega:B?s/Math.sqrt(s-1):null,escaped:1-B,local_peak:B*B,local_mean:B*B/2,cloud_at_peak:B-B*B}}
 function spectral(g,t,N=20000){let s=g*g,a=0,n=0;for(let i=0;i<N;i++){let k=Math.PI*(i+.5)/N,x=Math.cos(k),y=Math.sin(k),w=2*s*y*y/(((2-s)**2*x*x+s*s*y*y)*N);n+=w;a+=w*Math.cos(2*x*t)}let p=params(g),bound=p.B?p.B*Math.cos(p.omega*t):0;return {amp:a+bound,continuum:a,mass:n+p.B}}
 function chain(g,T,dt,L=401){let y=new Float64Array(L);y[0]=1;let steps=Math.ceil(T/dt),h=T/steps,c=Math.cos(h/2),s=Math.sin(h/2),c0=Math.cos(g*h/2),s0=Math.sin(g*h/2),C=Math.cos(h),S=Math.sin(h);function rot(i,c,s){let a=y[i],b=y[i+1];y[i]=c*a-s*b;y[i+1]=s*a+c*b}
 for(let l=0;l<steps;l++){rot(0,c0,s0);for(let i=2;i<L-1;i+=2)rot(i,c,s);for(let i=1;i<L-1;i+=2)rot(i,C,S);rot(0,c0,s0);for(let i=2;i<L-1;i+=2)rot(i,c,s)}
 return {amp:y[0],norm:y.reduce((x,v)=>x+v*v,0)}}
 const rows=[.5,1,Math.sqrt(2),1.5,2,3,5,10].map(g=>{let p=params(g);for(let t of [0,1,20,80]){let a=spectral(g,t);ck(Math.abs(a.mass-1)<1e-10,"mass");ck(Math.abs(a.amp)<=1+1e-10,"amp")}return {...p,asymptotic_jitter_005:p.B?p.B*p.B*(1+Math.exp(-2*p.omega*p.omega*.05**2))/2:0}});
 const validation=[];for(let g of [1,Math.sqrt(2),1.5,3,5])for(let t of [20,80]){let a=spectral(g,t),b=chain(g,t,.02),c=chain(g,t,.01);ck(Math.abs(c.norm-1)<1e-9,"norm");ck(Math.abs(c.amp-a.amp)<.003,"chain");ck(Math.abs(b.amp-c.amp)<.009,"refinement");validation.push({g,t,spectral:a.amp,continuum:a.continuum,chain_coarse:b.amp,chain_fine:c.amp,error:c.amp-a.amp})}
 function yieldAt(g,sigma){let p=params(g);return p.B*p.B*(1+Math.exp(-2*p.omega*p.omega*sigma*sigma))/2}
 const jitter=[0,.01,.02,.05,.1,.2,.5].map(sigma=>{let best={g:Math.SQRT2,Y:0};for(let i=1;i<=20000;i++){let g=Math.SQRT2+(10-Math.SQRT2)*i/20000,Y=yieldAt(g,sigma);if(Y>best.Y)best={g,Y};ck(Y<=params(g).local_peak+1e-12,"peak")}return {sigma,...best,same_g_single_memory:(1+Math.exp(-2*best.g*best.g*sigma*sigma))/2}});
 return {model:"lossless semi-infinite uniform chain, boundary emitter, one excitation, common-carrier ledger",rows,validation,jitter,checks}
}
console.log(JSON.stringify(calc(),null,2));
