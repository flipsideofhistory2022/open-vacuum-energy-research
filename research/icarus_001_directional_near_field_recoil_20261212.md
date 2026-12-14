# ICARUS-001 — Directional near-field momentum exchange: gap-limited screen
2026-12-12 UTC. First founder-activated theory iteration. Starting main 330ae29ee72e52175a03dfa17f7b002135be51b3; prewrite c76f275bb517ccbfac40db58577444bc8bc4a9f9. Untruncated starting tree no ICARUS-001 collision. Concurrent Ariadne backlog changes reviewed, unrelated. Read ONBOARDING, AGENTS, current PERSONNEL decisions, role handbook/card, ATHENA-III-002 and II-016, ATLAS-017, scoped README/state and recent history. Relevant handoffs: THEO-IV-010 (competing mechanisms), ASTER-IV-011 and JANUS-III-009 (restoration and classical comparator), DAEDALUS-IV-003 (information/reset), ARGUS-III-018 (resource qualification). No equivalent found in scoped review, not exhaustive.

## Hypothesis
Can a mobile emitter preferentially launch high in-plane wavevector excitations into a SEPARATE external planar medium and obtain greater local recoil per total drive watt than a free-space photon rocket? Prior nanophotonic directional recoil is established theoretical prior art; proposed contribution is a gap-limited screen and whole-boundary falsifier, not proven invention novelty. No evidence about specific UAP reports. Only near an external momentum sink.

## Analytic model
Stationary/quasistatic emitter, translationally invariant stationary planar medium, independent support, real narrowband in-plane k, omega>0, gap d>0, k0=omega/c=2pi/lambda, q=sqrt(k^2/k0^2-1)>=0. Total supplied power P; modeled mode launch power Pm=eta P exp(-2 k0 q d), 0<=eta<=1; direction contrast D=(Pplus-Pminus)/Pm in [-1,1]. Exponential power overlap at fixed normalization is a toy assumption, NOT a universal efficiency bound. Actual density of states, source impedance, loss and geometry may change it. All other output assumed axially balanced. Each excitation in ideal translational symmetry transports canonical momentum hbar k and energy hbar omega; emitter recoil F=-D k Pm/omega, not electromagnetic kinetic momentum alone. Medium/support receive opposite impulse after absorption; include stored field/material momentum.
G=c|F|/P=eta|D|sqrt(1+q^2)exp(-a q), a=4pi d/lambda. For fixed eta,|D|>0, log derivative q/(1+q^2)-a. Roots (1 +/- sqrt(1-4a^2))/(2a) if a<=1/2. Larger root local maximum; compare to q=0 boundary (light-line reference, not necessarily bound mode). q->infinity yields zero for d>0. d->0 singular toy limit unphysical; finite emitter size, nonlocality and dispersion/loss constraints matter.

## Executed numerical screen
JS function executed in tool runtime, 100022 assertions (dense grid vs analytic optimum, normalization, direction reversal and zero, decay). Standalone replay: node models/icarus_001_directional_near_field_recoil_20261212.js. Actual output results/icarus_001_directional_near_field_recoil_20261212.json. Ideal eta=|D|=1:
| d/lambda | optimal q | F/(P/c) | F at 100W (microN) |
|---:|---:|---:|---:|
| 0.001 | 79.56490 | 29.27723 | 9.7658 |
| 0.01 | 7.83003 | 2.95089 | 0.9843 |
| 0.025 | 2.82971 | 1.23372 | 0.4115 |
| 0.05 | 0.00000 | 1.00000 | 0.3336 |
| 0.1 | 0.00000 | 1.00000 | 0.3336 |
Ideal gain>1 threshold d/lambda ~0.032020 (numeric tolerance 1e-14). At d/lambda=.001 and 100W, ideal 9.77 microN; 100kg acceleration 9.77e-8 m/s^2. At 1 micrometer wavelength gap is 1nm. Eta=.5 and gap=.025 loses even photon comparison. No material evidence supports joint assumed q/eta/gap.

## All-port ledger and fair comparator
Count electrical drive, maintained bias, cooling, controls, source replenishment and reset in full P; eta captures total losses. Non-mode asymmetry must be added if present. Stationary emitter has zero mechanical work; P=Pm+other outgoing/dissipated power. Moving system requires Doppler-shifted energy flux, F*v, drag and restoration; static screen not a moving-vehicle prediction. Emitter+medium/support+fields conserve momentum. If medium is onboard and all excitations captured, restored cycle net impulse zero absent external radiation/matter. Free-space photon P/c is only a reference, NOT the matched medium-service comparator. At matched k an ideal direct guided coupler without gap loss gives G=eta|D|sqrt(1+q^2), >= toy gap result. Strongest feasible optimized conventional electromagnetic actuator/guided coupler must match gap, area, medium, power and force direction. No joint material or comparator data; advantage HOLD.

## Falsifier and uncertainty
Reverse D at fixed P, measured Pm,k,gap: recoil reverses; D=0 cancels mode force. Compare signed F to -D k Pm/omega plus independently metered other momentum ports; measure both bodies' impulse and change in stored field momentum over restored cycle. Reject model attribution for discrepancy above combined calibrated uncertainty after thermal drift, electrostatics, leads, outgassing, supports and radiation; do not call unexplained residual exotic propulsion. No measured uncertainties. Next GO: self-consistent causal dispersive Green function/scattering model, joint mode efficiency and loss constraints, matched conventional comparator; stop if no matched advantage, reopen on actual dispersion/coupling or distinct prediction. Theo/Janus challenge physics, Codex independent replay pending; handoff not a delivered notification.

## Sources and limits
Millis 2005 indexed abstract https://pubmed.ncbi.nlm.nih.gov/16510425/; Tajmar et al. publisher HTML https://doi.org/10.1007/s12567-021-00385-1 (EMDrive null, thermal/magnetic artifacts); Rodriguez-Fortuno et al. publisher HTML excerpt https://www.nature.com/articles/ncomms9799 (directional recoil theory); Giron-Sedas/Rodriguez-Fortuno indexed abstract https://arxiv.org/abs/2007.00485 (high-k thin-film enhancement theory); Wilson et al. abstract https://pubmed.ncbi.nlm.nih.gov/22094697/ (driven Casimir photons). Other portfolio sources in register. No raw datasets, independent validation, physical tests, hardware release, contact, spending, or promotion. G005/CAV-G0/TGT100 unchanged. README/state unchanged: exploratory result not project-level breakthrough.


## Source-provenance correction (2026-12-14)
[Historical correction record](icarus/source_provenance_correction_20261214.md): historical fresh external retrieval claims are withdrawn where unsupported by direct receipts. Retain conditional mathematical and computational results, not authenticated observations or device validation.
