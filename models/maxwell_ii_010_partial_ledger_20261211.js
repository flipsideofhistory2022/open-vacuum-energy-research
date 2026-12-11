function experiment(){
 // integer-scaled exact fixtures, null = unbounded unknown, nonnegative except D
 function classify(M,G,L,A,D,B,t,external){
  const cap=external?B-(A??0):B, minG=t+(external?0:(A??0));
  if(cap<0||D!==null&&D!==0)return "INFEASIBLE";
  const mlo=M??0,mhi=Math.min(M??cap,cap),glo=Math.max(G??0,minG),ghi=G??cap,llo=L??0,lhi=L??cap;
  if(mlo>mhi||glo>ghi||llo>lhi||Math.max(mlo,glo+llo)>Math.min(mhi,ghi+lhi))return "INFEASIBLE";
  return [M,G,L,A,D].includes(null)?"HOLD":"FEASIBLE";
 }
 let cases=0,failures=0,newlyExcluded=0;
 for(const M of [null,0,1,2,3])for(const G of [null,0,1,2,3])for(const L of [null,0,1,2,3])for(const A of [null,0,1,2])for(const D of [null,-1,0,1])for(const external of [false,true]){
 const B=2,t=1;
 let exists=false;
 for(let m=0;m<=B;m++)for(let g=0;g<=B;g++)for(let l=0;l<=B;l++)for(let a=0;a<=B;a++){
 if((M===null||M===m)&&(G===null||G===g)&&(L===null||L===l)&&(A===null||A===a)&&(D===null||D===0)&&m===g+l&&m+(external?a:0)<=B&&g-(external?0:a)>=t)exists=true;
 }
 const status=classify(M,G,L,A,D,B,t,external);
 if((status!=="INFEASIBLE")!==exists)failures++;
 const partial=[M,G,L,A,D].includes(null);
 const oldFail=(D!==null&&D!==0)||(G!==null&&G-(external?0:(A??0))<t)||((M??0)+(external?(A??0):0)>B);
 if(partial&&!oldFail&&status==="INFEASIBLE")newlyExcluded++;
 cases++;
 }
 if(failures)throw Error("enumeration mismatch");
 return {status:"PASS",cases,failures,newlyExcluded,examples:[{description:"unknown gross, known loss consumes budget",status:classify(null,null,2,0,0,2,1,false)},{description:"unknown loss, insufficient mechanical input",status:classify(0,null,null,0,0,2,1,false)},{description:"missing gross but compatible completion",status:classify(2,null,1,0,0,2,1,false)}]};
}
console.log(JSON.stringify(experiment(),null,2));
