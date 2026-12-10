"""Passive nonlinear shunt and meter-fixed DC injection. SI units throughout."""
from math import isclose

def state(j, load, curvature):
    lo, hi = -4e-6, 4e-6
    g = 1/load + 1/280
    def total(v):
        return g*v + curvature*v*v
    assert g - 2*curvature*hi > 0 and total(lo) <= j <= total(hi)
    for _ in range(60):
        mid = (lo+hi)/2
        if total(mid) < j:
            lo = mid
        else:
            hi = mid
    v = (lo+hi)/2
    device = v*(v/280+curvature*v*v)
    assert device >= 0
    return v, j*v, v*v/load, device

def pair(b, load, curvature):
    plus, minus = [state(j, load, curvature) for j in (b, -b)]
    # One second per settled orientation. Ideal, memoryless switching.
    energy = [plus[i]+minus[i] for i in (1,2,3)]
    assert isclose(energy[0], energy[1]+energy[2], rel_tol=1e-12, abs_tol=1e-28)
    return (plus[0]+minus[0])/2, energy

for load in (680, 2200):
    b, k = 10e-9, 50.
    signal, energy = pair(b, load, k)
    half = pair(b/2, load, k)[0]
    gmin = 1/load + 1/280 - 2*k*4e-6
    cap = k*b*b/gmin**3
    assert abs(signal) <= cap
    assert abs(pair(b, load, 0.)[0]) < 1e-18
    assert abs(pair(0., load, k)[0]) < 1e-18
    print(f"{load} ohm: spurious {1e6*signal:.6f} uV; cap {1e6*cap:.6f} uV; half/full {half/signal:.5f}")
    print("two-dwell energies in fJ (meter, load, device):", *(f"{x*1e15:.4f}" for x in energy))
