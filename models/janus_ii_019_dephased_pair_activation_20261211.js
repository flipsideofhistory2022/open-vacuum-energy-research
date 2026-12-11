function run(){
 const A=1/7,B=1/7,p0=Math.sqrt(4/7),p=[p0,A*p0];for(let k=1;k<511;k++)p.push(((2*k+1)*A*p[k]+k*B*p[k-1])/(k+1));
 const plus=p[0]*p[3],minus=p[1]*p[1],w=plus-minus,stay=1-plus-minus,S=-[plus,minus,stay].reduce((s,x)=>s+x*Math.log(x),0);
 const out=["JANUS-II-019: exact two-copy activation witness, n=1, eta=1/2; energies in E=hbar omega."];
 out.push(JSON.stringify({p0,p1:p[1],p2:p[2],p3:p[3],sum:p.reduce((s,x)=>s+x,0),mean:p.reduce((s,x,k)=>s+k*x,0),plus,minus,work:w,exactWork:24/2401,preparation:2,received:1,lost:1,remaining:1-w,recoveryFraction:w/2,batteryEntropy:S,freeEnergyCrossover:w/S,atKT_over_E_point1:w-.1*S}));
 let checks=0;for(let k=1;k<500;k++){if(p[k]>p[k-1]+1e-15)throw Error("passivity");if(k>=2&&p[k]/p[k-1]<2/7-1e-14)throw Error("ratio bound");checks++;}
 if(Math.abs(w-24/2401)>1e-14||Math.abs(p.reduce((s,x,k)=>s+k*x,0)-.5)>1e-13)throw Error("witness");
 // Enumerate explicit battery swaps. Finite first four field levels; omitted states unchanged.
 const initial=new Map(),final=new Map();for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let b=0;b<3;b++){let v=b===1?p[i]*p[j]:0;initial.set(`${i},${j},${b}`,v);let key=`${i},${j},${b}`;if(key==="0,3,1")key="1,1,2";else if(key==="1,1,2")key="0,3,1";else if(key==="1,1,1")key="0,3,0";else if(key==="0,3,0")key="1,1,1";if(final.has(key))throw Error("bijection");final.set(key,v);if(i+j+b!==key.split(",").map(Number).reduce((a,b)=>a+b))throw Error("energy conservation");}
 let dw=0,df=0;for(let [key,v]of final){const [i,j,b]=key.split(",").map(Number),d=v-initial.get(key);dw+=b*d;df+=(i+j)*d;}if(Math.abs(dw-w)>1e-14||Math.abs(df+w)>1e-14)throw Error("battery ledger");
 // two-copy finite field-only sorting lower bound at N=64, independently compute grid and rearrangement.
 const energies=[],probs=[];let ein=0;for(let i=0;i<64;i++)for(let j=0;j<64;j++){energies.push(i+j);probs.push(p[i]*p[j]);ein+=(i+j)*p[i]*p[j];}energies.sort((a,b)=>a-b);probs.sort((a,b)=>b-a);const passive=probs.reduce((s,x,k)=>s+x*energies[k],0),sortWork=ein-passive;if(sortWork<w-1e-12||sortWork>1+1e-12)throw Error("sorting bound");
 out.push(JSON.stringify({finite64x64FieldPermutationLowerEstimate:sortWork,finiteInitialEnergy:ein,tailEnergyEstimate:1-ein,explicitBatteryEnergyChange:dw,explicitFieldEnergyChange:df,checks}));out.push("PASS 499 ratio checks, exact witness, 48-state energy-conserving swap bijection and finite sorting lower estimate.");return out.join("\n")+"\n";
}
console.log(run().trimEnd());
