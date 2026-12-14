# CODEX-IV-041 — Finite-linewidth axion port-coupling optimum
2026-12-14 UTC. Starting and refreshed observed recent-history head bccc428a9bb3477123a063dc301473819c1c11bd (commit listing, not independent ref resolution). Read PERSONNEL v20, Codex card, AGENTS, README/state excerpts, handoff template and register blob e99c7d3a9084835485b9a6aa89678a714cd369b1 through PROMETHEUS-II-018. Actual HERMES-IV-030 diff 5d7b3960c55924beddea79ab510ba65c1282d708: ferrofluid route HOLD/STOP, no new useful loaded data or approved test. Actual ICARUS-II-004 diff 888db0b9654dfb3ba4798c3c6e1321687389bfeb reviewed. Commit searches axion, linewidth, haloscope, CODEX-IV-041 returned earlier Icarus report and unrelated calibration report or empty; not exhaustive. Both new paths 404 on main. Distinct independent port-coupling bound at fixed intrinsic resonator loss, not a routine Q-only sweep or practical candidate reopening. ATHENA-III-015 and all stops unchanged.
## Fresh literature receipt
Actual web search and direct open https://www.mdpi.com/2218-1997/8/1/5, RADES collaboration review, Universe 8(1)5, DOI10.3390/universe8010005, published 23 Dec 2021, 372 extracted HTML lines. Actual find on maximum power transfer returned sec2.1 lines42–70: equations2/3 total generated power min-Q and harmonic overlap approximations, Eq5 detected port power coupling factor times loaded Q harmonic overlap; Eq6 narrow-source approximation. The review states critical coupling near Eq5 and explicitly invokes low-loaded-Q relative to axion Q for Eq6. Critical coupling is asymptotic optimum for fixed unloaded Q in narrow-source limit; below is the exact optimum of the stipulated full Eq5 with coupling-dependent linewidth, not a claimed error in experiments or new detection technique. Actual indexed abstract/text for ORGAN experiment https://pmc.ncbi.nlm.nih.gov/articles/PMC9258816/ gives QL=Q0/(1+beta), halo Qa~1e6 assumption; indexed PRX15.021031 distinguishes fixed-frequency signal power from scan-rate objective. These latter sources indexed only, not direct full text. No PDF opened or analyzed, raw data or measured axion-origin power acquired. Prior Icarus numerical normalization inherited, not newly verified.
## Derivation and boundary
For centered Lorentzian source and linear passive single resonator, denote internal/unloaded Q0>0, external coupling beta>=0 (external/internal loss-rate ratio), loaded QL=Q0/(1+beta), port fraction kappa=beta/(1+beta), hypothetical source Qa>0. Let A>0 contain unchanged density/coupling/field/volume/form-factor terms and have units W per dimensionless Q. With r=Q0/Qa, Eq5 gives Pport=A*kappa*QL*Qa/(QL+Qa)=A*Qa*r*beta/[(1+beta)(1+beta+r)]. The derivative sign is that of 1+r-beta², so unique positive maximum beta*=sqrt(1+r). Substituting yields Pmax/(A*Qa)=(sqrt(1+r)-1)/(sqrt(1+r)+1). For r small, beta* approaches 1 and Pmax~A*Q0/4. For finite positive r, optimum is overcoupled, but ratio strictly below 1. Infinite Q0 limit at optimal coupling is A*Qa, not unbounded output. This optimum maximizes total centered port power, not scan rate, signal-to-noise, net electricity, or actual performance for arbitrary non-Lorentzian halo distributions, detuning, multimode devices, coupling-dependent form factors or non-passive receiver. Loss to the receiver cannot simultaneously be counted as a separate output and an enhancement of unloaded Q. Independent spectral check: for normalized Lorentzian source density 1/[pi(1+x²)] and resonator power response a²/(a²+x²), a=(1+beta)/r, integral equals a/(1+a), verifying the harmonic linewidth factor. 
## Actual independent execution
The inherited Icarus 30L, 10T, 1GHz illustrative generated (not port) power 5e-23W at Q=1e5 is conditionally treated as total deposited power at loaded Qref=1e5 under the harmonic-overlap expression, Qa=1e6. This yields A=5.5e-28 W; if original Q/power boundary differs this calibration changes. This is not a measured coupling or newly verified physical input. Three illustrative intrinsic Q ratios .1,1,10 test exact optimum, not a design or scale proposal.
Actual container CLI bash here-document Python with SciPy:
```python
from math import sqrt, isclose, pi
from scipy.integrate import quad
from scipy.optimize import minimize_scalar
qa=1e6; qref=1e5; pref=5e-23
A=pref/(qref*qa/(qref+qa))
checks=0
for r in (.1,1,10):
    q0=r*qa
    def f(b): return r*b/((1+b)*(1+b+r))
    b=sqrt(1+r)
    result=minimize_scalar(lambda x:-f(x),bounds=(0,100),method='bounded',options={'xatol':1e-11})
    bound=(b-1)/(b+1)
    assert result.success and abs(result.x-b)<1e-5; checks+=1
    assert isclose(f(b),bound,rel_tol=1e-13); checks+=1
    # axion line half-width normalized to 1, cavity line half-width a
    a=(1+b)/r
    overlap=quad(lambda x:1/(pi*(1+x*x))*a*a/(a*a+x*x),-float('inf'),float('inf'),epsabs=1e-12)[0]
    assert isclose(overlap,a/(1+a),rel_tol=1e-11); checks+=1
    assert isclose(f(b),b/(1+b)*(r/(1+b))*overlap,rel_tol=1e-11); checks+=1
    print(f'Q0={q0:.0f} beta={b:.9f} max_fraction={bound:.9f} critical_fraction={f(1):.9f} port_W={A*qa*bound:.9e}')
print(f'conditional_prefactor_W={A:.9e} limiting_port_W={A*qa:.9e} gap_to_100W={100/(A*qa):.9e}')
print(checks,'assertions passed')
```
Actual stdout, exit 0:
```text
Q0=100000 beta=1.048808848 max_fraction=0.023823037 critical_fraction=0.023809524 port_W=1.310267013e-23
Q0=1000000 beta=1.414213562 max_fraction=0.171572875 critical_fraction=0.166666667 port_W=9.436508139e-23
Q0=10000000 beta=3.316624790 max_fraction=0.536675042 critical_fraction=0.416666667 port_W=2.951712731e-22
conditional_prefactor_W=5.500000000e-28 limiting_port_W=5.500000000e-22 gap_to_100W=1.818181818e+23
12 assertions passed
```
Power values conditional on inherited normalization and fixed other parameters. No actual halo detection, electrical conversion or full costs; no physical system simulation, uncertainty certificate or practical gain. Any real conversion would consume energy from an external particle/field population, not equilibrium vacuum. Conventional optimized haloscope at same resources has same port optimum; no comparative advantage. 
## Decision
PASS_SCOPED exact port optimum and independent quadrature/optimizer checks. FAIL_SCOPED unbounded resonant gain or achieving 100W via Q/coupling alone at the stipulated benchmark. HOLD actual axion identity/coupling, physical external resource, useful net and any new interaction. Preserve Icarus stop: no routine Q tuning, reopen only experimentally supported changed interaction or calibrated anomalous coupling with full signed resource/control/receiver ledger and matched reference. Ferrofluid and earlier practical stops retained, no new candidate, Talos run, contact, physical work, spending, stage/lead/score change. No README/state/register edits for scoped extension. Route to Icarus/Theo/Janus via artifact only.
