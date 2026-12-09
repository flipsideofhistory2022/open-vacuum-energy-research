"""Two-detector spectral bound. Python 3, no external dependencies."""
from itertools import combinations
from math import isclose
from codex_007_net_tail_heat_20261209 import tree

EDGES = (.13, .20, .30)
RESPONSE = ((.8, .3, 0.), (0., .3, .8))
V = .009


def dot(x, y):
    return sum(a*b for a, b in zip(x, y))


def intersection(line1, line2):
    a, b, c = line1
    d, e, f = line2
    det = a*e-b*d
    if det:
        return ((c*e-b*f)/det, (a*f-c*d)/det)


def solve(upper):
    """Enumerate dual polygon vertices and verify with a primal witness."""
    costs = [1/d for d in EDGES]
    constraints = list(zip(*RESPONSE, costs))
    lines = constraints + [(1., 0., 0.), (0., 1., 0.)]
    feasible = []
    for line1, line2 in combinations(lines, 2):
        w = intersection(line1, line2)
        if w and all(dot(line[:2], w)>=line[2]-1e-13 for line in lines):
            feasible.append((dot(w, upper), w))
    optimum, weights = min(feasible)
    # Independent primal construction: two occupied bins saturate both sensors.
    for i, j in combinations(range(3), 2):
        pair = intersection(*[(row[i], row[j], u) for row,u in zip(RESPONSE,upper)])
        if pair and min(pair)>=0:
            q = [0.]*3
            q[i],q[j] = pair
            if isclose(dot(costs,q),optimum,rel_tol=1e-12):
                assert all(dot(row,q)<=u+1e-15 for row,u in zip(RESPONSE,upper))
                return optimum, weights, q
    raise AssertionError("missing primal witness")


def main():
    flows = [tree(d,10,g,2*g,3*g,V,600) for d,g in
             ((.12,1.),(.16,.001),(.24,.003),(.36,.002))]
    heat = [f[1] for f in flows[1:]]
    assert min(heat)>0
    # Synthetic readouts at one operating point, at calibrated response floors.
    measured = [dot(row,heat) for row in RESPONSE]
    upper = [x+1e-6 for x in measured]
    cap,weights,witness = solve(upper)
    shunt = .01*V
    terminal = sum(f[0] for f in flows)-shunt
    hot = sum(f[1] for f in flows)
    cold = sum(f[2] for f in flows)+V*shunt
    assert abs(hot-cold-V*terminal)<1e-12 and cold/300-hot/600>=0
    tail = sum(max(f[0],0) for f in flows[1:])
    assert tail<=cap<terminal-1e-4
    equal = max(1/(d*(a+b)) for d,a,b in zip(EDGES,*RESPONSE))*sum(upper)
    print("readout upper limits (eV/s)", *(f"{u:.9g}" for u in upper))
    print("dual weights (1/eV)", *(f"{w:.9g}" for w in weights))
    print("saturating relaxed bin heats (eV/s)", *(f"{x:.9g}" for x in witness))
    print(f"tail upper={cap:.9g}/s; equal-weight upper={equal:.9g}/s; actual={tail:.9g}/s")
    print(f"in-band lower={terminal-1e-4-cap:.9g}/s; terminal={terminal:.9g}/s")
    print(f"hot={hot:.9g} cold={cold:.9g} work={V*terminal:.9g} eV/s")
    # Add a branch inside a hypothetical common blind interval; all its
    # kinetic rates scale together, hence so do its current and energy flows.
    for scale in (1,1000):
        j,q,c = tree(.48,0,scale,2*scale,3*scale,V,600)
        assert j>0 and abs(q-c-V*j)<1e-12
        print(f"shared blind branch: scale={scale} added={j:.9g}/s added readouts=0,0")


if __name__ == "__main__":
    main()
