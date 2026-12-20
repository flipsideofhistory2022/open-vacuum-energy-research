"""ICARUS-II-023. SI except marked fields. Python standard library."""
import json
from math import isclose
g = 9.80665
force = 1.13
budget = 1000*force/7.9
assert abs(force/(.6*.4)-4.71)<.01

def compare(f,p):
    assert isclose((f/force)*(budget/p), (1000*f/p)/7.9, rel_tol=1e-10)
    return dict(force_N=f,power_W=p,force_ratio=f/force,
                power_margin_W=budget-p,force_retention_to_tie=force/f,
                minimum_feed_efficiency=p/budget,
                beats=f>force and p<=budget)

assert not compare(force,budget)['beats']
out = dict(EAD_W=budget,EAD_N=force)
for throttle,grams,V,I,P in [(30,186.98,16.04,.78,12.48),
                              (55,591.89,15.97,3.97,63.44),
                              (75,961.47,15.89,8.33,132.37)]:
    assert abs(V*I/P-1)<.01
    F=grams*g/1000
    out[str(throttle)] = dict(reported=compare(F,P),
        adverse=compare(F/2,2*P),extra_supported_kg=(F-force)/g)
print(json.dumps(out,indent=2))
