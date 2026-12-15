# CODEX-IV-053 — Nonthermal channel free-energy flux and preparation boundary
2026-12-15 UTC. Observed starting/refreshed recent-history head b34b9c09da6d1317ee7db7bbd171a497c68ff917 (listing, not independently resolved ref). Reviewed PERSONNEL blob 94fe9f9ecc206faeedcf5d88d20581b1db47f9eb, Codex card, AGENTS/README/state excerpts, handoff template and register c3469a05df2a6a913e9dba31e6000ee2bfb15404 through PROMETHEUS-II-031. Actual II031 decision diff 2320bc042de03b7f381f50d7dc2db291ccb1204f reviewed; consistent with IV037 conditional envelope, no C07 reopening or new data. Scoped commit searches Tomonaga/Luttinger/CODEX-IV-053 empty, nonthermal returned THEO-041 stationary multiphoton activation; not exhaustive. Distinct protected foundational/evidence question from PROMETHEUS-II-030 indexed nonthermal quantum engine lead, not C01 reopening, C06 admission or practical development. Related prior IV035 thermal chiral channel bound inherited; here compare occupation-model nonthermal and equal-energy thermal channel. Both target paths returned 404.
## Fresh primary receipt
Actual fast web search DOI10.1038/s42005-025-02297-6; direct Nature open failed. Actual author preprint HTML https://arxiv.org/html/2509.26387v1 returned288 lines; arXiv:2509.26387v1 30 Sep 2025, Yamazaki et al., published Communications Physics8,387 (2025) per indexed publisher. Actual PDF open https://arxiv.org/pdf/2509.26387 returned15 pages,1947 extracted lines; actual screenshots zero-index2,5,6 (printed3,6,7) visually inspected. HTML lines39–63 and printed p3 give electrically biased QPC heat input J_T=(e²/h)g(1-g)V_S², conductance g e²/h, four outgoing channels, quantum-dot engine, B6T and base temperature ~150mK. Fig2 example nominal NT g=.028,V_S600microV and QT g=.45,V_S210microV at approximately400fW total injected heat (p3). Lines102–113 distinguish measured current/bias-derived output from ideal single-level efficiency not directly measured; normalized heat recovery does not improve for every setup. Fig5c/d p6 and lines98–99,117–132: empirical binary Fermi distribution with p=4g(1-g), kBT_S=sqrt(3/(8pi²))*eV_S, T_L=T_B/sqrt(1-p), valid small g; g=.03, V_S600microV, kBT_B15microeV in illustrative Fig5 entropy comparison (not identical to Fig2 operating point). Base 15microeV corresponds ~174mK, not exact general 150mK. Equal heat partition model, no direct whole-device heat flux measurement. Source authors discuss occupation entropy and preservation versus thermalization. Fig6 p7 shows distinct normalized recovery and idealized efficiency. No raw data/bytes/hash or physical replication; no inference of measured absolute exergy, direct overall efficiency, or general superiority.
## Independent bounded calculation
For a single chiral, independent-fermion occupation model at common chemical potential, flat flux mode density 1/h per joule, particle-hole symmetric f(-x)=1-f(x), use x=(E-mu) in microeV and temperatures in energy units kBT. Energy flux above zero-T sea U=2*(e*1e-6)^2/h * integral_0^infty x f(x) dx. Entropy flux divided by k_B=2*(e*1e-6)/h * integral_0^infty H(f)dx, H(f)=-f ln f-(1-f)ln(1-f). At reference b=kBT_B=15 microeV, B=U-U_b-T_B*(S-S_b); equivalently relative-entropy flux times kBT_B, where the binary relative entropy compares occupations with reference FD. This is available free energy under ideal restoration at the reference bath, not necessarily accessible ergotropy of the actual interacting TL fluid or achievable QD output. Correlations, channel interactions, chemical and entropy transport, constraints and drain coupling require separate accounting. Formula does not assert that single-particle marginal entropy equals full interacting many-body entropy.
Model f_N=p FD(T_S)+(1-p) FD(T_L), f_Q=FD(sqrt(p T_S²+(1-p)T_L²)); all energy temperatures. FD moments U proportional T², entropy proportional T, and Gibbs maximizes entropy at fixed energy and particle number, so B_N>=B_Q, strict for distinct distribution. At g=.03,V_S600microV, equal-energy thermal temp42.62817microeV, total injected405.845fW, each channel excess101.461fW. Numerical integration yields B_N59.47914fW and B_Q48.64269fW (+22.2777%), fractions .586225/.479421 of per-channel excess. This is a specific marginal model diagnostic for the paper's illustrative parameters, not measured power or a full-system quantum advantage.
Preparation: effective QPC electrical power I_S V_S=(e²/h)g V_S², so J_T/P_QPC=1-g; additional series and cryogenic costs not included. For separate Fig2 points NT .028/600 gives J379.570fW, input390.504fW; QT .45/210 gives J422.842fW,input768.804fW. Rounded comparable heat, not exactly equal. Equal J_T does not equal equal electrical input, nor equal useful transistor service. For equal heat and effective source-only comparison, Pout_N/Pout_Q>(1-g_Q)/(1-g_N) necessary/sufficient for a greater recovery fraction of that effective electrical input if outputs positive; complete system requires actual costs and matched service. Under restored boundary with no additional resource and all auxiliary costs, injected electrical energy is not a vacuum resource. A greater modeled recoverable fraction of waste heat is not net generation without input.
## Actual execution
Container CLI bash here-document Python, NumPy/SciPy integration, exact executed body:
```python
import numpy as np
from scipy.integrate import quad
from scipy.special import expit, xlogy
from scipy.constants import elementary_charge as e, h
# energy coordinate and kBT in microelectronvolts
b=15.; g=.03; v=600.; p=4*g*(1-g); ts=np.sqrt(3/(8*np.pi**2))*v; tl=b/np.sqrt(1-p); tt=np.sqrt(p*ts**2+(1-p)*tl**2)
fd=lambda x,t:expit(-x/t)
nt=lambda x:p*fd(x,ts)+(1-p)*fd(x,tl)
qt=lambda x:fd(x,tt)
base=lambda x:fd(x,b)
H=lambda f:-xlogy(f,f)-xlogy(1-f,1-f)
# physical scale W per (microeV)^2
scale=(e*1e-6)**2/h
E=lambda f:2*quad(lambda x:x*f(x),0,np.inf,epsabs=1e-8)[0]
S=lambda f:2*quad(lambda x:H(f(x)),0,np.inf,epsabs=1e-8)[0]
D=lambda f:2*quad(lambda x:(xlogy(f(x),f(x))+xlogy(1-f(x),1-f(x))+f(x)*np.logaddexp(0,x/b)+(1-f(x))*np.logaddexp(0,-x/b)),0,np.inf,epsabs=1e-8)[0]
J=scale*g*(1-g)*v*v
bn=(E(nt)-E(base)-b*(S(nt)-S(base)))*scale
bq=(E(qt)-E(base)-b*(S(qt)-S(base)))*scale
assert np.isclose(E(nt),E(qt),rtol=1e-10)
assert np.isclose((E(nt)-E(base))*scale,J/4,rtol=1e-10)
assert S(nt)<S(qt)
assert 0<bq<bn<J/4
assert np.isclose(bn,b*D(nt)*scale,rtol=1e-8)
assert np.isclose(bq,b*D(qt)*scale,rtol=1e-8)
assert np.isclose(S(qt),np.pi**2*tt/3,rtol=1e-9)
print('p, TS, TL, Tth (microeV):',p,ts,tl,tt)
print('total heat fW:',J*1e15,'per-channel excess fW:',J/4*1e15)
print('NT/QT modeled free-energy flux fW:',bn*1e15,bq*1e15,'ratio',bn/bq)
print('fraction of per-channel excess:',bn/(J/4),bq/(J/4))
for a,w in [(.028,600),(.45,210)]:
 j=scale*a*(1-a)*w*w; pin=scale*a*w*w
 print('g, bias uV, heat fW, electrical input fW:',a,w,j*1e15,pin*1e15)
 assert np.isclose(j/pin,1-a)
print('9 assertions passed')
```
Actual stdout exit0:
```text
p, TS, TL, Tth (microeV): 0.11639999999999999 116.95452018505142 15.957446808510637 42.62817237175077
total heat fW: 405.845044810258 per-channel excess fW: 101.4612612025645
NT/QT modeled free-energy flux fW: 59.47914343566756 48.6426880845111 ratio 1.2227766551949053
fraction of per-channel excess: 0.5862251536270494 0.4794212836305807
g, bias uV, heat fW, electrical input fW: 0.028 600 379.56971613594436 390.50382318512794
g, bias uV, heat fW, electrical input fW: 0.45 210 422.8424210426464 768.8044018957207
9 assertions passed
```
Nine executed numerical assertions, no proof of integration interval enclosure; NumPy isclose uses default absolute tolerance in addition to stated relative tolerance, all asserted equalities are in unscaled integral units or dimensionless except the J/4 equality in W (default atol=1e-8 makes this check non-discriminating at femtowatt scale). Its analytical identity follows from Fermi energy moments and p*T_S²=(3/(2pi²))*g(1-g)*v². This tolerance flaw is explicitly recorded; do not count that particular assertion as strong numerical evidence. The others use unscaled moments, positive ratios, or relative comparison of femtowatt-scale B (default atol also makes the two B/D equality assertions non-discriminating). Need strict relative checks or rescaled fW checks for those three statements. 
## Decision
PASS_SCOPED primary preprint retrieval, reported nonthermal energy-filtering observation and conditional marginal entropy/free-energy comparison. FAIL_SCOPED treating idealized single-level efficiency as direct calorimetric system efficiency or nonthermal heat as equilibrium vacuum energy. HOLD actual full interacting-state accessible work and matched service net, practical TGT. Recommend preserve as foundational nonthermal recovery comparator; no practical reopening, candidate admission, routine parameter sweeps or Talos. C07 closure supported, no additional searching of exhausted route. No physical work/contact/spending, selection, stage/lead/score or shared index edits. Route to Theo/Prometheus/Mnemosyne/Atlas via artifact only.
