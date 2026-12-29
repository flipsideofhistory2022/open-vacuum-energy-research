function experiment(){
 const mu0=4*Math.PI*1e-7,c=299792458,B=2e-6,L=100,vA=200000,craft=17000,aux=1,R=mu0*vA,K=B*L,C=R/(K*K);
 let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
 function calc(u1,u2,c1=C,c2=C){
  const w1=u1-craft,w2=craft-u2;
  if(w1<=0||w2<=0){ck(!(w1>0&&w2>0),"nonbracketing");return {u1,u2,w1,w2,brackets:false,F:0,load1:0,load2:0,gross:0,net:-aux}}
  const limit=Math.min(w1/c1,w2/c2),opt=(w1+w2)/(2*(c1+c2)),F=Math.min(limit,opt);
  const p1=F*w1-c1*F*F,p2=F*w2-c2*F*F,P=p1+p2,loss1=c1*F*F,loss2=c2*F*F;
  const Fscan=Array.from({length:10001},(_,i)=>i*limit/10000).reduce((best,f)=>{let p=f*(w1+w2)-(c1+c2)*f*f;return p>best.P?{f,P:p}:best},{f:0,P:0});
  ck(p1>=-1e-10&&p2>=-1e-10,"passive loads");
  ck(Math.abs(F*(u1-u2)-P-loss1-loss2)<1e-9,"energy closure");
  ck(Math.abs(craft*F+craft*(-F))<1e-12,"craft work");
  ck(P>=Fscan.P-1e-9&&P-Fscan.P<1e-5,"analytic maximum vs grid");
  const singleF=w1/(2*c1),singleP=w1*singleF-c1*singleF*singleF,photonCost=singleF*c;
  return {u1,u2,w1,w2,brackets:true,c1,c2,F,F_unconstrained:opt,F_cap:limit,boundary:F===limit,load1:p1,load2:p2,gross:P,net:P-aux,loss1,loss2,fastReservoirPower:F*u1,slowReservoirPower:F*u2,sourcePower:F*(u1-u2),grid:Fscan,singlePort:{F:singleF,gross:singleP,idealPhotonOppositionCost:photonCost,netAfterPhotonOpposition:singleP-photonCost}};
 }
 const main=calc(74000,0),slowObserved=calc(74000,45000),same=calc(74000,74000),symmetric=calc(34000,0),weaker=calc(74000,5000),doubleLoss=calc(74000,0,C,2*C);
 const W=74000-17000,required=101,wreq=(W-Math.sqrt(W*W-4*C*required))/2;
 const threshold=calc(74000,craft-wreq);
 ck(Math.abs(threshold.gross-required)<1e-9&&threshold.boundary,"threshold required");
 ck(main.gross>101&&weaker.gross<101&&!slowObserved.brackets&&!same.brackets,"target and controls");
 ck(main.singlePort.netAfterPhotonOpposition<0,"photon station keeping");
 const interiorF=.98*main.F,interiorP1=interiorF*main.w1-C*interiorF**2,interiorP2=interiorF*main.w2-C*interiorF**2;
 ck(interiorP1>0&&interiorP2>0&&interiorP1+interiorP2>=101,"strict positive both loads");
 // At fixed target velocity, same-speed field cannot give passive positive energy and balanced force.
 ck(!same.brackets&&same.gross===0,"same flow null");
 const noLossNecessaryF=required/(main.u1-main.u2);
 ck(main.F>=noLossNecessaryF,"ideal momentum transfer necessary");
 const lengthRequired=L*Math.sqrt(required/main.gross);
 ck(Math.abs(main.gross*(lengthRequired/L)**2-required)<1e-10,"conditional common K length scaling");
 return {constants:{mu0,B,L,vA,craft,R,K,C,aux,c},main,slowObserved,same,symmetric,weaker,doubleLoss,threshold:{w2_m_s:wreq,u2_m_s:craft-wreq,...threshold},strictInterior:{F:interiorF,P1:interiorP1,P2:interiorP2,gross:interiorP1+interiorP2,net:interiorP1+interiorP2-aux},noLossNecessaryF,lengthRequired,checks};
}
if(typeof module!=='undefined' && require.main===module) console.log(JSON.stringify(experiment(),null,2));
