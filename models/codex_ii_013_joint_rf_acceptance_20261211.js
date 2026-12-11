// CODEX-II-013: exact Fourier convolution independent RF audit, existing endpoint bracket.
function audit(A){
 const assert=(ok,m)=>{if(!ok)throw Error(m)},G=A.G,b=A.b,amp=A.A,rows=[],max={voltage_uV:0,power_pW:0,heat_nW:0,ac_nW:0,third_moment_V3:0,energy_W:0,KCL_A:0};let subset=0,full=0;
 // Exact Fourier constant terms via finite complex convolution, no time-grid integration.
 function multiply(a,b){let out=new Map();for(let [k,[x,y]] of a)for(let [l,[u,v]] of b){let [s,t]=out.get(k+l)||[0,0];out.set(k+l,[s+x*u-y*v,t+x*v+y*u]);}return out}
 for(let old of A.rows){let {R,mask,phase_deg}=old,phi=phase_deg*Math.PI/180,U=new Map();for(let [j,n] of [2,3,5].entries())if(mask&(1<<j)){let p=j===2?phi:0;U.set(n,[amp*Math.cos(p)/2,amp*Math.sin(p)/2]);U.set(-n,[amp*Math.cos(p)/2,-amp*Math.sin(p)/2]);}
 let pow=new Map([[0,[1,0]]]),m=[1];for(let k=1;k<=4;k++){pow=multiply(pow,U);m.push((pow.get(0)||[0,0])[0])}let [m0,m1,m2,m3,m4]=m,K=G+1/R+3*b*m2,d=-b*m3/K;
 // monotone cubic solved via Newton from linearized root.
 for(let k=0;k<12;k++)d-=(b*d**3+K*d+b*m3)/(3*b*d*d+K);
 let meanI=G*d+b*(d**3+3*d*m2+m3),P=d*d/R,heat=G*(d*d+m2)+b*(d**4+6*d*d*m2+4*d*m3+m4),ac=G*m2+b*(3*d*d*m2+3*d*m3+m4);
 let lower=Math.max(d-2e-6,0)**2/(1.001*R);
 max.voltage_uV=Math.max(max.voltage_uV,Math.abs(d*1e6-old.d_uV));max.power_pW=Math.max(max.power_pW,Math.abs(P*1e12-old.P_pW),Math.abs(lower*1e12-old.lower_pW));max.heat_nW=Math.max(max.heat_nW,Math.abs(heat*1e9-old.heat_nW));max.ac_nW=Math.max(max.ac_nW,Math.abs(ac*1e9-old.ac_nW));max.third_moment_V3=Math.max(max.third_moment_V3,Math.abs(m3-old.m3_V3));max.KCL_A=Math.max(max.KCL_A,Math.abs(meanI+d/R));max.energy_W=Math.max(max.energy_W,Math.abs(ac-heat-P));
 assert(heat>=0&&ac>=P-1e-20,"passivity/energy");
 if(mask!==7){subset++;assert(Math.abs(d)<1e-15,"subset null")}
 if(mask===7&&phase_deg===180){full++;assert(lower>=.5e-12,"screen")}
 const D=2e-6,Fminus=-b*D**3-K*D+b*m3,Fplus=b*D**3+K*D+b*m3;
 let bracket=Fminus<=0&&Fplus>=0;
 assert(bracket===(Math.abs(d)<=D),"bracket");
 rows.push({R,mask,phase_deg,m2,m3,m4,d_uV:d*1e6,P_pW:P*1e12,lower_pW:lower*1e12,heat_nW:heat*1e9,ac_nW:ac*1e9,Fminus_A:Fminus,Fplus_A:Fplus,illustrative_2uV_bracket:bracket});
 }
 assert(rows.length===48&&subset===42&&full===2&&max.voltage_uV<1e-8&&max.power_pW<1e-8&&max.heat_nW<1e-8&&max.ac_nW<1e-8&&max.KCL_A<1e-18&&max.energy_W<1e-18,"archive");
 // Direct endpoint capacity: for cubic known response and measured m2, the maximum |m3| compatible with D.
 let screens=[680,2200].map(R=>{let K=G+1/R+3*b*(1.5*amp**2),D=2e-6,m3cap=(K*D+b*D**3)/b,nom=1.5*amp**3,rootScreen=2e-6+Math.sqrt(.5e-12*1.001*R);return {R,illustrative_D_uV:D*1e6,third_moment_cap_V3:m3cap,unknown_phase_worst_m3_V3:nom,ratio:nom/m3cap,phase_cos_max:m3cap/nom,directional_screen_uV:rootScreen*1e6,endpoint_current_margin_nA:(K*D+b*D**3)*1e9}});
 return {status:"PASS_SCOPED",case_count:rows.length,proper_subset_null_cases:subset,full_positive_screen_cases:full,max,screens,rows};
}
const fs=require('fs');console.log(JSON.stringify(audit(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
