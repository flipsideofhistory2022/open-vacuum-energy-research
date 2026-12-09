"""Stationary spectral-tail certificate. Run from repository root with Python 3."""
from itertools import product
from math import exp, expm1, isclose, log1p
from codex_005_calibrated_stall_20261209 import KB, bound, current

TC, TH, V = 300., 600., .009


def occ(gap, temperature):
    return 1/expm1(gap/(KB*temperature))


def rates(gap, leak, gamma, left, right, v=V, hot=TH):
    """Eliminate empty population in the L,R balance equations."""
    a = left/(1+exp(-gap/(2*KB*TC)))
    cr = right/(1+exp((gap/2-v)/(KB*TC)))
    ar, c = left-a, right-cr
    nh, nc = occ(gap, hot), occ(gap, TC)
    u, d = gamma*(nh+leak*nc), gamma*(1+nh+leak*(1+nc))
    m, n, p, q = a+ar+u, a-d, cr-u, cr+c+d
    det = m*q-n*p
    pl, pr = (a*q-n*cr)/det, (m*cr-p*a)/det
    empty = 1-pl-pr
    assert min(empty, pl, pr) >= -1e-13
    j = pr*c-empty*cr
    jh = gamma*(pl*nh-pr*(1+nh))
    jc = gamma*leak*(pl*nc-pr*(1+nc))
    assert max(abs(j-jh-jc), abs(j-empty*a+pl*ar)) < 1e-11
    heat, cold = gap*jh, (gap-v)*j-gap*jc
    assert abs(heat-cold-v*j)<1e-11 and cold/TC-heat/hot>=-1e-13
    if v>0 and j>1e-13:
        assert jc<=1e-13 and j<=gamma*nh+1e-13
    return j, heat, cold


def main():
    count = 0
    for gap,r,g,l,k in product((.04,.12,.24,.36),(0,.1,1,10,100),
                                (.01,1,2),(.2,2),(1,3)):
        j, _, _ = rates(gap,r,g,l,k)
        if (g,l,k)==(1,2,3):
            assert isclose(j,current(gap,V,TC,TH,r),abs_tol=1e-12)
        count += 1
    assert abs(rates(.12,10,1,2,3,0,TC)[0])<1e-12
    # Two off-band branches, one in-band branch; common r = 10.
    branches = [(.12,1.),(.24,.003),(.36,.002)]
    flows = [rates(d,10,g,2*g,3*g) for d,g in branches]
    shunt = .01*V
    terminal = sum(row[0] for row in flows)-shunt
    heat = sum(row[1] for row in flows)
    cold = sum(row[2] for row in flows)+V*shunt
    assert abs(heat-cold-V*terminal)<1e-12 and cold/TC>=heat/TH-1e-14
    lower = terminal-1e-4
    edge = .13
    tail_cap = .005*occ(edge,620)
    assert lower>tail_cap>sum(max(row[0],0) for row in flows[1:])
    print(f"{count} channel ledgers; independent tree-solver and equilibrium checks passed")
    print(f"terminal={terminal:.9g}/s lower={lower:.9g}/s "
          f"tail_cap={tail_cap:.9g}/s residual_lower={lower-tail_cap:.9g}/s")
    print(f"heat_in={heat:.9g} cold={cold:.9g} work={V*terminal:.9g} eV/s")
    print(f"tail-specific bound r<{bound(edge,.0089,295,620):.9f} (rounded)")
    total_cap = sum(g for _,g in branches)
    effective = KB*620*log1p(total_cap/lower)
    print(f"total-rate-only threshold={effective:.9f} eV "
          f"r_ceiling={bound(effective,.0089,295,620):.9g}")
    # Without an absolute rate budget even a single high gap can carry the target.
    d, r = .36, 100
    j = rates(d,r,1,2,3)[0]
    scale = terminal/j
    assert scale>0 and isclose(rates(d,r,scale,2*scale,3*scale)[0],terminal,
                               rel_tol=1e-10)
    print(f"uncapped high-gap witness r={r}, rate scale={scale:.9g}, same terminal flux")


if __name__ == "__main__":
    main()
