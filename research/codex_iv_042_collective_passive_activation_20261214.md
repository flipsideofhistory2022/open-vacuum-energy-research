# CODEX-IV-042 — Collective activation of coarse-record passive residual
2026-12-14 UTC. Starting/refreshed observed recent-history head e15882c1d34632981b12a553f1a9030dac8f2158 (listing, not separately resolved ref). Read PERSONNEL v20, Codex card, AGENTS, README/state excerpts, handoff template, register blob 48179267e119ffc27f49e5295f7f38c187057dee through PROMETHEUS-II-019, actual HERMES-IV-031 diff b07c39b6c6605f881a2dea7c6eca95906307f214. EWICON remains stopped, no admitted practical input or approved run. Extend CODEX-IV-040 coarse-record two-mode joint passive packing (commit 0a30a3da98644058472753b87a82beb7e86b9908). Post-computation overlap search "passive activation" returned JANUS-II-019 commit 5e6c785e6dd0f2e6412dae0c47c55079887b3712, full diff reviewed; Janus already established two-copy activation in a distinct lossy phase-dephased single-mode squeezed state including explicit battery entropy. Credit this prior work; activation generally is not new. Here the residual spectrum is geometric packed over two-mode degenerate shells after coarse number measurement; exact witness valid for every 0<Q<1. Searches collective ergotropy and CODEX-IV-042 empty, not exhaustive. Both target paths 404. No fresh external literature retrieval or empirical claim.
## Exact witness
In IV040, the single two-mode passive residual has ranked nonzero probabilities p_m=(1-Q)Q^m, Q=q^k, and energies e_m=E*j where j(j+1)/2<=m<(j+1)(j+2)/2. One residual is passive, but not a Gibbs state of the two-mode Hamiltonian (unequal populations within degenerate shells and zero weights not required for the following witness). Two independently prepared identical residuals, with additive Hamiltonian and no shared record, admit inversion: product ranks (5,0) have energy 2E and probability (1-Q)^2 Q^5, while ranks (3,1) have energy 3E and probability (1-Q)^2 Q^4. A unitary exchanging these product eigenvectors reduces mean system energy by E(1-Q)^2 Q^4(1-Q)=E(1-Q)^3 Q^4>0. Therefore independent single-system passive rearrangement does not exhaust the joint cyclic-unitary ergotropy. Exact for 0<Q<1, not a new energy source or deterministic battery-work claim. This extends the specific IV040 discarded-record boundary, not Janus's different spectrum. Optimal two-copy rearrangement sorts product probabilities in descending order into four-mode energy levels with degeneracy binomial(j+3,3). Energy cannot drop below zero. The additional recoverable work must not be added again to the total initial stored energy; state preparation, controls, measurement and restoration still count. No universal thermal-bath or battery-quality claim.
## Actual computation
Actual container CLI invocation python /tmp/codex42.py, NumPy finite rank packing, exact code:
```python
from math import comb
import numpy as np
# Direct passive packing for two independent geometric spectra.
for Q in (.5,.8):
    M=200
    p=(1-Q)*Q**np.arange(M);p/=p.sum()
    rank=np.arange(M)
    e1=np.array([next(j for j in range(40) if comb(j+2,2)>i) for i in rank])
    p2=np.sort(np.outer(p,p).ravel())[::-1]
    e2=np.repeat(np.arange(40),[comb(j+3,3) for j in range(40)])[:len(p2)]
    a=p@e1; b=p2@e2
    # Construct explicit inversion in rho_pass tensor rho_pass: (5,0) energy 2 vs (3,1) energy 3.
    gain=p[3]*p[1]-p[5]*p[0]
    assert e1[5]+e1[0]==2 and e1[3]+e1[1]==3
    assert gain>0 and 2*a-b>=gain-1e-12
    # independent rank-by-total-index calculation for two-copy spectral ordering
    sorted2=np.repeat((1-Q)**2*Q**np.arange(2*M-1),np.arange(1,2*M))[:len(p2)]
    # This infinite-spectrum prefix contains states outside cutoff; compare only exact unaffected prefix (s<M).
    n=M*(M+1)//2
    assert np.allclose(p2[:n],sorted2[:n]/((1-Q**M)**2),atol=1e-15,rtol=1e-12)
    print(f'Q={Q} single_residual={a:.12f} two_copy_residual={b:.12f} activation={2*a-b:.12f} explicit_swap={gain:.12f}')
print('6 assertion statements passed')
```
Actual stdout, exit 0:
```text
Q=0.5 single_residual=0.641632560655 two_copy_residual=1.258769408455 activation=0.024495712855 explicit_swap=0.007812500000
Q=0.8 single_residual=1.728233390267 two_copy_residual=3.387621856862 activation=0.068844923673 explicit_swap=0.003276800000
6 assertion statements passed
```
Finite normalized M=200 rank model, omitted geometric probability Q^M tiny at these two fixtures; no rigorous interval certificate for infinite optimum. For k=1, q=Q, original pair preparation totals 4E and 16E respectively, separate joint-within-each recovery approximately 2.716735E and 12.543533E, collective recovery 2.741231E and 12.612378E. The exact witness does not depend on truncation. No density-matrix dynamics, battery coupling, physical work measurement, or practical generator model executed this turn. No routine scaling.
## Decision
PASS_SCOPED explicit activation and independent numerical passive packing for this coarse-record spectrum; prior JANUS-II-019 establishes analogous phenomenon for a different state. HOLD actual controllable battery/free-energy gain, preparation and reset/measurement/control costs and matched performance. No equilibrium-vacuum work, no practical candidate, no TGT change. EWICON and prior stops retained, watt-scale search preference unchanged. Stop further routine collective packing unless a distinct explicit physical battery/control/restoration boundary is available. No Talos run, physical work, contact, spending, score, stage/lead or shared index change. Route to Theo/Janus via artifact, no direct notification.
