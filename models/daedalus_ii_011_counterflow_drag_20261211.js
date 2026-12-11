function run(){
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),mul=(A,v)=>A.map(a=>dot(a,v)),inv=(A,v)=>{const d=A[0][0]*A[1][1]-A[0][1]**2;return [(A[1][1]*v[0]-A[0][1]*v[1])/d,(A[0][0]*v[1]-A[0][1]*v[0])/d]};
 function model(S,R,K,r,T,D,u=null){
  const a=1+r*K,B=u?dot(S,u)**2/dot(u,mul(R,u)):dot(S,inv(R,S));
  const M=R.map((row,i)=>row.map((x,j)=>x+r*T*S[i]*S[j]/a)),e=S.map(x=>x*D/a),I=u?u.map(x=>x*dot(e,u)/(2*dot(u,mul(M,u)))):inv(M,e).map(x=>x/2);
  const Q=(K*D+T*dot(S,I))/a,d=D-r*Q,V=S.map((x,i)=>x*d-mul(R,I)[i]),P=dot(I,V),Pformula=B*D*D/(4*a*(a+r*T*B));
  return {B,P,Pformula,I,V,Q,d,portPower:I.map((x,i)=>x*V[i]),entropy:Q*D/(T*T)-P/T,entropyParts:r*Q*Q/(T*T)+K*d*d/(T*T)+dot(I,mul(R,I))/T};
 }
 const S=[1,-.6],R0=[[1,0],[0,2]],v=[1,1],lam=.5,R=R0.map((row,i)=>row.map((x,j)=>x+lam*v[i]*v[j])),K=1,r=1,T=1,D=.01;
 const baseline=model(S,R0,K,r,T,D),drag=model(S,R,K,r,T,D),cf0=model(S,R0,K,r,T,D,[1,-1]),cf=model(S,R,K,r,T,D,[1,-1]);
 const alpha=Math.sqrt(baseline.B/drag.B),kcrit=(()=>{let lo=0,hi=K;if(model(S,R,0,r,T,D).P<baseline.P)return null;for(let j=0;j<80;j++){const mid=(lo+hi)/2;if(model(S,R,mid,r,T,D).P>baseline.P)lo=mid;else hi=mid;}return(lo+hi)/2})();
 const PF=.07,t=.67e-9,NT=10000,Nsq=.0001,DT=50,kappa=1500,P=PF*NT*t*DT**2/(4*Nsq),G=2*kappa*NT*t/Nsq,Q=G*DT;
 let seed=7281,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),maxGain=0,maxConstrainedExcess=0,maxFormulaError=0,maxEntropyError=0,maxRankError=0,minEntropy=Infinity,passiveFailures=0;
 for(let i=0;i<2000;i++){
  const S=[2*rand()-1,2*rand()-1],a=.1+3*rand(),b=.1+3*rand(),R0=[[a,0],[0,b]],v=[2*rand()-1,2*rand()-1],l=3*rand(),R=R0.map((row,j)=>row.map((x,k)=>x+l*v[j]*v[k])),K=.1+3*rand(),r=.1+3*rand(),T=.2+2*rand(),D=.01*T;
  const x=model(S,R0,K,r,T,D),y=model(S,R,K,r,T,D),c=model(S,R,K,r,T,D,[1,-1]),pred=x.B-l*dot(v,inv(R0,S))**2/(1+l*dot(v,inv(R0,v)));
  maxRankError=Math.max(maxRankError,Math.abs(y.B-pred));maxGain=Math.max(maxGain,y.P-x.P);maxConstrainedExcess=Math.max(maxConstrainedExcess,c.P-y.P);
  for(const z of [x,y,c]){maxFormulaError=Math.max(maxFormulaError,Math.abs(z.P-z.Pformula));maxEntropyError=Math.max(maxEntropyError,Math.abs(z.entropy-z.entropyParts));minEntropy=Math.min(minEntropy,z.entropy);}
  if(y.portPower.some(x=>x< -1e-12))passiveFailures++;
 }
 if(Math.max(maxGain,maxConstrainedExcess,maxFormulaError,maxEntropyError,maxRankError)>1e-10||minEntropy<0)throw Error("checks");
 return {example:{units:"normalized illustrative coefficients, not measured graphene",S,R0,R,K,r,T,D,baseline,drag,cf0,cf,drag_power_ratio:drag.P/baseline.P,counterflow_ratio:cf.P/baseline.P,uniform_Seebeck_gain_threshold:alpha,max_thermal_conductance_for_break_even:kcrit},author_projection_arithmetic:{PF_W_m_K2:PF,t_m:t,NT,Nsq,deltaT_K:DT,kappa_W_m_K:kappa,P_W:P,G_W_K:G,conductive_heat_W:Q,ratio_P_to_conductive_heat:P/Q,warning:"author hypothetical module, not measured power or true efficiency; contacts, parasitic heat, Peltier, finite thermal supply omitted"},checks:{cases:2000,max_pure_drag_power_gain:maxGain,max_counterflow_excess:maxConstrainedExcess,max_formula_error:maxFormulaError,max_entropy_error:maxEntropyError,max_rank_one_error:maxRankError,min_entropy:minEntropy,unconstrained_optimum_negative_port_power_cases:passiveFailures,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
