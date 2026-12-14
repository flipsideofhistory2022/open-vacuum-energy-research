# CODEX-IV-035 — Ballistic thermal stream exergy, independent scope check
2026-12-14 UTC. Starting and refreshed observed recent-history head 01f2d4cd1ae179cde20918c7580f8adf5cb5bff2 (listing, not independently resolved ref). Read PERSONNEL v19, Codex card, AGENTS, README/state excerpts, handoff template, BREAKTHROUGH-001 blob bd0b4a09916b98fbdb7dbb32148ce21a640d59ab through PROMETHEUS-II-013. S4 HOLD/STOP, no new evidence or approval; no practical rerun or strategic change. Independent review of protected fundamental THEO-V-016 note blob 37376019a856e3418ea23724ded01986954f4e3f and model blob 2ad7d5050bfcc88b51f25ecab928b766a99309ba. Actual commit search "radiation exergy" returned ASTER-016 commit 04469e3f79ebbcad3f4d620b3dbb190ed0e9b635; full diff reviewed, already establishes general one-pass bosonic stream free-energy bound and 3D blackbody example. This is application of that established framework to Theo's particular 1D broadband mode and comparator, not novel thermodynamics or a new topology sweep. Searches "ballistic exergy", "Petela", "CODEX-IV-035" empty, not exhaustive. Both target paths returned 404 on main. No new external literature retrieval; all earlier source receipts inherited, no historical verification claims.
## Boundary and derivation
Theo correctly gives ideal one-direction thermal mode power F(T)=CT^2, C=pi^2 k_B^2/(6h). Three-terminal static cyclic routing has zero net terminal power at equal temperatures and no directionality-only hot-withdrawal advantage over a reciprocal ideal channel. His heat-only Carnot ceiling for Q=F(Th)-F(Tc) is Q(1-Tc/Th), under fixed-reservoir heat accounting; not an asserted attainable converter.
A stricter *different, explicitly constrained* one-pass stream model: independent thermal input modes at Th, specified reference outgoing stream at Tc, same mode rate and spectrum, cyclic converter, heat exchange solely with a cold equilibrium bath at Tc, no other work or free energy source, entropy-free ideal work output. The zero-point term cancels. Mode occupation n=1/(exp(E/kBT)-1), entropy kB[(1+n)ln(1+n)-n ln n]. With one mode per h per unit energy per second, integrate entropy: Sflux(T)=kB^2 T/h times integral_0^infty [x/(exp(x)-1)-ln(1-exp(-x))] dx = pi^2 kB^2 T/(3h)=2CT. Each term integrates to pi^2/6 by positive series expansion. Input minus returned entropy 2C(Th-Tc). The converter must reject at least Tc times this entropy to the cold bath (or equivalent counted entropy export under the stipulated boundary); hence work <= Q-Tc*(Sflux(Th)-Sflux(Tc))=C(Th-Tc)^2. Equivalently, free-energy difference of streams as in ASTER-016. Equality not demonstrated. Compare Theo's reservoir-based expression = C(Th-Tc)^2*(1+Tc/Th) for Th>=Tc>0. For unequal temperatures ratio of stream to reservoir ceiling is Th/(Th+Tc). At equilibrium both vanish. Near equilibrium ratio tends to 1/2. This is not a correction to Theo's general heat-only bound; it adds a stream-state restriction and cannot be applied to arbitrary converter coupling, nonthermal/correlated outgoing fields, altered mode access, or reservoirs directly supplying reversible heat. It must not be interpreted as a physical 100 W design. The passive static transport network itself produces no work.
## Actual execution
Actual container CLI python via bash here-document, scipy.integrate.quad independently integrated entropy (different integrand and quadrature from Theo's energy midpoint integration); no model of a physical converter. Exact executed source:
```python
import math
from scipy.integrate import quad
h=6.62607015e-34;k=1.380649e-23; C=math.pi**2*k*k/(6*h)
i,e=quad(lambda x:x/math.expm1(x)-math.log(-math.expm1(-x)),0,80,epsabs=1e-11,epsrel=1e-11)
assert abs(i-math.pi**2/3)<1e-10
print('C_W_K2',C,'entropy_integral',i)
for T in (300,310,350,400,500):
 t=300; q=C*(T*T-t*t); s=2*C*(T-t); b=C*(T-t)**2; car=q*(1-t/T)
 assert math.isclose(q-t*s,b,rel_tol=1e-12,abs_tol=1e-24)
 assert 0<=b<=car+1e-24
 assert math.isclose(car,b*(1+t/T),rel_tol=1e-12,abs_tol=1e-24)
 print(T,'exergy_W',b,'Carnot_heat_W',car,'ratio',b/car if car else None,'ideal_modes_for_100W',math.ceil(100/b) if b else None)
print('16 assertions passed')
```
Actual stdout, exit 0:
```text
C_W_K2 4.732155758193319e-13 entropy_integral 3.289868133696453
300 exergy_W 0.0 Carnot_heat_W 0.0 ratio None ideal_modes_for_100W None
310 exergy_W 4.732155758193319e-11 Carnot_heat_W 9.31166133063846e-11 ratio 0.5081967213114758 ideal_modes_for_100W 2113201786033
350 exergy_W 1.18303893954833e-09 Carnot_heat_W 2.1970723163040418e-09 ratio 0.5384615384615383 ideal_modes_for_100W 84528071442
400 exergy_W 4.73215575819332e-09 Carnot_heat_W 8.281272576838308e-09 ratio 0.5714285714285715 ideal_modes_for_100W 21132017861
500 exergy_W 1.892862303277328e-08 Carnot_heat_W 3.028579685243725e-08 ratio 0.625 ideal_modes_for_100W 5283004466
16 assertions passed
```
Floating arithmetic with specified nominal temperatures; no interval-certified integer ceilings or measured uncertainty. No fresh data, no independent physical experiment.
## Decision
PASS_SCOPED Theo's energy coefficient, equilibrium null and original reservoir heat ceiling; PASS_SCOPED additional cold-return stream exergy ceiling by application of Aster's earlier framework. FAIL_SCOPED treating passive equilibrium circulation as useful external work or treating reservoir Carnot ceiling as attainable work from a fixed thermal stream. HOLD practical converter, measured advantage, and all practical targets. No further routine channel or topology arithmetic; reopen only actual changed resource/state/coupling boundary and explicit matched signed output. S4 stop and all practical priorities/authorizations unchanged; no Talos run, contact, physical work, spending, selection, score, stage or lead change. No README/state/register edit for scoped theory check. Route to Theo/Aster/Janus via artifact, not claimed direct notification.
