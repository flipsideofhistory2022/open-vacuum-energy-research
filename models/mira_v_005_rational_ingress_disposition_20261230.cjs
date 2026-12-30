'use strict';
// MIRA-V-005: source-token ingress correction only. Original V004 preserved.
// Replay: node models/mira_v_005_rational_ingress_disposition_20261230.cjs
const {bound: originalBound,Q}=require('./mira_v_004_asynchronous_vi_20261230.cjs');
const TAG='MIRA-ASYNC-VI-01/quoted-rational-v1';
class InputIndeterminate extends Error {}
function fail(m){throw new InputIndeterminate(m);}
function integer(x,field){
 // No Numbers (even safe); quoted exact decimal integers only, from original raw provenance.
 if(typeof x!=='string'||x.trim()!==x||!/^(?:0|-?[1-9][0-9]*)$/.test(x))fail(field+': expected quoted canonical decimal integer');
 return x;
}
function scalar(x,field){
 if(Array.isArray(x)){
  if(x.length!==2)fail(field+': exact rational pair must have two components');
  const n=integer(x[0],field+'.numerator'),d=integer(x[1],field+'.denominator');
  if(BigInt(d)===0n)fail(field+': zero denominator');
  return [n,d];
 }
 return integer(x,field);
}
function array(x,len,field){if(!Array.isArray(x)||x.length!==len)fail(field+': invalid array shape');return x;}
function channel(x,field){
 array(x,6,field);
 const [t,l,u,k,floor,cap]=x;
 if(!Array.isArray(t)||t.length<2)fail(field+'.t: at least two samples');
 array(l,t.length,field+'.l');array(u,t.length,field+'.u');
 return {t:t.map((v,i)=>scalar(v,field+'.t['+i+']')),
 l:l.map((v,i)=>scalar(v,field+'.l['+i+']')),u:u.map((v,i)=>scalar(v,field+'.u['+i+']')),
 k:scalar(k,field+'.k'),floor:scalar(floor,field+'.floor'),cap:scalar(cap,field+'.cap')};
}
function decode(raw){
 if(typeof raw!=='string')fail('raw JSON text required, not a pre-parsed object');
 let root;try{root=JSON.parse(raw);}catch(e){fail('invalid JSON');}
 // Positional arrays disallow object keys/duplicates and unknown trailing fields.
 array(root,6,'root');if(root[0]!==TAG)fail('unknown schema');
 const v=channel(root[1],'V'),i=channel(root[2],'I'),
  start=scalar(root[3],'start'),end=scalar(root[4],'end'),
  r=BigInt(integer(root[5],'refine'));
 if(r<=0n||r>BigInt(Number.MAX_SAFE_INTEGER))fail('refine: positive safe exact integer required');
 return {v,i,start,end,refine:Number(r)};
}
function evaluateWithSolver(raw,solve){
 let a;try{a=decode(raw);}catch(e){
  if(e instanceof InputIndeterminate)return {status:'INPUT_INDETERMINATE',reason:e.message};
  throw e;
 }
 try{
  const z=solve(a.v,a.i,a.start,a.end,a.refine);
  if(!z.feasible)return {status:'INFEASIBLE_CONTRACT'};
  return {status:'SCOPED_ENCLOSURE',lower_J:z.lower.toString(),upper_J:z.upper.toString(),signFixed:z.signFixed,subintervals:z.subintervals};
 }catch(e){return {status:'COMPUTATION_OR_CONTRACT_INDETERMINATE',reason:String(e.message)};}
}
function evaluate(raw){return evaluateWithSolver(raw,originalBound);}
function run(){
 let checks=0,calls=0;
 const ck=(b,m)=>{if(!b)throw Error(m);checks++};
 const evalCount=raw=>evaluateWithSolver(raw,(...args)=>{calls++;return originalBound(...args);});
 const raw=(v,i,a,b,r='1')=>JSON.stringify([TAG,v,i,a,b,r]);
 const constCh=(t,x)=>[t,t.map(()=>x),t.map(()=>x),'0',x,x];
 const tGood=[['1800000000000000000','1000000000'],['1800000000000000129','1000000000']];
 const base=()=>[TAG,constCh(tGood,'100'),constCh(tGood,'1'),tGood[0],tGood[1],'1'];
 const good=evalCount(JSON.stringify(base()));
 ck(good.status==='SCOPED_ENCLOSURE'&&good.lower_J==='129/10000000'&&good.upper_J===good.lower_J,'valid epoch strings');
 const relative=[['0','1'],['129','1000000000']];
 const rel=evalCount(raw(constCh(relative,'100'),constCh(relative,'1'),relative[0],relative[1]));
 ck(rel.lower_J===good.lower_J&&rel.upper_J===good.upper_J,'relative epoch translation');
 // Reproduce pinned Maxwell legacy on original parsed numeric time values only.
 const numericText='[[1800000000000000000,1000000000],[1800000000000000129,1000000000]]';
 const tBad=JSON.parse(numericText);
 const v={t:tBad,l:[100,100],u:[100,100],k:0,floor:100,cap:100},
  i={t:tBad,l:[1,1],u:[1,1],k:0,floor:1,cap:1};
 const old=originalBound(v,i,tBad[0],tBad[1]);
 ck(BigInt(tBad[1][0])-BigInt(tBad[0][0])===256n,'legacy epoch gap');
 ck(old.lower.toString()==='2/78125'&&old.upper.toString()===old.lower.toString(),'legacy false point interval');
 const trueJ=new Q(129n,10000000n),oldResidual=old.lower.sub(trueJ);
 ck(oldResidual.toString()==='127/10000000','legacy false residual');
 ck(new Q(129n,10000000n).sub(trueJ).toString()==='0','true residual');
 // Atlas counterexample: fraction-looking token rounds into a safe integer.
 const atlas='[1.0000000000000001,1]',decoded=JSON.parse(atlas);
 ck(decoded[0]===1&&Number.isSafeInteger(decoded[0])&&10000000000000001n-10000000000000000n*BigInt(decoded[0])===1n,'Atlas token rounded');
 ck(JSON.parse('1000000000.00000001')===1000000000&&Number.isSafeInteger(JSON.parse('1000000000.00000001')),'fractional denominator rounds safe');
 const atlasGood=evalCount(raw(constCh(['0',['10000000000000001','10000000000000000']],'1'),
  constCh(['0',['10000000000000001','10000000000000000']],'1'),'0',['10000000000000001','10000000000000000']));
 ck(atlasGood.lower_J==='10000000000000001/10000000000000000','lossless fractional time represented as integer pair');
 // Every malformed source fails before the bound is invoked.
 const rejected=[];
 function reject(label,s){const before=calls,r=evalCount(s);ck(r.status==='INPUT_INDETERMINATE',label+' rejected');
  ck(calls===before,label+' no solver call');rejected.push({label,status:r.status,reason:r.reason});}
 function edit(fn){const x=JSON.parse(JSON.stringify(base()));fn(x);return JSON.stringify(x);}
 const rawEpoch=JSON.stringify(base()).replaceAll('["1800000000000000000","1000000000"]','[1800000000000000000,1000000000]').replaceAll('["1800000000000000129","1000000000"]','[1800000000000000129,1000000000]');
 ck(rawEpoch.includes('1800000000000000129'),'raw original numeric token retained');
 reject('numeric epoch pair',rawEpoch);
 reject('already rounded numeric epoch reserialized',JSON.stringify([TAG,constCh(tBad,'100'),constCh(tBad,'1'),tBad[0],tBad[1],'1']));
 reject('raw fractional token rounded safe',JSON.stringify(base()).replace('["1800000000000000000","1000000000"]',atlas));
 reject('raw fractional denominator rounded safe',JSON.stringify(base()).replace('["1800000000000000000","1000000000"]','["1800000000000000000",1000000000.00000001]'));
 reject('unsafe numerator',edit(x=>x[1][0][0]=[9007199254740992,'1']));
 reject('unsafe denominator',edit(x=>x[1][0][0]=['1',9007199254740992]));
 reject('safe numeric numerator still unverifiable',edit(x=>x[1][0][0]=[1,'1']));
 reject('safe numeric denominator still unverifiable',edit(x=>x[1][0][0]=['1',1]));
 reject('fractional numerator string',edit(x=>x[1][0][0]=['1.0000000000000001','1']));
 reject('fractional denominator string',edit(x=>x[1][0][0]=['1','1.0']));
 reject('zero denominator',edit(x=>x[1][0][0]=['1','0']));
 reject('one-item pair',edit(x=>x[1][0][0]=['1']));
 reject('three-item pair',edit(x=>x[1][0][0]=['1','2','3']));
 reject('null denominator',edit(x=>x[1][0][0]=['1',null]));
 reject('boolean numerator',edit(x=>x[1][0][0]=[true,'2']));
 reject('blank integer',edit(x=>x[1][0][0]=['','2']));
 reject('numeric scalar',edit(x=>x[1][3]=0));
 reject('numeric voltage',edit(x=>x[1][1][0]=100));
 reject('numeric end',edit(x=>x[4]=1));
 reject('numeric refine',edit(x=>x[5]=1));
 reject('object with duplicate keys','{"schema":1,"schema":2}');
 reject('preparsed object',base());
 reject('invalid JSON','[');
 reject('extra field',edit(x=>x.push('unexpected')));
 reject('range count mismatch',edit(x=>x[1][2].pop()));
 reject('noncanonical integer',edit(x=>x[1][3]='00'));
 reject('trailing newline integer',edit(x=>x[1][3]='0\n'));
 reject('negative zero integer',edit(x=>x[1][3]='-0'));
 reject('refine overflow',edit(x=>x[5]='9007199254740992'));
 // Valid signed rational and four original control fixtures, encoded from known exact constants.
 const signed=evalCount(raw(constCh(['0','1'],'-2'),constCh(['0','1'],['3','-2']),'0','1'));
 ck(signed.lower_J==='3'&&signed.upper_J==='3','signed fraction valid');
 const ts=(first,n)=>Array.from({length:n},(_,j)=>[String(first+4*j),'4']);
 const fixed=(t,p,k)=>[t,t.map(()=>p),t.map(()=>p),k,'0',p];
 const controls={};
 controls.falsePositive=evalCount(raw(fixed(ts(-3,6),'100','400'),fixed(ts(-1,6),'1','4'),'0','4'));
 controls.hiddenImport=evalCount(raw(fixed(ts(-2,6),'100','200'),[['0','1','2','3','4'],['0','0','0','0','0'],['0','0','0','0','0'],'6','0','3'],'0','4'));
 controls.signedOuterNotSharp=evalCount(raw([['0','2'],['1','1'],['2','2'],'0','1','2'],[['0','2'],['-1','1'],['-1','1'],'1','-1','1'],'0','2','2'));
 controls.extremeCap=evalCount(raw([['0','1'],['0','0'],['0','0'],'36028797018963968','0','1'],constCh(['0','1'],'1'),'0','1'));
 for(const [name,lo,hi] of [['falsePositive','0','400'],['hiddenImport','0','600'],['signedOuterNotSharp','-1/2','1/2'],['extremeCap','0','36028797018963967/36028797018963968']]){
  ck(controls[name].status==='SCOPED_ENCLOSURE'&&controls[name].lower_J===lo&&controls[name].upper_J===hi,name+' original valid control retained');
 }
 const infeasible=evalCount(raw([['0','1'],['0','2'],['0','2'],'0','0','2'],constCh(['0','1'],'1'),'0','1'));
 ck(infeasible.status==='INFEASIBLE_CONTRACT','infeasible data not confused with ingress error');
 return {scope:'MIRA-ASYNC-VI-01 technical owner disposition and fail-closed raw ingress',runtime:'Node '+process.version,checks,solverCallsThroughGate:calls,invalidSourceCases:rejected.length,rejected,
 legacyGap_ns:'256',intendedGap_ns:'129',legacyOutput_J:old.lower.toString(),correctedOutput_J:good.lower_J,legacyFalseResidual_J:oldResidual.toString(),correctedResidual_J:'0',atlasParsedNumerator:decoded[0],atlasExactPairOutput_J:atlasGood.lower_J,
 validControls:controls,infeasible,allPassed:true};
}
if(require.main===module)console.log(JSON.stringify(run(),null,2));
module.exports={decode,evaluate,run};

