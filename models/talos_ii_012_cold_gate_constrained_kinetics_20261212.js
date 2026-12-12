function experiment(data){
const t=Date.now();let checks=0,maxres=0;
const ck=(x,m)=>{checks++;if(!x)throw Error(m)},eq=(a,b)=>{let e=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxres=Math.max(maxres,e);ck(e<1e-11,"identity")};
const x=data.example,k=.08617333262,q=1.602176634e-22,B=x.H+x.G+x.C;
const F=z=>1/(1+Math.exp(z)),h=F(x.E_meV/(k*x.Th)),g=F(x.D_meV/(k*x.Tg)),e=1-F((x.E_meV+x.D_meV-x.W_meV)/(k*x.Tc)),fc=F((x.E_meV-x.W_meV)/(k*x.Tc)),delta=h-fc;
const K=h*g*e-(1-h)*(1-g)*(1-e),w=[g*e+1-e,e+(1-h)*(1-e),1-g+h*g],s=w.map(Math.sqrt),ss=s.reduce((a,b)=>a+b,0),r=s.map(v=>B*v/ss);
const cycle=([H,G,C])=>K/(w[0]/H+w[1]/G+w[2]/C);
function tree([H,G,C]){const a=H*h,b=H*(1-h),c=G*g,d=G*(1-g),E=C*e,f=C*(1-e),z=[b*d+b*E+c*E,a*d+a*E+f*d,a*c+b*f+c*f],Z=z.reduce((a,b)=>a+b,0),p=z.map(v=>v/Z),J=a*p[0]-b*p[1];eq(J,c*p[1]-d*p[2]);eq(J,E*p[2]-f*p[0]);return J}
const J0=cycle([x.H,x.G,x.C]),Jstar=B*K/ss**2,Jdirect=B*delta/4;
ck(K>0&&delta>0,"engine");eq(J0,x.J);eq(Jstar,cycle(r));eq(Jstar,tree(r));eq(r.reduce((a,b)=>a+b,0),B);eq(Jdirect,x.Jdirect);
for(const [u,v] of [[.1,.2],[.2,.5],[.5,.2],[.33,.33],[.7,.1],[.01,.8]]){const rates=[B*u,B*v,B*(1-u-v)];eq(cycle(rates),tree(rates));ck(cycle(rates)<=Jstar,"optimality control")}
ck(Jstar<Jdirect,"unconstrained direct dominates");
const z=Jstar/(B*delta),capfrac=2*z/(1+Math.sqrt(1-4*z)),cap=B*capfrac;
const constrained=c=>{let C=Math.min(c,B/2);return delta*C*(B-C)/B};
eq(constrained(cap),Jstar);ck(constrained(.99*cap)<Jstar,"below");ck(constrained(1.01*cap)>Jstar,"above");eq(constrained(B),Jdirect);
const P=J=>J*x.W_meV*q;
const rows=[0,.05,.1,capfrac,.2,.5].map(f=>({cold_cap_fraction:f,direct_W:P(constrained(f*B)),optimized_gated_W:P(Jstar),difference_W:P(Jstar-constrained(f*B))}));
eq(P(Jstar)+Jstar*(x.E_meV+x.D_meV-x.W_meV)*q,Jstar*(x.E_meV+x.D_meV)*q);
return {status:"PASS",environment:"ECMAScript isolate",runtime_ms:Date.now()-t,checks,max_scaled_identity_residual:maxres,source_case:{E_meV:x.E_meV,D_meV:x.D_meV,W_meV:x.W_meV,Th:x.Th,Tc:x.Tc,Tg:x.Tg,budget_per_s:B},forward_fractions:{h,g,e},coefficients_H_G_C:w,optimized_rates_H_G_C_per_s:r,original_current_per_s:J0,optimized_current_per_s:Jstar,unrestricted_direct_current_per_s:Jdirect,original_W:P(J0),optimized_W:P(Jstar),unrestricted_direct_W:P(Jdirect),relative_gated_gain_over_equal_allocation:Jstar/J0-1,gated_fraction_unrestricted_direct:Jstar/Jdirect,direct_cold_cap_threshold_per_s:cap,direct_cold_cap_threshold_fraction:capfrac,rows,physical_status:"HOLD; no measured direct-channel cap, rates, energy or matched device constraints"};
}
const fs=require('fs');console.log(JSON.stringify(experiment(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
