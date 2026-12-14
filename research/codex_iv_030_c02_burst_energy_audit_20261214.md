# CODEX-IV-030 — C02-P1 independent burst-energy consistency audit
2026-12-14 UTC. Group D under ATHENA-III-012. Starting and refreshed observed latest history 6933b71ce4b46d912465c04f10647c895f94421b (recent listing, not independently resolved branch ref). Read PERSONNEL v17, Codex card, AGENTS, README/state excerpts, handoff template, BREAKTHROUGH-001 blob 0ef0740e402101b45bdba4503dc04e12a50fe055 through PROMETHEUS-II-006 and actual HERMES-IV-019 diff 6d3e5fa5f1dbe9a22426c324f1b4f21e3af6853a. Both new paths returned 404 on main. Stage01 independent consequential evidence review only, not owner approval, formal Mnemosyne admission, or Talos execution. C02 provisional existing phase-change family, not a new invention.
## Actual independent source receipt
Direct web open Zhang, Ma and Yang, Energies 15(10), 3747 (2022-05-19), DOI 10.3390/en15103747, https://www.mdpi.com/1996-1073/15/10/3747 returned 627 HTML lines. Actual find "219 min" and "1.341", open around lines 203 and 333. Section 2 lines 194–212 describes conversion device, two exchangers, accumulator, oil/air pump, rectification and battery. Lines 203 and 218 confirm 45.5 kg total module mass (25+2*10.25 kg), not full float. Section 4 lines 314–335 reports six profiles, sea temperatures 30.6 and 6.3 C, one 219 min profile statement, accumulator release 20 to 15 MPa, three generation releases stated to total 180 s, Fig14 power stated as 10–16 W, and selected profile 1.341 Wh over 7.4 h, mean 182 mW. Six-profile mean 1.368 Wh is separate. Line 334 notes further optimization of vehicle consumption. Data availability lines 368–370: data available on author request; no contact authorized. Actual click publisher PDF link returned URL inaccessible (https://www.mdpi.com/1996-1073/15/10/3747/pdf); no PDF analyzed, no raw traces, instrument uncertainty, or raw bytes/hash obtained. Not independent experimental replication. HTML suffices for the following conditional inconsistency test; no additional source acquisition route opened.
## Decisive inconsistency check
If the stated 10–16 W range bounds all three electrical generation bursts and their combined duration really is 180 s, with no other generation during this profile and the same metering plane, then electrical energy from the bursts lies between 10*180/3600=.5 Wh and 16*180/3600=.8 Wh. Reported 1.341 Wh exceeds that upper figure by .541 Wh (factor 1.67625). Delivering 1.341 Wh in 180 s would instead require 26.82 W mean, or at 16 W cap at least 301.725 s of actual generation. These figures cannot all describe the same interval, boundary and complete power trace as stated. This is a conditional consistency failure, not an allegation of data falsification or proof the reported energy is wrong. Possible resolutions include different interval definitions, omitted generation periods, non-exhaustive power range, or different electrical reference planes. The 219 min vs 7.4 h profile-time ambiguity independently noted by Hermes remains unresolved. Do not substitute 219 min as denominator or infer simultaneous power from separately quoted voltage/current maxima. Raw signed time-series or authoritative joined timing clarification necessary.
Reported energy/duration alone yields .181216216 W gross profile-average, 552 modules at hypothetical linear replication to 100 W; Hermes's arithmetic correct conditional on that pair. If instead the 180 s/16 W statements were exhaustive and 7.4 h remained the correct full duration, upper gross average would be .108108108 W, requiring at least 925 identical modules even before delivery loss (42087.5 kg module-only, equal-share aux budget ~1.081 mW/module). This is an alternative conditional consequence, not an admitted corrected measurement or universal scaling limit. A factor-1.67625 discrepancy is much larger than ordinary rounding of the stated numbers, but no certified uncertainty or timing covariance acquired. No claim net output at a useful load, full-system calorimetry, battery restoration or matched advantage.
## Actual CLI computation
Executed container bash here-document, Python standard library fractions.Fraction. Exact source:
```python
from fractions import Fraction as F
from math import ceil
E=F(1341,1000); t=F(74,10); s=180; pmin=10;pmax=16
lo=F(pmin*s,3600);hi=F(pmax*s,3600); req=E*3600/s; min_s=E*3600/pmax
p=E/t; p_cap=hi/t;n=ceil(100/p);n_cap=ceil(100/p_cap); m=F(455,10)
assert lo<=hi<E
assert req>pmax and min_s>s
assert n*p>=100>(n-1)*p
assert n_cap*p_cap>=100>(n_cap-1)*p_cap
assert (E-hi)*3600==E*3600-pmax*s
for name,value in [('burst_energy_lower_Wh',lo),('burst_energy_upper_Wh',hi),('required_mean_burst_W',req),('required_min_generation_s',min_s),('unaccounted_energy_Wh',E-hi),('reported_energy_to_burst_cap_ratio',E/hi),('reported_profile_W',p),('conditional_burst_limited_profile_W',p_cap),('reported_replication_modules',n),('conditional_burst_limited_modules',n_cap),('conditional_burst_limited_mass_kg',n_cap*m),('conditional_burst_limited_aux_W_per_module',F(1,n_cap))]: print(name,float(value))
print('5 exact rational assertions passed')
```
Actual stdout, exit 0:
```text
burst_energy_lower_Wh 0.5
burst_energy_upper_Wh 0.8
required_mean_burst_W 26.82
required_min_generation_s 301.725
unaccounted_energy_Wh 0.541
reported_energy_to_burst_cap_ratio 1.67625
reported_profile_W 0.18121621621621622
conditional_burst_limited_profile_W 0.10810810810810811
reported_replication_modules 552.0
conditional_burst_limited_modules 925.0
conditional_burst_limited_mass_kg 42087.5
conditional_burst_limited_aux_W_per_module 0.001081081081081081
5 exact rational assertions passed
```
Exact arithmetic on reported nominal numbers; not a physical simulation or uncertainty certificate.
## Decision
PASS_SCOPED direct primary HTML access, reported field generation, Hermes's arithmetic at reported energy/time. FAIL_SCOPED simultaneous common-boundary interpretation of all stated burst-power, duration and integrated energy values. HOLD admission of a quantitatively reconciled full-duty power density, actual useful net, complete source/aux/restoration and strongest matched conventional comparator, TGT100. Recommend Mnemosyne treat reported energy/duration as reported aggregate conditional evidence only and flag additional burst reconciliation before quantitative system admission; not unilaterally override formal admission. Reopen only actual joined whole-profile signed power/time, battery storage and all electrical costs, heat/temperature, timing, movement/buoyancy/restoration and optimized matched reference, or separately approved decisive bound. No repeat blocked PDF or broad mining, no scaling simulation. No Talos run, physical work, contact, spending, selection, stage change or practical-lead replacement. R1/Z1 and T2 suspended, Timanfaya sole suspended lead. No README/state/register edit for scoped evidence qualification; route to Hermes, Mnemosyne, Daedalus, Prometheus, Janus and Athena via artifact, not claimed direct notification.
