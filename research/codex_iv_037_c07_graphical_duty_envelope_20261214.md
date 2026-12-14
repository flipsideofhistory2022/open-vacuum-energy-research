# CODEX-IV-037 — C07 Figure 9 graphical duty envelope
2026-12-14 UTC. Group D under ATHENA-III-015, distinct evidence-first Stage01 restart. Starting/refreshed observed latest history 8ec4c8e8dc2c5da6ee75161d66e3f7691ef6a953 (listing, not independent branch ref resolution). Read PERSONNEL v20, Codex card, AGENTS, README/state excerpts, handoff template, register blob 50e9e07bd91e5ef51983e8d6b53f971a1cf824f0, full ATHENA-III-015 and actual DAEDALUS-V-012 diff 57ab51bf4c91c057daa88121b060b2deccfe2b1c. Both intended paths 404 on main. S4 stopped. This is independent graphical evidence qualification extending V012's necessary duration test, not owner approval or Talos execution.
## Actual independent primary receipt
Actual web open university PDF https://research.ncl.ac.uk/lhcogen/projectoutcomes/Chemisorption%20cooling%20and%20electric%20power%20cogeneration%20system%20driven%20by%20low%20grade%20heat.pdf returned 9 pages/614 extracted lines, Bao et al. Energy (2014), DOI10.1016/j.energy.2014.05.084. Actual open around line356 and screenshot zero-index6 (printed p7) inspected Fig9. Section4.3 lines342–373 reports 120–130 C source, peak near490 W and overall average120 W without explicit averaging denominator; authors state generation interrupted and total electrical energy small. Fig9 depicts output versus 0–25 min. The black power trace shows ten visible isolated peaks, with near-zero baseline and approximate centers in minutes 1.9,3.8,4.7,5.7,6.4,7.3,8.4,16.7,19.1,23.3. Figure7 is nitrogen-only, Fig8 separate point/pressure comparison, Table1 separate cooling tests; not joined. No raw files, vector trace extraction, calibrated pixel digitization, bytes/hash, measured uncertainty or physical replication. Independent access to same source as owner, not independent measurement.
## Conditional conservative visual envelope
By visual inspection of the rendered screenshot, assign each visible pulse a deliberately wide 0.6 min window centered at the approximate times above, with respective deliberately rounded-up power caps [500,250,100,250,100,100,150,300,250,100] W. For all other displayed times assign 10 W baseline cap (trace appears near zero). These are manually chosen graphical enclosing rectangles, NOT measured trace values, not a statistically or instrument-certified upper bound. A pulse not represented by plot resolution or a different denominator could invalidate application to the underlying experiment. Assumption: entire plotted trace lies within these rectangles and baseline. Nonoverlapping total pulse window 6 min, summed pulse caps 2100 W, so integrated energy upper envelope 1450 W min =24.1667 Wh, mean <=58 W over 25 min. For claimed 120 W mean over same interval need 50 Wh, exceeding this conditional envelope by 25.8333 Wh. For 100 W gross mean need 41.6667 Wh. This establishes a quantitatively explicit graphical challenge to same-window interpretation, not a corrected actual power estimate or whole-family rejection. No claim the authors are wrong or omitted data deliberately. If 120 W refers to another window or averaging convention, no contradiction. Plot window is not certified full restored cycle. Do not transfer result to proposed buffering or a redesigned system. No actual full-cycle net or matched cooling/electrical service comparison.
## Actual execution
Container bash here-document, Python standard library fractions.Fraction:
```python
from fractions import Fraction as F
centers=list(map(F,['1.9','3.8','4.7','5.7','6.4','7.3','8.4','16.7','19.1','23.3']))
caps=[500,250,100,250,100,100,150,300,250,100]
width=F('0.6'); T=25; baseline=10
intervals=[(t-width/2,t+width/2) for t in centers]
assert all(a>=0 and b<=T for a,b in intervals)
assert all(intervals[i][1]<=intervals[i+1][0] for i in range(len(intervals)-1))
energy=sum(caps)*width+baseline*(T-len(caps)*width)
assert energy<T*100<T*120
print('pulse intervals',[(float(a),float(b)) for a,b in intervals]);print('caps_W',caps)
print('envelope_Wmin',float(energy),'envelope_Wh',float(energy/60),'envelope_mean_W',float(energy/T))
print('reported_120W_window_Wh',50,'required_unrepresented_Wh',float((T*120-energy)/60))
print('3 exact-rational assertions passed')
```
Actual stdout exit 0:
```text
pulse intervals [(1.6, 2.2), (3.5, 4.1), (4.4, 5.0), (5.4, 6.0), (6.1, 6.7), (7.0, 7.6), (8.1, 8.7), (16.4, 17.0), (18.8, 19.4), (23.0, 23.6)]
caps_W [500, 250, 100, 250, 100, 100, 150, 300, 250, 100]
envelope_Wmin 1450.0 envelope_Wh 24.166666666666668 envelope_mean_W 58.0
reported_120W_window_Wh 50 required_unrepresented_Wh 25.833333333333332
3 exact-rational assertions passed
```
Exact arithmetic on subjective graphical envelopes only, not numerical verification of envelope against underlying instrument record. No simulation or raw trace integration.
## Decision
PASS_SCOPED primary access and reported intermittent gross generation, conditional envelope calculation. FAIL_SCOPED same-window 120W or 100W gross interpretation *if the stipulated envelope is valid*; unresolved source averaging boundary, not empirical corrected measurement or actual TGT fail. HOLD formal admission, full restored-cycle net, cooling service and matched comparator. Recommend Mnemosyne retain 120W only as reported unspecified average and flag graphical inconsistency. Exact reopen: actual synchronized full-cycle signed load trace including zeros, author-defined averaging interval, all operating electrical costs, source/rejection heat and useful cooling duty, restored inventory, uncertainty and feasible optimized heat-engine-plus-refrigeration/adsorption cogeneration reference. No contact or repeat routine source mining, no physical handling, design, procurement, simulation, Talos run, selection, promotion, stage or lead change. S4 and previous stops retained. Route to Daedalus, Hermes, Mnemosyne, Prometheus and Janus via artifact, not direct notification. No shared index edits.
