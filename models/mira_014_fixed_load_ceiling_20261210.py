"""Figure 11 load-line ceilings. SI internally, pW for reported powers."""
from itertools import product
from math import isclose, sqrt

voltages = (11e-6, 12e-6)
currents = (40e-9, 43e-9)
target = 0.5e-12
for load in (680, 2200):
    cap = min(max(voltages)**2/load, max(currents)**2*load)
    linear = []
    for emf, short_current in product(voltages, currents):
        internal = emf/short_current
        current = emf/(internal+load)
        load_power = current**2*load
        assert isclose(emf*current, load_power+current**2*internal)
        linear.append(load_power)
    needed = sqrt(target*load)
    assert max(linear) <= cap < target
    print(f"{load} ohm: needed {needed*1e6:.3f} uV; monotone cap {cap*1e12:.4f} pW; "
          f"affine range {min(linear)*1e12:.4f}..{max(linear)*1e12:.4f} pW")

lo = target/max(currents)**2
hi = max(voltages)**2/target
print(f"necessary load interval for 0.5 pW: {lo:.2f}..{hi:.2f} ohm")
# Piecewise linear, monotone source through (0,Isc), (V*,I*), (Voc,0).
v, i = 11.9e-6, 42.5e-9
assert 0 < v < max(voltages) and 0 < i < max(currents)
assert lo <= v/i <= hi and v*i > target
print(f"synthetic nonlinear knee: {v/i:.1f} ohm, {v*i*1e12:.5f} pW")
