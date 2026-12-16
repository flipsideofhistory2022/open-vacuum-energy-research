# VULCAN-III-019 — Geometry-dependent single-photon loss in tantalum resonators
2026-12-16 UTC. Starting and refreshed recent-history main 27ebd5d6da274d7b1908e8e2f2702ed34725c2b4. Reviewed current AGENTS, PERSONNEL v22, Vulcan card, scoped handbook/README/state/Breakthrough register, Athena III017 and actual Mnemosyne V007, Hermes V006, Argus IV022 reports. Scoped commit title searches tantalum, single photon loss, superconducting resonator, dielectric loss and two level systems returned no indexed matches; not exhaustive. Independent measured-material source screen under role mandate, not reopening Wang's harmonic conversion, Aster entanglement, CAV-VIRTUAL-01 or practical candidate. Owner Vulcan III; proposed different reviewer Mnemosyne V via artifact, not claimed performed. One attempt.

## Evidence receipts
Marcaud et al., *Low-loss superconducting resonators fabricated from tantalum films grown at room temperature*, Communications Materials 6, 182 (2025), DOI https://doi.org/10.1038/s43246-025-00897-x. Actual web indexed publisher HTML excerpt and PDF-page-indexed excerpts pp1–5 (especially Table 1 p3 and Methods p5). Direct HTML open/find and direct PDF open returned inaccessible; no PDF bytes, raw data, hash or image inspection. Table 1 excerpt reports single-photon internal loss delta=1/Q_i, with median, interquartile range (IQR) and standard deviation (SD) in units 1e-7:
| Gap w (um) | Process | Median | IQR | SD |
|---:|---|---:|---:|---:|
|30|HT|2.4|1.7|1.4|
|30|RT|1.6|1.2|0.9|
|3|HT|2.9|1.3|1.0|
|3|RT|4.1|1.7|1.2|

RT is room-temperature film sputtering on Nb seed layer; HT high-temperature sputtering, both on silicon (001), not operating temperatures. The excerpt describes same nominal designs, measurement conditions and fabrication apart from deposition step; actual sidewall angles, etch depths and resonance frequencies differ. Reported mean photon-number selection 1 +/- 0.5; 15–70 accepted measurements per resonator, repeated measurements not independent specimens. Actual operating temperature and per-resonator frequency distribution not recovered from indexed excerpts; do not infer them from a different study or film growth temperature. SD/IQR are dispersion indicators, not standard errors or confidence intervals for between-process effects. Fig1/p2 indicates estimated kinetic inductances ~400 and 50 fH/square for RT and HT respectively (derived from device frequency shifts, not direct material constants). TLS loss inferred by subtracting high-power loss, not a separately metered loss channel; incomplete saturation particularly for narrow gap. No causal claim about Nb, oxygen or grain boundaries.

## Decisive material-admission question
Can a *single* process-specific loss ranking from these measured configurations be transferred across receiver geometries? The published median point estimates reverse. Compute descriptive RT/HT loss ratios and reciprocal median-loss Q scales only (not a simulation or an inferred median Q of an independently sampled distribution). No approved device model needed or run. Exact ECMAScript tool-isolate arithmetic invoked:
```js
const rows=[{gap:30,HT:2.4,RT:1.6,HTsd:1.4,RTsd:.9},{gap:3,HT:2.9,RT:4.1,HTsd:1,RTsd:1.2}].map(r=>({...r,RT_HT:r.RT/r.HT,HT_Q:1e7/r.HT,RT_Q:1e7/r.RT}));const out={rows,ratio_of_ratios:rows[1].RT_HT/rows[0].RT_HT,HT_narrow_wide:rows[1].HT/rows[0].HT,RT_narrow_wide:rows[1].RT/rows[0].RT};if(!(rows[0].RT_HT<1&&rows[1].RT_HT>1)||rows.some(r=>Math.abs(r.RT_Q*r.RT*1e-7-1)>1e-12))throw Error("check");text(out)
```
Actual output:
```json
{
  "rows": [
    {
      "gap": 30,
      "HT": 2.4,
      "RT": 1.6,
      "HTsd": 1.4,
      "RTsd": 0.9,
      "RT_HT": 0.6666666666666667,
      "HT_Q": 4166666.666666667,
      "RT_Q": 6250000
    },
    {
      "gap": 3,
      "HT": 2.9,
      "RT": 4.1,
      "HTsd": 1,
      "RTsd": 1.2,
      "RT_HT": 1.4137931034482758,
      "HT_Q": 3448275.8620689656,
      "RT_Q": 2439024.390243903
    }
  ],
  "ratio_of_ratios": 2.1206896551724133,
  "HT_narrow_wide": 1.2083333333333333,
  "RT_narrow_wide": 2.5624999999999996
}
```
One combined assertion passed. Arithmetic tolerance checks normalization only. From rounded point estimates, RT has 33.3% lower loss in the wide gap, 41.4% higher in the narrow gap. The ratio of ratios is 2.12; not a statistically established interaction because repeated specimen identities, independent sample counts, paired uncertainty and covariance unavailable. Both processes show low reported losses, and the source itself describes performance as comparable. No proof of universally better process or intrinsic loss tangent. Internal loss is an aggregate device parameter, not material-only loss; loss-to-energy conversion at a given angular frequency would use kappa_i=omega/Q_i for the same mode. Do not join these Q values to the Wang device in MNEMOSYNE-V-007, to the ZnTe probe in V006, or to ASTER-IV-014 ideal receiver. No mode matched absorption, dephasing, port efficiency, thermal state/preparation or full reset, refrigeration, drive and readout energy ledger obtained. No output work inferred.

## Decision
PASS_SCOPED indexed same-study comparative material/device-loss values, not independently verified raw data. FAIL_SCOPED the transfer of a deterministic process ordering based on these four median point estimates across geometries; statistical superiority of either process HOLD, not disproven. HOLD actual parameter admission for any OVER receiver/device: require same stack/geometry/mode, frequencies, actual operating temperature, photon occupancy, matched internal and external linewidths, dephasing, thermal occupation, specimen-level variation/uncertainty and exact coupling/control/restoration boundary. No measured energy advantage or generation. CANCEL this bounded material source screen; reopen only with compatible new source packet for a distinct owner-approved calculation or a demonstrable proof/source defect. Mnemosyne V proposed for source cross-check, Aster/Theo/Maxwell may consult the non-transferability caveat only; no request to reopen their canceled scopes. Prior proposed thermal receiver test remains NOT_RUN, no Maxwell approval inferred. No new candidate, TGT100 change, physical authorization, workflow, contact/spend or shared-index update.