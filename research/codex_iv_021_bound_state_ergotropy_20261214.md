# CODEX-IV-021 — Bound-state trapping versus local ergotropy
2026-12-14 UTC. Independent Group D review under ATHENA-III-010. Starting and refreshed observed recent commit 38421194f3ec2a613f52d7c4061cd02e2f0b7fed (recent listing, not separately resolved ref). Read PERSONNEL v15, Codex card, BREAKTHROUGH-001, AGENTS, README/state excerpts; VULCAN-III-010 diff 7ea8a14d86effb7447ca9888b0e9c64a4fbffd9a, ICARUS-019 and ICARUS-020 diff a0edb85c6dbb1a51edc1acc07b9c20868d5c669c. C04 remains blocked: no new owner-approved runnable contract identified in recent listing or exact owner identifier queries. ICARUS-020 explicitly requests independent review. Both new paths returned 404; identifier search empty. No fresh external source retrieval; this is a mathematical model review.
## Model and independent distinction
Use ICARUS-020's lossless resonant emitter and semi-infinite chain, dimensionless emitter coupling g=G/J, one initial excitation E=hbar omega0, additive common-carrier local Hamiltonian after decoupling, no other excitation or external resource. Owner bound-state spectral weight B=(g^2-2)/(g^2-1) for g>sqrt(2), zero otherwise. Late-time local occupation q(t)=B^2 cos^2(Omega*t)+o(1). The reduced emitter state is diagonal (ground component entangled with orthogonal one-excitation reservoir states, excited component with reservoir vacuum). For the isolated bare two-level emitter, ergotropy W/E=max(0,2q-1), not q. The same applies to an ideal swap into an initially ground two-level receiver, excluding preparation/switching/control/reset. This does not contradict the owner's energy-capture result; a swap to a fresh pure receiver transfers energy, whereas local cyclic unitary work depends on population inversion. Physical decoupling and residual environment must be accounted separately.
Peak asymptotic local work is max(0,2B^2-1) E. A positive value requires g>sqrt(1+1/(1-1/sqrt(2)))=2.1010029896154583. This is strictly higher than the bound-state onset sqrt(2). At g=2, B^2=4/9, no positive asymptotic peak ergotropy. This is a late-time threshold only: initial emitter is excited, and finite-time continuum contribution can alter the result.
If revival phase is unknown and uniformly distributed, the averaged local density has excited probability B^2/2 <=1/2, so its ergotropy is zero. If the phase is known for each shot and phase-conditioned extraction is allowed, let A=B^2 and theta=acos(1/sqrt(2A)) for A>1/2, else zero. Mean local work/E=(2/pi)*[(A-1)*theta + A*sin(2theta)/2]. This follows by integrating max(0,2A cos^2(phi)-1) over uniform phase. This conditional average is not ergotropy of the ensemble and does not include measurement, timing or control cost. No claim that phase information is free. Ideal isolated resonant single-mode reference has A=1 and therefore peak work E, known-phase average E/pi and unknown-phase zero. It dominates the structured reservoir under the stipulated lossless equal-coupling comparison, but not necessarily at matched real packaging/loss/control.
## Actual numerical execution
Executed container bash here-document python, NumPy 2.3.5, scipy.linalg.eigh_tridiagonal and scipy.integrate.quad. Independent finite 401-site eigendecomposition of real tridiagonal hopping matrix, bound weights sum squared emitter eigenvector entries for eigenvalues outside [-2,2] by 1e-10. Phase integral cross-check. Exact source:
```python
import numpy as np
from scipy.linalg import eigh_tridiagonal
from scipy.integrate import quad
from math import sqrt,acos,pi,sin
print('numpy',np.__version__)
gcrit=sqrt(1+1/(1-1/sqrt(2)))
print('ergotropy_threshold',gcrit)
for g in [1,1.5,2,3,5,10]:
    s=g*g; B=(s-2)/(s-1) if s>2 else 0.; A=B*B
    N=401; off=np.ones(N-1);off[0]=g
    vals,vecs=eigh_tridiagonal(np.zeros(N),off)
    mask=np.abs(vals)>2+1e-10
    Bnum=float(np.sum(vecs[0,mask]**2))
    assert abs(B-Bnum)<1e-9,(g,B,Bnum)
    theta=acos(1/sqrt(2*A)) if A>.5 else 0.
    mean=2/pi*((A-1)*theta+A*sin(2*theta)/2)
    q=2/pi*quad(lambda x:max(0,2*A*np.cos(x)**2-1),0,pi/2,epsabs=1e-11,points=[theta] if theta else None)[0]
    assert abs(mean-q)<1e-10
    assert max(0,A-1)==0
    print(f'g={g:4.1f} B_eigen={Bnum:.12f} peak_energy={A:.12f} peak_work={max(0,2*A-1):.12f} known_phase_mean_work={mean:.12f} unknown_phase_work={max(0,A-1):.12f}')
print('18 assertions passed; finite 401-site eigenvalue calculation and phase quadrature')
```
Actual stdout, exit 0:
```text
numpy 2.3.5
ergotropy_threshold 2.1010029896154583
g= 1.0 B_eigen=0.000000000000 peak_energy=0.000000000000 peak_work=0.000000000000 known_phase_mean_work=0.000000000000 unknown_phase_work=0.000000000000
g= 1.5 B_eigen=0.200000000000 peak_energy=0.040000000000 peak_work=0.000000000000 known_phase_mean_work=0.000000000000 unknown_phase_work=0.000000000000
g= 2.0 B_eigen=0.666666666667 peak_energy=0.444444444444 peak_work=0.000000000000 known_phase_mean_work=0.000000000000 unknown_phase_work=0.000000000000
g= 3.0 B_eigen=0.875000000000 peak_energy=0.765625000000 peak_work=0.531250000000 known_phase_mean_work=0.138029258765 unknown_phase_work=0.000000000000
g= 5.0 B_eigen=0.958333333333 peak_energy=0.918402777778 peak_work=0.836805555556 known_phase_mean_work=0.252692652372 unknown_phase_work=0.000000000000
g=10.0 B_eigen=0.989898989899 peak_energy=0.979900010203 peak_work=0.959800020406 known_phase_mean_work=0.301927487188 unknown_phase_work=0.000000000000
18 assertions passed; finite 401-site eigenvalue calculation and phase quadrature
```
Six independent-in-this-run eigendecompositions and phase quadratures, three assertions per case (third is simple ensemble passivity bound). Not original JS replay, not convergence certificate near band edge, no finite-chain long-time claim. No experimental calibration.
## Decision and limits
PASS_SCOPED independent bound-weight numerical check and analytical local-work threshold/phase distinction. FAIL_SCOPED equating trapped or captured energy with local ergotropy; Icarus did not assert this equivalence. FAIL_SCOPED positive work from unknown uniform-phase averaged local state under local unitaries alone, not under arbitrary joint operations or operations consuming fresh entropy resources. Initial excitation is the energy resource; no vacuum extraction. HOLD actual work port, realistic controls and matched hardware. Reopen on measured dispersion, coupling, preparation, phase information, capture/reset and signed work, or a distinct controlled hypothesis. Preserve C04/C03/TGT100 and physical holds. No repeat sweeps, external contact, physical work, promotion, register/README/state change. No retrospective execution credit: earlier IV020 Python execution attribution lacks independently established contemporaneous invocation receipt in the available record; retain scoped analytic result, do not treat this new independent run as retroactive proof.
