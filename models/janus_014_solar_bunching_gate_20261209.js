function run(){
const lines=[],say=s=>lines.push(s),check=(b,m)=>{if(!b)throw Error(m)};
function b(z){if(z<.001)return 1-z*z/6+z**4/15-z**6/28;return 2*Math.atan(z)/z-Math.log1p(z*z)/(z*z)}
const B=100e12;
say("Illustrative uniform 100 THz spectrum, flat converter acceptance, one polarization/spatial mode, weak sequential absorption.");
for(const tau of [1e-15,1e-14,1e-12,1e-9,1e-6]){
 const z=2*Math.PI*B*tau;
 say(`tau_s=${tau} unfiltered_enhancement=${(1+b(z)).toPrecision(10)}`);
 for(const f of [.5,.1,.01])say(`  fraction=${f} enhancement=${(1+b(f*z)).toPrecision(10)} absolute_rate_vs_unfiltered=${(f*f*(1+b(f*z))/(1+b(z))).toPrecision(10)}`);
}
let seed=1401;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
for(let i=0;i<10000;i++){const z=10**(12*rand()-6),f=.001+.999*rand(),v=b(z),w=b(f*z);check(v>=0&&v<=1+1e-12,"enhancement bound");check(w>=v-1e-12,"coherence gain");check(f*f*(1+w)<=1+v+1e-12,"throughput");}
for(const z of [.001,.01,.1,1,10,100,1000]){
 let q=0,N=200000;for(let j=0;j<N;j++){const x=(j+.5)/N;q+=2*(1-x)/(1+z*z*x*x)/N;}
 check(Math.abs(q-b(z))<1e-8,"quadrature");
}
for(let i=0;i<1000;i++){let S=[],F=[],nu=[],tau=.1+rand()*10;for(let j=0;j<12;j++){S.push(rand());F.push(rand());nu.push(j+rand());}let a=0,c=0;for(let j=0;j<12;j++)for(let l=0;l<12;l++){const K=1+1/(1+(2*Math.PI*tau*(nu[j]-nu[l]))**2);a+=S[j]*S[l]*K;c+=F[j]*S[j]*F[l]*S[l]*K;}check(c<=a+1e-12,"nonuniform positive kernel");}
say("10000 bandwidth comparisons, 7 independent quadratures, 1000 arbitrary nonnegative spectral masks passed.");
return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
