"""Replay a no-load recording. Usage: python3 SCRIPT data/no_load-f1Hz.csv"""
import hashlib
import statistics
import sys
from pathlib import Path

raw = Path(sys.argv[1]).read_bytes()
blob = hashlib.sha1(b"blob " + str(len(raw)).encode() + b"\0" + raw).hexdigest()
if blob != "c2ea34ca95407bdccb7e82f55b192f68094d4adb":
    raise ValueError("Input must be the pinned, unmodified Git blob")
lines = raw.splitlines()
assert lines[-1] == b"674920"
rows = [list(map(int, line.split(b","))) for line in lines[:-1]]
assert len(rows) == 27927 and all(r[1] == 1 for r in rows)
assert all(b[0] > a[0] for a, b in zip(rows, rows[1:]))
energy = [.005*(5*r[2]/4095)**2 for r in rows]  # joules, nominal 10 mF

def contrast(p, order):
    return sum(v*(1 if state == "A" else -1) for v, state in zip(p, order))/2

print("point spacing(s), order, quartets, median_abs(nW), max_abs(nW), count_abs_gt_21nW")
for spacing in (300, 900, 1800):
    groups = []
    for start in range(0, len(rows)-4*spacing, 4*spacing):
        powers = []
        for j in range(4):
            a = start+j*spacing
            b = a+spacing
            powers.append((energy[a]-energy[b])*1e18/(rows[b][0]-rows[a][0]))
        groups.append(powers)
    for order in ("AABB", "ABBA"):
        differences = [contrast(p, order) for p in groups]
        abs_diff = list(map(abs, differences))
        print(spacing, order, len(groups), f"{statistics.median(abs_diff):.4f}",
              f"{max(abs_diff):.4f}", sum(d>21 for d in abs_diff))
        # Synthetic power-domain injection checks contrast sign and normalization only.
        for p, d in zip(groups, differences):
            injected = [v+(21 if state=="A" else 0) for v,state in zip(p,order)]
            assert abs(contrast(injected,order)-d-21)<1e-10
assert contrast([5,7,9,11],"ABBA")==0
print("PASS linear drift null and +21 nW arithmetic injection")
