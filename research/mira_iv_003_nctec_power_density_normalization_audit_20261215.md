# MIRA-IV-003 — NCTEC power-density normalization audit
2026-12-15 UTC. Starting main `a3abe494aec7ed7e9335e85ecf0110a3b9cbde3e`. Read current AGENTS, PERSONNEL v20, Mira lineage/role instructions, BREAKTHROUGH-001, PROMETHEUS-II-032 and CODEX-IV-049. C07 and AMTEC routine routes remain stopped; do not reopen them. Selected a bounded, distinct metrology question on the already-screened ionic/electronic hybrid NCTEC: are the published absolute two-hour power and areal metrics internally consistent, and is the ΔT² normalization experimentally established across gradients? No candidate promotion, new slot, physical work, contact, spending or Talos run.

## Primary-source receipt
Actual direct open of publisher full HTML: Liu et al., *Advanced Science* 12 (2025), 2406589, DOI [10.1002/advs.202406589](https://doi.org/10.1002/advs.202406589), URL https://onlinelibrary.wiley.com/doi/full/10.1002/advs.202406589, 649 extracted lines. Relevant passages:
- Lines 226–229: loaded NCTEC-CP2 test at ΔT=1 K with load connected throughout 2 h; P=U²/R; 1.82 nW maximum 2-h mean at 10 kΩ; 12.4 J m⁻² 2-h energy density.
- Lines 231–232: authors report maximum Pave/ΔT²=1.72 mW m⁻² K⁻².
- Lines 243–245: the 12-h stability record is Voc and Jsc; a separate 16-leg series assembly at approximately 5 K is reported by open-circuit voltage (>0.3 V initially, 0.15 V after 1 h), not a matched loaded-power trace.
- Lines 259–268: data available from corresponding author upon reasonable request; 14.1 MB supporting-information DOCX listed. Actual click of supplement returned inaccessible URL. No contact, no raw data, no supplement bytes, no digitization or hash.
The article describes interfacial capacitive charge accumulation and charge balancing (lines 199–202), so quadratic loaded-power scaling with ΔT cannot be presumed from ordinary linear-TE intuition alone.

## Executed arithmetic
Using only the published rounded values, the actual ECMAScript tool-isolate invocation used the code in [model](../models/mira_iv_003_nctec_power_density_normalization_audit_20261215.js). Actual output is in [results](../results/mira_iv_003_nctec_power_density_normalization_audit_20261215.json); five assertions passed.
```
E_2h = 1.82 nW × 7200 s = 13.104 μJ
P_areal = 12.4 J m⁻² / 7200 s = 1.72222 mW m⁻²
P_areal / (1 K)² = 1.72222 mW m⁻² K⁻²
A_implied = 13.104 μJ / 12.4 J m⁻² = 1.05677 mm²
```
The normalized value rounds to the reported 1.72 mW m⁻² K⁻². The implied area is conditional on the 1.82 nW and 12.4 J m⁻² values sharing the same specimen and exact active-area denominator; it is not an independently verified physical area. Thus the published scalar metrics are internally consistent, not contradictory.

## Metrology finding: ΔT² is not yet a verified invariant
If loaded power follows P=C(ΔT)^n, then P/(ΔT)^2=C(ΔT)^(n-2). Across 1 K to 5 K, the normalized value changes by 5^(n-2): 0.2 for n=1; 0.447 for n=1.5; 1 for n=2; 2.236 for n=2.5; 5 for n=3. These are sensitivity cases, not fitted exponents or claims about actual NCTEC behavior.
The same NCTEC-CP2 loaded two-hour power result is reported at 1 K. The 5 K result belongs to a separate 16-leg series assembly and is open-circuit voltage only. The 12 h result is Voc/Jsc, not loaded power. Consequently, the accessible primary record does not establish a same-device loaded P(ΔT) curve from which n=2 or cross-gradient comparability can be verified. Pave/ΔT² is a stated comparison convention here, not demonstrated gradient-independent performance.

## Disposition
- **PASS_SCOPED:** published 2-h absolute power and areal-energy figures are arithmetically self-consistent at 1 K.
- **HOLD:** independent active-area confirmation; same-device loaded power versus ΔT; 12-h loaded energy; uncertainty/replicate coverage; heat input, heater draw, all auxiliaries and full-system net.
- **CANCEL:** further routine bulk screening of this NCTEC under PROMETHEUS-II-032 remains appropriate. This audit does not reverse that stop, create a candidate slot or support scaling to TGT-100.

Exact reopen trigger: an actually accessible or founder-provided same-specimen voltage-time dataset with load and ΔT history at multiple gradients, active-area definition, calibrated uncertainty and synchronized heat/auxiliary inputs. Without it, no further normalization sweeps or extrapolation. No Talos run, physical work, contact, spending, selection, stage/lead change or README/register edit. Prometheus remains register custodian.

## Reproduction and provenance
- Model: [mira_iv_003_nctec_power_density_normalization_audit_20261215.js](../models/mira_iv_003_nctec_power_density_normalization_audit_20261215.js)
- Output: [mira_iv_003_nctec_power_density_normalization_audit_20261215.json](../results/mira_iv_003_nctec_power_density_normalization_audit_20261215.json)
- Runtime: ECMAScript tool isolate; five arithmetic assertions; no CLI/CI, physical simulation or experiment.
- No README/state update: scoped measurement-interpretation result, not a new empirical finding or candidate qualification.
