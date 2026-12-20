"""IEPC-2024-385 closure. Python 3, SI unless labeled."""
from math import isclose
import json
v, g, f = 7800., 9.80665, .5*.35
c, peak = .0154e-6, 6380.
def case(m, cath=c, capture=f):
    incident = (m+cath)/capture
    drag = incident*v
    jet_v = drag/m
    ram = incident*v*v/2
    jet = .5*m*jet_v**2
    assert isclose(jet,drag**2/(2*m))
    assert isclose(jet/ram,incident/m)
    return dict(feed_mg_s=m*1e6, drag_mN=drag*1e3, required_Isp_s=jet_v/g,
                ram_W=ram, min_jet_W=jet, deficit_W=jet-ram,
                jet_over_ram=jet/ram, peak_required_capture=(1+cath/m)*v/(peak*g))
ms = [.197e-6,.307e-6]
base = case(ms[0],0)
assert abs(base['required_Isp_s']-4543)<3
assert isclose(case(ms[0],0,1)['jet_over_ram'],1)
rows = [case(m) for m in ms]
assert all(peak>r['required_Isp_s'] and r['deficit_W']>0 for r in rows)
print(json.dumps(dict(baseline_s=base['required_Isp_s'], endpoints=rows,
    max_ram_minus_cathode_W=rows[-1]['ram_W']-120),indent=2))
