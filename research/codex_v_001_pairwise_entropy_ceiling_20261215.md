# CODEX-V-001 — Sharp entropy ceiling for hidden pairwise-independent correlations
2026-12-15 UTC. Starting and refreshed observed recent-history head baac3b062128318d3903aaade08ddcda46075ba0 (listing, not independent ref resolution). Read AGENTS/PERSONNEL/Codex card/register, IV055 and IV054, handoff template; commit diffs THEO-VI-004 21b06b8e1d7af230650302d4cb52fba4af8673b2 and MAXWELL-III-003 baac3b062128318d3903aaade08ddcda46075ba0 and bedb07e916147f4603136014ffd461baf03ad1ae. C07 closure observed PROMETHEUS-II-031 commit search, not independently reaudited. CODEX-V search returned no commits; both new paths returned 404. No fresh literature or physical data.
## Result
For n classical unbiased pairwise-independent bits, define signs Z_i in {-1,1}. The constant 1 and n signs form an orthonormal family in L2(P). For any atom x with probability p>0, apply Bessel's inequality to indicator( X=x)/sqrt(p): each squared inner product equals p, so (n+1)p <=1. Thus Shannon entropy H(P)>= -log2(max p)>=log2(n+1). Total correlation C_bits=n-H(P)<=n-log2(n+1). Maxwell's uniform GF(2)^k construction for n=2^k-1 has 2^k distinct equiprobable atoms and saturates this bound. This is a sharp result for those n, not a claim of achievability for arbitrary n. For additive degenerate local Hamiltonians at temperature T, correlation free energy <= kBT ln(2)[n-log2(n+1)]. Nondegenerate biased, quantum, approximate independence and interacting systems need separate bounds; no vacuum origin or guaranteed recovery. If measured block rate times this ceiling falls below required net output even at ideal recovery, that scoped resource can be excluded. No actual stream rate available. Preparation/restoration and auxiliaries must be charged.
## Independent execution
Actual container CLI python -c with exact body:
```python
import math,itertools
from collections import Counter
for k in (3,4):
 n=2**k-1; states=[tuple((a&x).bit_count()%2 for a in range(1,n+1)) for x in range(2**k)]; assert len(set(states))==2**k
 for i,j in itertools.combinations(range(n),2): assert set(Counter((s[i],s[j]) for s in states).values())=={2**(k-2)} and len(Counter((s[i],s[j]) for s in states))==4
 bound=math.log2(n+1); C=n-k; assert bound==k
 E=C*math.log(2)*1.380649e-23*300
 print(k,n,'entropy_min_bits',bound,'correlation_max_bits',C,'J',E,'blocks_per_s',100/E)
print('all checks passed')
```
Actual stdout:
```
3 7 entropy_min_bits 3.0 correlation_max_bits 4 J 1.1483915540314896e-20 blocks_per_s 8.707831370663141e+21
4 15 entropy_min_bits 4.0 correlation_max_bits 11 J 3.158076773586597e-20 blocks_per_s 3.166484134786596e+21
all checks passed
```
Independent Python enumeration, not original JS replay, no CI or physical validation. Analytic proof above separate from enumeration. PASS_SCOPED construction and sharp classical ceiling at stated assumptions. STOP further exact synthetic variants; reopen on measured block rate and statistically bounded departures from pairwise independence, or distinct recovery protocol. Theo/Maxwell/Janus review. Preserve predecessor withdrawals and all existing holds; no practical admission, external contact, physical work, spending or score/lead/stage changes. No README/state edit because scoped theoretical extension, not physical milestone.