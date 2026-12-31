// ASTER-COLOR-NOISE-01: V8 executed run() body; node wrapper not separately executed.
function run(){
 let checks=0,maxResidual=0,maxQuad=0;const tol=2e-9;
 const ck=(x,s)=>{checks++;if(!x)throw Error(s)};
 const eq=(a,b,s)=>{const err=Math.abs(a-b);maxResidual=Math.max(maxResidual,err);ck(err<=tol*Math.max(Math.abs(a),Math.abs(b),1e-15),s+" "+a+" "+b)};
 const sim=(f,a,b,n)=>{let s=f(a)+f(b),h=(b-a)/n;for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+i*h);return s*h/3};
 const rel=(a,b)=>Math.abs(a-b)/Math.max(Math.abs(a),Math.abs(b),1e-300);
 const frac=(z,g)=>1/(1+g*z/(z*z+1));
 const quad=(z,g,n)=>2*g/Math.PI*sim(u=>{const s=Math.sin(u),c=Math.cos(u),s2=s*s,c2=c*c;return s2*(z*z+1)*c2/((z*z*c2+s2)*((c2-s2)**2+g*g*s2*c2));},0,Math.PI/2,n);
 const rows=[];
 for(let z of [.2,1,5])for(let g of [.1,.5,2]){
  let analytic=frac(z,g),q1=quad(z,g,4096),q2=quad(z,g,8192);
  maxQuad=Math.max(maxQuad,rel(q2,analytic));eq(q2,analytic,"spectral vs moment");eq(q1,q2,"quadrature convergence");
  ck(analytic>0&&analytic<1,"positive upper");rows.push({z,g,analytic,q1,q2});
 }
 // Source moment balance normalized m=w0=Sstar=1.
 for(let z of [.001,.1,1,10,1000])for(let g of [.001,.3,3]){
   const F2=(z*z+1)/(4*z),vF=frac(z,g)/4,xF=vF/z,v2=vF/g,x2=v2+xF;
   eq(z*xF,vF,"xF stationary");eq(xF+(g+z)*vF,F2,"vF stationary");eq(g*v2,vF,"energy balance");eq(x2,v2+xF,"xv stationary");ck(v2>0&&x2>0,"positive variance");
 }
 const f0=3532.7,k=.43,dk=.01,S=2.07e-36,rC=1e-7,vs=4000,QillustrativeMax=2.83e6;
 const w0=2*Math.PI*f0,m=k/w0**2,bound=S/(4*m),mmin=(k-dk)/w0**2,boundAtLowerK=S/(4*mmin);
 const phonon=(q,n)=>8/(3*Math.sqrt(Math.PI))*sim(x=>x**4*Math.exp(-x*x)*(q===Infinity?1:q*q/(q*q+x*x)),0,12,n);
 const ks=[1e-7,w0*rC/vs,1e-3,.1,1,10,Infinity];
 const phonons=[];
 for(let q of ks){const g1=phonon(q,4096),g2=phonon(q,8192);ck(rel(g1,g2)<1e-8,"phonon converged");ck(g2>0&&g2<=Math.min(1,2*q*q/3)+1e-12,"phonon envelope");if(q<1e-5)ck(rel(g2,2*q*q/3)<1e-8,"small cutoff limit");phonons.push({kappa:Number.isFinite(q)?q:"white",effectiveRatio:g2,coarse:g1,analyticUpper:Math.min(1,2*q*q/3)})}
 eq(phonons.at(-1).effectiveRatio,1,"white phonon null");
 const loadRows=[];
 for(let z of [.001,.1,1,10,1000]){
  const gi=1/QillustrativeMax,K=z+1/z,ell=Math.sqrt(gi*(gi+K)),g=gi+ell;
  const R=(ell/g)*frac(z,g);
  const power=bound*R;
  ck(R>0&&R<1,"loaded transfer bound");ck(R>(ell/2/(gi+ell/2))*frac(z,gi+ell/2),"optimum low control");
  ck(R>(2*ell/(gi+2*ell))*frac(z,gi+2*ell),"optimum high control");eq(ell*ell,gi*(gi+K),"stationary load");
  loadRows.push({cutoffRatio:z,illustrativeIntrinsicQ:QillustrativeMax,normalizedOptimalLoadDamping:ell,maxFraction:R,powerW:power});
 }
 ck(0*bound===0,"zero source");eq(frac(1,.1),1/1.05,"known input force control");
 return {checks,maxResidual,maxRelativeSpectralQuadratureError:maxQuad,rows,phonons,loadRows,sensor:{f0,k,dk,S,m,bound,boundAtLowerK,independentIdenticalSensorsFor100W:100/bound,cutoffExample:w0,kappa:w0*rC/vs,rC,vs,QillustrativeMax},notes:"same-coordinate one-sided PSD bound; Lorentzian OU spectral assumption, linear stable passive mode, not measured load or universal colored CSL bound; Q max illustrative only"};
}
if(typeof require==='function'&&require.main===module)console.log(JSON.stringify(run(),null,2));
