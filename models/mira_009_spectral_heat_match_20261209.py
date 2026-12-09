"""Complementary elastic filters at a fixed calibration temperature (SI)."""
from math import exp, log, pi, isclose

KB, H, T = 1.380649e-23, 6.62607015e-34, 300.
EDGE = log(3.)
CH, CC = 2.4e-9, 3.6e-9


def moments(inner, outer, n):
    g = partition = second = 0.
    for lo, hi, tau in ((0., EDGE, inner), (EDGE, 42., outer)):
        dx = (hi-lo)/n
        for i in range(n):
            x = lo+(i+0.5)*dx
            f = 1/(1+exp(x))
            weight = 2*dx*f*(1-f)
            g += tau*weight
            partition += tau*(1-tau)*weight
            second += x*x*tau*weight
    return g, partition, second*KB**2*T/H


def finite_heat(inner, outer, delta, n=4000):
    pieces = []
    for lo, hi, tau in ((0., EDGE, inner), (EDGE, 42., outer)):
        dx = (hi-lo)/n
        total = 0.
        for i in range(n):
            x = lo+(i+0.5)*dx
            fl = 1/(1+exp(x*T/(T+delta/2)))
            fr = 1/(1+exp(x*T/(T-delta/2)))
            total += x*(fl-fr)
        pieces.append(2*dx*tau*total*KB**2*T*T/H)
    return sum(pieces)


def main():
    ks = []
    for inner, outer in ((.9,.1),(.1,.9),(.5,.5)):
        g,p,k = moments(inner,outer,16000)
        coarse = moments(inner,outer,8000)
        assert abs(g-.5)<1e-7 and abs(k-coarse[2])<1e-16
        q = finite_heat(inner,outer,.1)
        assert isclose(q/.1,k,rel_tol=2e-6)
        assert finite_heat(inner,outer,0.) == 0.
        assert isclose(finite_heat(inner,outer,-.1),-q)
        assert q*(1/(T-.05)-1/(T+.05)) >= 0
        if inner != outer:
            assert abs(p-.09)<1e-7
        slope = k/(1+k*(1/CH+1/CC))
        mean_slope = (1/CC-1/CH)*slope/2
        print(f"tau={inner:.1f}/{outer:.1f} G/(e^2/h)={g:.7f} partition={p:.7f} "
              f"K={k*1e12:.5f} pW/K heat/bath_dT={slope*1e12:.5f} pW/K "
              f"mean_shift/bath_dT={mean_slope*1000:.5f} mK/K")
        ks.append(k)
    assert isclose(ks[0]+ks[1],pi*pi*KB**2*T/(3*H),rel_tol=2e-7)
    assert isclose(2*ks[2],ks[0]+ks[1],rel_tol=2e-7)
    print(f"heat-conductance ratio={ks[1]/ks[0]:.5f}")
    print("PASS: matched G, complementary partition, refinement, finite heat, equilibrium and reversal")


if __name__ == "__main__":
    main()
