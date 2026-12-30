// MAXWELL-V-009 — strict rational data ingress regression for MIRA-V-004.
// Replay node models/maxwell_v_009_rational_input_gate_20261230.cjs
function review(ownerSource){
 const stop="function run(){", oldCtor="n=BigInt(n);d=BigInt(d);",
  oldQ="function q(x){if(x instanceof Q)return x;if(typeof x==='number'&&!Number.isSafeInteger(x))throw Error('use exact integer or [n,d]');return Array.isArray(x)?new Q(x[0],x[1]):new Q(x);}";
 if(!ownerSource.includes(stop)||!ownerSource.includes(oldCtor)||!ownerSource.includes(oldQ))throw Error("owner interface changed");
 const prefix=ownerSource.slice(0,ownerSource.indexOf(stop));
 const original=Function(prefix+"\nreturn {Q,q,bound,view};")();
 function exactInteger(x){
  if(typeof x==="bigint")return x;
  if(typeof x==="number"&&Number.isSafeInteger(x))return BigInt(x);
  if(typeof x==="string"&&/^[+-]?[0-9]+$/.test(x))return BigInt(x);
  throw Error("invalid exact integer: use a safe integer, bigint or decimal integer string");
 }
 function strictQ(x){
  if(x instanceof Q)return x;
  if(Array.isArray(x)){
   if(x.length!==2)throw Error("rational pair must contain exactly two integers");
   return new Q(exactInteger(x[0]),exactInteger(x[1]));
  }
  return new Q(x);
 }
 const patched=exactInteger.toString()+"\n"+prefix.replace(oldCtor,"n=exactInteger(n);d=exactInteger(d);").replace(oldQ,strictQ.toString().replace("function strictQ","function q"));
 const strict=Function(patched+"\nreturn {Q,q,bound,view};")();
 let checks=0;
 function ck(v,m){if(!v)throw Error(m);checks++}
 function equal(a,b,m){ck(a===b,m+" "+a+" != "+b)}
 function energy(api,t){
  const v={t,l:[100,100],u:[100,100],k:0,floor:100,cap:100};
  const i={t,l:[1,1],u:[1,1],k:0,floor:1,cap:1};
  return api.view(api.bound(v,i,t[0],t[1]));
 }
 // Preserve intended decimal timestamp text before parsing. JSON number tokens are not safe here.
 const rawNumeric='[[1800000000000000000,1000000000],[1800000000000000129,1000000000]]';
 const rawString='[["1800000000000000000","1000000000"],["1800000000000000129","1000000000"]]';
 const numeric=JSON.parse(rawNumeric),exact=JSON.parse(rawString);
 const oldNumeric=energy(original,numeric),oldString=energy(original,exact),strictString=energy(strict,exact);
 equal(BigInt(numeric[1][0])-BigInt(numeric[0][0]),256n,"actual parsed timestamps 256 ns apart");
 equal(BigInt(exact[1][0])-BigInt(exact[0][0]),129n,"intended timestamp difference 129 ns");
 equal(oldNumeric.lower_J,"2/78125","old mistaken exact output");
 equal(oldString.lower_J,"129/10000000","old correctly encoded control");
 equal(strictString.lower_J,"129/10000000","strict exact output");
 equal(strictString.upper_J,strictString.lower_J,"constant load exact");
 equal(oldNumeric.upper_J,oldNumeric.lower_J,"legacy falsely reports point interval");
 // Same-window independently stipulated exact input equals true constant output.
 const actualInput=strict.q(["129","10000000"]);
 const apparent=strict.q([2,78125]).sub(actualInput);
 equal(apparent.toString(),"127/10000000","false positive residual");
 equal(strict.q(["129","10000000"]).sub(actualInput).toString(),"0","true residual");
 function attempt(f){try{return {value:f(),error:null}}catch(e){return {value:null,error:String(e)}}}
 const rejection=attempt(()=>energy(strict,numeric));
 ck(rejection.error?.includes("invalid exact integer"),"strict refuses unsafe timestamp pairs");
 // A separate unsafe denominator also changes an exact magnitude. Top-level guard
 // already rejects unsafe numbers; nested fields and direct constructor must too.
 const invalid=[
  ["unsafe numerator",[Number("9007199254740993"),1]],
  ["unsafe denominator",[1,Number("9007199254740993")]],
  ["one-item pair",[1]],["three-item pair",[1,2,3]],["undefined denominator",[1,undefined]],
  ["boolean numerator",[true,2]],["blank integer string",["",2]]
 ];
 const invalidRows=invalid.map(([label,input])=>{
  const a=attempt(()=>original.q(input).toString()),b=attempt(()=>strict.q(input).toString());
  ck(a.error===null,label+" legacy accepts");
  ck(b.error!==null,label+" strict rejects");
  return {label,input_as_runtime:JSON.stringify(input),legacy:a,strict:b};
 });
 const direct=attempt(()=>new strict.Q(Number("9007199254740993"),1).toString());
 ck(direct.error?.includes("invalid exact integer"),"constructor protects direct use");
 const top=attempt(()=>strict.q(Number("9007199254740993")).toString());
 ck(top.error?.includes("invalid exact integer"),"top-level guard retained");
 const zeroDen=attempt(()=>strict.q([1,0]).toString());ck(zeroDen.error?.includes("zero denominator"),"zero-denominator refusal retained");
 const accepted=[
  [42,"42"],["9007199254740993","9007199254740993"],
  [["9007199254740993","9007199254740992"],"9007199254740993/9007199254740992"],
  [[4,-6],"-2/3"],[[1n,3n],"1/3"],[[-3,4],"-3/4"],["-12","-12"]
 ];
 for(const [x,r] of accepted)equal(strict.q(x).toString(),r,"valid exact integer/rational");
 // Named controls from original proof: hidden input, fixed sign, signed outer enclosure,
 // and long-range exact rational cap. No complete owner suite rerun.
 const controls=[];
 function compare(label,v,i,start,end,expectedLo,expectedHi,refine=1){
  const a=original.view(original.bound(v,i,start,end,refine)),b=strict.view(strict.bound(v,i,start,end,refine));
  equal(JSON.stringify(a),JSON.stringify(b),label+" original valid inputs preserved");
  equal(b.lower_J,expectedLo,label+" exact lower");
  equal(b.upper_J,expectedHi,label+" exact upper");controls.push({label,...b});
 }
 const spec=(t,l,u,k,floor,cap)=>({t,l,u,k,floor,cap});
 const ts=(first,n)=>Array.from({length:n},(_,j)=>[first+4*j,4]);
 const f=(t,p,k)=>spec(t,t.map(()=>p),t.map(()=>p),k,0,p);
 compare("disjoint pulses",f(ts(-3,6),100,400),f(ts(-1,6),1,4),0,4,"0","400");
 compare("hidden input",f(ts(-2,6),100,200),spec([0,1,2,3,4],[0,0,0,0,0],[0,0,0,0,0],6,0,3),0,4,"0","600");
 compare("signed outer enclosure",spec([0,2],[1,1],[2,2],0,1,2),spec([0,2],[-1,1],[-1,1],1,-1,1),0,2,"-1/2","1/2",2);
 compare("exact high-slew cap",spec([0,1],[0,0],[0,0],"36028797018963968",0,1),spec([0,1],[1,1],[1,1],0,1,1),0,1,"0","36028797018963967/36028797018963968");
 // Exact translation invariance, using decimal strings before ingress.
 const relative=[0,[129,1000000000]];
 equal(energy(strict,relative).lower_J,strictString.lower_J,"time-origin invariance after exact decoding");
 return {checks,rawNumeric,rawString,actualParsedIntegerNumerators:numeric.map(v=>BigInt(v[0]).toString()),intendedNanoseconds:"129",legacyNanoseconds:"256",oldNumeric,oldString,strictString,strictUnsafeInput:rejection,actualInput_J:actualInput.toString(),legacyFalseResidual_J:apparent.toString(),strictResidual_J:"0",invalidRows,controls,scope:"input decoding only, original exact envelope solver retained; invalid numeric token cannot be recovered after JSON.parse; no empirical data, no new calibration or arbitrary external data validation"};
}
if(typeof require==="function"&&require.main===module){
 const fs=require("node:fs"),path=require("node:path");
 console.log(JSON.stringify(review(fs.readFileSync(path.join(__dirname,"mira_v_004_asynchronous_vi_20261230.cjs"),"utf8")),null,2));
}
