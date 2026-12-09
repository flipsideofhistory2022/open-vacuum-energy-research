function run(){
 const h=6.62607015e-34,k=1.380649e-23,Th=350,Tc=300,x=1,E=x*k*Tc,gap=1e-7,etaC=1-Tc/Th,out=[];
 const say=s=>out.push(s),check=(b,m)=>{if(!b)throw Error(m)},n=x=>1/Math.expm1(x);
 function ledger(x,eta,a,u,ell=0,d=0){
  const nh=n(x*(1-eta)),jp=(1+a)/2*(nh-n(x*(1-u))),jm=(1-a)/2*(nh-n(x*(1+u))),leak=ell*(nh-n(x)),qh=jp+jm+leak,w=u*(jp-jm)-d*u*u,qc=qh-w;
  const sig=qc-(1-eta)*qh;
  return {qh,w,qc,sig,jp,jm};
 }
 function opt(a,ell,d){let best={w:0,u:0,qh:0};for(let i=0;i<=20000;i++){const u=etaC*i/20000,z=ledger(x,etaC,a,u,ell,d);if(z.w>best.w)best={...z,u};}return best;}
 say(`Th=${Th} K Tc=${Tc} K gap=${gap} m; photon frequency=${E/h} Hz; velocity scale=${2*Math.PI*E/h*gap} m/s`);
 for(const [a,ell,d] of [[1,0,0],[.9,0,0],[.5,0,0],[.1,0,0],[.9,1,0],[.9,0,.5],[.9,1,.5]]){
 const b=opt(a,ell,d);say(`directionality=${a} leak=${ell} drag=${d} u=${b.u.toPrecision(8)} v_m/s=${(b.u*2*Math.PI*E/h*gap).toPrecision(8)} power_over_Egamma=${b.w.toPrecision(8)} efficiency=${(b.w/b.qh).toPrecision(8)} Carnot_fraction=${(b.w/b.qh/etaC).toPrecision(8)}`);
 }
 let seed=15015;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<10000;i++){
 const x=.02+10*rnd(),eta=.001+.8*rnd(),a=2*rnd()-1,u=1.8*rnd()-.9,ell=rnd()*2,d=rnd()*2,z=ledger(x,eta,a,u,ell,d);
 check(z.sig>=-1e-12,"entropy");check(Math.abs(z.qh-z.qc-z.w)<1e-12*Math.max(1,Math.abs(z.qh)),"energy");
 if(z.qh>0&&z.w>0)check(z.w<=eta*z.qh+1e-12,"Carnot");
 const equilibrium=ledger(x,0,a,0,ell,d);check(equilibrium.qh===0&&equilibrium.w===0,"null");
 }
 say("10000 randomized first-law, entropy, Carnot and equilibrium checks passed.");
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
