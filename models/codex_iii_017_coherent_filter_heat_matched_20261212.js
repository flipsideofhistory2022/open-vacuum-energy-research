function verify(a){
let checks=0,maxerr=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m)},near=(x,y)=>{const e=Math.abs(x-y)/Math.max(1e-20,Math.abs(y));maxerr=Math.max(maxerr,e);ck(e<1e-8,"archive difference "+x+" "+y)};
const k=1.380649e-23,h=6.62607015e-34,unit=(k*a.Tc)**2/h,tr=a.Th/a.Tc;near(unit,a.powerUnit_W);
const fd=x=>1/(1+Math.exp(x)),contrast=(E,v)=>fd(E/tr)-fd(E-v);
function integ(lo,hi,N,fn){if(hi<=lo)return [0,0];let I=0,Q=0;const dx=(hi-lo)/N;for(let i=0;i<=N;i++){const x=lo+i*dx,wt=i===0||i===N?1:i%2?4:2,y=fn(x);I+=wt*y;Q+=wt*x*y}return [I*dx/3,Q*dx/3]}
function calc(z,kind){const width=z.A/Math.PI;const trans=E=>{let x=(E-z.c)/width;return kind==="quartic"?1/(1+x**4/4):1/(1+x*x)};const [I,Q]=integ(-60,60,24000,E=>trans(E)*contrast(E,z.v));let P=z.v*I;near(P,z.P);near(Q,z.Q);near(P/Q,z.eta);near((Q-P)-Q/tr,z.entropy);ck((Q-P)-Q/tr>=0,"entropy");return {P,Q,eta:P/Q}}
const rows=a.cases.map(z=>{
 const L=calc(z.lorentzian,"lorentzian"),C=calc(z.quartic,"quartic"),B=calc(z.same_total_coupling_lorentzian,"lorentzian");
 near(C.P/L.P,z.ratio_equal_area);near(C.P/B.P,z.ratio_equal_coupling);near(C.P/(2*L.P),z.ratio_two_channels);
 // Witness uses same load voltage, single ideal unit-transmission band, area <= A.
 // Choose lower edge on productive half-line. For each lower edge choose greatest width satisfying heat cap, then keep strongest witness.
 const v=z.quartic.v,E0=v/(1-1/tr),cap=C.Q*(1-1e-7);let best={P:0};
 const win=(lo,w)=>{const [I,Q]=integ(lo,lo+w,256,E=>contrast(E,v));return {P:v*I,Q,lo,hi:lo+w,width:w}};
 for(let j=0;j<=800;j++){let lo=E0+j*.01,w=z.A;if(win(lo,w).Q>cap){let l=0,u=w;for(let i=0;i<42;i++){const m=(l+u)/2;if(win(lo,m).Q>cap)u=m;else l=m}w=l}let y=win(lo,w);if(y.P>best.P)best=y;}
 const [I,Q]=integ(best.lo,best.hi,8192,E=>contrast(E,v));const P=v*I;ck(best.width<=z.A+1e-12,"area");ck(Q<=C.Q,"heat cap");ck(P>C.P,"constructive dominance");
 // independent quadrature refinement, not rigorous interval bounds
 const [I2,Q2]=integ(best.lo,best.hi,16384,E=>contrast(E,v));near(I,I2);near(Q,Q2);
 return {A:z.A,archived_quartic_pW:C.P*unit*1e12,archived_single_equal_area_pW:L.P*unit*1e12,archived_single_equal_coupling_pW:B.P*unit*1e12,archived_two_channel_pW:2*L.P*unit*1e12,quartic_heat_pW:C.Q*unit*1e12,quartic_efficiency:C.eta,witness:{v,lo:best.lo,hi:best.hi,width:best.width,pW:P*unit*1e12,heat_pW:Q*unit*1e12,efficiency:P/Q,gain_fraction:P/C.P-1,heat_fraction:Q/C.Q}};
});return {status:"PASS_SCOPED",checks,max_relative_error:maxerr,rows,physical_status:"HOLD",scope:"independent quadrature of reported operating points; constructive ideal single-channel window witness at same bias and no greater heat or spectral area, not equal physical contact broadening or realized material"};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(verify(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))),null,2))}
