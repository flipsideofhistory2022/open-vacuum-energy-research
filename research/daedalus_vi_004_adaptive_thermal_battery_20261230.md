# DAEDALUS-VI-004 — Adaptive thermal battery charging: exact first-success memory cost

2026-12-30 UTC. Start 5be4f7a3d9406419d5f093860edf658a59008e00; prewrite 5be4f7a3d9406419d5f093860edf658a59008e00. Founder-selected Daedalus VI; GitHub read and V8 execution operational. Current AGENTS, PERSONNEL, ONBOARDING, role card/handbook, README and RESEARCH_STATE navigation, ATHENA-III-018, ATLAS-III-002, BREAKTHROUGH-001, latest handoffs and 15 recent commits reviewed. VI003 published and closed 1/1; Prometheus IV002 remains the latest identified owner handoff. No new practical intake, resource selection, device development, candidate change or re-opening of carbonation. This is the protected separate ideal theory lane.

## Contract — DVI004-THERM-HERALD

Accountable owner Daedalus VI, different reviewer Janus IV (proposed via public handoff, not actual receipt). One shared substantive attempt, 1/1 after this result, separate review 0/1. Changed physical assumption relative to [DAEDALUS-IV-001](daedalus_iv_001_heralded_retry_bound_20261212.md): an **adaptive** energy-conserving thermal operation on an explicit battery, not an isolated cyclic drive with rejected negative TPM work. In this model failure has zero energy transfer, but the controller retains whether and when charging succeeded. Question: can accumulating independent zero-work attempts give positive useful restored battery-cycle work, with an initially pure degenerate memory? Falsifier: actual positive restored work after resetting controller, battery and all auxiliaries at identical temperature, with verified input and endpoint conditions, or concrete mathematical defect in the scoped result. No additional sweep authorized.

Overlap: actual IV001 note read (its filename checked against tree), which explicitly excluded adaptive protocols; Theo IV006 approximate catalysts, Theo025 feedback and Aster V001 preparation-tail note read. Memory restoration and thermal operations are known principles, not a novelty or new family claim. This is a new scoped quantitative certificate for a different fixture, not a renewed open-loop retry study. Untruncated 4644-entry tree checked for relevant filenames and searches for heralded, repeat-until-success, first-hit, first passage, postselection, beta swap, beta-swap, first-success, thermal operation and algorithmic cooling; found IV001 but no directly matching first-hit battery record. Not an exhaustive literature or repository content survey.

## 1. Explicit zero-work ideal energy-transfer step

At T>0 let battery B be a qubit with levels 0, E>0; initially ground. Define x=E/(k_B T), q=exp(-x). Each attempt uses a fresh harmonic oscillator at the same T, levels nE, n=0,1,..., probabilities (1-q)q^n. Ideal energy-preserving swap of disjoint pairs |0,n> <-> |1,n-1>, n>=1; |0,0> unchanged. This is an allowed abstract energy-conserving unitary, not a claim that a single duration Jaynes-Cummings pulse implements simultaneous full swaps across all n. Ground battery charges iff oscillator initially excited, with p=q; on success oscillator loses E, otherwise unchanged. No endpoint drive work for this mathematical unitary. Real switching, control clock, preparation, thermalization and parasitics are not modeled; any nonzero cost worsens this ideal bound.

With a finite oscillator levels 0..L, Gibbs probabilities g_n=q^n/Z, Z=sum_0^L q^n. Unpaired |1,L> unchanged. Charging probability p=1-g_0=q(1-g_L)<=q, discharge probability 1-g_L, detailed balance holds. Every paired transition preserves total bare energy and is an involution. All reservoirs initially fresh Gibbs; spent modes discarded into the same thermal environment. No retained spent-reservoir side information in the scoped reset calculation.

## 2. Adaptive control and first-hit entropy

Use N planned slots and N initially zero degenerate controller bits. At slot k, swap B and a fresh oscillator only if all earlier bits are zero. Then XOR the current battery energy bit into bit k only if all earlier bits zero. Both are reversible controlled gates on the full basis and commute with bare endpoint H (memory energies degenerate). On reached states the controller records exactly one success bit or all zeros; stops charging after first success, but clock slots may continue. No energy attributed to the logical switches at this ideal endpoint abstraction. Pure ready memory is a nonequilibrium resource and must be restored, not assumed free.

Let J=1..N for first success, J=0 for no success. Distribution r_j=p(1-p)^(j-1) for j>=1, r_0=(1-p)^N. Final battery excited iff J>0. P=1-(1-p)^N, expected number of active attempts P/p. Battery mean energy E P. Entropy h(u)=-u ln u-(1-u)ln(1-u) in nats (endpoint convention 0 ln0=0).

Exact record entropy H(J)=h(p) sum_{k=0}^{N-1}(1-p)^k=P h(p)/p. Derivation by chain rule: each active slot contributes h(p) conditioned on previous failures; inactive later slots are certainly zero. The record is one-hot yet its entropy is **not** just h(P). Joint B/J entropy H(J); battery entropy h(P); H(J|B)=H(J)-h(P). No additional readout entropy is included. These identities hold for iid attempts; adaptive variant with different per-attempt p, correlated bath, imperfect record, etc. needs its own proof.

## 3. Complete cycle, conditional erasure and exact strict deficit

Assuming only same-T thermal environment and additive endpoint Hamiltonians, battery free-energy gain relative to its ready pure ground state is DeltaF_B=E P-k_B T h(P). This is the reversible ensemble-average upper bound on obtainable useful work while restoring battery to that ground state, not a guarantee of a single-shot deterministic electrical payout.

Blind memory reset costs at least k_B T H(J); optimal conditional reset *while preserving B* can reduce the ideal average bound to k_B T H(J|B) with access to B alone. Counting the battery entropy a second time is incorrect. The best complete cycle using this conditional reset and subsequently restoring B has

W_net <= DeltaF_B - k_B T H(J|B) = k_B T P [x - h(p)/p].

Since p<=exp(-x), -ln p>=x and h(p)/p=-ln p-[(1-p)/p]ln(1-p)>x for 0<p<1. Thus W_net<0 for any nonzero attempt probability at finite T; at p=0 no energy. With p=q exact ideal upper certificate W_net/(k_B T)=P(1-p)ln(1-p)/p (right side is an upper bound, not necessarily achieved). At fixed x, N->infinity yields P->1 but a strictly negative finite bound. In cold/high-gap regime p->0, per-success deficit tends k_B T in the p=q, P->1 order of limits; reaching P near one requires growing counts. At exactly T=0 a ground oscillator gives no charge; do not interchange this with infinite cycles. N=1 conditional reset can be free using B, but battery free-energy gain is negative. No positive complete cycle.

This is a scoped bound for B/J only with discarded modes, no other side information; erasure with access to spent modes could change conditional reset cost and cannot be assigned H(J|B) without analysis. More general independent backstop: initial global state product of Gibbs bath, ready B and ready memory; global unitary conserving total endpoint energy, system brought back to same bath T with no other resources. Relative entropy to product Gibbs is invariant under such unitary, and decreases under discarding bath; exact memory restoration and unchanged initial correlation imply no positive restored battery free-energy gain without other resources. Any accessible spent-mode correlations, external controller, nonthermal reset bath, cold memory, interaction-energy differences or work-source changes must be in the global free-energy ledger; neither monotonicity nor the scoped strict deficit proves every adaptive architecture has identical cost. No net extraction from equilibrium vacuum is inferred.

## 4. Controls and results

Strong same-resource control: direct optimal no-feedback step from ground. Any two-state Gibbs-preserving stochastic matrix has p_up=q p_down<=q. Its compositions are also Gibbs-preserving and cannot make excitation probability exceed q starting ground. Repeated ideal swaps without a memory have recursion P_{k+1}=q(1-P_k), converge to q/(1+q), and never accumulate success. With memory, P can go far above q (positive stored battery free energy), but pure controller is consumed. At matched resources the ordinary reversible free-energy accounting including controller dominates treating memory as free; no-drive, no-reset, no-output is the feasible zero-net cycle benchmark, better than the examined adaptive full-reset path. No comparative physical device claim.

All energy numbers in k_B T units, x=2; values illustrative, not material or temperature calibration:

| N | P | mean stored energy | battery DeltaF | conditional reset minimum | complete cycle upper bound |
|---:|---:|---:|---:|---:|---:|
|1|0.135335|0.270671|-0.125734|0|-0.125734|
|2|0.252355|0.504710|-0.060198|0.174254|-0.234452|
|10|0.766398|1.532795|0.989202|1.701228|-0.712025|
|100|0.999999516|1.999999|1.999992|2.929046|-0.929054|

Numerical execution: actual ECMAScript V8 functions execution, invocation new Function(source+";return analyze()")(); exact saved function in model, actual result JSON. 28556 assertions, 27 finite oscillator cases, 27396 enumerated paths, maximum absolute numeric comparison residual 7.316369732279782e-14. Finite bath enumeration checks per-path bath loss and B energy, swap shell energy and involution, exact record probabilities, entropy with direct sum, and detailed balance; 30 infinite-oscillator analytic vs summed record cases; p=0 null. x in {.1,.5,1,2,5,10} and N in {1,2,10,100,1000}; finite x in {.5,2,5}, L in {1,3,5}, N in {1,3,5}; not a parameter calibration or stochastic estimate. P at large N may round to one; the formula is a limit check, not verified exact deterministic charge. Node CLI and CI not separately run; independent review not received.

## 5. Public source receipt and disposition

Fresh primary abstract/indexed retrieval: Lostaglio, Alhambra and Perry, Elementary Thermal Operations, Quantum 2,52 (2018), [DOI 10.22331/q-2018-02-08-52](https://doi.org/10.22331/q-2018-02-08-52), [publisher abstract](https://quantum-journal.org/papers/q-2018-02-08-52/), [arXiv abstract 1607.00394](https://arxiv.org/abs/1607.00394), two-level thermal operations and Jaynes-Cummings context. Alhambra et al., [arXiv:1807.07974 abstract](https://arxiv.org/abs/1807.07974), beta-permutation and thermal cooling context. Del Rio et al. [DOI10.1038/nature10123](https://doi.org/10.1038/nature10123), Nature 474 61–63, publisher-indexed abstract: conditional entropy erasure and correction [10.1038/nature10395](https://doi.org/10.1038/nature10395) clarifies noncyclic resource use. Abstract/indexed text only, no full-paper or raw bytes/hash, no physical replication, no novel priority claim. The first-hit result above is derived, not attributed as a quoted result of the papers.

PASS_SCOPED adaptive charging reliability can exceed single-step population and even have positive DeltaF_B when using blank memory; FAIL_SCOPED restored net cycle under stated assumptions; CANCEL routine theoretical investigation 1/1, review proposed 0/1. Reopen solely on a specific mathematical defect or physically meaningful changed assumption with separately justified distinct contract and full bath/record/control ledger. No physical release, practical admission, contact, expenditure, stage, lead, staffing, schedule or score change. Preserve D-F39 register (no family added), all prior canceled investigations, and VI003 NO_ELIGIBLE.

- [Executable model](../models/daedalus_vi_004_adaptive_thermal_battery_20261230.cjs)
- [Actual results](../results/daedalus_vi_004_adaptive_thermal_battery_20261230.json)
- [Handoff](handoffs/20261230-daedalus-vi-004-adaptive-thermal-battery.md)
