"""Bound the time-mean absolute electrode difference over an endpoint-covered window."""
from math import isclose, isfinite


def mean_cap(times, caps, slew):
    """Seconds, kelvin, kelvin/second. Endpoints define the electrical window."""
    if len(times) < 2 or len(times) != len(caps):
        raise ValueError("paired endpoint readings required")
    if not all(map(isfinite, [*times, *caps, slew])) or min(*caps, slew) < 0:
        raise ValueError("finite readings and nonnegative bounds required")
    area = 0.
    for t, end, a, b in zip(times, times[1:], caps, caps[1:]):
        h = end - t
        if h <= 0:
            raise ValueError("timestamps must increase")
        # Integrate the nearest endpoint cone on each half interval.
        area += h * ((a + b) / 2 + slew * h / 4)
    return area / (times[-1] - times[0])


if __name__ == "__main__":
    for gap in (20, 44, 60):
        cap = mean_cap([0, gap], [.1, .1], .01)
        print(f"gap {gap} s: mean cap {cap:.3f} K, exclusion margin {21-100*cap:+.2f} uV")
    assert isclose(mean_cap([0, 10, 60], [.1]*3, 0), .1)
    assert isclose(mean_cap([0, 10, 60], [.1]*3, .01), .1+.01*2600/240)
    # Independent midpoint integration over a periodic 60-second triangular pulse.
    n, dt = 6000, .01
    hot = cold = load = entropy = tsum = 0.
    for k in range(n):
        t = (k + .5)*dt
        d = .1 + .01*min(t, 60-t)
        th, tc = 300+d/2, 300-d/2
        s, r, resistance, conductance = 100e-6, 680., 680., 1e-9
        i = s*d/(r+resistance)
        qh = conductance*d+s*th*i-r*i*i/2
        qc = conductance*d+s*tc*i+r*i*i/2
        hot += qh*dt
        cold += qc*dt
        load += resistance*i*i*dt
        entropy += (qc/tc-qh/th)*dt
        tsum += d*dt
    exact = 60*(100e-6)**2*(.1**2+.1*.4+.4**2)/(3*4*680)
    assert isclose(tsum/60, mean_cap([0, 60], [.1,.1], .01))
    assert isclose(load, exact, rel_tol=1e-7)
    assert isclose(hot-cold, load, rel_tol=1e-8) and entropy > 0
    print(f"60 s thermal cycle: mean {tsum/60:.3f} K, matched mean voltage {50*tsum/60:.2f} uV")
    print(f"hot in {hot*1e9:.9f} nJ, cold out {cold*1e9:.9f} nJ, load {load*1e12:.6f} pJ")
    print(f"reservoir entropy change {entropy:.4e} J/K; controls passed")
