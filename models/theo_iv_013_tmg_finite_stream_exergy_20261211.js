// Replay node models/theo_iv_013_tmg_finite_stream_exergy_20261211.js
function run(){
const H=315,C=285,nominal=801,P=.00046,K=nominal/(H-C),ck=(b,m)=>{if(!b)throw Error(m)};
const Tf=Math.sqrt(H*C),wrev=K*(H-C)**2/(Math.sqrt(H)+Math.sqrt(C))**2;
const infiniteCold=K*(H-C-C*Math.log(H/C)),carnotThroughput=nominal*(1-C/H);
const entropyMix=K*Math.log(((H+C)/2)**2/(H*C)),eta=(h,c)=>(1-c/h)*(Math.sqrt(2)-1)/(Math.sqrt(2)+c/h);
const stop=H-(H-C)/4;
function calc(n){let h=H,c=C,w=0,dh=(H-stop)/n, q=K*dh;
for(let i=0;i<n;i++){let e=eta(h,c);w+=q*e;h=H-(i+1)*dh;c=C+(i+1)*dh-w/K;}
let entropy=K*(Math.log(h/H)+Math.log(c/C)), residual=K*(H+C-h-c)-w;ck(Math.abs(residual)<1e-8&&entropy>=0&&w<=wrev,"stage ledger");return {n,hotOut:h,coldOut:c,heat:K*(H-h),work:w,entropy,residual,ratioToReported:w/P};}
let convergence=[100,1000,10000,100000].map(calc),lower=K*(H-stop)*(1-(C+(H-stop))/stop)*(Math.sqrt(2)-1)/(Math.sqrt(2)+1);ck(convergence.at(-1).work>=lower&&wrev<=infiniteCold&&infiniteCold<=carnotThroughput,"ordering");ck(Math.abs(wrev-K*(H+C-2*Tf))<1e-10,"rev stable");
return {status:"PASS",source:{H,C,nominal,P,K,flowPerSideLmin:.4},equalFiniteStreams:{Tf,wrev,reportedFraction:P/wrev,entropyMix},infiniteCold,carnotThroughput,comparator:{stop,lower,convergence},halfDutyIllustration:{wrev:wrev/2,comparatorLower:lower/2},qualification:"nominal inferred capacity rate, conditional simultaneous equal streams, unconstrained outlets, ideal continuous cascade; not physical output or validated time-average"};
}
console.log(JSON.stringify(run(),null,2));
