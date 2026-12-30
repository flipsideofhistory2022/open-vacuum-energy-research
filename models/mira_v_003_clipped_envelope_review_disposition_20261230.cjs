'use strict';
// Owner receipt only. Compare pinned publication outputs; no replay of either solver.
function receipt(original, review){
  let checks=0; const ck=(b,m)=>{if(!b)throw Error(m);checks++};
  const find=x=>review.rows.find(r=>r.label===x);
  const long=find("long gap clipped input"),small=find("loose slew 1 W cap"),reflect=find("signed reflected lower"),asym=find("asymmetric capped upper"),hidden=find("hidden input");
  ck(review.checks===85&&review.rows.length===11&&review.receipt.normal_return,"review receipt");
  ck(original.allPassed&&original.assertions===1685150,"original receipt");
  const H=1000000n,C=100n,K=1000000000n,output=99990000n;
  // Exact clipped upper, independently from the two triangular deficits below the cap.
  const upperNum=C*H*K-C*C,upperDen=K;
  const signedResidualNum=output*upperDen-upperNum;
  ck(upperNum===BigInt(review.longGap.exactUpperNumerator)&&upperDen===BigInt(review.longGap.exactUpperDenominator),"exact upper rational");
  ck(long.old.upper===99975168&&long.old.feasible===true,"pinned old bound");
  ck(output-BigInt(long.old.upper)===14832n,"false positive residual");
  ck(signedResidualNum<0n&&signedResidualNum===-9999999990000n,"correct negative residual");
  ck(Math.abs(long.stable.upper-Number(upperNum)/Number(upperDen))<=2e-8,"revised engineering arithmetic");
  ck(review.longGap.oldResidual_J===14832&&review.longGap.stableResidual_J<0,"review verdict");
  const actualRamp=100n,plateau=H-2n*actualRamp,actualInput=C*(plateau+actualRamp);
  ck(actualInput===output&&C<=K*actualRamp,"admissible ordinary input");
  ck(BigInt(long.old.upper)<actualInput,"old upper excludes actual alternative");
  const bNum=9999n**2n,bDen=20000n;
  ck(Number(bNum)/Number(bDen)===review.longGap.idealBufferMaxRelative_J,"ideal buffer");
  ck(Math.abs(Number(bNum*2n)/Number(bDen)-review.longGap.idealBufferCapacity_J)<1e-9,"buffer capacity");
  const smallDen=2n**55n,smallNum=smallDen-1n;
  ck(small.old.upper===0&&small.stable.upper===1&&2n*smallNum>smallDen,"one watt extreme");
  ck(reflect.old.lower===-long.old.upper&&reflect.stable.lower===-long.stable.upper,"reflection");
  const asymNum=2n*5n*4n*4n-(5n-1n)**2n-(5n-3n)**2n,asymDen=2n*4n;
  ck(asymNum===140n&&asymDen===8n&&asym.stable.upper===17.5,"asymmetric cap geometry");
  ck(hidden.old.upper===original.hidden.inputBounds_J[1]&&hidden.stable.upper===1000&&original.hidden.correctedNetInterval_J[0]===0,"original synthetic result retained");
  ck(Math.abs(hidden.stable.lower-10/396)<1e-14,"original reflected bound correction");
  return {scope:"MIRA-INTERSAMPLE-01 owner disposition of MAXWELL-V-007",checks,allPassed:true,receiptKind:"exact integer/rational arithmetic and pinned output comparison; no owner or reviewer solver replay",exactUpper:{numerator:upperNum.toString(),denominator:upperDen.toString()},exactCorrectedResidual:{numerator:signedResidualNum.toString(),denominator:upperDen.toString()},oldResidual_J:14832,correctedResidual_J:Number(signedResidualNum)/Number(upperDen),actualInput_J:Number(actualInput),actualOutput_J:Number(output),actualNet_J:0,bufferCapacity_J:Number(bNum*2n)/Number(bDen),smallExactUpper:{numerator:smallNum.toString(),denominator:smallDen.toString()},asymmetricExactUpper:{numerator:asymNum.toString(),denominator:asymDen.toString()},originalHiddenUpper_J:hidden.stable.upper,originalHiddenLower_J:hidden.stable.lower,reviewAssertions:review.checks,reviewReportedMaxControlResidual_J:review.maxControlResidual};
}
if(require.main===module){const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..');const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));console.log(JSON.stringify(receipt(read('results/mira_v_002_intersample_energy_20261230.json'),read('results/maxwell_v_007_clipped_envelope_gate_20261230.json')),null,2));}
module.exports={receipt};
