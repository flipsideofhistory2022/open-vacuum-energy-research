"""Python 3. Mass rates in kg/s. Standard enthalpy accounting."""
from math import isclose
import json
q = 249180/.0159994
f, c, v = .175, .0154e-6, 7800.
def screen(m):
    feed = m+c
    M = feed/f
    b = M-feed
    def penalty(s):
        return .5*v*v*((c+b*s)**2/m+b*s*s+c)
    def direct(s):
        u = v*(1+(c+b*s)/m)
        return .5*(m*u*u+b*((1-s)*v)**2-M*v*v)
    chem = q*feed
    assert 0 < penalty(0) < chem < penalty(1)
    assert q*M < 100
    A, B, C = b*(1+b/m), 2*b*c/m, c+c*c/m-2*chem/v**2
    root = -2*C/(B+(B*B-4*A*C)**.5)
    lo,hi = 0.,1.
    for _ in range(55):
        mid = (lo+hi)/2
        if direct(mid)>chem:
            hi = mid
        else:
            lo = mid
    assert abs(root-lo)<1e-12 and isclose(penalty(root),chem)
    assert isclose(direct(0),penalty(0))
    return dict(main_mg_s=m*1e6,feed_chemical_W=chem,all_incident_chemical_W=q*M,
        ideal_transparent_surplus_W=chem-penalty(0),
        min_effective_fraction=penalty(0)/chem,
        max_fractional_slowdown=root,stopped_net_W=chem-penalty(1))
print(json.dumps(dict(J_kg=q,ideal_mg_s_for_100W=1e6*100/q,
    cases=[screen(m) for m in (.197e-6,.307e-6)]),indent=2))
