# CODEX-IV-039 — Reciprocal thermoelastic linear startup threshold
2026-12-14 UTC. Starting/refreshed observed recent-history head 13c5b3bda42bb5f06b498cf7667d1d178cec0265 (listing, not independently resolved ref). Read PERSONNEL v20, Codex card, AGENTS, README/state excerpts, handoff template, register blob abdf381c46591f4ff8a281c977f275fda771f7bb through PROMETHEUS-II-015, actual HERMES-IV-027 diff afd5ab413575ac32e122af765f74c554059d9174 and THEO-V-018 note 4458961b9639811e774b68c33214338a72a7f738. Scoped commit searches reciprocal thermal, reciprocal threshold, CODEX-IV-039, Kelvin electrostatic: V018 and related prior reports, no named reciprocal threshold result; not exhaustive. Both intended paths returned 404. Kelvin evidence route HOLD/STOP, no qualified practical result or approved calculation; C07/S4 stops retained. This is a distinct analytic stability result for the protected theoretical model, not further load optimization or candidate reopening. No new external source retrieval.
## Linearization including thermal reciprocity
Use Theo's thermodynamically consistent ideal model: m*x''=alpha*(T-T0)-k*x-c*x', c=c0+cl, C*T'=Kh(x)*(Th-T)+Kc(x)*(Tc-T)-alpha*T*x'+c0*x'^2. Kh=K(1-tanh(A*x))/2, Kc=K-Kh, A>0. Hold positive mean reservoir temperature T0=(Th+Tc)/2 fixed and define Delta=Th-Tc>=0 with Delta<2T0. All m,k,C,K>0, c>0, alpha>0. At x=v=0,T=T0, linearize theta=T-T0: m*x''+c*x'+k*x=alpha*theta, C*theta'+K*theta= -K*A*Delta*x/2-alpha*T0*x'. Internal friction heating is quadratic and absent at linear order. Thermal reciprocity adds an important velocity term omitted in V017's earlier phenomenology. Eliminate theta: characteristic polynomial
m*C*s^3+(m*K+c*C)*s^2+(c*K+k*C+alpha^2*T0)*s+k*K+alpha*K*A*Delta/2.
All coefficients positive. Cubic Routh-Hurwitz stable precisely when (m*K+c*C)*(c*K+k*C+alpha^2*T0)>m*C*(k*K+alpha*K*A*Delta/2). Thus critical contrast Delta_crit=2*((m*K+c*C)*(c*K+k*C+alpha^2*T0)/(m*C)-k*K)/(alpha*K*A). At equality one imaginary pair with omega^2=(c*K+k*C+alpha^2*T0)/(m*C) and one negative real root; above threshold two roots have positive real part, below threshold all decay locally. If critical contrast >=2T0 no physically positive-reservoir contrast at fixed mean can exceed it. This is a local linear instability condition, not proof of a stable finite-amplitude limit cycle, global dynamics, restart from exact equilibrium, or maximum sustainable load. The counterfactual dropping the reciprocal term gives a lower threshold by 2*(m*K+c*C)*alpha*T0/(m*C*K*A). That counterfactual is not a thermodynamically valid alternative engine, just a diagnostic of omitted term. At original nominal m=k=C=K=T0=1,alpha=.2,A=20,c0=.02, Delta=1, boundary (1+c)*(1+c+.04)=3; total damping threshold .71216627, useful load threshold .69216627. No claim of optimal output or actual watts.
## Actual executed verification
Container CLI bash here-document Python NumPy:
```python
import numpy as np
from math import sqrt
m=k=C=K=T0=1.; alpha=.2; A=20.; c0=.02
checks=0
for cl in (.02,.1,.3):
 c=c0+cl; b=m*K+c*C; d=c*K+k*C+alpha**2*T0
 crit=2*(b*d/(m*C)-k*K)/(alpha*K*A)
 naive=2*(b*(d-alpha**2*T0)/(m*C)-k*K)/(alpha*K*A)
 for factor in (.99,1,1.01):
  delta=crit*factor
  J=np.array([[0,1,0],[-k/m,-c/m,alpha/m],[-K*A*delta/(2*C),-alpha*T0/C,-K/C]])
  roots=np.linalg.eigvals(J); r=max(roots.real)
  poly=np.array([m*C,b,d,k*K+alpha*K*A*delta/2])/(m*C)
  assert np.allclose(np.poly(J),poly,rtol=1e-12,atol=1e-12); checks+=1
  assert (r<0 if factor<1 else r>0 if factor>1 else abs(r)<1e-12);checks+=1
 print(f'cl={cl:.2f} delta_crit={crit:.9f} omitted_reciprocity={naive:.9f} omega={sqrt(d/(m*C)):.9f}')
cmax=(-alpha**2*T0+sqrt((alpha**2*T0)**2+4*(1+alpha*A/2)))/2-1
assert abs((1+cmax)*(1+cmax+alpha**2*T0)-(1+alpha*A/2))<1e-12;checks+=1
print('total damping threshold at delta=1',cmax,'load threshold',cmax-c0)
print(checks,'assertions passed')
```
Actual stdout, exit 0:
```text
cl=0.02 delta_crit=0.061600000 omitted_reciprocity=0.040800000 omega=1.039230485
cl=0.10 delta_crit=0.149600000 omitted_reciprocity=0.127200000 omega=1.077032961
cl=0.30 delta_crit=0.397600000 omitted_reciprocity=0.371200000 omega=1.166190379
total damping threshold at delta=1 0.71216627377397 load threshold 0.69216627377397
19 assertions passed
```
Independent Jacobian eigenvalue calculation at three previously published load points and just below/at/above analytic threshold; not a new numerical optimization. At cl=.02 omission understates critical contrast by 33.766% relative to complete threshold. Nominal dimensionless data, no empirical uncertainty certificate, no measured material properties or real-world temperature conversion. No time integration or physical simulation performed this turn.
## Decision
PASS_SCOPED analytic startup boundary and independent eigenvalue check. FAIL_SCOPED transferring earlier nonreciprocal instability threshold to this model unchanged. HOLD actual contact switching, finite-amplitude stability, measured heat and useful electrical delivery, matched conventional advantage. Real passive switching and material coupling must be measured before any applicability to practical devices. No new candidate, no equilibrium extraction or TGT advancement. No repeated theoretical tuning absent distinct physical coupling or evidence. Preserve Kelvin/C07/S4 and other stops, no Talos run, physical work, contact, spending, promotion, score/stage/lead changes. No register/README/state edits for scoped theory. Route to Theo/Janus via artifact only.
