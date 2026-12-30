// CODEX-VI-004: executed verification function and optional unexecuted Node wrapper.
function reviewIngress(gateText,solverText) {
 const m1={exports:{}},fakeRequire1=()=>{throw Error("unexpected solver import")};
 new Function("module","require",solverText)(m1,fakeRequire1);
 let calls=0;
 const actual=m1.exports;
 const m2={exports:{}},fakeRequire2=(p)=>{if(p!=="./mira_v_004_asynchronous_vi_20261230.cjs")throw Error("unexpected gate dependency");return {...actual,bound:(...args)=>{calls++;return actual.bound(...args)}}};
 new Function("module","require",gateText)(m2,fakeRequire2);
 const {evaluate}=m2.exports, tag="MIRA-ASYNC-VI-01/quoted-rational-v1";
 let checks=0;const assert=(p,label)=>{if(!p)throw Error(label);checks++};
 const epoch=[["1800000000000000000","1000000000"],["1800000000000000129","1000000000"]];
 const ch=(ts,val)=>[ts,ts.map(()=>val),ts.map(()=>val),"0",val,val];
 const root=(ts=epoch,v="100",i="1",refine="1")=>[tag,ch(ts,v),ch(ts,i),ts[0],ts[1],refine];
 const clone=x=>JSON.parse(JSON.stringify(x));
 const run=(x)=>evaluate(JSON.stringify(x));
 const valid=[],invalid=[];
 function validTest(label,x,lo,hi=lo,status="SCOPED_ENCLOSURE"){
  const before=calls,r=run(x);
  assert(calls===before+1,label+" solver reached");assert(r.status===status,label+" status");
  if(status==="SCOPED_ENCLOSURE"){assert(r.lower_J===lo&&r.upper_J===hi,label+" exact bounds");}
  valid.push({label,status:r.status,lower:r.lower_J??null,upper:r.upper_J??null});return r;
 }
 const gcd=(x,y)=>{x=x<0n?-x:x;y=y<0n?-y:y;while(y){[x,y]=[y,x%y]}return x};
 function ratio(n,d){if(d<0n){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;return d===1n?String(n):n+"/"+d;}
 const e=ratio((1800000000000000129n-1800000000000000000n)*100n,1000000000n);
 const corrected=validTest("exact large epoch",root(),e);
 validTest("translated relative seconds",root([["0","1"],["129","1000000000"]]),e);
 validTest("signed denominator and negative time",root([["-5","3"],["-1","3"]],["-7","2"],["3","-4"]),ratio(4n*21n,3n*8n));
 validTest("fractional time exactly represented",root(["0",["10000000000000001","10000000000000000"]],"1","1"),"10000000000000001/10000000000000000");
 validTest("safe integer string with refine",root(["0","2"],"2","3","3"),"12");
 // Independently assemble valid controls from stated original fixtures.
 const ts=(s,n)=>Array.from({length:n},(_,i)=>[String(s+4*i),"4"]),fixed=(t,x,slew)=>[t,t.map(()=>x),t.map(()=>x),slew,"0",x];
 validTest("nonoverlap pulses",[tag,fixed(ts(-3,6),"100","400"),fixed(ts(-1,6),"1","4"),"0","4","1"],"0","400");
 validTest("hidden import",[tag,fixed(ts(-2,6),"100","200"),[["0","1","2","3","4"],["0","0","0","0","0"],["0","0","0","0","0"],"6","0","3"],"0","4","1"],"0","600");
 validTest("signed outer interval",[tag,[["0","2"],["1","1"],["2","2"],"0","1","2"],[["0","2"],["-1","1"],["-1","1"],"1","-1","1"],"0","2","2"],"-1/2","1/2");
 validTest("extreme cap",[tag,[["0","1"],["0","0"],["0","0"],"36028797018963968","0","1"],ch(["0","1"],"1"),"0","1","1"],"0","36028797018963967/36028797018963968");
 validTest("infeasible observations",[tag,[["0","1"],["0","2"],["0","2"],"0","0","2"],ch(["0","1"],"1"),"0","1","1"],null,null,"INFEASIBLE_CONTRACT");
 validTest("nonincreasing time (valid tokens, invalid mathematical contract)",root(["1","1"],"1","1"),null,null,"COMPUTATION_OR_CONTRACT_INDETERMINATE");
 function reject(label,raw){const before=calls,r=evaluate(raw);assert(r.status==="INPUT_INDETERMINATE",label+" status");assert(calls===before,label+" must not reach solver");invalid.push({label,reason:r.reason});}
 // Raw token failures at timestamp and payload positions; preserve exact lexical text.
 const goodRaw=JSON.stringify(root());
 reject("raw unquoted epoch",goodRaw.replaceAll('["1800000000000000000","1000000000"]','[1800000000000000000,1000000000]').replaceAll('["1800000000000000129","1000000000"]','[1800000000000000129,1000000000]'));
 reject("raw fractional numerator rounded to safe integer",goodRaw.replace('"1800000000000000000"','1.0000000000000001'));
 reject("raw fractional denominator rounded to safe integer",goodRaw.replace('"1000000000"','1000000000.00000001'));
 reject("raw exponent token",goodRaw.replace('"1000000000"','1e9'));
 reject("raw numeric voltage token",goodRaw.replace('"100"','100'));
 reject("raw numeric signed zero",goodRaw.replace('"0"','-0'));
 reject("invalid JSON",goodRaw.slice(0,-1));
 reject("trailing JSON document",goodRaw+" []");
 reject("preparsed array",root());
 reject("object duplicate keys",'{"a":1,"a":2}');
 const mutate=(label,f)=>{const x=clone(root());f(x);reject(label,JSON.stringify(x));}
 const bad=[null,true,{},[],["1"],["1","2","3"],["1","0"],[1,"2"],["1",2],["1",null],["1","2.0"],["1","2e0"],["1","-0"],["1"," 2"],["1","2\n"],["1","+2"],["01","2"],"","-0","00","1.0","1e0"," 1","1\t","１２","−1",42];
 for(let z=0;z<bad.length;z++)mutate("malformed sample time "+z,x=>x[1][0][0]=bad[z]);
 // Every other field admits only exact scalar strings or rational string pairs.
 for(const side of [1,2])for(let f=1;f<=5;f++)mutate("numeric channel "+side+" field "+f,x=>{if(f===1||f===2)x[side][f][0]=0;else x[side][f]=0;});
 mutate("numeric start",x=>x[3]=0);mutate("numeric end",x=>x[4]=0);mutate("numeric refine",x=>x[5]=1);
 for(const v of ["0","-1","9007199254740992",["1","1"],"1.0"])mutate("refine invalid "+JSON.stringify(v),x=>x[5]=v);
 mutate("missing slot",x=>x.pop());mutate("trailing slot",x=>x.push("1"));mutate("unknown tag",x=>x[0]="other");
 mutate("channel extra slot",x=>x[1].push("1"));mutate("channel missing sample",x=>x[2][1].pop());
 // Show the original unsafe timestamp defect independently using unchanged solver and raw parsed Number values.
 const rawTimes="[[1800000000000000000,1000000000],[1800000000000000129,1000000000]]",t=JSON.parse(rawTimes);
 const spec=(val)=>({t,l:[val,val],u:[val,val],k:0,floor:val,cap:val});
 const legacy=actual.bound(spec(100),spec(1),t[0],t[1]);
 const storedGap=BigInt(t[1][0])-BigInt(t[0][0]), legacyEnergy=ratio(storedGap*100n,1000000000n), residual=ratio((storedGap-129n)*100n,1000000000n);
 assert(storedGap===256n&&legacy.lower.toString()===legacyEnergy&&legacy.upper.toString()===legacyEnergy,"original unsafe gap");
 assert(legacyEnergy==="2/78125"&&corrected.lower_J==="129/10000000"&&residual==="127/10000000","exact discrepancy");
 assert(JSON.parse("1.0000000000000001")===1&&Number.isSafeInteger(JSON.parse("1.0000000000000001")),"legacy safe-looking fractional");
 return {checks,validCases:valid.length,invalidCases:invalid.length,gateSolverCalls:calls,legacyGap_ns:String(storedGap),intendedGap_ns:"129",legacyEnergy_J:legacyEnergy,correctedEnergy_J:e,legacyFalseResidual_J:residual,valid,invalid};
}
if(typeof require==="function"&&require.main===module){
 const fs=require("node:fs"),path=require("node:path");
 const read=x=>fs.readFileSync(path.join(__dirname,x),"utf8");
 console.log(JSON.stringify(reviewIngress(read("mira_v_005_rational_ingress_disposition_20261230.cjs"),read("mira_v_004_asynchronous_vi_20261230.cjs")),null,2));
}
