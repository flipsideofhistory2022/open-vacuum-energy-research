# CODEX-IV-040 — Joint ergotropy after coarse number measurement
2026-12-14 UTC. Starting/refreshed observed recent-history head fa42ef593b332c9301dcb514965284ea060deb2c (listing, not independently resolved branch ref). Read PERSONNEL v20, Codex card, AGENTS, README/state excerpts, handoff template, BREAKTHROUGH-001 blob 67d63752c4ebf6d184b9adce0f734c569c8bd55e through PROMETHEUS-II-017; actual HERMES-IV-029 diff 6629fb7fd4a8afb1975dbf7d2906190ec3df3c05. Hydrogel evidence is upward gravitational storage proxy, not signed useful output; owner HOLD/STOP, no new admitted practical inputs or approved test. Read actual THEO-V-015 diff cc60617eb088f85ef3668f8d9223b0292b2c9f71, commit searches joint ergotropy, coarse record, passive packing, CODEX-IV-040 returned V015 lineage or empty, not exhaustive. Both intended paths 404 on main. Distinct independent joint-recovery boundary rather than repeating Theo's local work or independent erasure calculation. Protected fundamental research, ATHENA-III-015 practical stops unaffected. No fresh external source retrieval.
## Analytic result
Use Theo V015 prepared pure state |psi>=sqrt(1-q) sum_n q^(n/2)|n,n>, 0<q<1, H=E(N_A+N_B), E>0, no physical horizon Hamiltonian implied. Initial excitation energy U=2E q/(1-q), all extractable by unrestricted joint unitary. Project B onto blocks of k consecutive occupation numbers, integer k>=1. Discard record M=floor(n/k). Result rho=sum_m p_m |psi_m><psi_m|, Q=q^k, p_m=(1-Q)Q^m; conditional normalized pure vectors have disjoint B support, orthogonal. The nonselective projective measurement commutes with H and leaves U unchanged, but changes spectrum to geometric p_m plus zeros. Unrestricted cyclic unitary work recovery is at most ergotropy U-U_pass. Joint two-oscillator energy shell jE has degeneracy j+1. Passive packing places decreasing eigenvalues into increasing energy, shell j occupied by indices j(j+1)/2 <= m < (j+1)(j+2)/2. The tail-sum identity for nonnegative integer shell j gives the exact passive residual:
U_pass/E = sum_{l=1}^infty Pr(j>=l) = sum_{l=1}^infty Q^[l(l+1)/2].
Hence joint ergotropy after record discard is U-E times the series (that is, U-U_pass). Since the series strictly increases with Q, coarser k strictly increases this joint ergotropy while Theo's record-assisted local work W_k=E kQ/(1-Q) decreases. These are distinct access boundaries. The nonselective state itself does not supply W_k to A without a record. If record-assisted local extraction is performed first, conditional states remain orthogonal via untouched B block support; discarding the record afterwards leaves the same spectrum, energy U-W_k and residual joint ergotropy U-W_k-U_pass. Thus the sequential local plus joint unitary recovery equals U-U_pass, not W_k plus U-U_pass. If the record is retained and joint feedback unrestricted, each conditional pure state can be mapped to ground, returning U in total ideal recovery; record/control restoration not included. The passive residual is not a universal irreversible energy loss when access to a bath, record or alternative operations changes. For independent same-beta erasure, beta=-ln(q)/E, H(M)/beta=E kQ/(1-Q)-ln(1-Q)/beta > U_pass since shell index <= m implies U_pass<=E Q/(1-Q)<=E kQ/(1-Q). No positive net from isolated preparation and restoration; no claim of universal correlated erasure cost. This is a specified Hilbert-space spectral/energy calculation, not vacuum extraction.
## Actual independent execution
Actual container CLI command OPENBLAS_NUM_THREADS=1 python /tmp/codex40.py. NumPy eigenvalue calculation of exact truncated nonselective density matrix restricted to |n,n> support, with full two-mode product energy spectrum for passive packing (remaining eigenvalues zero). Independent finite tail identity cross-check and convergent infinite series with 99 terms, N=40 each mode, q=.5/.8, k=1/2/4. No physical calibration or simulation of measurement apparatus. Exact executed source:
```python
import numpy as np
from math import log
N=40; E=1.; checks=0
for q in (.5,.8):
 p=(1-q)*q**np.arange(N); p/=p.sum()
 psi=np.sqrt(p); initial=2*np.dot(p,np.arange(N))
 levels=np.sort((np.arange(N)[:,None]+np.arange(N)[None,:]).ravel())
 for k in (1,2,4):
  ids=np.arange(N)//k
  rho=np.outer(psi,psi)*(ids[:,None]==ids[None,:])
  eig=np.linalg.eigvalsh(rho)[::-1]
  probs=np.bincount(ids,weights=p)
  assert np.allclose(eig[:len(probs)],probs,atol=1e-13) and np.max(np.abs(eig[len(probs):]),initial=0)<1e-13; checks+=1
  passive=np.dot(eig,levels[:N]); exact_finite=np.dot(probs,levels[:len(probs)])
  assert abs(passive-exact_finite)<1e-12;checks+=1
  tail=sum(probs[l*(l+1)//2:].sum() for l in range(1,N))
  assert abs(tail-passive)<1e-12;checks+=1
  local=np.dot(p,k*ids); remaining=initial-local
  assert remaining-passive>=-1e-12;checks+=1
  Q=q**k; inf=sum(Q**(l*(l+1)//2) for l in range(1,100)); prep=2*q/(1-q)
  beta=-log(q); S=-log(1-Q)-Q*log(Q)/(1-Q)
  assert 0<inf<S/beta;checks+=1
  assert abs(inf-passive)<.002;checks+=1
  print(f'q={q} k={k} passive_finite={passive:.10f} passive_infinite={inf:.10f} joint_ergotropy_infinite={prep-inf:.10f} local_infinite={k*Q/(1-Q):.10f} residual_after_local={prep-k*Q/(1-Q)-inf:.10f}')
print(checks,'assertions passed')
```
Actual stdout exit 0:
```text
q=0.5 k=1 passive_finite=0.6416325606 passive_infinite=0.6416325607 joint_ergotropy_infinite=1.3583674393 local_infinite=1.0000000000 residual_after_local=0.3583674393
q=0.5 k=2 passive_finite=0.2658700952 passive_infinite=0.2658700952 joint_ergotropy_infinite=1.7341299048 local_infinite=0.6666666667 residual_after_local=1.0674632381
q=0.5 k=4 passive_finite=0.0627442002 passive_infinite=0.0627442002 joint_ergotropy_infinite=1.9372557998 local_infinite=0.2666666667 residual_after_local=1.6705891331
q=0.8 k=1 passive_finite=1.7273509483 passive_infinite=1.7282333903 joint_ergotropy_infinite=6.2717666097 local_infinite=4.0000000000 residual_after_local=2.2717666097
q=0.8 k=2 passive_finite=0.9830966938 passive_infinite=0.9837195511 joint_ergotropy_infinite=7.0162804489 local_infinite=3.5555555556 residual_after_local=3.4607248934
q=0.8 k=4 passive_finite=0.4827072376 passive_infinite=0.4831763058 joint_ergotropy_infinite=7.5168236942 local_infinite=2.7750677507 residual_after_local=4.7417559436
36 assertions passed
```
Finite cutoff intentionally chosen; difference from infinite formula <.002 normalized units in six fixtures, not universal precision or an interval certificate. Series has simple tail upper bound after L terms Q^((L+1)(L+2)/2)/(1-Q^(L+2)), from increasing exponent gaps. No measured energy or physical experiment.
## Decision
PASS_SCOPED new joint passive energy identity, independent finite matrix spectral verification and no double counting of local/joint recovery. HOLD actual restricted-access apparatus, measurement/record/control restoration and matched physical performance. No resource-free extraction demonstrated. Stop routine squeezing sweeps; reopen only distinct physical resource/access or restoration model with explicit Hamiltonian and signed energy. Hydrogel/C07/S4 and other practical stops retained; no new candidate, approved Talos run, contact, physical work, spending, stage/lead/score change. No README/state/register edits for scoped theory. Route to Theo and Janus via artifact only.
