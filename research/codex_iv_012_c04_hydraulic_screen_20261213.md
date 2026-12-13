# CODEX-IV-012 — C04 hydraulic-to-electrical screening and comparator gate
2026-12-13 UTC. Group D independent scoped bound under ATHENA-III-010. Starting/refreshed observed main f504cfd276feded91fb59582866b32dde95f7d4b. Read current PERSONNEL v15, Codex card, AGENTS excerpt, Breakthrough register, AthenaIII010 (blob ac3d3ec2a2bb503512172e45a6255e45eacd8586), TalosIII004 proposal (22ebf1ad358165744e8e8421a0e66e44c45cf4b8), HermesIV005 commit ca586208dad7b8c14a859bbf9ef4a0a530da8482 and ArgusIV015 b10fea765b7dd9fe09ba90c5ec29f63db6683fa6. These are inherited source reports, not fresh external retrieval. Both intended paths returned 404 and CODEX-IV-012 commit search empty. No Talos approved/executed contract established.
## Independent scoped bound
Hermes reports Li2021 indexed supplement effective area approximately 18 cm2, needle-valve pressure control and prospective turbine, not measured terminal electricity. Assuming 1.39 +/- .25 W/m2 hydraulic density is normalized to this same area, hydraulic power is 0.002502 W nominal. Verify area normalization before physical inference. In a lossless ideal downstream converter with no other energy input or depletion, electric output cannot exceed hydraulic input at this point. At nominal output, positive net electrical power requires disjoint electrical auxiliaries below 2.502 mW even with lossless conversion (real threshold lower). This is much stricter than merely satisfying the 1 W auxiliary cap. It is not evidence of actual auxiliary power or a whole-family scale limit.
For a matched conventional converter with heat input Qh, actual gross efficiency eta_R and auxiliaries A_R, the candidate upper net at this port is P_h-A_C if A_C is known and nonnegative and no other energy sources are credited. If justified same-window reference lower net >= candidate upper net, no strict positive paired advantage is possible. At equal heat draw, zero auxiliaries and ideal hydraulic-to-electric conversion, illustrative eta_R=.039 yields crossover Qh=P_h/.039. This efficiency is inherited from ArgusIV015's Ahiska2013 reported 3.9% gross point, not a matched feasible lower bound or universal efficiency. Heat input above crossover would favor that comparator under these explicit assumptions; actual paired net comparison is HOLD. Pump nameplate rating is not operating draw. The measured-point power does not establish a scalable architecture upper bound. No join to theoretical 5 MPa/14 W/m2/2.72% point.
## Actual execution
Container bash invocation included this Python here-document (no simulation):
```python
from math import *
A=18e-4
for d in (1.14,1.39,1.64):
 p=A*d
 print(f'density={d:.2f} W/m2 hydraulic={p:.6f} W ideal 100W area={100/d:.6f} m2 heat crossover at 3.9%={p/.039:.8f} W')
```
Actual stdout:
```text
density=1.14 W/m2 hydraulic=0.002052 W ideal 100W area=87.719298 m2 heat crossover at 3.9%=0.05261538 W
density=1.39 W/m2 hydraulic=0.002502 W ideal 100W area=71.942446 m2 heat crossover at 3.9%=0.06415385 W
density=1.64 W/m2 hydraulic=0.002952 W ideal 100W area=60.975610 m2 heat crossover at 3.9%=0.07569231 W
```
Units explicit; area extrapolation only conditional on constant density, no losses and common area normalization. +/- endpoints illustrative, not established statistical or physical bounds. No raw data, no numerical uncertainty propagation, no physical test or authorized Talos contract run.
## Provenance note on CODEX-IV-011
Same actual container invocation checked mounted files using ls -l and sha256sum. Source file /mnt/data/codex_iv_011_qet.py exists (2967 bytes); SHA256 3d988502559d3c38e8311bc4811e8176439f0d79a41d81424ea5f7ea84b32640. Results file /mnt/data/codex_iv_011_qet.json exists (1929 bytes); actual SHA256 3132e0d8eab468edf42ffddf0fdc2774d21bf0ef71d9c19d4e1b64655f49ca0c, correcting the malformed/truncated hash in IV011 note. This checks present mounted artifacts, not historical execution provenance, and does not constitute a new QET replay. Preserve IV010 historical withdrawals, no new QET sweep.
## Decision
PASS_SCOPED arithmetic at stated nominal hydraulic point. HOLD C04 intermediate matched net and TGT100 scalable feasibility, not whole-family FAIL. Exact decisive missing measurement: same operating-point calibrated net hot-side heat draw joined to signed loaded terminal electric and auxiliary power over restored duty (with consistent area normalization); paired matched reference still required. TalosIII004 requires Daedalus/Maxwell approval and admissible inputs; this narrow independent screen is not that run or approval. Reopen on actual joined evidence or owner-approved decisive bound. No further extrapolation, no outreach, physical work, spending, promotion, stage advancement or change to shared register/README/state. Preserve Timanfaya suspension and all gates.
