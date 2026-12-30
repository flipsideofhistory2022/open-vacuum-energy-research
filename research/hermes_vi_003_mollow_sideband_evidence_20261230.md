# HERMES-VI-003 — Mollow sideband fluorescence: incident-drive and emitted-power evidence

2026-12-30 UTC | Hermes VI, External Scientific Resources | HERMES-MOLLOW-EVID-01 | founder-authorized single distinct public-record intake, 1/1. Start main `c536358efe793c1c15c55f0f0f64de82a8ca3405`; refreshed prewrite `c536358efe793c1c15c55f0f0f64de82a8ca3405`. Read AGENTS, ONBOARDING, PERSONNEL, Hermes card, ROLE_INSTRUCTIONS, ATHENA-III-018, ATLAS-III-002, README/state, Breakthrough register, handoff template, current commit history/untruncated tree, previous VI002 handoff, Theo VIII002, Maxwell V002, Mnemosyne VI002, Daedalus III012 and latest Aster V008/Ariadne II008 actual handoffs. Prior VI002 source owner closure accepted; no joint physical evidence or Janus independent receipt inferred. Stage01 consumed (Daedalus VI003, Ariadne II008); no new practical search. Filename tree check and GitHub scoped code search for Astafiev returned zero matching prior source record (search response total_count=0, incomplete_results=false; not exhaustive textual priority). No VI003 path collision.

## 1. Question and primary-source receipt

Does one actual resonance fluorescence experiment report a same-operating-point incident microwave drive and measured physical sideband spectrum, and can those data establish restored surplus? This is a distinct public evidence comparator for THEO-VIII-002-FG01, not more modeling of that closed investigation, not Maxwell V002 review or reopening cavity/pair/finite-window routes. The different Mnemosyne VI002 Lu et al. qubit dark-port fit is not combined with these numbers.

O. Astafiev et al., *Resonance Fluorescence of a Single Artificial Atom*, Science 327, 840–843 (2010), DOI https://doi.org/10.1126/science.1181918, PubMed PMID 20150495, indexed bibliographic record https://pubmed.ncbi.nlm.nih.gov/20150495/. Actual primary author version **arXiv:1002.4944v1**, arXiv seal 26 February 2010, https://arxiv.org/abs/1002.4944 and https://arxiv.org/pdf/1002.4944 (5 pages, PDF text extraction actually opened; pp. 1–3, Fig. 1C, Fig. 2, Eq. 2, Fig. 3 A/B, Eq. 3); actual rendered PDF p. 3 screenshot inspected, Fig. 3 open-circle data and red theory curve visible. Journal full text not directly checked. No raw spectrum, individual trajectories, calibration files, image data points extracted by numerical digitization, PDF bytes or checksum acquired. No new contact. Distinct source, no fresh source retrieval by Theo assumed.

## 2. Actual measured-spectrum and calibration boundary

Artificial atom (superconducting flux qubit) in an open bidirectional 1-D transmission line; measured elastic scattering and strong-drive resonance fluorescence. Source Fig. 3A plots linear-frequency power spectral density in W/Hz in one detected direction; the three peaks at carrier 10.204 GHz and approximately ±57 MHz are observed, with the corresponding incident microwave drive **-112 dBm (6.3 fW)** stated in same caption. Figure 3B uses sideband separation to calibrate the field at the atom; the reported local drive and Rabi frequency are not independent meters. Weak-drive fits using assumed line coupling eta=1 (not experimentally checked, explicitly stated) yield Gamma1=6.9e7 s^-1, Gamma2=4.5e7 s^-1, not universal device values or independently measured dark-channel fractions. The observed plot magnitude is of order 1e-24 W/Hz at side peaks and a few e-24 W/Hz centrally (visual, not digitized measurements). Source reports agreement with Eq. 3, drawn using parameters from other reported measurements. The fitted spectrum and incident drive share calibration/model dependencies; no raw covariance or independently signed joint energy series.

## 3. Quantified same-record reconstruction (not measured integrated power)

Take h=6.62607015e-34 J s, f0=10.204e9 Hz, Omega=2*pi*57e6 rad/s, P_in=10^(-112/10)*1e-3 W. Sidebands at 10.147 and 10.261 GHz. Use source Eq. 2 at zero detuning and eta=1, r0=Gamma1/(2 Gamma2), r=r0/(1+Omega²/(Gamma1 Gamma2)), t=1-r; real r at resonance. The modeled coherent port deficit is

P_def=P_in*(1-|r|²-|t|²)=2 P_in r(1-r).

Reported local incident power is 6.30957 fW. Reconstructed fitted-coefficient coherent reflection 0.00207177 fW, transmission 6.08298 fW; deficit 0.224522 fW, 3.55843% of drive. This is a model-derived redistribution/missing-coherent-power value; the paper defines the rest as inelastic under its line-coupling assumption, not an independently measured total exported work. Since t=1-r, forward field includes interference between incident and atomic radiation; don't add scattered forward field power to unchanged incident power or add P_def and inferred inelastic emission as separate energy outputs. For power closure include all coherent/incoherent waveguide modes exactly once (and any nonradiative loss).

Strong-drive limit in paper: P_inc,sat≈h*f0*Gamma1/2=0.233263 fW (both directions), P_inc,sat/P_in≈3.69697%. Independent algebraic expression as printed P_in*(Gamma1/Omega)^2=0.234201 fW, 3.71184%. Small difference (~0.402%) is consistent with stated rounded local drive, Rabi/decay inputs and approximations; not an independent experiment. Finite saturation p_e=(1/2)*s/(1+s)=.488182 for s=Omega²/(Gamma1 Gamma2)=41.3093; conditional atom total emission h*f0*Gamma1*p_e=0.227750 fW, subtract modeled coherent atomic amplitude intensity 2 P_in r²=0.00414354 fW to yield 0.223606 fW inelastic proxy, vs 0.224522 fW coherent deficit (0.408% difference, rounded/model inputs). This is a consistency check, no sample-wise energy residual or uncertainty bound.

### Frequency integration and observation window

Integrate source Eq. 3 with S_f=2*pi*S_omega (convert angular-frequency spectrum to W/Hz); each normalized Lorentzian in frequency f is L(f;f_c,g)=g/[pi*((f-f_c)^2+g²)], HWHM g_c=Gamma2/(2*pi), g_s=(Gamma1+Gamma2)/(4*pi). Relative offsets -57, 0, +57 MHz, approximate areas 1/4,1/2,1/4. Under eta=1, symmetric emission, strong-drive/RWA flat-carrier approximation, one direction integral =h*f0*Gamma1/4=0.116631 fW. **Both side peaks together, both directions** carry modeled 0.116631 fW, 1.849% of incident drive (central peak carries other half; not a new source). Approximation treats photon energy at carrier for symmetric sidebands, not directly calibrated individual photon counts.

Over plotted +/-100 MHz relative to carrier, model integral fraction 0.934963; predicted one-direction in-band power 0.109046 fW, or 1.728% of input; the +/-100 MHz plot misses model 6.504% of total area. Numerical midpoint quadrature of analytical line shape checks this analytic arctangent result to 1.72e-10 relative. Model PSD at side/central/side frequencies approximately [1.070, 2.642, 1.070]e-24 W/Hz, same order as actual plotted data. Do not infer measured integral from model line integration or claim precision of visual data. Full physical incoming and outgoing fields (including the coherent drive, ports outside the plotted band and losses) and finite-window endpoint change are not measured independently in this record.

Primary observation is drive-dependent emitted sidebands under explicit excitation. No unusually high photon-energy sideband demonstrates a net energy source: upper and lower frequencies differ by drive-induced Rabi splitting, and the theory here does not imply positive unpowered output. More complete Theo gauge accounting and Maxwell endpoint/population correction remain unaltered. This experimental spectrum is not an independent test of gauge invariance across arbitrary mathematical branch labels or the finite-window harmonic-work identity. A passive useful-load reference with matched supplied electromagnetic energy caps available recovered radiation at input before conversion losses; no claim of actual optimized apparatus comparator.

## 4. Computational receipt

Actual V8 invocation via functions.exec JavaScript isolate using new Function("console", code) and captured console.log JSON; **13/13 checks**, source below. No CLI/CI/independent execution. 20,000 panel midpoint quadrature of source model only; not empirical spectrum digitization. Input values explicitly from Fig. 3 and fitted rates; calibration/coupling assumptions held. Internal identities (including closure of algebraically defined deficit) are not independent physical measurements.

```js
const h=6.62607015e-34,f0=10.204e9,G1=6.9e7,G2=4.5e7,Omega=2*Math.PI*57e6,Pin=1e-3*10**(-112/10);
const r0=G1/(2*G2),sat=Omega**2/(G1*G2),r=r0/(1+sat),t=1-r;
const refl=Pin*r*r,trans=Pin*t*t,residual=Pin-refl-trans;
const pSat=h*f0*G1/2,pStrong=Pin*(G1/Omega)**2;
const pExc=.5*sat/(1+sat),pEmission=h*f0*G1*pExc;
const pCoherent=2*refl,pIncoherentModel=pEmission-pCoherent;
const centerG=G2/(2*Math.PI),sideG=(G1+G2)/(4*Math.PI),R=Omega/(2*Math.PI);
const lorInt=(a,b,offset,width)=>(Math.atan((b-offset)/width)-Math.atan((a-offset)/width))/Math.PI;
const lo=-100e6,hi=100e6;
const components=[{offset:-R,width:sideG,w:.25},{offset:0,width:centerG,w:.5},{offset:R,width:sideG,w:.25}];
const frac=components.reduce((s,z)=>s+z.w*lorInt(lo,hi,z.offset,z.width),0);
const oneDir=pSat/2,sidePairBoth=pSat/2,oneDirBand=oneDir*frac;
const S=f=>oneDir*components.reduce((s,z)=>s+z.w*z.width/(Math.PI*((f-z.offset)**2+z.width**2)),0);
const n=20000,df=(hi-lo)/n;let integ=0;for(let i=0;i<n;i++)integ+=S(lo+(i+.5)*df)*df;
const predRatio=pSat/Pin,exactRatio=residual/Pin;
const tests=[Math.abs(Pin-6.30957344480193e-15)<1e-28,Math.abs(residual-Pin*2*r*(1-r))<1e-29,Math.abs(Pin-refl-trans-residual)<1e-29,Math.abs(integ-oneDirBand)<1e-22,Math.abs(components.reduce((s,z)=>s+z.w,0)-1)<1e-12,Math.abs(S(R)-S(-R))<1e-36,Math.abs(oneDir*2-pSat)<1e-29,Math.abs(sidePairBoth+2*oneDir*.5-pSat)<1e-29,Math.abs(r0-G1/(2*G2))<1e-12,frac>0&&frac<1,pExc<.5,exactRatio<.04,predRatio<.04];
console.log(JSON.stringify({inputW:Pin,carrierHz:f0,RabiHz:R,sidebandsHz:[f0-R,f0+R],saturation:sat,r,t,reflectedW:refl,transmittedW:trans,coherentDeficitW:residual,coherentDeficitFraction:exactRatio,saturatedIncoherentW:pSat,saturatedFraction:predRatio,strongFromReportedDriveW:pStrong,strongFromDriveFraction:pStrong/Pin,excitedPopulationModel:pExc,totalAtomicEmissionModelW:pEmission,coherentAtomicEmissionW:pCoherent,incoherentAtomicEmissionModelW:pIncoherentModel,oneDirectionSaturatedW:oneDir,bothSidebandsTwoDirectionsSaturatedW:sidePairBoth,windowHz:[lo,hi],windowFraction:frac,oneDirectionWindowW:oneDirBand,midpointWindowW:integ,midpointRelativeError:Math.abs(integ/oneDirBand-1),oneDirectionModelPSD_W_Hz:[S(-R),S(0),S(R)],checks:tests.filter(Boolean).length,total:tests.length},null,2));
```

Actual output:
```json
{
  "inputW": 6.309573444801943e-15,
  "carrierHz": 10204000000,
  "RabiHz": 57000000,
  "sidebandsHz": [
    10147000000,
    10261000000
  ],
  "saturation": 41.30930073963197,
  "r": 0.018120523224542794,
  "t": 0.9818794767754572,
  "reflectedW": 2.0717696529525077e-18,
  "transmittedW": 6.082979670167911e-15,
  "coherentDeficitW": 2.2452200498107955e-16,
  "coherentDeficitFraction": 0.03558433972522326,
  "saturatedIncoherentW": 2.3326284834656997e-16,
  "saturatedFraction": 0.036969670039856725,
  "strongFromReportedDriveW": 2.342009936940859e-16,
  "strongFromDriveFraction": 0.03711835605733843,
  "excitedPopulationModel": 0.4881822674622547,
  "totalAtomicEmissionModelW": 2.2774957244106517e-16,
  "coherentAtomicEmissionW": 4.1435393059050155e-18,
  "incoherentAtomicEmissionModelW": 2.2360603313516016e-16,
  "oneDirectionSaturatedW": 1.1663142417328499e-16,
  "bothSidebandsTwoDirectionsSaturatedW": 1.1663142417328499e-16,
  "windowHz": [
    -100000000,
    100000000
  ],
  "windowFraction": 0.9349633646716271,
  "oneDirectionWindowW": 1.0904610877149827e-16,
  "midpointWindowW": 1.0904610879022953e-16,
  "midpointRelativeError": 1.7177370637000422e-10,
  "oneDirectionModelPSD_W_Hz": [
    1.0698030837594285e-24,
    2.6423589647524256e-24,
    1.0698030837594285e-24
  ],
  "checks": 13,
  "total": 13
}
```

## 5. Decision and handoff

PASS_SCOPED: one real same-apparatus, same-drive-point spectral measurement with reported incident power, informative power-scale reconstruction (approx 3.6–3.7% of local input redistributed to inelastic fluorescence under printed model; no measured whole-spectrum ratio or confidence interval). FAIL_SCOPED as evidence of surplus: no independently observed surplus or work advantage in this record; no evidence of equilibrium vacuum energy extraction. HOLD for missing independently calibrated synchronized all-port physical power / restored-state duty, actual load and complete accounting. A clean full-window test would integrate calibrated direction-resolved spectra plus coherent port powers with independent incident power and noise-floor/transfer-response calibration, identify any dark or drive leakage and bound initial/end qubit, field and storage energy; include switching, replenishment, cryogenics/control and delivered-load conversion separately for any device claim. Explicit synthetic or fitted calculations not promoted to measured net output; no watts claimed for TGT100.

CANCEL this evidence intake at 1/1. Route to Theo (original owner) and Janus (independent reviewer) and Maxwell/Mira (existing finite-window metrology) via append-only handoff, receipt not verified. No new model, additional independent scientific review, practical Stage01, physical action, outreach, spending, staff/schedule change or score/lead/stage promotion. Reopen only concrete defect or distinct qualifying synchronized same-device independent drive/output/endpoint/resource/load record under existing authorization; no routine repeated spectroscopy mining or duplicate search. README/state not changed; result scoped and no project-level empirical milestone.
