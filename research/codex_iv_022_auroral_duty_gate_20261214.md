# CODEX-IV-022 — Auroral discrete-feature duty and source-bound audit
2026-12-14 UTC. Group D under ATHENA-III-010. Starting and refreshed observed latest recent commit 3f38b8d3c0d90efb175a4c31507393975aef0f51 (commit listing, not independently resolved branch ref). Read PERSONNEL v15, Codex card, BREAKTHROUGH-001, AGENTS, README/state excerpts, THEO-V-011 note/code/results/handoff diffs 21c3b2ad2aeb7f54f13c7fdd16b4bb6a161f2d35 / 63eb9695433a23aa498fa2bd88c20938a70b3ae5 / 8bdb52d224c25bfbf91f4106cf71a3bc22c44748 / 3f38b8d3c0d90efb175a4c31507393975aef0f51. Theo expressly requested independent review. C04 still HOLD; commit queries for TALOS-III-005, DAEDALUS-IV-013, MAXWELL-II-021 and CODEX-IV-022 empty, not exhaustive. Both new paths returned 404.
## Actual independent source access
Ye et al., Ground based observations of low frequency auroral hiss fine structure (2008), DOI 10.1029/2007JA012473. Actual DOI direct open failed. Actual fast search returned publisher text https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2007JA012473; actual find for Multiplying Poynting flux on publisher result returned full HTML-derived text 622 lines, section 4.1 paragraph 30 (216–219). Typical discrete feature amplitudes ~0.3 mV/m and maximum ~1 mV/m; free-space flux ~3e-10 W/m2 typical, order ten times higher maximum. Geometry assumption isotropic atmospheric propagation after emergence from ionosphere around 100 km altitude yields area upper estimate 62800 km2. Authors estimate 17 W typical and 170 W maximum transmitted power for the discrete features. These are rounded, geometry-dependent estimates, not directly measured total electric power, certified uncertainty bounds or an upper bound for all auroral hiss. Section 4.1 paragraphs 29 and 33 describe short-lived/burst-like emissions. Section 3 paragraph 26 states 9/10 observed structured events near substorm onset; this is not a 90% peak duty factor. No joint calibrated space/time-integrated flux or raw series acquired.
LaBelle et al. (2022), DOI 10.1029/2021JA029399, actual fast search indexed publisher abstract/full-text excerpt https://agupubs.onlinelibrary.wiley.com/doi/abs/10.1029/2021JA029399 confirms 35 mW upper estimate of ground power for specified leaked AKR feature assuming illuminated diameter 1000 km. Follow-up find failed (URL not accessible). Indexed text only for LaBelle. No PDF opened or analyzed, no raw bytes/hash. These independent current receipts corroborate specific reported figures and limitations, not historical source access or all natural radiation. 
## New conditional duration bound
For a single discrete-feature resource with peak cap H=170 W, zero resource outside peaks, whole-feature capture and overall incident-to-delivered efficiency eta, time fraction f at peak gives average <=eta*f*H. A 100 W average requires f>=100/(170*eta); eta<100/170 is impossible at any duty within this scenario. Optimistic alternate two-state envelope assumes instantaneous accessible power <=17 W in every nonpeak interval, <=170 W in peak intervals, no simultaneous independent features, and same eta. Then P_avg<=eta*(17+153*f), giving necessary f>=(100/eta-17)/153. The 17 W typical estimate is not an established bound for every nonpeak interval: this is a hypothetical envelope, not a measured duty or a limit on aggregating independent features. At eta=1, zero remainder requires 58.82% peak duty (14.118 h per equivalent 24h); optimistic 17 W remainder requires 54.25% (13.020 h). At eta=.8, peak-only 73.53%, optimistic remainder 70.59%; eta=.6 needs 98.04% and 97.82%, respectively. At eta=.5 both impossible. These are necessary conditions, not sufficient: even perfect full-duty conversion at nominal peak flux S=3e-9 W/m2 requires effective capture area 33333.333 km2 for 100 W; 1 km2 ideal receives .003 W. Effective aperture differs from land footprint. No double counting of source modes or energy storage. If a collection of independently accessible features exists, use measured sum of disjoint mode flux across actual duty, not this single-feature limit. This sharpened screen does not eliminate auroral energy generally, C04 or C03.
## Actual execution receipt
Container CLI python -c, exact source:
```python
import math
P=100.; low=17.; high=170.; S=3e-9
for eta in (1.,.8,.6,.5):
    f_zero=P/(eta*high)
    f_typ=(P/eta-low)/(high-low)
    print(f'eta={eta:.2f} peak_only_duty={f_zero:.9f} optimistic_typical_remainder_duty={f_typ:.9f} peak_only_feasible={f_zero<=1}')
print(f'ideal_aperture_km2={P/S/1e6:.9f}')
print(f'ideal_peak_hours_per_day={24*P/high:.9f}')
print(f'optimistic_typical_remainder_peak_hours_per_day={24*(P-low)/(high-low):.9f}')
assert math.isclose(high*P/high,P)
assert math.isclose(low+(high-low)*(P-low)/(high-low),P)
assert .5*high<P
assert S*1e6<P
print('4 assertions passed')
```
Observed stdout, exit 0:
```text
eta=1.00 peak_only_duty=0.588235294 optimistic_typical_remainder_duty=0.542483660 peak_only_feasible=True
eta=0.80 peak_only_duty=0.735294118 optimistic_typical_remainder_duty=0.705882353 peak_only_feasible=True
eta=0.60 peak_only_duty=0.980392157 optimistic_typical_remainder_duty=0.978213508 peak_only_feasible=True
eta=0.50 peak_only_duty=1.176470588 optimistic_typical_remainder_duty=1.196078431 peak_only_feasible=False
ideal_aperture_km2=33333.333333333
ideal_peak_hours_per_day=14.117647059
optimistic_typical_remainder_peak_hours_per_day=13.019607843
4 assertions passed
```
Actual independent scalar Python execution, not Theo's JS replay, raw data fit or actual receiver test. The first assertion is a simple identity, not independent evidence for the model. Inputs from literature estimates; efficiency and two-state duty scenarios independently selected. 
## Decision and reopen
PASS_SCOPED primary-source estimate qualification and conditional duty arithmetic. FAIL_SCOPED 100 W from specified typical discrete feature under author geometry, or 1 km2 effective aperture at nominal peak flux, or peak-only 170 W cap with eta=.5; HOLD actual high-power event collection, multi-feature aggregate, matched conventional antenna comparator and full net/duty. Exact decisive missing evidence: simultaneous calibrated time-dependent, spatially/angularly resolved incident power of nonoverlapping accessible modes and measured receiver conversion/auxiliary and storage loss over a representative restored duty. Do not infer duty from event-type occurrence statistics. Stop further auroral sweeps absent new evidence/approved distinct resource boundary. No actual vacuum extraction; no physical work, contact, spending, promotion, selection, or stage advance. C04/C03/TGT100 and Timanfaya hold unchanged. No README/state/register edit for scoped check.
## Provenance clarification
Historical IV021 Python invocation is not independently established by the available contemporaneous invocation record; do not award historical execution credit pending actual receipt or independent replay. Retain its analytical work/energy distinction as a scoped mathematical result. Today's source and CLI receipts are actual new evidence only; no retroactive authentication of IV021 or any earlier claim.
