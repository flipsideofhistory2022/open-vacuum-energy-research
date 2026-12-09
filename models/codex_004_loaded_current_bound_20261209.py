"""Run with standard Python 3. Energies eV; time seconds; temperature kelvin."""
from itertools import product
from math import exp, expm1, inf, isclose

KB = 8.617333262145e-5
GAP, TC, TH = 0.12, 300., 600.


def occupation(temp):
    return 1/expm1(GAP/(KB*temp))


def ceiling(v):
    if v <= 0:
        return inf
    nh, nc = occupation(TH), occupation(TC)
    # Divide numerator and denominator by exp(-gap/kTc); stable at v near zero.
    t = expm1(v/(KB*TC))
    return (nh/nc - (1+nh)/(1+nc)*(1+t))/t


def ledger(v, leak, left, right, photon, conductance, hot=TH):
    fl = 1/(1+exp(-GAP/(2*KB*TC)))
    fr = 1/(1+exp((GAP/2-v)/(KB*TC)))
    a, ar = left*fl, left*(1-fl)
    c, cr = right*(1-fr), right*fr
    nh, nc = occupation(hot), occupation(TC)
    u = photon*(nh+leak*nc)
    d = photon*(1+nh+leak*(1+nc))
    # Independently eliminate the empty state in the two stationarity equations.
    m, n = a+ar+u, a-d
    p, q = cr-u, cr+c+d
    det = m*q-n*p
    pl, pr = (a*q-n*cr)/det, (m*cr-p*a)/det
    empty = 1-pl-pr
    assert min(empty, pl, pr) >= -1e-12
    j = pr*c-empty*cr
    jh = photon*(pl*nh-pr*(1+nh))
    jc = photon*leak*(pl*nc-pr*(1+nc))
    assert abs(j-jh-jc)<1e-11 and abs(j-(empty*a-pl*ar))<1e-11
    current = j-conductance*v
    heat_in = GAP*jh
    cold = (GAP-v)*j - GAP*jc + conductance*v*v
    assert abs(heat_in-cold-v*current)<1e-11
    assert cold/TC-heat_in/hot > -1e-13
    return current


def main():
    count = 0
    for r,l,k,g,v_mV in product((0,.1,1,10,100), (.2,1,5), (.1,1,10),
                                 (0,.6,2), range(1,61)):
        v = v_mV/1000
        current = ledger(v,r,l,k,1,g)
        if current > 1e-12:
            count += 1
            assert r < ceiling(v)+1e-12
        if g == 0 and abs(current)>1e-12:
            assert (current>0) == (r<ceiling(v))
    assert isclose(ceiling(.06),0,abs_tol=1e-12) and ceiling(0)==inf
    assert abs(ledger(0,10,2,7,1,.6,hot=TC))<1e-12
    print("8100 operating points;", count, "positive-current sign checks")
    print("G | highest certified mV | synthetic flux /s | ceiling incl. voltage error")
    for g in (0,.1,.6,2):
        samples = [(i,ledger(i/1000,10,2,2,2,g)) for i in range(1,61)]
        # Synthetic central readings; instrument bounds apply jointly.
        i, current = max(pair for pair in samples if pair[1]>0.0001)
        bound = ceiling((i-.1)/1000)
        print(f"{g:g} {i} {current:.9f} {bound:.7f}")
        assert 10 < bound
    # A single generating point cannot distinguish admissible r's when the
    # common scale is free: rescale all kinetic prefactors, leaving populations fixed.
    target = ledger(.005,10,2,2,2,.6)
    assert target > 0
    for fraction in (0,.5,.99):
        r = fraction*ceiling(.005)
        unit = ledger(.005,r,1,1,1,0)
        scale = target/unit
        assert scale > 0 and isclose(ledger(.005,r,scale,scale,scale,0),target,
                                     rel_tol=1e-10)
    print("PASS: independent stationary solution, first law, entropy, equilibrium, "
          "lossless stall, and single-point rescaling witnesses")


if __name__ == "__main__":
    main()
