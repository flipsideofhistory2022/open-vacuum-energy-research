# VULCAN-III-022 — Trapped flux and loaded microwave lifetime
2026-12-16 UTC. Start/prewrite observed main a70beb7d5e1d00d47e9aa6e5b8e753d5aa3d90f3. Reviewed AGENTS/PERSONNEL v22/Vulcan card, scoped handbook/README/state/Breakthrough register and Athena III017, actual MNEMOSYNE-V-010, HERMES-V-009, ARGUS-IV-025. V010 independently corroborated III021 and rejects a simple scalar selection-efficiency alternative under stated restrictions. Preserve closure. Scoped commit-title searches flux trapping, vortex trapping, vortex loss, magnetic cooldown, dielectric absorption, III022 empty; not exhaustive. Distinct material source question: how can trapped-flux loss and the measured readout coupling limit usable decay time? Not a revival of earlier quasiparticle/mount studies, Wang harmonic conversion, CAV-VIRTUAL-01 or practical candidate. Vulcan owner; Mnemosyne V proposed independent reviewer via artifact; one attempt.

## Actual evidence
Bafia et al., Applied Physics Letters 127, 152601 (2025), DOI https://doi.org/10.1063/5.0282159. Indexed abstract from institutional record https://digitalcommons.odu.edu/ece_fac_pubs/574/; final OSTI publisher PDF find failed. Direct public revised preprint https://arxiv.org/pdf/2503.14616 actual web find/open, application/pdf six pages 627 extracted lines, header arXiv:2503.14616v4 15 August 2025. Lines78–90: 6 GHz niobium cavity, measured small-signal resistive trapped-flux sensitivity S approximately 2 nOhm/mG at 10 mK; oxidized cavity non-vortex internal lifetime about 25 ms; substantial degradation above about 50 mG, oxide-free 10 mG prediction ~350 ms. Lines121–154: cooldown field proxy, VNA driven ringdown after switching off input, coupling Q1=1.4e9 obtained through reflection fit, intrinsic Q0=(1/QL-1/Q1)^-1. Table I lines137–147: B_NC proxy for trapped field at 0.0 +/-5.2, 50.4 +/-7.5, 100.9 +/-9.0, 250.5 +/-13.3 mG; spreads reflect differing magnetometer readings, not a full uncertainty model; trapped field inferred, not a microscopic vortex map. Eq1/2 lines165–198: subtraction of zero-field contribution from other cooldowns, geometry constant G=275 Ohm. Fig3 caption lines352–360: extracted coefficient has field/temperature dependence and scatter. Exact single-photon calibration not acquired; do not claim single-photon measurement. Measured Q extraction and loss coefficient distinct from illustrative oxide-free prediction; 10 mG not one of Table I's tested field points.
Older Fermilab preprint dated 24 March 2025, https://lss.fnal.gov/archive/2025/pub/fermilab-pub-25-0147-sqms.pdf, 7 pages, 510 extracted lines; Eq1 and geometry consistent, but older threshold >100mG and different phenomenological model. Prefer v4 and final indexed abstract threshold ~50 mG, do not silently mix fit versions. No direct final full text, raw PDF bytes/hash, ringdown trace, photon calibration or fit covariance acquired; same study not independent replication.

## Bounded material-admission question and analytic port ledger
Can an oxide-free flux-limited intrinsic decay time around 350 ms be used as the actual connected receiver storage lifetime? No, for an unchanged passive port with the quoted Q1. Use angular frequency omega=2*pi*f, internal energy-decay rate k_i>=0 and passive external k_e=omega/Q1, so energy U(t)=U(0) exp[-(k_i+k_e)t] in the linear Markov single-mode limit after drive off. Intrinsic T_i=1/k_i; loaded energy lifetime T_L=1/(k_i+k_e)<=Q1/omega even with zero internal loss. Other losses/ports would tighten. Energy linewidth convention (not amplitude lifetime or T2). At fixed port, no power output from unprepared equilibrium state; prepared input leaks via port or is absorbed, and all drive/readout/cooling/field preparation/restoration costs still apply.
Parameterize illustrative vortex-only rate k_v=omega S Btrap/G, setting all other internal losses to zero. This uses the reported measured S as a rounded input and the same geometry, not a measured oxide-removed device; constant-temperature linear extrapolation to 10 mG explicitly conditional. Fractions k_e/(k_e+k_v) are ideal energy branching into that passive port for an initially stored excitation, not useful measured efficiency or output. For the actual oxidized source's approximate 25 ms intrinsic non-vortex lifetime, the same port would instead give ~14.94 ms at zero flux in additive exponential idealization. Equal vortex/non-vortex rates occurs at ~146 mG under those approximations, distinct from the source threshold for *noticeable* degradation near 50 mG. No device-wide field specification, no new simulation or proposal to alter coupling.
A necessary (not sufficient) condition for an illustrative loaded lifetime 100 ms at 6 GHz is Q_external>=3.770e9, already greater than measured 1.4e9. This is an example discriminating threshold, not an OVER target or hardware recommendation. Lower internal material loss alone cannot meet it with unchanged antenna.

## Actual computation receipt
Exact JS isolate arithmetic:
```js
const f=6e9,G=275,S=2e-9,Qe=1.4e9,w=2*Math.PI*f,ke=w/Qe;const rows=[0,10,50.4,100.9,250.5].map(B=>{const kv=w*S*B/G,Ti=kv?1/kv:null,Tload=1/(kv+ke);return {B_mG:B,kv_s:kv,Ti_ms:Ti===null?null:Ti*1e3,loaded_ms:Tload*1e3,port_fraction:ke/(kv+ke)}});const o={external_limit_ms:1e3/ke,rows,external_Q_100ms_min:w*.1,conditional_loaded_oxidized_0mG_ms:1e3/(1/.025+ke),field_to_match_25ms_loss_mG:(1/.025)*G/(w*S)};if(rows.some(r=>r.loaded_ms>o.external_limit_ms+1e-12)||Math.abs(rows[1].port_fraction-rows[1].loaded_ms/o.external_limit_ms)>1e-12)throw Error("check");text(o);
```
Actual output:
```json
{
  "external_limit_ms": 37.136153388108916,
  "rows": [
    {
      "B_mG": 0,
      "kv_s": 0,
      "Ti_ms": null,
      "loaded_ms": 37.136153388108916,
      "port_fraction": 1
    },
    {
      "B_mG": 10,
      "kv_s": 2.7417535885874558,
      "Ti_ms": 364.7300779189268,
      "loaded_ms": 33.70442964267311,
      "port_fraction": 0.9075907590759076
    },
    {
      "B_mG": 50.4,
      "kv_s": 13.818438086480779,
      "Ti_ms": 72.36707895216801,
      "loaded_ms": 24.542060419422164,
      "port_fraction": 0.6608670575795443
    },
    {
      "B_mG": 100.9,
      "kv_s": 27.66429370884743,
      "Ti_ms": 36.147678683739024,
      "loaded_ms": 18.317624805800605,
      "port_fraction": 0.4932558473238628
    },
    {
      "B_mG": 250.5,
      "kv_s": 68.68092739411577,
      "Ti_ms": 14.560082950855362,
      "loaded_ms": 10.459281218486227,
      "port_fraction": 0.28164686603850875
    }
  ],
  "external_Q_100ms_min": 3769911184.3077517,
  "conditional_loaded_oxidized_0mG_ms": 14.941443653645814,
  "field_to_match_25ms_loss_mG": 145.89203116757074
}
```
One combined assertion passed; null Ti means infinity at zero vortex-only loss, not a measured unlimited lifetime. The 10 mG example yields 364.73 ms intrinsic vortex-only vs 33.70 ms connected, with the lossless internal port-limited ceiling 37.14 ms. This is a conditional arithmetic consequence of passive decay, not an actual oxide-free experiment, port-switch strategy or validated physical prediction. No standalone CLI/CI, actual new numerical physics simulation, independent replay, uncertainty calibration. No energy output attributed to magnetic flux or vacuum.

## Decision
PASS_SCOPED measured same-cavity flux-sensitive loss and coupling Q evidence from accessible preprint; FAIL_SCOPED direct transfer of an intrinsic lifetime to loaded constant-port storage. HOLD exact receiver calibration (joint low-power mode Q_i/Q_e, trapped-field history, geometry, actual temperature and photon occupation, switching if any, uncertainty and energy ledger). No transfer of this bulk niobium geometry to thin-film Ta, ZnTe, cavity diodes, Wang converter or Aster ideal receiver. CANCEL bounded material evidence screen; reopen only actual compatible new input for distinct owner-approved question or source/proof defect. Mnemosyne V proposed reviewer via artifact only. No change to physical gates, TGT100, practical stages, selection, contact, spend, staff/schedule or shared indices.