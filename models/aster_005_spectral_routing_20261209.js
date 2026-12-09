// ASTER-005: Node.js, no dependencies.
function main(){
 const kb=8.617333262145e-5,h=4.135667696e-15,e=1.602176634e-19,Tc=300,lo=.02,hi=.10;
 const check=(a,m)=>{if(!a)throw Error(m)};
 const n=(E,T,v=0)=>1/Math.expm1((E-v)/(kb*T));
 const perms=[[0,1,2],[1,0,2],[2,1,0],[0,2,1],[2,0,1],[1,2,0]];
 function prepare(Th,N){
  const step=(hi-lo)/N/h;
  const rows=Array.from({length:N},(_,i)=>{const E=lo+(hi-lo)*(i+.5)/N;return [E,n(E,Th),n(E,Tc)]});
  return {Th,rows,step,B:rows.reduce((s,row)=>s+row[2]*(1+row[2])*step/(kb*Tc),0)};
 }
 function calc(z,v1,v2,mode,d,verify=false){
  let P=0,Q=0,S=0,J=[0,0,0],heat=[0,0,0],counts=[0,0,0,0,0,0],gross=0;
  for(const [E,H] of z.rows){
   const a=n(E,Tc,v1),b=n(E,Tc,v2),u=v1*(H-a),v=v2*(H-b),f=u+v2*(a-b);
   let ix=0,p=0;
   if(mode==="broad"){ix=1;p=u;}
   else{
    if(u>p){ix=1;p=u;}if(v>p){ix=2;p=v;}
    if(mode==="cascade"&&f>p){ix=4;p=f;}
   }
   P+=p*z.step;counts[ix]++;
   if(verify){
    const ns=[H,a,b],vs=[0,v1,v2],Ts=[z.Th,Tc,Tc];
    const all=perms.map(src=>v1*(ns[src[1]]-a)+v2*(ns[src[2]]-b));
    if(mode==="cascade")check(Math.abs(p-Math.max(...all))<1e-12,"all permutations");
    if(mode==="recip")check(Math.abs(p-Math.max(...all.slice(0,4)))<1e-12,"reciprocal envelope");
    for(let j=0;j<3;j++){let flux=(ns[perms[ix][j]]-ns[j])*z.step;J[j]+=flux;heat[j]+=(E-vs[j])*flux;S+=(E-vs[j])*flux/Ts[j];}
    gross+=(H+a+b)*z.step;
   }
  }
  const sh=d*z.B*v2*v2;P-=sh;
  if(verify){heat[2]+=sh;S+=sh/Tc;Q=-heat[0];let scale=gross*hi;
   check(Math.abs(J.reduce((a,b)=>a+b))<=1e-11*gross,"photon");
   check(Math.abs(heat.reduce((a,b)=>a+b)+P)<=1e-11*scale,"energy");
   check(S>=-1e-11*scale/Tc,"entropy");
   check(P<=Q*(1-Tc/z.Th)+1e-11*scale,"Carnot");
  }
  return {P,Q,counts};
 }
 function opt(z,mode,d){
  const cap=Math.min(lo*.999,hi*(1-Tc/z.Th));let best={P:-Infinity,v1:0,v2:0},s=cap/36;
  for(let i=0;i<=36;i++)for(let j=0;j<=(mode==="broad"?0:i);j++){let v1=i*s,v2=j*s,p=calc(z,v1,v2,mode,d);if(p.P>best.P)best={...p,v1,v2};}
  // Independently optimize v2=0 boundary: second receiver inactive.
  let left=0,right=cap;
  for(let i=0;i<55;i++){const a=(2*left+right)/3,b=(left+2*right)/3;if(calc(z,a,0,mode,d).P<calc(z,b,0,mode,d).P)left=a;else right=b;}
  const v0=(left+right)/2,p0=calc(z,v0,0,mode,d);if(p0.P>best.P)best={...p0,v1:v0,v2:0};
  for(let l=0;l<5;l++){let a=best.v1,b=best.v2;s/=5;for(let i=-5;i<=5;i++)for(let j=(mode==="broad"?0:-5);j<=(mode==="broad"?0:5);j++){let v1=a+i*s,v2=b+j*s;if(v2<0||v1<v2||v1>cap)continue;let p=calc(z,v1,v2,mode,d);if(p.P>best.P)best={...p,v1,v2};}}
  return {...calc(z,best.v1,best.v2,mode,d,true),v1:best.v1,v2:best.v2};
 }
 const lines=["Band 20-100 meV; Tc=300 K; equal hot mode budget; common full-band second-receiver shunt d.","Th d broad_pW reciprocal_selective_pW directional_selective_pW directional_gain_pct vs_recip; v1/v2_mV (directional); Qhot_pW (directional)"];
 const scale=e*1e12,fmt=x=>x.toFixed(6);
 for(const Th of [301,310,350,400]){
  let z=prepare(Th,800),zz=prepare(Th,1600),b=opt(z,"broad",0);
  for(const d of [0,.5,1,3]){
   let r=opt(z,"recip",d),c=opt(z,"cascade",d);
   let rr=calc(zz,r.v1,r.v2,"recip",d,true),cc=calc(zz,c.v1,c.v2,"cascade",d,true),bb=calc(zz,b.v1,b.v2,"broad",0,true);
   check(Math.abs(cc.P-c.P)/cc.P<2e-5&&Math.abs(rr.P-r.P)/rr.P<2e-5,"quadrature");
   check(cc.P>=rr.P*(1-1e-5)&&rr.P>=bb.P*(1-1e-7),"optimized nesting including inactive receiver");
   lines.push([Th,d,bb.P*scale,rr.P*scale,cc.P*scale,100*(cc.P/rr.P-1),c.v1*1000,c.v2*1000,cc.Q*scale].map(fmt).join(" "));
  }
 }
 let count=0;
 for(const Th of [300,301,310,350,400]){let z=prepare(Th,100);
  for(const a of [0,.001,.005,.01,.015])for(const f of [0,.5,1])for(const d of [0,.5,3])for(const mode of ["recip","cascade"]){calc(z,a,a*f,mode,d,true);count++;}
 }
 let eq=calc(prepare(300,800),0,0,"cascade",0,true);check(eq.P===0&&eq.Q===0,"equilibrium");
 lines.push(`PASS ${count} sweep cases; 16 optimized comparisons; all permutation, energy, photon, entropy, Carnot, quadrature, equilibrium checks.`);
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
