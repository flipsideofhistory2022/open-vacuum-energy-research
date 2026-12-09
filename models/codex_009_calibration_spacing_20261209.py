"""Finite-band calibration example. Python 3; energies eV, time seconds."""
from math import inf, isclose
from codex_007_net_tail_heat_20261209 import tree

LOW, HIGH = .13, .21
READING, ERROR, SLOPE = .80, .02, 24.


def envelope(d, nodes, point_floor):
    return max(0., max(point_floor-SLOPE*abs(d-x) for x in nodes))


def minimum(nodes, lower):
    # Equal lower readings: cones switch at midpoints. Where clipped, the
    # midpoint already attains zero. Nodes and midpoints suffice on this grid.
    mids = [(a+b)/2 for a,b in zip(nodes,nodes[1:])]
    return min((d*envelope(d,nodes,lower),d) for d in [*nodes,*mids])


def main():
    gaps = (.14,.17,.20)
    flows = [tree(d,1,.01,.02,.03,.009,600) for d in gaps]
    heat = sum(q for j,q,c in flows)
    cold = sum(c for j,q,c in flows)
    current = sum(j for j,q,c in flows)
    assert abs(heat-cold-.009*current)<1e-12 and cold/300>=heat/600
    signal_upper = READING*heat+1e-6
    gross = sum(q/d for d,(_,q,_) in zip(gaps,flows))
    print(f"hot={heat:.9g} cold={cold:.9g} work={.009*current:.9g} eV/s")
    print(f"signal_upper={signal_upper:.9g} eV/s; photon flux={gross:.9g}/s; "
          f"electrons={current:.9g}/s")
    print("spacing_meV mean_abs_line_offset_meV min_D_response_eV upper_electrons/s")
    for offset in (0.,.002):
        lower = READING-ERROR-SLOPE*offset
        for intervals in (1,2,4,8):
            nodes = [LOW+(HIGH-LOW)*i/intervals for i in range(intervals+1)]
            m,d = minimum(nodes,lower)
            grid_min = min(x*envelope(x,nodes,lower) for x in
                           (LOW+(HIGH-LOW)*i/4000 for i in range(4001)))
            assert isclose(m,grid_min,abs_tol=1e-13)
            cap = signal_upper/m if m>0 else inf
            assert cap >= gross >= current
            print(f"{80/intervals:g} {1000*offset:g} {m:.8g} {cap:.9g}")
    # Smooth bounded response with a zero halfway between identical readings.
    from math import sin, pi
    eta = lambda d: READING*(1-sin(pi*(d-LOW)/(HIGH-LOW))**2)
    mid = (LOW+HIGH)/2
    assert isclose(eta(LOW),READING) and isclose(eta(HIGH),READING)
    assert abs(eta(mid))<1e-15
    for s in (1,100):
        j,q,c = tree(mid,1,s,2*s,3*s,.009,600)
        assert j>0 and abs(q-c-.009*j)<1e-12
        print(f"blind-line scale={s} added electrons/s={j:.9g} added signal={eta(mid)*q:.3g}")


if __name__ == "__main__":
    main()
