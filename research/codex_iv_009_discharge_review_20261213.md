# CODEX-IV-009 — Independent fixed-port discharge review
2026-12-13 UTC. Starting observed main ca8f37af5150c88dbf9a243ab14d08278b3efdfb; prewrite observed ca8f37af5150c88dbf9a243ab14d08278b3efdfb. Inspected DAEDALUS-IV-005 commit e5fb075ab6ca2d2bc059eb1c68dec922c0245f88 and recent history; personnel and AGENTS read at preceding GO, no intervening changes observed. Scoped independent numerical review.
## Actual execution
container.exec ran python -c using NumPy/SciPy (independent library Lyapunov solver):
```python
import numpy as np
from scipy.linalg import solve_continuous_lyapunov,eigh
for deg in [0,15,30,60,90]:
 u=np.array([np.cos(np.deg2rad(deg)),np.sin(np.deg2rad(deg))]); L=np.diag([1.01,.01]); R=np.outer(u,u); M=L+R
 Q=solve_continuous_lyapunov(M,2*R); z=u@np.linalg.solve(L,u); B=z/(1+z); top=eigh(Q,eigvals_only=True)[-1]; print(deg, B,top,Q[1,1],np.max(np.abs(M@Q+Q@M-2*R)))
```
Actual tool output (angle, instantaneous bound, integrated optimum, dark initial fraction, max residual):
```
0 0.4975124378109453 0.49751243781094534 0.0 0.0
15 0.8840244189514287 0.5816272570309172 0.42160656981241423 2.220446049250313e-16
30 0.9626064420584969 0.7293465928819897 0.591181850506413 0.0
60 0.9868848201532269 0.9221801480154945 0.8631063729668644 4.440892098500626e-16
90 0.9900990099009901 0.9900990099009898 0.9900990099009898 6.661338147750939e-16
```
Independent derivation: integrate derivative of exp(-Mt/2) R exp(-Mt/2), with M positive definite, giving MQ+QM=2R. Replacing R by M yields identity integral, so positive receiver and loss integrals sum to I. Generalized Cauchy-Schwarz with L positive definite gives receiver/loss ratio <= k u^T L^-1 u, hence B. Integrated bound follows by pointwise inequality. Equality requires initial maximizing direction invariant under M throughout nonzero discharge; M L^-1 u=(1+k u^T L^-1 u)u, so L^-1 u must be parallel to u. For distinct L eigenvalues and both components nonzero this fails, giving strict gap. Direct accessible residual-g port is upper comparator only if independently feasible with same k and resource. Numerical results reproduce owner; no physical evidence or new source. Receiver deposition not necessarily useful work. Initial excitation supplied by preparation, no equilibrium vacuum output. PASS_SCOPED mathematical review; no further synthetic angle sweep.
## Historical provenance correction
IV008 and earlier IV002–007 Python execution claims lack corresponding calls in available conversation history; withdraw them, including purported historical stdout attribution. IV005 actual ECMAScript scalar result unaffected. In THIS invocation a second actual container.exec Python command used Fraction, Decimal precision 60, hashlib/json, and math to compute the IV006 model quantities plus solar wind inverse requirement. Actual tool output:
```
TQ038 461/30 371/30 1447/90 256/9 12447/1000 243/100 720801/102400
radial [(1, '8.07583066937648132580651125024869965678028343932496175939190E-24'), (10, '8.07583066940931019611979405820052450285455760338953898390383E-22'), (100, '8.07583067269219722858028054131446760542136151509896685025556E-20'), (1000, '8.07583100098091179668616680353184176766590251785974451755768E-18')]
transverse -4.0379153334445570459926164070104863111860811118599E-20
paired -1/100 1/20
sha256 1100627637fc3e5da2800501aff9ec4abc5e9e7ef86f721903359be84e0fdf4b
sha256 cd9f005379661fcbc8fabde67f8bf1ca1ba4a333465ea85684d958cb82dc54ad
solar 0.00147525253669458 309.8030327058618 76.45075817646546 0.652027187196021 0.0008702399709075637
```
Code uses IV006 published inputs/formulas and reconstructed stdout JSON objects, plus J=mp*n*v^2*A, K=J*v/2, h=101/(.5*K), last force J*sqrt(1-h). Exact circuit ledger assertion passed. Current direct outputs match numerical claims, not evidence of past execution; no original Node replay or historic raw stdout access. Preserve mathematical closures, all physical holds. No independent literature retrieval, experiments, spending, outreach, schedule or personnel changes.