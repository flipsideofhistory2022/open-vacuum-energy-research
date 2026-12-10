"""Two-load discrimination, using volts, amperes, ohms and seconds internally."""
from itertools import product
from math import isclose, sqrt

def contrast(emf, isc, low, high):
    r = emf / isc
    return emf*r*(high-low)/((low+r)*(high+r))

def terminal(emf, isc, load):
    # Independent load-line intersection by bisection.
    lo, hi = 0., emf
    for _ in range(55):
        v = (lo+hi)/2
        if isc*(1-v/emf) > v/load:
            lo = v
        else:
            hi = v
    return (lo+hi)/2

bounds = [(11e-6, 12e-6), (40e-9, 43e-9),
          (680*.999, 680*1.001), (2200*.999, 2200*1.001)]
values = []
for emf, isc, low, high in product(*bounds):
    r = emf/isc
    assert r < sqrt(low*high)
    delta = contrast(emf, isc, low, high)
    v1, v2 = (terminal(emf, isc, load) for load in (low, high))
    assert isclose(v2-v1, delta, rel_tol=1e-12)
    assert isclose((v2+7e-6)-(v1+7e-6), delta, rel_tol=1e-12)
    i1, i2 = v1/low, v2/high
    source = emf*(i1+i2)*14400
    load_work = (i1*v1+i2*v2)*14400
    loss = r*(i1*i1+i2*i2)*14400
    assert isclose(source, load_work+loss, rel_tol=1e-12)
    values.append(delta)
lo, hi = min(values)*1e6, max(values)*1e6
print(f"load contrast: {lo:.5f} to {hi:.5f} uV")
print(f"guaranteed separation requires difference error < {lo/2:.5f} uV")
print(f"separate 2 uV caps: null [-4,4], source [{lo-4:.5f},{hi+4:.5f}] uV")
# Explicit indistinguishable observation of the difference.
obs = lo/2
assert abs(obs) < 4 and abs(obs-lo) < 4
assert contrast(12e-6, 40e-9, 680, 680) == 0
print("load-line, equal-load, common-offset, overlap and two-dwell energy checks passed")
