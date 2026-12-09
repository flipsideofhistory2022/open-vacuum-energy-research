"""Passive-load design for the conditional Figure 4 linear-source hypothesis. SI units."""
from math import exp, isclose, log, sqrt

power_floor = 1.35e-12  # Sensitivity convention for a nominal 1.4 pW
voltage_cap = 150e-6
current_cap = 125e-9
r_min = 4 * power_floor / current_cap**2
r_max = voltage_cap**2 / (4 * power_floor)
loads = (680., 2200.)
tolerance = 0.01

def fraction(r, load):
    return 4 * r * load / (r + load)**2

def worst_fraction(r):
    return max(min(fraction(r, nominal * (1 + error))
                   for error in (-tolerance, tolerance)) for nominal in loads)

# In logarithmic resistance, each load's guaranteed coverage interval at
# fixed power fraction is centered at the geometric mean of its endpoints.
# In the gap the adverse loads are low endpoint of first, high endpoint of second.
gap = sqrt(loads[0] * (1 - tolerance) * loads[1] * (1 + tolerance))
critical = (r_min, gap, r_max)
floor = min(map(worst_fraction, critical))
print(f"conditional resistance range {r_min:.3f} to {r_max:.3f} ohm")
for r in critical:
    print(f"R={r:.3f} ohm: guaranteed best-load fraction {worst_fraction(r):.6f}")
print(f"two-load power floor {floor * power_floor * 1e12:.6f} pW")
for load in loads:
    voltage = sqrt(load * (1 - tolerance) * floor * power_floor)
    print(f"if winning load is {load:.0f} ohm: voltage magnitude >= {voltage * 1e6:.3f} uV")
minimum = 1.
for i in range(20001):
    r = r_min * exp(i / 20000 * log(r_max / r_min))
    minimum = min(minimum, worst_fraction(r))
    emf = sqrt(4 * power_floor * r)
    for load in loads:
        current = emf / (load + r)
        assert isclose(emf * current, current**2 * (load + r), rel_tol=1e-12)
        assert isclose(current**2 * load, power_floor * fraction(r, load), rel_tol=1e-12)
assert abs(minimum - floor) < 1e-5
print("PASS: 20001 source resistances, direct load-line and electrical energy balance")
