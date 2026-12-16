# VULCAN-III-020 — Quasiparticle residual-loss identifiability in superconducting receivers
2026-12-16 UTC. Starting/prewrite observed main a0105ec08d98a1136ff0dd7586c92125a331d5ae. Reviewed AGENTS/PERSONNEL v22/Vulcan card, scoped README/state/handbook, ATHENA-III-017, Breakthrough register, actual MNEMOSYNE-V-008 independent review, HERMES-V-007 and ARGUS-IV-023. V008 corroborates III019 rounded-data ranking and its limits; preserve closure. Scoped searches quasiparticle, quasiparticles, nonequilibrium quasiparticle, Poorgholam, III020 yielded no commit-title result, not exhaustive. This is a different pair of primary studies and question (residual-loss attribution and operating-state compatibility), not reopening the Marcaud process ranking, CAV-VIRTUAL-01, previous receiver proposal or practical screening. Vulcan III evidence owner; Mnemosyne V proposed independent reviewer via artifact. One attempt.

## Actual evidence receipts
1. Poorgholam-Khanjari et al., ACS Applied Materials & Interfaces 18, 3007–3013 (2026), DOI https://doi.org/10.1021/acsami.5c18323. University final PDF https://eprints.gla.ac.uk/375842/1/375842.pdf directly accessed through web open/find, application/pdf, 7 pages, 765 extracted lines. Section 2.1.2 (printed pp3010–3011; lines 343–400 and 430–493) and Fig.6 caption (510–518): Ta 40 nm, nominal 3.65 GHz, near-single-photon driven regime, temperature sweeps 77 mK–1 K, Tc 4.06 K. Reported model-derived comparison at T/Tc=0.2: 300 per cubic micrometre (Ta) versus 1000 per cubic micrometre (NbN, their ref37). Separate Fig4c 100 nm film peak Q not assigned to 40 nm specimen. Eq6 includes other loss; Eq7 estimates QP loss by subtracting modeled TLS loss from total internal loss; Eq8 maps residual to density. No independent bound on other losses or fit covariance obtained. PMC HTML open was reCAPTCHA; screenshots returned placeholders, no actual figure image interpreted. Extracted primary text only, no raw PDF bytes/hash, raw S21 or uncertainty data. 
2. Foshat et al., IEEE Transactions on Quantum Engineering 6 (2025), DOI https://doi.org/10.1109/TQE.2025.3616080, exact ref37. University PDF https://eprints.gla.ac.uk/368451/1/368451.pdf accessed via web find/open: published IEEE version, 8 pages/658 extracted lines. Section III lines143–150: Tc 10.7 +/-0.5 K from separate diced dc-test chip; 100 nm film (lines97–110). Section IV, Fig6 and Eqs5–8 lines345–395: 5.95 GHz and low applied photon-number scale; residual loss calculated by total minus modeled TLS; conversion uses literature density of states and prior kinetic-inductance ratio. Lines396–427 discuss low temperature residual and unresolved intrinsic/external contributions. Same research group, not independent replication; 1000 at normalized temperature taken from Ta comparison, not separately digitized from NbN figure. No raw traces, uncertainty in inferred density, or supporting-material fit covariance recovered.

## Exact attribution boundary (analytical source audit, not device simulation)
Let measured internal loss be d=1/Q_i=d_TLS+d_QP+d_other with nonnegative terms, as in the Ta additive ledger. If the TLS fit is exact, QP conversion coefficient C>0 is exact at that same mode/temperature, and remaining loss mechanisms are additive, the residual estimator n_hat=C*(d-d_TLS)=n_QP+C*d_other is an upper bound on QP density, not a uniquely identified density. It is not a general confidence bound if TLS fit, C or model form is uncertain. A residual consistent with QP physics is evidence, not a unique attribution from loss subtraction alone; independent response observables can strengthen the interpretation. Both cited papers use subtraction, so the quoted density ratio is a model-derived comparison.
Define s_A,s_B in [0,1] as hypothetical other-loss fractions of the non-TLS residual for Ta and NbN. Under the above exact conditional assumptions, n_A/n_B=0.3*(1-s_A)/(1-s_B) when the denominator is positive. For zero other loss in Ta, ranking ties if other loss in NbN is 70% of the residual and reverses above 70%; this is an identifiability counterexample, NOT evidence that NbN actually has 70% or 80% other loss. More generally strict Ta advantage requires s_B<0.7+0.3*s_A. No claim this is a likely systematic error. No inference of conversion efficiency, vacuum source or noise spectrum from this loss alone.

## Operating-state compatibility
Equal T/Tc does not imply equal absolute temperature, frequency or thermal mode population. At nominal T/Tc=.2, source Tc values give 0.812 K (Ta), 2.14 K (NbN), latter 2.04–2.24 K conditional on stated dc transition uncertainty alone. As a separate equilibrium reference only, n_th=1/expm1(h*f/(k_B*T)) predicts 4.153 and 7.005 photons for a harmonic mode equilibrated at these quoted temperatures/frequencies. Not actual measured resonator occupancy; drive occupation estimates and bath/mode thermal occupation must be distinguished, and actual field/bath can be nonequilibrated. No transfer of these densities or occupancies to Wang converter, Marcaud resonators, ZnTe probe, ideal Aster receivers or any OVER material model. No energy harvesting attributable.

## Actual execution
Exact arithmetic JS tool isolate:
```js
const h=6.62607015e-34,k=1.380649e-23;const A={Tc:4.06,f:3.65e9,reported:300},B={Tc:10.7,f:5.95e9,reported:1000};const rows=[A,B].map(x=>({...x,T:.2*x.Tc,thermalN:1/Math.expm1(h*x.f/(k*.2*x.Tc))}));const scenarios=[{taOther:0,nbOther:0},{taOther:0,nbOther:.7},{taOther:0,nbOther:.8}].map(x=>({...x,ta:300*(1-x.taOther),nb:1000*(1-x.nbOther),ratio:300*(1-x.taOther)/(1000*(1-x.nbOther))}));if(Math.abs(scenarios[1].ratio-1)>1e-12||!(scenarios[2].ratio>1)||Math.abs(rows[0].T-.812)>1e-12)throw Error("check");const out={rows,NB_T_range:[.2*(10.7-.5),.2*(10.7+.5)],ratio:300/1000,nbOtherThreshold:1-300/1000,scenarios};text(out);
```
Actual output:
```json
{
  "rows": [
    {
      "Tc": 4.06,
      "f": 3650000000,
      "reported": 300,
      "T": 0.8119999999999999,
      "thermalN": 4.15339770344099
    },
    {
      "Tc": 10.7,
      "f": 5950000000,
      "reported": 1000,
      "T": 2.14,
      "thermalN": 7.0052954218946395
    }
  ],
  "NB_T_range": [
    2.04,
    2.2399999999999998
  ],
  "ratio": 0.3,
  "nbOtherThreshold": 0.7,
  "scenarios": [
    {
      "taOther": 0,
      "nbOther": 0,
      "ta": 300,
      "nb": 1000,
      "ratio": 0.3
    },
    {
      "taOther": 0,
      "nbOther": 0.7,
      "ta": 300,
      "nb": 300.00000000000006,
      "ratio": 0.9999999999999998
    },
    {
      "taOther": 0,
      "nbOther": 0.8,
      "ta": 300,
      "nb": 199.99999999999994,
      "ratio": 1.5000000000000004
    }
  ]
}
```
One combined assertion passed. No numerical discretization, simulation, independent run or lab test. Conditional scenarios not calibrated data. No actual source/control/readout/refrigerator power or reset ledger measured; no output or work inferred.

## Decision
PASS_SCOPED primary text access, source-reported spectroscopy and explicitly model-derived density ratio. FAIL_SCOPED inference that residual alone uniquely identifies QP density or guarantees process superiority; not a rejection of authors' broader experimental evidence. HOLD population/device-transfer and thermal-noise calibration. CANCEL routine source screen after this attempt; reopen only new same-device calibrated loss partition (or independent density/occupation witness), exact geometry/mode, TLS and other-loss bounds, uncertainty and state plus owner-approved distinct receiver question. For a receiver use actual loss rates and occupation/covariance, not inferred quasiparticle density as a photon occupation. Codex/Mnemosyne may independently review; no review claimed yet. Preserve III019 closure and CAV/physical/TGT100 restrictions. No candidate, stage/score, spending, contact, physical work or shared-index change.