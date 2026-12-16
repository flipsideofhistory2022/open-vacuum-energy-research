// JANUS-III-017: synthetic repeated-cycle storage feasibility; not site data.
function run(){
 const N=72, aux=1, demand=100, D=aux+demand,tol=1e-7;
 const checks=[];const chk=(v,n)=>{if(!v)throw Error(n);checks.push(n)};
 const eq=(a,b)=>Math.abs(a-b)<tol;
 const A=[...Array(12).fill(0),...Array(59).fill(140),710];
 const mid=(8970-30*50-710)/29;
 const B=[...Array(12).fill(0),...Array(30).fill(50),...Array(29).fill(mid),710];
 const C=[...Array(12).fill(0),...Array(59).fill(50),710];
 const sum=a=>a.reduce((x,y)=>x+y,0);
 function capacity(P,ec,ed){
  const q=P.map(p=>p>=D?ec*(p-D):(p-D)/ed); const total=sum(q);
  let mx=0,interval={start:0,hours:0};
  for(let i=0;i<N;i++){let s=0;for(let len=1;len<=N;len++){s+=q[(i+len-1)%N];if(-s>mx){mx=-s;interval={start:i,hours:len}}}}
  return {totalEffectiveSurplus_Wh:total,minCyclicStore_Wh:total>=-tol?mx:null,maxOneCycleDeficit_Wh:mx,interval};
 }
 function dispatch(P,ec,ed,Smax,cycles=2){
  let S=Smax;const rows=[];
  for(let k=0;k<cycles;k++){
   const b={cycle:k+1,start_Wh:S,source_Wh:0,useful_Wh:0,aux_Wh:0,chargeLoss_Wh:0,dischargeLoss_Wh:0,curtail_Wh:0,unserved_Wh:0,minStore_Wh:S};
   for(const p of P){
    b.source_Wh+=p;
    let avail=p;
    if(p>=D){
      const store=Math.min(Math.max(0,Smax-S),ec*(p-D));
      const ch=store/ec;
      S+=store;b.chargeLoss_Wh+=ch-store;b.curtail_Wh+=p-D-ch;avail=D;
    }else{
      const withdrawal=Math.min(Math.max(0,S),(D-p)/ed);S-=withdrawal;
      avail+=ed*withdrawal;b.dischargeLoss_Wh+=withdrawal*(1-ed);
    }
    const a=Math.min(aux,avail),u=Math.min(demand,Math.max(0,avail-a));
    b.aux_Wh+=a;b.useful_Wh+=u;b.unserved_Wh+=D-a-u;b.minStore_Wh=Math.min(b.minStore_Wh,S);
   }
   b.end_Wh=S;b.residual_Wh=b.source_Wh+b.start_Wh-b.end_Wh-b.useful_Wh-b.aux_Wh-b.chargeLoss_Wh-b.dischargeLoss_Wh-b.curtail_Wh;rows.push(b);
  }
  return {cycles:rows,restored:rows.every(x=>eq(x.start_Wh,x.end_Wh)),allServed:rows.every(x=>x.unserved_Wh<tol),ledger:rows.every(x=>Math.abs(x.residual_Wh)<tol)};
 }
 chk(eq(sum(A),sum(B))&&eq(sum(A),8970),"same energy A and B");chk([A,B,C].every(x=>x.length===72&&x.filter(y=>y>0).length===60&&Math.max(...x)===710),"same peak and duration");
 const rows=[];
 for(const [ec,ed] of [[1,1],[.95,.95]]){
  const flatOn=D+D*12/(60*ec*ed),flat=[...Array(12).fill(0),...Array(60).fill(flatOn)],fc=capacity(flat,ec,ed),fd=dispatch(flat,ec,ed,fc.minCyclicStore_Wh);
  chk(eq(fc.totalEffectiveSurplus_Wh,0)&&eq(fc.minCyclicStore_Wh,D*12/ed)&&fd.allServed&&fd.restored&&fd.ledger,`constant-on analytic threshold ${ec}`);
  for(const [name,p] of [["A",A],["B",B],["C",C]]){
   const cap=capacity(p,ec,ed);
   const base={name,etaC:ec,etaD:ed,positive_hours:p.filter(x=>x>0).length,peak_W:Math.max(...p),gross_Wh:sum(p),gross_mean_W:sum(p)/N,mean_after_assumed_aux_W:sum(p)/N-aux,constantOnThreshold_W:flatOn,zeroGenerationStoreLower_Wh:D*12/ed,...cap};
   if(cap.minCyclicStore_Wh!==null){
    const at=dispatch(p,ec,ed,cap.minCyclicStore_Wh),below=dispatch(p,ec,ed,cap.minCyclicStore_Wh-1e-4),fixed=dispatch(p,ec,ed,1500);
    chk(at.allServed&&at.restored&&at.ledger,`${name} optimal store full periodic service ${ec}`);
    chk(!below.allServed&&below.ledger,`${name} undersized failure ${ec}`);
    chk(fixed.allServed===(name==="A")&&fixed.ledger&&fixed.restored,`${name} 1500 Wh discriminator ${ec}`);
    rows.push({...base,dispatch_at_min:at,dispatch_below_min:below,dispatch_1500Wh:fixed});
   }else{
    chk(cap.totalEffectiveSurplus_Wh<0&&sum(p)<D*N,`${name} impossible restored energy ${ec}`);
    const exhausted=dispatch(p,ec,ed,10000);chk(exhausted.ledger&&!exhausted.restored,`${name} initial store cannot sustain restoration ${ec}`);
    rows.push({...base,finite_initial_store_control:exhausted});
   }
  }
  const zero=capacity(Array(N).fill(0),ec,ed),constant=capacity(Array(N).fill(D),ec,ed),cd=dispatch(Array(N).fill(D),ec,ed,0);
  chk(zero.minCyclicStore_Wh===null&&eq(constant.minCyclicStore_Wh,0)&&cd.ledger&&cd.allServed&&cd.restored,`zero-drive and flat positive controls ${ec}`);
 }
 return {input:{hourStep:1,cycleHours:N,firmUseful_W:demand,assumedAux_W:aux,illustrativeMidB_W:mid,profiles:{A,B,C}},rows,checks:checks.length,check_names:checks,status:"PASS_SCOPED_CUMULATIVE_DEFICIT"};
}
console.log(JSON.stringify(run(),null,2));
