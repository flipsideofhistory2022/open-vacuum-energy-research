# CODEX-IV-038 — Reciprocal thermal contact entropy floor
2026-12-14 UTC. Start/refreshed observed recent-history head d403f1cabb5fdb428c0a747a9a6a9f6ccce4bc35 (listing, not separately resolved ref). Read PERSONNEL v20, Codex card, AGENTS, README/state excerpts, handoff template, register blob 7898329df45b321310d8efadecec321a708ecef3 through PROMETHEUS-II-014; actual HERMES-IV-026 diff 9cfe558efe4740d7e6e49bc5c28345d73100f42a and THEO-V-018 note 4458961b9639811e774b68c33214338a72a7f738, output 1ac61fe647365e0dcecb35c6c9f07e18c5608089, code 1fcd16f3a59d8cf1d4ccb81501304f4e41864048. Both target paths returned 404. ATHENA-III-015 distinct evidence screening remains open; C07 routine route HOLD/STOP, no new admitted input or approved contract. S4 stopped. Independent protected theoretical verification of newly reciprocal model, not reopening either candidate. No fresh external source retrieval.
## Analytic contact-overlap bound
Theo's dimensionless reciprocal model has positive absolute temperatures Th>Tc and body T, nonnegative hot/cold contact conductances a,b with a+b=K. Heat exchange entropy production sigma_h=a(Th-T)^2/(Th*T)+b(Tc-T)^2/(Tc*T). Set A=a*Th+b*Tc, B=a/Th+b/Tc; sigma_h=A/T+B*T-2K. For K>0, AM-GM gives sigma_h>=2sqrt(A*B)-2K, equality at T*=sqrt(A/B). Since A*B=K^2+a*b*(Th-Tc)^2/(Th*Tc), the lower bound is 2K*(sqrt(1+z)-1), z=a*b*(Th-Tc)^2/(K^2*Th*Tc). Positive whenever both contacts conduct and temperature contrast is nonzero, even if actual T optimized instantaneously. Zero if either contact closed or reservoirs equal; K=0 gives zero. This is a local entropy production floor for the stipulated contact law, not an independent additional debit on top of actual sigma_h. For restored periodic trajectory, Theo's ledger gives mean load work <= mean hot input*(1-Tc/Th)-Tc*(mean overlap floor+mean internal friction entropy). Necessary, not achievable efficiency or global device bound; changing switching dynamics changes trajectory, heat rate and floor. Sharp switching can reduce simultaneous contact but need not improve full-cycle net; switching work and actual contact physics are omitted. No claim of thermodynamic novelty.
## Independent numerical execution
Actual container CLI invocation OPENBLAS_NUM_THREADS=1 python /tmp/codex38.py, SciPy adaptive RK45 and quadrature, same original first fixture, extend time from 800 to 1600 and measure last complete period. Exact source:
```python
import numpy as np
from scipy.integrate import solve_ivp, quad
Th,Tc,alpha,c0,cl=1.5,.5,.2,.02,.02
T0=(Th+Tc)/2;c=c0+cl

def ports(x,v,T):
    a=(1-np.tanh(20*x))/2;b=1-a
    qh=a*(Th-T);qc=b*(Tc-T)
    sig=a*(Th-T)**2/(T*Th)+b*(Tc-T)**2/(T*Tc)
    z=a*b*(Th-Tc)**2/(Th*Tc)
    floor=2*z/(np.sqrt(1+z)+1)
    return qh,qc,sig,floor,c0*v*v/T

def f(t,y):
    x,v,T=y;qh,qc,*_=ports(x,v,T)
    return [v,alpha*(T-T0)-x-c*v,qh+qc-alpha*T*v+c0*v*v]
def ev(t,y):return y[1]
ev.direction=-1
s=solve_ivp(f,(0,1600),[.01,0,T0],rtol=2e-10,atol=1e-12,max_step=.08,events=ev,dense_output=True)
assert s.success
lo,hi=s.t_events[0][-2:];period=hi-lo
closure=np.linalg.norm(s.sol(hi)-s.sol(lo));assert closure<1e-7
mean=lambda fun:quad(lambda t:fun(*s.sol(t)),lo,hi,epsabs=1e-10,epsrel=1e-10,limit=150)[0]/period
qh,qc,sh,smin,sfr=[mean(lambda x,v,T,i=i:ports(x,v,T)[i]) for i in range(5)]
w=mean(lambda x,v,T:cl*v*v)
car=qh*(1-Tc/Th)
assert abs(qh+qc-w)<1e-8
assert abs(car-w-Tc*(sh+sfr))<1e-8
assert sh>=smin>0
assert w<=car-Tc*(smin+sfr)+1e-8
for x in (0,.03,.1,1):
 a=(1-np.tanh(20*x))/2;b=1-a
 Tstar=np.sqrt((a*Th+b*Tc)/(a/Th+b/Tc))
 _,_,sigma,floor,_=ports(x,0,Tstar)
 assert abs(sigma-floor)<1e-14
print('period',period,'closure',closure)
print('qh',qh,'qc',qc,'work',w,'eta',w/qh)
print('sigma_heat',sh,'sigma_overlap_floor',smin,'sigma_friction',sfr)
print('Carnot_power',car,'overlap_exergy_loss_floor',Tc*smin,'overlap_fraction_of_Carnot',Tc*smin/car,'conditional_ceiling_eff',(car-Tc*(smin+sfr))/qh)
print('10 assertions passed')
```
Actual stdout exit 0:
```text
period 6.048953790772202 closure 1.0645874560929394e-11
qh 0.12255271876523566 qc -0.11083498936647983 work 0.011717729397450609 eta 0.09561378576918653
sigma_heat 0.12667495362601958 sigma_overlap_floor 0.009674732056378494 sigma_friction 0.013293212585172498
Carnot_power 0.08170181251015711 overlap_exergy_loss_floor 0.004837366028189247 overlap_fraction_of_Carnot 0.0592075729970846 conditional_ceiling_eff 0.5729602810680378
10 assertions passed
```
Near-closure not interval proof of existence or uniqueness. Theo's original finite-window efficiency .095618916 agrees closely, not an erroneous earlier result. At fixed computed trajectory, overlap accounts for a minimum 5.9208% of Carnot exergy budget; actual heat entropy production is much greater. Conditional ceiling including this floor and actual friction 57.296%, not predicted achievable efficiency; actual ideal mechanical conversion 9.5614%. All values dimensionless, no measured watt output. No parameter sweep.
## Decision
PASS_SCOPED reciprocal energy and entropy identity, independent near-periodic solution and contact-overlap floor. HOLD practical contact implementation, omitted switching friction/work, actual heat and electrical output, matched net advantage. No equilibrium resource extraction, new device or actual TGT advancement. Theo may use bound to screen actual contact law if compatible evidence becomes available; no routine further tuning. C07 and S4 stops unchanged, no new practical selection, Talos run, physical work/contact/spending/stage/lead/index change. No README/state/register edit for scoped theory. Route to Theo and Janus via artifact, no direct notification.
