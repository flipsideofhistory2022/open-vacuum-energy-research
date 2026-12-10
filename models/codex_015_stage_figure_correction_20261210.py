"""Graphical sensitivity for Moddel et al., Symmetry 13, 517, Fig. 11."""
from itertools import product
from math import isclose

# Inclusive visual brackets, not measurement errors. Use generous marker widths.
cold = (21.5, 21.7)
middle = (23.3, 23.5)
warm = (24.8, 25.0)
ambient = (23.3, 23.5)  # sensitivity around the printed label 23.4 C
voltage = (11.0, 12.0)  # microvolts, all seven blue squares
current = (40.0, 43.0)  # nanoamps, all seven red triangles

# A common ambient temperature must apply at both stage settings. On each
# side of T_middle = T_ambient the ratio is fractional linear in ambient.
ratio = max(abs(m-a) / abs(c-a) for m, a, c in product(middle, ambient, cold))
observed_floor = min(voltage) / max(voltage)
residual_floor = (min(voltage) - ratio * max(voltage)) / (1 + ratio)
assert ratio < observed_floor and residual_floor > 0

# Stress-test the bound with a grid of constant-coefficient stage-only models.
def grid(bounds, n):
    lo, hi = bounds
    return [lo + (hi-lo)*i/n for i in range(n+1)]

def distance(x, bounds):
    return max(bounds[0]-x, x-bounds[1], 0)

best = float("inf")
for a, c, m in product(grid(ambient, 4), grid(cold, 4), grid(middle, 4)):
    for k in grid((0, 30), 300):
        errors = [distance(abs(k*(t-a)), voltage) for t in (c, m)]
        best = min(best, max(errors))
assert best >= residual_floor - 1e-10
assert distance(11.5, voltage) == 0  # constant-voltage control at all stages

powers = []
for v, i in product(voltage, current):
    # uV times nA = fW. At matching, current = i/2 and r = v/i in kilohms.
    load = (i/2)**2 * (v/i)
    assert isclose(v*i/2, 2*load)
    powers.append(load)
print(f"Stage span: {warm[0]-cold[1]:.1f} to {warm[1]-cold[0]:.1f} K")
print(f"Near-ambient/cold magnitude ratio: stage-only <= {ratio:.3f}, graphical >= {observed_floor:.3f}")
print(f"Uniform voltage discrepancy >= {residual_floor:.3f} uV; best finite grid {best:.3f} uV")
print(f"Stationary linear-source matched-load scenario: {min(powers):.2f} to {max(powers):.2f} fW")
