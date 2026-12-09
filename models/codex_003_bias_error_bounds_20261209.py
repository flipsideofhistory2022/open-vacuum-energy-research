"""Exact bounded-error inversion of the three-bias heat shape (standard Python)."""
from itertools import combinations
from math import inf
from codex_001_stall_shunt_20261209 import ledger
from codex_002_bias_triplet_20261209 import occupation, denominator

EPS = 1e-6


def terms(biases, heat):
    x, y, z = map(occupation, biases)
    def at(leak):
        left = denominator(x, leak)/(y-x)
        right = denominator(z, leak)/(z-y)
        contrast = left*(heat[1]-heat[0]) - right*(heat[2]-heat[1])
        norm = 2*(left+right)
        return contrast, norm
    a, c = at(0)
    value, norm = at(1)
    return a, value-a, c, norm-c


def interval(coeffs, eps):
    """Intersect the two linear inequalities with nonnegative leak ratios."""
    a, b, c, d = coeffs
    lo, hi = 0., inf
    for sign in (-1, 1):
        intercept = sign*a-eps*c
        slope = sign*b-eps*d
        if slope > 0:
            hi = min(hi, -intercept/slope)
        elif slope < 0:
            lo = max(lo, -intercept/slope)
        elif intercept > 0:
            return None
    return (lo, hi) if lo <= hi else None


def sample(millivolts, leak):
    biases = [v/1000 for v in millivolts]
    heat = [2*ledger(v, leak=leak)[1]+0.003 for v in biases]
    return terms(biases, heat), heat, biases


def heat_fit(biases, heat, leak):
    """Feasibility with positive scale and nonnegative constant background."""
    q = [ledger(v, leak=leak)[1] for v in biases]
    # B >= 0 and B >= H_i-eps-s*q_i must all lie below each H_j+eps-s*q_j.
    lower_lines = [(0., 0.)] + [(h-EPS, -qi) for h, qi in zip(heat, q)]
    upper_lines = [(h+EPS, -qi) for h, qi in zip(heat, q)]
    low, high = 0., inf
    for a, b in lower_lines:
        for c, d in upper_lines:
            if b > d:
                high = min(high, (c-a)/(b-d))
            elif b < d:
                low = max(low, (c-a)/(b-d))
            elif a > c:
                return False
    return high >= low and high > 0


def main():
    grid = range(-40, 41, 5)
    print("mV triplet | leak | lower | upper | error reaching infinite-r shape (eV/s)")
    for triplet in ((-40, 0, 40), (-40, 15, 40)):
        for leak in (.1, 1, 10):
            coeffs, heat, biases = sample(triplet, leak)
            lo, hi = interval(coeffs, EPS)
            a,b,c,d = coeffs
            assert lo <= leak <= hi
            print(triplet, leak, f"{lo:.8g} {hi:.8g} {abs(b)/d:.8g}")
            if hi == inf:
                target = 1e6
                delta = -(a+b*target)/(c+d*target)
                # Contrast coefficients have signs (-,+,-).
                perturbed = [heat[0]-delta, heat[1]+delta, heat[2]-delta]
                ap,bp,_,_ = terms(biases, perturbed)
                estimate = -ap/bp
                assert abs(delta)<=EPS and abs(estimate/target-1)<1e-5
                assert heat_fit(biases, heat, leak)
                print("  nonnegative heat fits:", [(r, heat_fit(biases, heat, r))
                                                     for r in (5, 9, 10, 11, 20, 1000)])
                print(f"  witness: |error|={abs(delta):.9g} -> r={estimate:.4f}")
    # For r=10 maximize the distance to the infinite-r shape.
    candidates = [(abs(b)/d, triplet) for triplet in combinations(grid, 3)
                  for (a,b,c,d), _, _ in [sample(triplet, 10)]]
    threshold, best = max(candidates)
    print(f"grid: {len(candidates)} triplets; best threshold {threshold:.9g} at {best}")
    print(f"triplets unbounded at r=10: {sum(t < EPS for t,_ in candidates)}")
    assert threshold < EPS
    print("PASS: interval inclusion, explicit interior witnesses and exhaustive grid")


if __name__ == "__main__":
    main()
