"""Conditional passive-load floor, including bounded curvature. Standard Python."""
from math import exp, isclose, log, sqrt
from itertools import product

P = 1.35e-12
RMIN, RMAX = 4*P/(125e-9)**2, (150e-6)**2/(4*P)
LOADS = (680.,2200.)


def fraction(z,k):
    # Stable lower-root formula for x=z*(1-x)*(1-k*x), k=K/2.
    b = 1+z*(1+k)
    x = 2*z/(b+sqrt(1+2*z*(1+k)+z*z*(1-k)**2))
    assert isclose(x/z,(1-x)*(1-k*x),rel_tol=1e-11)
    return 4*x*x/z


def floors(r,k):
    return [min(fraction(load*t/r,k) for t in (.99,1.01)) for load in LOADS]


def exact(k):
    # Lower envelope of four endpoint curves, then better of two loads.
    # In log(z) each endpoint curve is a shift of one strictly unimodal curve.
    # Any pair crosses at most once, between their two peaks (monotonic sides).
    a,b = RMIN,RMAX
    candidates = [a,b]
    ends = sorted(load*t for load in LOADS for t in (.99,1.01))
    for i,left in enumerate(ends):
        for right in ends[i+1:]:
            def diff(r):
                return fraction(left/r,k)-fraction(right/r,k)
            lo,hi=a,b
            if diff(lo)*diff(hi)>0:
                continue
            for _ in range(64):
                mid=(lo+hi)/2
                if diff(lo)*diff(mid)<=0:
                    hi=mid
                else:
                    lo=mid
            candidates.append((lo+hi)/2)
    return min((max(floors(r,k)),r) for r in candidates)


def main():
    print("K  guaranteed_best_pW  worst_r_ohm  grid_minus_exact_pW")
    for K in (0,.25,.5,1,2):
        k=K/2
        floor,r=exact(k)
        grid=min(max(floors(RMIN*exp(i/10000*log(RMAX/RMIN)),k))
                 for i in range(10001))
        assert -1e-12<=grid-floor<1e-4
        print(f"{K:g} {P*1e12*floor:.8f} {r:.6f} {P*1e12*(grid-floor):.3g}")
        for resistance,load in product((RMIN,r,RMAX),LOADS):
            emf=sqrt(4*P*resistance)
            z=load/resistance
            v=emf*sqrt(fraction(z,k)*z/4)
            i=v/load
            assert isclose(i,(emf/resistance)*(1-v/emf)*(1-k*v/emf),rel_tol=1e-12)
            assert isclose(emf*i, v*i+(emf-v)*i) and (emf-v)*i>=0
    # Smooth monotone counterexamples with the identical endpoints.
    print("p  best_nominal_pW at r=1200 ohm")
    for p in (1,10,100,1000):
        powers=[]
        for load in LOADS:
            z=load/1200
            lo,hi=0.,1.
            for _ in range(70):
                x=(lo+hi)/2
                if x/z<(1-x)**p:
                    lo=x
                else:
                    hi=x
            powers.append(4*P*1e12*((lo+hi)/2)**2/z)
        print(p, f"{max(powers):.9g}")


if __name__ == "__main__":
    main()
