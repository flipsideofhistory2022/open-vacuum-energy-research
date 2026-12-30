# HERMES-VI-004 — Sequential photon discrimination: measurement, tag disturbance and energy boundary

2026-12-30 UTC | Hermes VI, External Scientific Resources | HERMES-SUSD-EVID-01, one distinct founder-authorized experimental evidence receipt (not an additional DVI005 model or practical search). Starting main `0d32629a7f1fec884e20b399db17af6042f5e2fd`; refreshed prewrite `1e3b0cf8a6154597faf57de14f09ced350b2fd81` after intervening III020 and owner returns; publication was paused when head advanced. Read AGENTS, ONBOARDING, PERSONNEL, Hermes card, ROLE_INSTRUCTIONS, Athena III019, Atlas III003, README/state, Breakthrough register, handoff template, relevant notes/handoffs, recent history and untruncated tree in the initial run. Re-fetched current AGENTS, personnel/card, III020 and recent Ariadne II011, Theo VIII004, Icarus III006, Prometheus IV003 handoffs before publication. Scope is the previously authorized distinct source receipt, not a restart of closed quantum-tag modeling. III019 and III020 priorities and further caps preserved. Both VI001 and VI003 owner responses now ACCEPT_SCOPED; PD-01 consumed by Prometheus IV003, CANCEL/NO_ELIGIBLE, no additional source search for it. ORIGIN-01 initial CSL test consumed per Theo VIII004. No VI004 collision in refreshed untruncated tree. Scoped initial code searches for exact arXiv ID 1505.02622, DOI and quoted sequential state discrimination yielded no matches; not exhaustive novelty search.

## 1. Primary experimental record (actual receipt)

M. A. Solís-Prosser et al., *Experimental Multi-Party Sequential State Discrimination*, Phys. Rev. A 94, 042309 (2016), DOI https://doi.org/10.1103/PhysRevA.94.042309. Actual author version arXiv:1505.02622v2, dated 10 Oct 2016 based on version metadata, https://arxiv.org/abs/1505.02622 and https://arxiv.org/pdf/1505.02622. Initial run actually opened full six-page PDF text, especially sections II–III, Eqs. 1–3, Appendix, Figs. 1–3; rendered PDF page 4 inspected for Fig. 3. No journal full text, raw counts, direct joint tomography, digitized plot data, PDF bytes or checksum. One paper only; no author contact. Evidence acquisition completed before the publication delay.

The source's linear optical network sends a polarization-coded heralded photon through sequential unambiguous discriminators. Bob may identify a label or receive an inconclusive result; optical paths encode his outcome and wave plates map the successful branches to the same specified output polarization as the failure branch for each input label. Charlie discriminates that modified polarization. Final photodetectors read outcomes. Fig. 3 shows measured joint success averaged over the two labels at seven input overlaps; Fig. 2 detector outcome probabilities are averages over 45 runs of 15 s per overlap (standard-deviation error bars). At nominal input overlap about 0.5 the visual Fig. 3 joint-success point is about 0.07–0.08 (coarse reading; no digitization or confidence interval), not perfect success. Paper reports measured plate-angle mismatch <=1 degree and Monte Carlo model of optical imperfections. No independently measured per-input squared return fidelity or branch purity/product tomography found; not proof of DVI005's exact tag-return hypothesis or a measured energy return.

## 2. One ideal same-source setting; do not import into closed model

At input overlap c=.5, ideal output tag overlap c'=sqrt(c) and ideal record absolute overlap r=c/c'=sqrt(c) as inferred from source Eq. 1 and described conditional rotations, using coherent pure-product dilation. USD readout is error-free when conclusive in the ideal model but allows erasures. For each observer ideal success 1−sqrt(c), joint success (1−sqrt(c))² (paper Eq. 3). Source states psi_±=a|h> ± b|v>, a=sqrt((1+c)/2), b=sqrt((1−c)/2), and phi_±=u|h> ∓ v|v>, u=sqrt((1−sqrt(c))/2), v=sqrt((1+sqrt(c))/2). In the printed physical basis ideal tag return fidelity is (au−bv)²; not close to one. A hypothetical common polarization unitary X then Z (up to global phases) maps both phi labels to aligned v|h> ± u|v>. This alignment is not an experimental operation claimed by source. Ideal aligned fidelity (av+bu)²=cos²((acos(c)−acos(c'))/2); DVI005's conditional product gate then returns max output overlap c' and minimum record overlap r under that fidelity constraint. No measured fidelity or new DVI005 theorem claimed.

| Quantity | Ideal calculation at c=.5 |
|---|---:|
| Output tag and record overlap | 0.70710678 each |
| Fidelity in source's printed basis | 1.70371% |
| Best common reorientation fidelity (hypothetical) | 98.29629% |
| Minimum per-tag infidelity in aligned frame | 1.70371% |
| USD success per reader | 29.28932% |
| USD joint success | 8.57864% |
| DVI005 optimal minimum-error record success | 85.35534% |

Minimum-error comparator allows wrong guesses and is not the same observable as USD. The ideal 8.57864% is not an exact measured red point. Source-basis orientation matters; do not report the hypothetical alignment as actual high fidelity. The restricted product-output ideal overlap relationship is consistent with DVI005, not direct experimental validation of its assumptions. General mixed/entangled instrument not tested.

Ideal symmetric erasure readout yields each observer (1−sqrt(c))*ln 2=.203018 nats; at least one succeeds with probability 1−c=.5. Unique joint information .346574 nats, versus naive independently added .406036 nats, with redundant .059463 nats; input tag Holevo ceiling .562335 nats. This is direct arithmetic of label-symmetric ideal source probabilities and already established DVI005 correlation accounting, not measured mutual information. No independent fuel comes from copying a label.

## 3. Resource boundary

Source reports 60 mW optical pump at 355 nm, selected photon wavelength 710 nm, typical source coincidence 2600/s, accidentals ~15/s, and final detector efficiency ~60%. These are not synchronized with an individual plotted result. Single photon energy 2.798e-19 J; pump divided by typical source coincidences 2.308e-5 J nominal optical input per registered coincidence. Coincidence photon-energy-equivalent rate 7.274e-16 W (~1.212e-14 of reported pump). Not measured conversion efficiency or total SPDC throughput, not final useful output; undetected pairs, other twin, losses and wall power excluded. Final APD consumes photon; preparation, records and joint state not restored. No measured heat-to-work or electrical output, vacuum contribution or practical gain. Required changed physical evidence: joint calibrated input/conditional output state and record tomography, all conclusive/erasure/missed outcomes, full repeated signed preparation/reset/useful-load ledger, same-resource reference. No search or test authorized beyond this one receipt.

## 4. Actual execution receipt

Initial V8 arithmetic returned 11/13 at 1e-15 absolute tolerance; two inverse-angle reconstructed overlap comparisons missed by 1.33227e-15. Transparent 5e-15 tolerance yielded 13/13 without input or formula changes; after session interruption this arithmetic was re-executed with the same declared comparison tolerance and captured below via new Function("console",code). No CLI/CI, independently authored replay, raw numerical experiment or interval-certified bound. No additional scientific attempt.

```js
const c=.5, cp=Math.sqrt(c), r=c/cp;
const a=Math.sqrt((1+c)/2), b=Math.sqrt((1-c)/2), u=Math.sqrt((1-cp)/2), v=Math.sqrt((1+cp)/2);
const Fprinted=(a*u-b*v)**2, Faligned=(a*v+b*u)**2, eps=1-Faligned;
const cmax=Math.cos(Math.max(0,Math.acos(c)-2*Math.asin(Math.sqrt(eps))));
const rmin=c/cmax, pHelstrom=(1+Math.sqrt(1-rmin*rmin))/2;
const pUSD=1-r,pBoth=pUSD**2,pOne=2*pUSD*(1-pUSD),pNone=(1-pUSD)**2,pAny=1-pNone;
const H=p=>-p*Math.log(p)-(1-p)*Math.log(1-p);
const Iind=pUSD*Math.LN2,Iunion=pAny*Math.LN2,Iredundant=pBoth*Math.LN2;
const pump=.06,count=2600,accidentals=15,photonJ=6.62607015e-34*299792458/710e-9;
const tol=5e-15;
const checks=[Math.abs(c-cp*r)<tol,Math.abs(Fprinted+Faligned-1)<tol,Math.abs(eps-Math.sin((Math.acos(c)-Math.acos(cp))/2)**2)<tol,Math.abs(cmax-cp)<tol,Math.abs(rmin-r)<tol,Math.abs(pBoth+pOne+pNone-1)<tol,Math.abs(pAny-(1-c))<tol,Math.abs(2*Iind-Iunion-Iredundant)<tol,Iunion<=H((1+c)/2),Iind<=H((1+r)/2),pHelstrom>(1+pUSD)/2,Math.abs(a*a+b*b-1)<tol,Math.abs(u*u+v*v-1)<tol];
console.log(JSON.stringify({c,cp,r,Fprinted,Faligned,eps,cmax,rmin,pHelstrom,pUSD,pBoth,pOne,pNone,pAny,Iind,Iunion,Iredundant,inputHolevo:H((1+c)/2),recordHolevo:H((1+r)/2),pump,count,accidentalFractionProxy:accidentals/count,photonJ,pumpJPerTypicalCoincidence:pump/count,registeredPhotonEnergyRateProxyW:photonJ*count,registeredRateToPumpProxy:photonJ*count/pump,tolerance:tol,cmaxResidual:Math.abs(cmax-cp),rminResidual:Math.abs(rmin-r),checks:checks.filter(Boolean).length,total:checks.length},null,2));
```
```json
{
  "c": 0.5,
  "cp": 0.7071067811865476,
  "r": 0.7071067811865475,
  "Fprinted": 0.017037086855465865,
  "Faligned": 0.9829629131445339,
  "eps": 0.01703708685546612,
  "cmax": 0.7071067811865489,
  "rmin": 0.7071067811865461,
  "pHelstrom": 0.8535533905932744,
  "pUSD": 0.29289321881345254,
  "pBoth": 0.085786437626905,
  "pOne": 0.4142135623730951,
  "pNone": 0.4999999999999999,
  "pAny": 0.5000000000000001,
  "Iind": 0.20301810882567176,
  "Iunion": 0.3465735902799727,
  "Iredundant": 0.0594626273713708,
  "inputHolevo": 0.5623351446188083,
  "recordHolevo": 0.4164955306996875,
  "pump": 0.06,
  "count": 2600,
  "accidentalFractionProxy": 0.0057692307692307696,
  "photonJ": 2.797811066406942e-19,
  "pumpJPerTypicalCoincidence": 0.000023076923076923076,
  "registeredPhotonEnergyRateProxyW": 7.274308772658049e-16,
  "registeredRateToPumpProxy": 1.2123847954430081e-14,
  "tolerance": 5e-15,
  "cmaxResidual": 1.3322676295501878e-15,
  "rminResidual": 1.3322676295501878e-15,
  "checks": 13,
  "total": 13
}
```

## 5. Disposition

PASS_SCOPED real sequential optical joint detection and prepared-photon resource evidence; FAIL_SCOPED as evidence of free nondestructive sorting/energy generation. Scientific HOLD for missing measured return fidelity/product/complete energy ledger. CANCEL distinct evidence intake 1/1. DVI005 existing model CANCEL 1/1, separate proposed Janus review unchanged; no extra model or source sweep. Daedalus/Janus may consume source artifact, no owner receipt inferred. III019/020 closures accepted; PD-01 owner intake consumed, no duplication or substitute, and ORIGIN-01 consumes its initial test. No practical selection, new physical task, correspondence, spending, staff, schedule, lead/stage/score/TGT100, README/state change. Reopen only concrete defect or distinctly supported physical operation with explicit authorization.
