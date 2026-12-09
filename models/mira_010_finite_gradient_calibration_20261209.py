"""Even, fixed elastic passbands. Energies in k_B*300 K, K in W/K and Q in W."""
from math import exp, isclose
from mira_009_spectral_heat_match_20261209 import KB, H, T

def response(center, amplitude, temp, delta=0., n=300):
    # Two symmetric rectangular bands, each of width 0.2 k_B*T.
    dx = .2/n
    total = 0.
    for i in range(n):
        x = center-.1+(i+.5)*dx
        def f(t):
            return 1/(1+exp(x*T/t))
        if delta == 0:
            occupation = f(temp)
            total += x*x*T/temp**2*occupation*(1-occupation)
        else:
            total += x*(f(temp+delta/2)-f(temp-delta/2))
    return total*2*amplitude*dx*KB**2*T*T/H

def main():
    ka, kb = (response(center,1,T) for center in (1.,5.))
    common = min(ka,kb)
    bands = ((1.,common/ka),(5.,common/kb))
    print(f"peak transmissions {bands[0][1]:.8f}, {bands[1][1]:.8f}; K300={common*1e12:.8f} pW/K")
    previous = None
    for delta in (1.,2.,10.,30.,60.):
        flows = []
        for center,amp in bands:
            q = response(center,amp,T,delta)
            assert isclose(q,response(center,amp,T,delta,n=600),rel_tol=2e-7)
            assert response(center,amp,T,-delta) == -q
            assert q*(1/(T-delta/2)-1/(T+delta/2)) >= 0
            n = 100
            area = sum(response(center,amp,T-delta/2+(j+.5)*delta/n)
                       for j in range(n))*delta/n
            assert isclose(area,q,rel_tol=2e-6)
            flows.append(q)
        diff = abs(flows[1]-flows[0])
        print(f"dT={delta:4.0f} K  Q_low/high={flows[0]*1e12:.8f}/{flows[1]*1e12:.8f} pW  "
              f"mismatch={diff*1e12:.9f} pW ({100*diff/(delta*common):.6f}% of linear heat)")
        if delta == 2:
            assert abs(diff/previous-8) < .001
        previous = diff
    def mismatch(delta):
        return abs(response(*bands[0],T,delta)-response(*bands[1],T,delta))
    lo, hi = 30.,60.
    assert mismatch(lo)<1e-12<mismatch(hi)
    for _ in range(40):
        mid = (lo+hi)/2
        if mismatch(mid)<1e-12:
            lo = mid
        else:
            hi = mid
    print(f"1 pW crossing in 30-60 K bracket: {hi:.6f} K")
    print("PASS: thermal matching, physical transmissions, reversal, entropy, cubic scaling and integrated K")
    assert all(0 < amp <= 1 and isclose(response(c,amp,T),common) for c,amp in bands)

if __name__ == "__main__":
    main()
