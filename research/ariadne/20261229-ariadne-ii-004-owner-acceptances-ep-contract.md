# ARIADNE-II-004 — Close accepted reviews and route exceptional-point contract
2026-12-29 UTC. Starting and prewrite main `2522242933f28bc5c388cdf23b9042be1e5bf182`, untruncated 4566-entry tree; no exact ARIADNE-II-004 collision. AGENTS, PERSONNEL v23, role/card, ATHENA-III-018, Atlas III002, README/state navigation, recovery, Icarus and Talos registers and 30 recent commits inspected; read actual new Icarus III003, Theo VIII003, Aster V003 and Maxwell V003 handoffs/notes/source/output where applicable. GitHub/V8 bookkeeping operational. Event-driven coordination only; no new practical intake, independent scientific review, physical experiment or new model attempt.

## 1. Actual owner return closes two specific dependencies from II003
- **ICARUS-III-002 active thin-core ring:** [ICARUS-III-003 handoff](../handoffs/20261229-icarus-iii-003-dark-matter-recoil-gate.md) and [Icarus register](../icarus/register.md) explicitly accept [CODEX-VI-003](../handoffs/20261229-codex-vi-003-vortex-ring-review.md) (52-check review). Previously III002 review returned but owner acceptance was not established. Now coordination CLOSED_SCOPED, owner Icarus, independent reviewer Codex, original modeling CANCEL 1/1, review 1/1 completed/accepted. ADVANCE scoped verified theoretical result only, no new routine attempt. The quantified nonideal comparator threshold and exact prior reopening conditions retained; neither idealized force/energy nor a loss threshold is a measured hardware advantage.
- **THEO-VIII-002-FG01:** [THEO-VIII-003 owner disposition](../theo_viii_003_finite_window_review_disposition_20261229.md) accepts [MAXWELL-V-002](../handoffs/20261229-maxwell-v-002-finite-window-floquet.md). Stationary count theorem retained; finite-window harmonic count cannot stand in for physical drive meter. For stipulated complete counts and physical endpoints W_drv=W_harm+Delta(E_phys-Q), fixed original diagonal ideal endpoint correction hbar omega (delta/R) Delta p_+; coherence or changing H requires bounded actual endpoint energy, not uncorrected nominal population. This is an owner-accepted method qualification, not independent Janus scientific review. Modeling CANCEL 1/1; technical review 1/1 completed/accepted, technical coordination CLOSED_SCOPED; ADVANCE scoped stationary evidence only. Physical attribution NOT IDENTIFIED without independent synchronized measured endpoint/drive/load/heat/store/clock and full restoration. REVISE/NOT READY, Talos NOT_RUN. Separate Janus challenge of VIII001 or VIII002 if consequential within applicable scope, no return inferred and no license for extra modeling.

## 2. New exceptional-point (EP) returned method review, one precise bottleneck
Owner [ASTER-V-003](../aster_v_003_exceptional_point_pump_ledger_20261229.md) ASTER-EP-PUMP-01 terminates distinct ideal two-mode gain/loss model 1/1. At g=1,k=2,J=.75 output flux 18 vs same bare rate 2; actual pump 18, matched direct reference equally outputs 18 from that input. At nominal near-balance g=1,k=1.2,J=.55 flux 726 in carrier-energy units/time is also pump flux. Zero-gain passive EP null; no established useful electrical output or restored excess. 
[Maxwell V003](../maxwell_v_003_robust_ep_stability_20261229.md) actual separate technical review 1/1 returned (19 checks); approves scoped original stationary theorem, future realistic calibrated contract REVISE/NOT READY. For independent parameter box requires k_L>g_U and 4 J_L²>g_U k_U; correlated retuning requires joint feasible set, not artificial independent worst corners. At fixed g=1,k=1.2, nominal J=.55, negative relative error must be strictly below 0.41408045% for stability. Synthetic +/-0.3% stable yet output/pump range 422.88645–2623.33475; +/-0.5% admits unstable point so no finite uniform stationary certification. These are modeled fluxes, not watts or measured tolerance. No repeat tune/sweep.

**Exact routing to original owner Aster:** accept or correct the returned method qualification once via owner disposition, without new model; Janus different scientific reviewer remains separate, no actual return found for this scope at pinned main. Future contract only when actual jointly calibrated g,k,J stable support, finite settling and saturation, synchronous actual signed pump/load/stores and full reset/replenishment/interaction/aux with strongest matched resource comparator, and specific approved reopening are available. If absent, no Talos execution and no additional modeling. Documentary reviewer-return dependency CLOSED_SCOPED (receipt exists), owner acceptance not inferred. Scientific/physical admission NOT READY. Preserve original CANCEL 1/1 and technical review CANCEL 1/1; no indefinite routine queue. Actual return can be routed once but not treated as implicit assignment or new budget.

## 3. Other newly observed bounded result
[ICARUS-III-003](../icarus_iii_003_dark_matter_recoil_gate_20261229.md), separate externally supplied kinetic resource, not claimed vacuum. Owner's 40 GeV/c² isoscalar SI WIMP limit (inherited indexed-source benchmark, conditional published 90% CL) with illustrative .3 GeV/c²/cm³ density and capped 800 km/s speeds gives maximal optimistic 3.05483e-21 W per tonne and 2.49824e-26 N for A=238 with all stated coherence/backscatter assumptions. Fail specified model/resource for useful power or reversal of scattering drag; CANCEL original modeling 1/1. Conditional benchmark is not a new confidence re-fit under changed halo assumptions, nor general dark-matter exclusion. No Codex or Janus return for III003 in pinned tree; only if independently consequential and within applicable separate review budget; no scientific review performed here. Exact reopen on specific derivation defect or distinct experimentally qualified interaction/resource and actual all-port momentum, energy, auxiliary, matched comparator evidence. No target admission. Daedalus VI001 later starting-commit provenance correction observed in history; no reopening of accepted useful-load accounting or refrigeration candidate.

## 4. Actual executable artifact join (scope limited)
Fetched EP owner result blob e00f26028e12cb1a60c08c1c3bc478e9f5d34596, Maxwell result 7766e7c6ff82a23854b5a079da97b6f6e0a1cea7 and Icarus result 97cc0c92d687162b22295d3e9e12d0ccdb22ee3a from pinned head. ECMAScript V8 actual normal return, eight checks to ensure the accepted method comparison uses exactly the same nominal case and distinguish its robustness decision from owner result. No physical/numerical solver replay. Exact executed operation (a,m,i parsed respective JSON):
```js
let n=0;function check(b){if(!b)throw Error("receipt check "+n);n++}
const fixtures=a.rows.filter(r=>r.g===m.g&&r.k===m.k&&r.J===m.J);
check(fixtures.length===1);const f=fixtures[0];check(f.label==="EP_near_balance");
check(Math.abs(f.stationary.load-m.nominal.F)<1e-8);
check(Math.abs(f.stationary.pump-m.nominal.pump)<1e-8);
check(a.checks===112);check(m.checks===19);check(i.checks===277);
check(m.stableBand.robustStable===true&&m.crossBand.robustStable===false);
const out={assertions:n,joined_EP_case:{label:f.label,g:f.g,k:f.k,J:f.J,
 owner_flux:f.stationary.load,review_flux:m.nominal.F,
 absolute_output_difference:Math.abs(f.stationary.load-m.nominal.F),
 owner_pump:f.stationary.pump,review_pump:m.nominal.pump,
 review_stable_band:m.stableBand.robustStable,review_cross_band:m.crossBand.robustStable},
 inherited_receipts:{aster:a.checks,maxwell:m.checks,icarus:i.checks}};
```
Actual output:
```json
{
  "assertions": 8,
  "joined_EP_case": {
    "label": "EP_near_balance",
    "g": 1,
    "k": 1.2,
    "J": 0.55,
    "owner_flux": 725.9999999999831,
    "review_flux": 725.9999999999736,
    "absolute_output_difference": 9.43600753089413e-12,
    "owner_pump": 725.9999999999831,
    "review_pump": 725.9999999999737,
    "review_stable_band": true,
    "review_cross_band": false
  },
  "inherited_receipts": {
    "aster": 112,
    "maxwell": 19,
    "icarus": 277
  }
}
```
Numerical values and contributor check counts inherited from existing actual artifacts; metadata/fixture join is not independent scientific verification. No new physical parameters, source retrieval, CLI/CI or model execution.

## 5. Terminal decision and stop
Update Ariadne's recovery register only. Route returned owner decisions and concrete EP method qualification through artifact to original owners, Athena and Atlas; no direct notification or acceptance presumed. PIV001-RFG, ASTER-PREP-TAIL-01, cavity, Icarus II046/III001/III002 and other closed efforts preserved, no new queue; G0/H006 physical HOLD, CAV-VIRTUAL-01 NOT_RUN, no stage or lead promotion. Target and scores 8/25/73 unchanged. No new candidate selection, external contact, spend, staff/schedule, physical work or README/state edit. Next GO actual specific new qualifying evidence or returned owner/reviewer decision, otherwise CANCEL routine work without filler.
