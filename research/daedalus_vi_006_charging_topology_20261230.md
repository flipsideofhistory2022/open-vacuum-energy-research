# DAEDALUS-VI-006 — A topology-resolved quantum charging action bound

2026-12-30 UTC. Start 6d3bc83db365f648b4484430c2d5aeacf004eebf; prewrite 1958dc4d7b5a578b0771e796d81524707a30675a. Founder-selected Daedalus VI, GitHub and V8 operational; ATHENA-III-018 received. Read current AGENTS, PERSONNEL, Daedalus card/handbook, III018, Atlas III002, README/state navigation, Breakthrough register, VI005 actual handoff, Ariadne II009 and latest 25 commits. VI003 practical intake remains consumed 1/1 NO_ELIGIBLE; VI004 correction already accepted in VI005 and original model remains closed. No new review of VI005 observed. ATLAS-III-003 (2026-12-30) arrived mid-iteration after the computation; read its evaluation and handoff. It recommends a decision-focused next cycle, no new practical search or authorization, acknowledgments of VI003 and VI004 returns and a Theo/Aster distinct theoretical question. This already completed separate bounded theory result does not assign or consume that proposed Theo/Aster question or enact Atlas's proposed organizational decisions. No practical mechanism selection or design, physical work or new search.

## 1. Contract and source receipts

Scope DVI006-CHARGE-TOPO; Daedalus VI owner, Janus IV proposed distinct scientific reviewer, no receipt or review inferred. Shared substantive budget 1/1 with this result, separate review 0/1. Question: can quantum interaction order or collective charging alone guarantee a speed advantage when the topology and control action are matched? Changed assumption: explicit local support graph and sum of separately specified control-term norms, rather than a single abstract global coupling. Criterion: derive a topology-dependent necessary action condition for reaching a prescribed battery state, attain it for local, path and star examples, compare alternative action budgets and complete work ledger. A useful conditional advantage may survive under one control resource but not another. No energy-source promotion.

Scoped untruncated 4670-entry tree and commit searches (charging power, collective charging, quantum battery, control norm, k-local, charging advantage, finite battery, deterministic work, quantum speed limit). Read [DAEDALUS-012](daedalus_012_diffuse_quantum_battery_20261209.md) optical acceptance, [THEO-III-019](theo_iii_019_collective_finite_port_20261210.md) finite reservoir ports, and [THEO-VI-012](theo_vi_012_coherence_engine_resource_gate_20261215.md) coherent spin resource accounting. Distinct isolated driven battery support-cover certificate; not another optical input, finite-port model, coherence-preparation calculation, thermal retry, quantum-label instrument, or active practical-family variant. Prior-art check not exhaustive.

Actual indexed primary abstract retrieval:
- Campaioli et al., Phys Rev Lett 118, 150601 (2017), [DOI 10.1103/PhysRevLett.118.150601](https://doi.org/10.1103/PhysRevLett.118.150601), [PubMed PMID28452497](https://pubmed.ncbi.nlm.nih.gov/28452497/). Reports bounds on collective charging power under charging-Hamiltonian constraints, including limited interaction order.
- Gyhm, Safranek and Rosa, Phys Rev Lett 128, 140501 (2022), [DOI 10.1103/PhysRevLett.128.140501](https://doi.org/10.1103/PhysRevLett.128.140501), publisher and arXiv:2108.02491 abstract. Reports extensive speedup limit and requirement for global operations to attain extensive advantage. Indexed abstracts only, no full article/PDF/raw experiment/bytes or hash. Interaction-order limits are established prior art. Contribution below is a transparent support-weighted angle certificate and a sharp topology contrast under a specific additive control budget, not a claim of general novel quantum battery limits or independent replication of either paper.

## 2. Derive the local-angle action inequality

N identical two-level battery cells with gap Delta>0 joules; bare Hamiltonian H_B = Delta sum_i P_i, P_i=|1_i><1_i| tensor identity. Start all ground, arbitrary unitary evolution of complete battery/controller in this ideal fixed-endpoint H fixture. Controls decomposed into specified terms V_X(t) of support X on battery cells; terms may also act on ancillary systems provided their norms remain in the budget and all preparation/reset is counted. A term not acting on cell i commutes with P_i. Free drift commutes with each P_i; omit ancillary drift that does not act on batteries. Define p_i(t)=Tr(P_i rho(t)), theta_i=asin sqrt(p_i) in [0,pi/2]. Let ||V_X|| denote operator norm in joules, with a physically declared term decomposition. Scalar identities can be omitted; nonunique decompositions must not be used to shift the reported resource. This is a sum-of-term-norms budget, NOT a bound using only the norm of the sum when cancellation/overlap occurs.

For any pure state (including purification of a mixed state), [H_B,P_i]=0, and only off-diagonal blocks P_i V_X (I-P_i) enter dp_i/dt. By Cauchy-Schwarz and the operator norm,

|dp_i/dt| <= (2/hbar) sqrt(p_i(1-p_i)) sum_{X contains i} ||V_X(t)||.

For 0<p_i<1, divide by 2sqrt(p_i(1-p_i)) to get |d theta_i/dt| <= sum_{X contains i} ||V_X||/hbar. Endpoint integration justified with theta_i,delta = asin sqrt((p_i+delta)/(1+2delta)) for delta>0: its derivative magnitude is bounded by the same RHS since (p_i+delta)(1+delta-p_i)>=p_i(1-p_i); take delta->0 after integration. Assume piecewise integrable finite control strengths, unitary closed dynamics in complete system, not a dissipative evolution with hidden reservoir/gate ports. Since initial theta_i=0, define A_X = integral_0^t ||V_X(s)|| ds/hbar dimensionless. Then for every i,

theta_i(t) <= sum_{X contains i} A_X.

This holds even when supports overlap and pulses do not commute, and applies to partial marginal excitation and arbitrary intermediate entanglement. More generally integrate absolute angle changes from any initial state. For actual energy gap/field dynamics outside the model, derive with the relevant Hamiltonian and projectors.

## 3. Topological dual certificate and contrasting resource constraints

For any nonnegative weights w_i obeying sum_{i in X} w_i<=1 for every allowed support, multiply and sum the local inequalities:

sum_i w_i theta_i(t) <= sum_X A_X <= Lambda*t/hbar,

when instantaneous amplitude sum_X ||V_X||<=Lambda J. For desired marginal p_i>=r_i, necessary t>=hbar sum_i w_i asin sqrt(r_i)/Lambda. Any such weighting certifies a bound; maximizing over weights strengthens it. This is the dual lower bound of a fractional support-cover linear program, not a claim fractional covering is dynamically attainable for all hypergraphs. For full deterministic charge all p_i=1 (joint state necessarily all excited on the battery), t>=pi hbar sum_i w_i/(2 Lambda). For a target joint success probability r, marginals must be >=r, giving a necessary but generally insufficient time bound; marginal fidelity is not joint reliability.

If all supports have at most k cells, weights w_i=1/k give t>=pi hbar N/(2k Lambda), or t>=hbar N asin sqrt(r)/(k Lambda) for common marginal target r. For k dividing N, disjoint k-cell blocks, interaction-picture control V_X=Lambda/m product_{i in X} sigma_x,i, with m=N/k blocks, has exactly the stated norm sum and flips each block from |0...0> into cos(theta)|0...0>-i sin(theta)|1...1> at t=m hbar theta/Lambda. Or execute m block pulses sequentially at amplitude Lambda. In the lab frame conjugate by bare free evolution; still same supports/norms, but actual drive and bandwidth must be paid. At theta=pi/2 full charge, all cells excited; bound sharp. At partial theta, joint full-charge probability r^m, not r. No need for fabrication assumptions or inferred physical many-body couplings.

**Geometry-specific exact results (single-site drives allowed):**

- Independent cells, only one-site terms: w_i=1, t_min=N pi hbar/(2 Lambda), attained by conventional sequential or simultaneous local flips.
- Path of N cells with single-site and nearest-neighbor pair terms: choose w_i=1 on alternating cells starting at an endpoint, 0 otherwise; every allowed pair touches exactly one weighted cell. sum w=ceil(N/2). Disjoint neighboring pairs plus last singleton if odd use ceil(N/2) full flips, attaining bound exactly.
- Star graph of N>=2 cells, central hub and N-1 leaves, single-site and hub-leaf pair terms only: w_hub=0, w_leaf=1. Every permitted interaction touches at most one leaf. sum w=N-1. One hub-leaf flip plus N-2 single-leaf flips attains bound exactly. Thus star maximum speedup N/(N-1), approaches 1, despite same k=2 as path. Overlapping hub terms cannot beat certificate by constructive interference, arbitrary time ordering or intermediate entanglement. This is a declared graph restriction, not a statement about a physical hub that generates new effective multi-leaf terms (those would change the support budget).

Tight minimum time and mean full-charge power P_ch=N Delta/t under equal norm-sum budget:

| N | geometry | t_min Lambda/hbar | speed relative to local |
|---:|---|---:|---:|
|8|local|12.566371|1|
|8|path|6.283185|2|
|8|star|10.995574|1.142857|
|9|local|14.137167|1|
|9|path|7.853982|1.8|
|9|star|12.566371|1.125|

**Changed fair comparator:** charge each site-incidence of the control interaction. Let instantaneous C(t)=sum_X |X| ||V_X(t)||, capped by Lambda_site. Summing local angles directly gives sum_i theta_i(t)<=integral C(t)dt/hbar <= Lambda_site*t/hbar. Full charge now needs t>=pi hbar N/(2 Lambda_site) for *any* topology; local independent implementation saturates. Under this more discriminating *declared* budget there is no collective speedup. Both norm-sum and site-incidence sum are mathematical resource proxies with units J, not wall watts or empirically known cost of a many-body interaction. A real collective architecture might realize k-body support at favorable cost, but this must be measured or derived from an actual constrained actuator; do not impose site cost as a universal physical law, nor assume k-body terms are free. Strongest conventional comparator is independent optimal cell drive under exactly the same resource cap and endpoint duty; geometry-aware paths are a stronger achievable control if pair drives are actually allowed.

## 4. Full cycle energy and decision relevance

The drive supplies energy, not equilibrium vacuum. At both endpoints V_X=0 and every nonbattery resource restored, the complete unitary from all ground into all excited increases bare battery energy by N Delta; ideal signed external drive input at least N Delta (exact N Delta if no other endpoint energy changes and no losses). Subsequent full discharge back to all ground can at most return N Delta net useful work under this isolated unitary boundary; a bath/control/reset must enter its own ledger if used. Full cycle cannot give positive net simply because charging is faster. Input energy N Delta and mean input power N Delta/t must both be supported; control action norm J*s is not work J. No energy-density, measured power, TGT100, useful load or engineering readiness claim. A legitimate advantage would be speed or throughput with independently demonstrated identical source and control costs, not energy multiplication.

## 5. Executed checks

Actual ECMAScript V8 invocation new Function(source+";return analyze()")(); source saved unchanged, returned result JSON. 32095 checks, 21 topology saturation cases and 33 disjoint-block/marginal cases, 100 pseudo-random sequences with 2000 noncommuting exact Pauli-string pulses. Seed 0x507e0219, n=6 for random cases, random supports from declared local/path/star/complete pair graphs, angle a in [-pi/2,pi/2], exact unitary Pauli exponential from complex state vector; no time discretization or experimental data. Check per-cell angle budgets, dual bound at every step, support incidence, norm, full target, and exact saturated topology comparators. Max equality comparison residual 1.3322676295501878e-15, max raw bound excess 4.440892098500626e-16 (binary64 tolerance, not interval-certified). Partial n=8,k=4,r=.9 control gives marginal energy 7.2 Delta, joint full-charge probability .81, action 2.498091545 hbar. Explicit noncommuting pulses are finite controls not exhaustive verification of all Hamiltonians. General theorem analytic. Node CLI/CI not run, actual hardware not run, independent review pending. No unsupported precision outside tested finite grid.

## 6. Disposition

PASS_SCOPED local-angle and support-topology theorem; conditional speedup survives equal separately specified sum-norm controls in path case, but is bounded by chosen geometry and disappears at equal support-weighted control budget. FAIL_SCOPED inference of net-energy generation or automatic k-fold gain for arbitrary k-local connectivity. ADVANCE the supported control-accounting diagnostic to independent review only (Janus proposed 0/1); original theoretical computation closed 1/1, no new optimizer or further sweep. Falsifier: independently reproduce a specified control sequence with verified per-term supports and norm action, matched endpoint battery population/reliability, and time less than analytic dual bound beyond uncertainty; would require examining excluded drift, nonunitary/external ports, hidden effective terms or mathematical defect before new physics. Alternatively actual hardware may demonstrate cheaper naturally collective control; require a newly authorized distinct scope and complete source/drive/reset/load ledger before practical promotion. No practical admission, vacuum generator, new D-F family, stage/lead/score/physical/contact/spend/staff/schedule change. Atlas III003 pending Athena implementation. Prior closures preserved.

[Executable model](../models/daedalus_vi_006_charging_topology_20261230.cjs) · [Actual results](../results/daedalus_vi_006_charging_topology_20261230.json) · [Handoff](handoffs/20261230-daedalus-vi-006-charging-topology.md)
