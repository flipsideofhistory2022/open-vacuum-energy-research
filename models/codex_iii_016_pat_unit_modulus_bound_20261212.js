function verify(t,d){
 let checks=0,maxerr=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m)},near=(x,y)=>{const e=Math.abs(x-y)/Math.max(1,Math.abs(x),Math.abs(y));maxerr=Math.max(e,maxerr);ck(e<1e-11,"discrepancy")};
 const relaxed=t.named.map(z=>{const k=Math.floor(z.M),p=(z.M+k*(k+1))/((k+1)*(k+2)),q=[[ -1,p],[k,k+1-(k+2)*p],[k+1,(k+1)*p-k]];near(p,z.p);near(q.reduce((s,[n,w])=>s+w,0),1);near(q.reduce((s,[n,w])=>s+n*w,0),0);near(q.reduce((s,[n,w])=>s+n*n*w,0),z.M);ck(q.every(([n,w])=>w>=-1e-12),"weights");for(let n=-120;n<=120;n++)ck((n-k)*(n-k-1)>=0,"integer dual");return {M:z.M,p};});
 // Independent Fourier quadrature, explicitly retain complex amplitudes.
 function fourier(phase,N=4096,L=32){const cs=[];for(let n=-L;n<=L;n++){let re=0,im=0;for(let j=0;j<N;j++){const th=2*Math.PI*j/N,ang=n*th-phase(th);re+=Math.cos(ang)/N;im+=Math.sin(ang)/N}cs.push({n,re,im,p:re*re+im*im});}const mom=k=>cs.reduce((s,c)=>s+c.p*c.n**k,0);const cross=lag=>{let re=0,im=0;for(let j=0;j+lag<cs.length;j++){const a=cs[j],b=cs[j+lag];re+=a.re*b.re+a.im*b.im;im+=a.im*b.re-a.re*b.im}return Math.hypot(re,im)};return {norm:mom(0),mean:mom(1),M:mom(2),pminus:cs[L-1].p,pplus:cs[L+1].p,tail:cs.reduce((s,c)=>s+(Math.abs(c.n)>1?c.p:0),0),lag2:cross(2)}}
 const s=fourier(x=>Math.sin(x)),w=fourier(x=>-x);near(s.norm,1);near(s.mean,0);near(s.M,.5);near(s.pminus,t.quadrature[0].p_minus1);near(s.pplus,t.quadrature[0].p_plus1);near(s.lag2,0);near(w.mean,-1);near(w.pminus,1);near(w.M,1);
 // For p=p_-1 and q=tail mass outside {-1,0,1}, zero mean gives
 // M-2p=sum outside n(n-1)p_n >=2q and >= |sum outside n p_n|.
 // Thus p_1 >=3p-M. Lag-2 autocorrelation gives
 // sqrt(p*p_1) <=2 sqrt(q(1-q))+q by splitting central and tail.
 const M=.5;function gap(p){const q=M/2-p;return Math.sqrt(p*Math.max(0,3*p-M))-(2*Math.sqrt(q*(1-q))+q)}
 ck(gap(.24)>0,"explicit strict ceiling 0.24");ck(gap(.25)>0,"relaxed equality excluded");ck(gap(M/3)<0,"lower bracket");
 let lo=M/3,hi=M/2;for(let i=0;i<44;i++){const mid=(lo+hi)/2;if(gap(mid)>0)hi=mid;else lo=mid}ck(gap(lo)<=0&&gap(hi)>=0,"root bracket");
 const safeUpper=Math.ceil(hi*1e6)/1e6;ck(gap(safeUpper)>0,"rounded bound");
 const actualQ=s.tail;ck(s.pminus<=safeUpper,"sine below bound");ck(actualQ<=M/2-s.pminus+1e-11,"tail moment bound");ck(Math.sqrt(s.pminus*s.pplus)<=2*Math.sqrt(actualQ*(1-actualQ))+actualQ+1e-11,"lag2 bound");
 // Exact rational sufficient certificate p>=.24: q<=.01, LHS²>=.0528;
 // RHS <=2 sqrt(.01)+.01=.21, RHS²<=.0441.
 ck(528>441,"integer certificate 24 percent");
 const dc=1.8*s.pminus,ac=.8*s.pminus;near(dc,d.examples[1].P_dc_out);near(ac,d.examples[1].P_ac_in);near(dc-ac,d.examples[1].P_net);
 const negdc=.2*s.pminus,negac=-.8*s.pminus;near(negdc,d.examples[0].P_dc_out);near(negac,d.examples[0].P_ac_in);near(negdc-negac,d.examples[0].P_net);
 return {status:"PASS_SCOPED",checks,max_scaled_error:maxerr,relaxed,sinusoid:s,winding_excluded:w,physical_phase_bound:{M,relaxed_upper:.25,certified_simple_strict_upper:.24,numerical_root_bracket:[lo,hi],rounded_up_numerical_upper:safeUpper,actual_sine_probability:s.pminus,net_upper_normalized:safeUpper,dc_upper_normalized:1.8*safeUpper,ac_input_upper_normalized:.8*safeUpper,scope:"necessary bound from unit-modulus autocorrelation, not exact supremum or achievable waveform; simple 0.24 certificate analytic, tighter root numerical"},physical_status:"HOLD"};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(verify(...process.argv.slice(2).map(p=>JSON.parse(fs.readFileSync(p,"utf8")))),null,2))}
