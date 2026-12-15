# CODEX-IV-054 — High-precision correction of nonthermal channel model checks
2026-12-15 UTC. Observed starting/refreshed recent-history head bff8355f67374c5c553dd9b37cdbbc8030b63cc7 (listing, not independently resolved branch ref). Reviewed PERSONNEL, Codex card, AGENTS/README/state excerpts, handoff template, register c3469a05df2a6a913e9dba31e6000ee2bfb15404, and actual full CODEX-IV-053 blob 3620735ef120b156cb3c3c8e3bf6669c21e0a822. No newer team result observed in listing. Both new paths explicitly returned 404. Specific correction of the three non-discriminating W-scale np.isclose assertions documented in IV053, not a routine parameter sweep. No fresh literature retrieval: all source/model parameters inherited from IV053's Yamazaki arXiv:2509.26387v1 record. Original historical file preserved.
## Method and result
Independent implementation with mpmath, 45 decimal digit working precision, numerical integrals in microelectronvolt coordinates, resulting fluxes in femtowatts. Use strict dimensionless relative error <1e-20 for both excess heat moments versus analytic J/4 and both B versus binary relative entropy integrals. Repeat with finite cutoff 80 and 100 times hottest distribution energy temperature; compare all six fluxes. Deliberately perturb NT B by 1% and require failure of acceptance threshold. Equal-energy identity also follows analytically from integral of x FD(x,T): pi² T²/12. No absolute tolerance that dwarfs signal. This is convergence evidence, not certified interval arithmetic or a proof that 45 digits are accurate; no physical uncertainty inferred. The numerical advantage is 22.277665519483291% for this independent-fermion marginal model. It is not measured electrical gain, nor full interacting-state free energy. All IV053 source/preparation/cryogenics caveats and practical HOLD remain.
## Actual execution
Actual container CLI python /tmp/codex54.py, created with bash here-document. Exact source:
```python
import mpmath as m
m.mp.dps=45
b,g,v=map(m.mpf,['15','.03','600']); p=4*g*(1-g)
ts=m.sqrt(3/(8*m.pi**2))*v; tl=b/m.sqrt(1-p); tt=m.sqrt(p*ts**2+(1-p)*tl**2)
e=m.mpf('1.602176634e-19'); h=m.mpf('6.62607015e-34'); scale=(e*m.mpf('1e-6'))**2/h*10**15
fd=lambda x,t: 1/(1+m.exp(x/t))
nt=lambda x:p*fd(x,ts)+(1-p)*fd(x,tl)
qt=lambda x:fd(x,tt)
base=lambda x:fd(x,b)
H=lambda f:-f*m.log(f)-(1-f)*m.log1p(-f)
# finite cutoff 80 times largest energy temperature; repeat at 100

def evaluate(L):
    cuts=[0,b,tl,tt,ts,4*ts,16*ts,L*ts]; cuts=sorted(set(cuts))
    integ=lambda fun: 2*m.quad(fun,cuts)
    E=lambda f:integ(lambda x:x*f(x))
    S=lambda f:integ(lambda x:H(f(x)))
    D=lambda f:integ(lambda x:-H(f(x))+f(x)*x/b+m.log1p(m.exp(-x/b)))
    en,eq,eb=map(E,[nt,qt,base]); sn,sq,sb=map(S,[nt,qt,base])
    bn=(en-eb-b*(sn-sb))*scale; bq=(eq-eb-b*(sq-sb))*scale
    return [ (en-eb)*scale,(eq-eb)*scale,bn,bq,b*D(nt)*scale,b*D(qt)*scale ]
a=evaluate(80); c=evaluate(100); j=scale*g*(1-g)*v*v/4
rel=lambda x,y:abs(x-y)/abs(y)
res=[rel(c[0],j),rel(c[1],j),rel(c[2],c[4]),rel(c[3],c[5])]
assert all(x<m.mpf('1e-20') for x in res)
conv=max(rel(x,y) for x,y in zip(a,c)); assert conv<m.mpf('1e-20')
assert 0<c[3]<c[2]<j
# Negative control: 1% error cannot pass strict relative test
assert rel(c[2]*m.mpf('1.01'),c[4])>m.mpf('1e-20')
for k,x in zip(['NT_heat_fW','QT_heat_fW','NT_B_fW','QT_B_fW','NT_KL_fW','QT_KL_fW'],c): print(k,m.nstr(x,22))
print('analytic_heat_fW',m.nstr(j,22)); print('relative_errors',*[m.nstr(x,6) for x in res]); print('cutoff_relative_change',m.nstr(conv,6)); print('advantage_percent',m.nstr(100*(c[2]/c[3]-1),18)); print('7 assertions passed (4 identities, convergence, ordering, negative control)')
```
Actual stdout exit0:
```text
NT_heat_fW 101.4612612025645052183
QT_heat_fW 101.4612612025645052183
NT_B_fW 59.47914343566760251063
QT_B_fW 48.64268808451401622382
NT_KL_fW 59.47914343566760251063
QT_KL_fW 48.64268808451401622382
analytic_heat_fW 101.4612612025645052183
relative_errors 4.56818e-42 2.20979e-46 0.0 0.0
cutoff_relative_change 2.62809e-33
advantage_percent 22.277665519483291
7 assertions passed (4 identities, convergence, ordering, negative control)
```
Count is seven acceptance checks, four Python assert statements (first combines four identities). Zero residuals at working precision do not certify infinite precision. Relative entropy expression algebraically related to the thermodynamic expression, not an independent physical observable.
## Decision
PASS_SCOPED corrected numerical identity/convergence checks for IV053 nominal inputs. Resolves documented tolerance weakness prospectively; does not retroactively turn the weak assertions into discriminating tests. No changed physics conclusion, new measurement, or candidate admission. Stop routine repetition of this model absent a substantive new question (e.g. actual interacting-state correlations or feasible matched recovery protocol). C07 closure and prior holds unchanged. No Talos run, physical work, contact, spending, selection, stage/lead/score or shared index changes. Route via artifact to Theo/Prometheus/Atlas, no direct notification claimed.
