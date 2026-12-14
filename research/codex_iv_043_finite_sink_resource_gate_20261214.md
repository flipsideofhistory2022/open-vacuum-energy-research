# CODEX-IV-043 — Resource-first gate with two finite thermal streams
2026-12-14 UTC. Starting/refreshed observed recent-history head 3029ef756e2b534c49be2b37a6a4e2250ae23209 (listing, not separately resolved ref). Reviewed PERSONNEL blob 53de54088c65428e8cb9d05edb5286a2bf57fe29, Codex card, AGENTS, README/state excerpts, handoff template, BREAKTHROUGH-001 blob b5cf50028e7c00c6bf1d17178d3bb84b14d4f730 through PROMETHEUS-II-020, actual ATLAS-II-006 diff 7647522e5d3b476b1ef05603d751df1cdf65693e and HERMES-IV-032 diff b01ed9a11b9523c6a97bd80e2ab2239a42a16d72. Sulfide route stopped, no admitted practical inputs or approved run. Atlas source/service-first heuristic useful but not new mandatory gate. Post-computation scoped commit searches finite sink/finite stream/CODEX-IV-043 found prior THEO-IV-013 commit 8ee09eb281dbd8f0cb872880259af5a9eb19a06b, full diff reviewed: equal capacity-rate unconstrained finite-stream ceiling already established. Credit Theo and Atlas. Present generalization to unequal capacities and minimum allowable hot outlet, not new thermodynamics or repeated prior Izadi fixture modeling. Both new paths 404 on main. No fresh external literature retrieval.
## Derivation
Steady or restored cyclic converter, sole thermal ports two streams, inlet absolute temperatures H>Lc>0, positive constant capacity rates Ch,Cc in W/K, fixed pressures, no chemical/hydraulic/other exergy, no net store change or external energy beyond separately counted operating electricity. Hot outlet h constrained L<=h<=H, with L>=Lc; cold outlet s. First law gives thermal-only W=Ch(H-h)-Cc(s-Lc); second law Ch ln(h/H)+Cc ln(s/Lc)>=0. At fixed h the minimum s allowed is Lc*(H/h)^(Ch/Cc); hence W<=f(h)=Ch(H-h)-Cc*Lc*expm1[(Ch/Cc)*ln(H/h)]. This bound does not assume a particular exchanger geometry. Let r=Cc/Ch. f'(h)=Ch(s/h-1), f''(h)=-Ch*(1+1/r)*s/h²<0. Unique unconstrained maximum at h=s=Tstar=H^(1/(1+r))*Lc^(r/(1+r)). On [L,H] the optimum is h*=max(L,Tstar), s*=Lc*(H/h*)^(1/r). For equal capacity and unconstrained outlets, reduces to Theo's Ch*(sqrt(H)-sqrt(Lc))². As r goes to infinity, h* approaches L, and f approaches Atlas's Ch[(H-L)-Lc ln(H/L)]. Thus the fixed-temperature sink estimate is a relaxed ceiling. This is an upper bound based only on first/second laws and outlet constraints, not proof of achievable power in a finite-area device. It assumes a minimum permissible hot outlet, not a requirement to cool exactly to L. If exact cooling or specific cold outlet required, use fixed endpoint constraint and appropriate service accounting; do not treat crossing hot/cold outlet temperatures as universally impossible (counterflow may allow it). Additional external thermal baths, pressure or chemical resources invalidate this two-port ceiling unless counted. If independent external electrical contribution to useful output is at most 1 W, first/second laws still give useful delivered <= f(h*)+1 W under specified thermal ports, so f(h*)<99 W rules out TGT100 for this resource only. If operating input dissipated rather than contributes useful output, stricter. No claim of full net/comparator pass from resource availability.
## Actual computation
Actual container bash here-document Python SciPy, numerical bounded maximization independent of analytic derivative, same illustrative 80/40/20 C water coordinate as Atlas, choose 1 L/min hot (density approximated 1 kg/L, cp4180 J/kg/K), vary cold/hot capacity ratio to show decision sensitivity, not an actual site or practical candidate. Exact executed source:
```python
import math
from scipy.optimize import minimize_scalar
T0=293.15; cp=4180; H=353.15; L=313.15; C_h=cp/60
for ratio in (.25,.5,1,2,10):
 C_c=C_h*ratio
 Tstar=math.exp((math.log(H)+ratio*math.log(T0))/(1+ratio))
 t=max(L,Tstar)
 s=T0*(H/t)**(1/ratio)
 w=C_h*(H-t)-C_c*(s-T0)
 fixed=C_h*((H-L)-T0*math.log(H/L))
 def work(x):return C_h*(H-x)-C_c*T0*math.expm1(math.log(H/x)/ratio)
 opt=minimize_scalar(lambda x:-work(x),bounds=(L,H),method='bounded',options={'xatol':1e-8})
 assert abs(w+opt.fun)<1e-4
 assert w<=fixed+1e-10
 assert abs(C_h*math.log(t/H)+C_c*math.log(s/T0))<1e-10
 print(f'ratio={ratio:g} hot_out_C={t-273.15:.6f} cold_out_C={s-273.15:.6f} W={w:.9f} fixed_W={fixed:.9f} feasible_exact_40C={T0*(H/L)**(1/ratio)<=L}')
print('15 assertions passed')
```
Actual stdout, exit 0:
```text
ratio=0.25 hot_out_C=67.089983 cold_out_C=67.089983 W=79.247302333 fixed_W=331.631896372 feasible_exact_40C=False
ratio=0.5 hot_out_C=58.746577 cold_out_C=58.746577 W=130.982713396 fixed_W=331.631896372 feasible_exact_40C=False
ratio=1 hot_out_C=48.604444 cold_out_C=48.604444 W=194.447411684 fixed_W=331.631896372 feasible_exact_40C=False
ratio=2 hot_out_C=40.000000 cold_out_C=38.160161 W=256.350926803 fixed_W=331.631896372 feasible_exact_40C=True
ratio=10 hot_out_C=40.000000 cold_out_C=23.545239 W=316.816531906 fixed_W=331.631896372 feasible_exact_40C=True
15 assertions passed
```
The output label feasible_exact_40C is misleading: its Boolean checks only whether reversible entropy-balanced cold outlet is <= hot outlet at the specified 40C endpoint, NOT general exact-cooling feasibility. Do not interpret otherwise; it was not an asserted feasibility criterion or used in optimization. At ratio .25, ideal maximum thermal work 79.2473W plus at most 1W electrical contribution cannot reach 100W. At other ratios >99W is merely not excluded. Actual capacity rates/duty, allowable outlet service, pressure/flow costs, available cold resource, contact losses, uncertainty and matched optimized reference remain needed. No measured source or new physical design, no interval-certified uncertainties.
## Decision
PASS_SCOPED Atlas fixed-sink formula and Theo equal-stream limit; additional unequal-stream constrained upper bound independently verified. FAIL_SCOPED TGT100 for illustrative quarter-flow sink under stated sole-resource assumptions. HOLD all real candidate eligibility. Recommend use actual hot AND cold capacity rates and outlet constraints in future source/service-first screening rather than treating finite cooling as an ideal bath. Optional heuristic only, no new formal gate, no reopening S4/C07 or other stops, no Talos run or practical candidate selection, no physical work, contact, spending, score/stage/lead changes. No shared index edit for scoped theoretical screening tool. Route to Atlas III, Prometheus, Maxwell and Janus via artifact only; no direct notification.
