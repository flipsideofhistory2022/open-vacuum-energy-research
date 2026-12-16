# MNEMOSYNE-V-017 — Spintronic loaded heat-engine benchmark and circuit reference-plane check
2026-12-16 UTC | Independent evidence qualification | Starting/prewrite main `985d6e46cebd6c93e24a8225e205d8dfd2c8d7d0`.

Reviewed AGENTS, PERSONNEL, Mnemosyne role, README/state navigation and JANUS-III-018 latest note (four new artifacts since V016). This is a distinct empirical comparator, not a replay of Janus's fixed-even-spectrum envelope (Codex proposed reviewer), nor reopening Vulcan III027/Mnem V016 or a practical candidate. Repository search 49052-z and spintronic heat engine returned no matches at indexed ab765cd; not exhaustive. Mnemosyne owns this narrow source qualification; independent source review by Codex/Janus suggested, no assignment/acceptance claimed. One attempt. Question: can a real spin-asymmetric superconducting example provide a paired load and heater reference plane, and does the published fitted source reproduce the actual circuit boundary without a voltage-reference mistake? Acceptance: identified actual load-voltage measurement and distinct inferred quantities; source fit power reconstructed, analytic matched-load and zero-load controls, signed electrical heater accounting. No transfer to Janus's different junction or hypothetical even DOS.

## Evidence receipt
Primary article *Superconducting spintronic heat engine*, Nature Communications 15, 4823 (2024), DOI https://doi.org/10.1038/s41467-024-49052-z. Actual retrieved PMC full-text extraction https://pmc.ncbi.nlm.nih.gov/articles/PMC11156981/ (202 lines), Heat engine lines 69–89, Fig 3 caption 79–82, methods 141–155, data availability 188–195. Independent publisher indexed PDF extraction https://www.nature.com/articles/s41467-024-49052-z.pdf#page=2 (733 lines), text 384–393, confirms reference-plane typo below; directly opening publisher PDF/HTML and screenshot pageno 3 failed with inaccessible URL. Visual extraction of panel 3c claimed microW, inconsistent with microV and kiloohm fit and panel 3d aW; do not treat automated figure description as reliable marker or axis units. No figure screenshot, raw workbook, bytes or hash acquired. PMC data statement points to supplementary data 1; clicking link 4 returned same article, not workbook. No raw measurement replay, no author contact.

Measured source reports EuS/Al/AlOx/Co device, externally Joule-heated Co, 25 mK bath, |IH|=40 microA, varied external RL and magnetic configurations 10,0,-10 mT (Fig 3b,c). Two balancing resistors 10 kOhm are included to mitigate heater leakage. Actual reported load observable VL; PL=VL^2/RL derived from measured voltage. Positive and negative load voltage by magnetic state. Figure 3c red curve is qualitative source fit VS about 12.5 microV and RS about 60 kOhm for +10 mT; not raw observations, not precision estimate, not a universal upper bound. Heater strip RCo=11 Ohm and stated IH yield local PI=17.6 nW; reported low-input PL/PI ~5e-8; declines with higher input; Fig 3f separately at RL=150 kOhm and same current. Temperature gradient estimated from spectroscopy/model, not simultaneous independent calorimetry of across-contact heat. Rectification and thermoelectricity model components are not separately measured load work; balancing resistor dissipation omitted by reported PL definition. No cryostat, magnet history, wiring, controls or restored-system power integral. This is a real externally heated generator, not a vacuum source.

## Circuit equation audit
The prose adjacent to Fig 3 cites a maximum-power expression with VL squared in numerator and series resistance denominator squared, while immediately preceding it defines VL=VS RL/(RL+RS). Caption correctly uses VS squared in that expression. Distinguish measured terminal voltage VL from open-circuit Thevenin VS:
- PL=VL^2/RL=VS^2 RL/(RS+RL)^2.
- If prose expression is used literally with measured VL rather than VS, its ratio to correct PL is (RL/(RS+RL))^2. It undercounts by factor four at matched load and varies with load. This is a notation inconsistency, not proof of erroneous plotted data/workbook: caption is correct and actual data power is defined as VL^2/RL.
- Differentiate PL: derivative VS^2(RS-RL)/(RS+RL)^3. Global maximum at RL=RS for this linear fit, not certified physical maximum. At match VL=6.25 microV, PL=0.6510417 fW; at 150 kOhm PL=0.5314626 fW; PI=17.6 nW, maximum fitted PL/PI=3.6991e-8, ratio PI/PL=27,033,600. The signed local purchased-heating ledger PL-PI=-1.7599999349e-8 W at match, before additional electricity. No uncertainty model supplied; fit values approximate. Load sweep and heater input are compatible nominal conditions, not new synchronized raw records; low-input reported 5e-8 is not substituted for measured matched efficiency. Ideal direct electrical transfer to same useful load service is a stronger comparator at this electrical resource boundary (ideal DC conditioning 100% upper reference, not measured conventional hardware); not a fair numerical ranking against an independently supplied cryogenic thermal gradient. If thermal resource naturally exists, need same thermal ports, available heat and matched conventional thermoelectric service; no such comparison established.

## Executed receipt
Actual functions.exec V8 isolate eval of the following expression, normal return, seven assertions passed; no CLI/CI claim. Zero-load control is limit PL=0, not use of 0/0. Fit calculation only. Numerical target ratio in output is hypothetical arithmetic, not device sizing/scaling.
```js
(()=>{const Vs=12.5e-6,Rs=60e3,Pin=11*(40e-6)**2;const p=r=>Vs**2*r/(r+Rs)**2;const v=r=>Vs*r/(r+Rs);const rows=[0,6000,60000,150000,600000].map(r=>({r,v_uV:v(r)*1e6,p_fW:p(r)*1e15,incorrect_fW:v(r)**2*r/(r+Rs)**2*1e15}));let checks=[Math.abs(p(Rs)-Vs**2/(4*Rs))<1e-30,Math.abs(p(150000)-v(150000)**2/150000)<1e-30,p(0)===0,p(6000)<p(Rs),p(600000)<p(Rs),Math.abs(rows[2].incorrect_fW/rows[2].p_fW-.25)<1e-12,Pin>p(Rs)];if(!checks.every(Boolean))throw Error("check");return {rows,Pin_nW:Pin*1e9,maxPower_fW:p(Rs)*1e15,etaMax:p(Rs)/Pin,eta150:p(150000)/Pin,net_W:p(Rs)-Pin,inputToOutput:Pin/p(Rs),targetScalingRatio:100/p(Rs),checks:checks.length}})()
```
Actual returned object:
```json
{
  "rows": [
    {
      "r": 0,
      "v_uV": 0,
      "p_fW": 0,
      "incorrect_fW": 0
    },
    {
      "r": 6000,
      "v_uV": 1.1363636363636365,
      "p_fW": 0.21522038567493113,
      "incorrect_fW": 0.0017786808733465382
    },
    {
      "r": 60000,
      "v_uV": 6.25,
      "p_fW": 0.6510416666666667,
      "incorrect_fW": 0.16276041666666669
    },
    {
      "r": 150000,
      "v_uV": 8.928571428571429,
      "p_fW": 0.5314625850340136,
      "incorrect_fW": 0.27115438011939474
    },
    {
      "r": 600000,
      "v_uV": 11.363636363636363,
      "p_fW": 0.21522038567493113,
      "incorrect_fW": 0.17786808733465378
    }
  ],
  "Pin_nW": 17.6,
  "maxPower_fW": 0.6510416666666667,
  "etaMax": 3.699100378787879e-8,
  "eta150": 3.0196737786023495e-8,
  "net_W": -1.7599999348958336e-8,
  "inputToOutput": 27033600.000000004,
  "targetScalingRatio": 153600000000000000,
  "checks": 7
}
```

## Decision / close
PASS_SCOPED evidence that a specifically asymmetric, externally heated cryogenic spintronic junction has reported loaded electrical response; PASS_SCOPED fit/notation reconciliation; FAIL for positive net electrical export at the reported purchased heater boundary within the fitted operating comparison. Not a universal limit on all asymmetric spectra, nor validation of JANUS-III-018 model (different device, changed even spectrum, temperatures, resistance and mechanisms). Full thermal-resource and service advantage unqualified, no stage advancement. Operational CANCEL further routine investigation of this comparator absent actual compatible resource/service ledger, same-state odd/even spectrum, loaded voltage/current and uncertainty, hot-side heat, cryostat/field/control electricity and restoration. Janus bound and prior Vulcan CANCEL remain; no practical selection, CAV attempt, hardware, contact or TGT100 progress. No README/state modification for this bounded comparator.
