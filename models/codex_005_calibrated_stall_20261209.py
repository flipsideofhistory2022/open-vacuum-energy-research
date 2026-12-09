"""Synthetic junction calibration benchmark. Python 3, standard library."""
from itertools import product
from math import exp, expm1, isclose

KB = 8.617333262145e-5  # eV/K


def bound(gap, voltage, cold, hot):
    """Leak-ratio threshold. Inputs: gap and bias energy in eV, T in K."""
    t, h = 1/(KB*cold), 1/(KB*hot)
    return ((expm1(gap*t)/expm1(gap*h)-1)
            * (-expm1((voltage-gap)*t))/expm1(voltage*t) - 1)


def current(gap, voltage, cold, hot, leak):
    """Stationary directed-tree solution with unequal 2/s and 3/s contacts."""
    left = 1/(1+exp(-gap/(2*KB*cold)))
    right = 1/(1+exp((gap/2-voltage)/(KB*cold)))
    a, ar = 2*left, 2*(1-left)
    c, cr = 3*(1-right), 3*right
    nh, nc = (1/expm1(gap/(KB*T)) for T in (hot, cold))
    u, d = nh+leak*nc, 1+nh+leak*(1+nc)
    weights = (ar*c+ar*d+u*c, a*d+a*c+cr*d, cr*u+cr*ar+a*u)
    empty, pl, pr = (w/sum(weights) for w in weights)
    j = pr*c-empty*cr
    jh, jc = pl*nh-pr*(1+nh), leak*(pl*nc-pr*(1+nc))
    assert abs(j-jh-jc)<1e-12 and abs(j-(empty*a-pl*ar))<1e-12
    qhot = gap*jh
    cold_heat = (gap-voltage)*j-gap*jc
    assert abs(qhot-cold_heat-voltage*j)<1e-12
    assert cold_heat/cold-qhot/hot>=-1e-14
    return j


def main():
    centre = (.12,.009,300,600)
    corner = (.13,.0089,295,620)
    print("uncertainties included | ceiling")
    for label, point in (("nominal", centre), ("voltage", (.12,.0089,300,600)),
                         ("gap+voltage", (.13,.0089,300,600)), ("all", corner)):
        print(label, f"{bound(*point):.9f}")
    limit = bound(*corner)
    points = product((.11,.115,.12,.125,.13), (.0089,.009,.0091),
                     (295,297.5,300,302.5,305), (580,590,600,610,620))
    checks = 0
    for args in points:
        threshold = bound(*args)
        assert threshold <= limit + 1e-12
        assert abs(current(*args,threshold))<1e-12
        for factor in (.999,1.001):
            assert (current(*args,threshold*factor)>0) == (factor<1)
            checks += 1
    leak = (bound(*centre)+limit)/2
    j = current(*corner,leak)
    assert j>0 and leak>bound(*centre)
    print(f"corner witness r={leak:.8f}; positive electron flux {j:.9g}/s")
    # Controls only require equilibrium at zero bias, where bound is undefined.
    assert abs(current(.12,0,300,300,10))<1e-12
    assert isclose(bound(.12,.06,300,600),0,abs_tol=1e-12)
    print(f"PASS: {checks} sign tests, {checks//2} stall roots, energy/entropy and equilibrium")


if __name__ == "__main__":
    main()
