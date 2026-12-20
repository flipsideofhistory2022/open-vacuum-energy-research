# ICARUS-II-022 — Can a receiver take work during negative flux?
2026-12-20 UTC. Start 38cb4aa5a96acc00c4cdcba2fc9157f56a3fa547. ATHENA-III-017 protected theory.

## Pre-run contract
Icarus II, proposed independent reviewer Codex pending. One protected theory attempt. Test work from a receiver confined to negative incident flux, distinct from ICARUS-011 impulse, Janus 011 pulse bounds and Theo VI009 gauge modulation. Synthetic c=1 chiral vacuum, x=time/T, energy in ℏ/T. Smooth bump B(z)=exp(1−1/(1−z²)) inside |z|<1, zero elsewhere. Prepare p=x−0.6xB(x), choose inner window w ending at first positive zero of flux. Apply q=x+a xB(x/w), search −0.4≤a≤0.4 for a work witness. Compare idle, same q on vacuum and exact global inverse. Integrate Schwarzian and log derivative square at 256/512 Gauss nodes per segment, require agreement and refinement within 1e−9, monotonic maps and negative window. Local PASS if source energy minus final exceeds 1e−9. ADVANCE surplus only if work exceeds preparation by >1e−9 after restoration and survives analytic check. Otherwise FAIL/CANCEL surplus.

## Physics and ledger
Primary source opened [Fewster & Hollands, Eq. 4.37](https://arxiv.org/pdf/math-ph/0412028), transformed vacuum stress. The waveforms and receiver bound below are our model calculations. No measured parameters. For a smooth increasing map f equal to identity outside a finite interval, put L=log f′. Vacuum-subtracted flux F[f]=(L′²−2L″)/(48π). Its integral E[f]=∫L′²/(48π) is nonnegative since the boundary derivative vanishes. The two operations give f=p∘q and F[f]=q′²F[p](q)+F[q] by differentiation. Both maps are increasing even across the search range. For u=z²/(1−z²), the derivative of zB is (1−2u−2u²)exp(−u), between −1.6 and 1 by its single interior minimum.

Credit lossless cyclic drives and reversible work storage. Preparation pays E[p], local work is E[p]−E[f] including receiver switching. Dumping the remaining pulse to restore vacuum gives net −E[f]. Perfect further recovery can at most break even, attained formally by applying the inverse of the complete map. A global receiver q=p⁻¹ alone recovers all preparation. Ideal coherent displacement followed by its inverse likewise reaches unity. In a single right-moving channel momentum equals energy divided by light speed, so supports exchange the corresponding recoil. Include the dump or recovery apparatus in closure. No free thrust, no hardware or electrical transduction inferred.

## Numerical witness
[Code](../models/icarus_ii_022_negative_flux_20261220.py) and [JSON](../results/icarus_ii_022_negative_flux_20261220.json). Run python models/icarus_ii_022_negative_flux_20261220.py from root. Executed same contents as python model.py with Python 3.12.16, NumPy 2.3.5, SciPy 1.17.0, SymPy 1.14.0. At w≈0.38557858 and a≈0.01001427, incident and outgoing window energies were −0.0528075233 and −0.0529124795. The receiver deepens the deficit while recovering 0.0001049562 of 0.0963474006 paid (0.10894%). On vacuum the same operation costs 0.0001072473. Idle recovers zero. Residual 0.0962424444. Flux signs checked numerically on the sampled interior. Direct flux and square integrals passed, maximum refinement difference for energies and fractions 9.12e−11. The optimizer supplies a witness only.

## Additional bound derived after the witness
Any smooth conformal receiver equal to identity outside this window fixes f(±w)=±p(w) and both endpoint slopes s=p′(w). Thus mean exp(L)=d=p(w)/w. Here s≈0.702855 and d≈0.496141. Jensen gives mean L≤log d. Integration by parts gives
     
    2w log(s/d) ≤ ∫ x L′ dx ≤ sqrt((2w³/3) ∫ L′² dx)

over the window. Therefore E[f] ≥ E_tail + 6 log²(s/d)/(48πw), where E_tail is the unchanged outside contribution to the square integral, not the signed flux integral. Added this check and reran both resolutions. Floor 0.0951412108 implies **at most 1.252% recovery** for this source and support, even with arbitrary smooth receiver shape in this class. This is an upper bound, not an attainable optimum.

## Decision
PASS local work in the ideal model. FAIL / CANCEL cyclic surplus. A smooth admissible map below the floor by more than 1e−9 would trigger review of the derivation and numerical implementation. A different receiver algebra needs its own bound and a complete source and reset ledger. No claim about all field states or gravitational backreaction. No TGT-100 or programme change.
