"""Self-consistent thermal loading of two noise settings. SI units."""
from math import pi, isclose
from mira_005_reversed_gradient_noise_20261209 import KB, H, junction

T = 300.
KH, KC = 2.4e-9, 3.6e-9
K0 = pi*pi*KB**2/(3*H)


def plateau(drive, channels, kh=KH, kc=KC):
    bh, bc = T+drive/2, T-drive/2
    rh, rc = 1/kh, 1/kc
    # Signed powers between no heat flow and complete contact thermal drop.
    lo, hi = sorted((0., drive/(rh+rc)))
    for _ in range(55):
        q = (lo+hi)/2
        left, right = bh-q*rh, bc+q*rc
        exact = K0*sum(channels)*(left+right)*(left-right)/2
        if q < exact:
            lo = q
        else:
            hi = q
    q = (lo+hi)/2
    left, right = bh-q*rh, bc+q*rc
    mean, gap = (left+right)/2, left-right
    y, qp = junction(mean, gap, channels)
    assert isclose(q, qp, rel_tol=1e-8, abs_tol=1e-21)
    assert q*(1/bc-1/bh) >= 0
    return mean, gap, q, y


def check(name, high, low):
    fh, fl = (1-sum(t*t for t in row)/sum(row) for row in (high, low))
    products = []
    for a in (-1.,0.,1.):
        mh, gh, qh, yh = plateau(a, high)
        ml, gl, ql, yl = plateau(a, low)
        b = (yh-yl)/(fh-fl)
        m = (fh*yl-fl*yh)/(fh-fl)
        products.append(b*m)
        if a == 1:
            print(f"{name}: F={fh:.3f}/{fl:.3f}, heat={qh*1e12:.6f}/{ql*1e12:.6f} pW, "
                  f"mean mismatch={(mh-ml)*1e6:.3f} uK, gap mismatch={(gh-gl)*1000:.3f} mK")
        if sum(high) == sum(low):
            assert (mh, gh, qh) == (ml, gl, ql)
    lo, zero, hi = products
    estimate = (hi-lo)/(4*((hi+lo)/2-zero))
    print(f"zero-gradient apparent bath offset={estimate*1000:.5f} mK")
    return estimate


if __name__ == "__main__":
    conventional = check("change conductance", (.25,), (.5,))
    matched = check("redistribute channels", (.25,.25), (.5,))
    assert abs(conventional) > .05 and abs(matched) < 1e-5
    assert plateau(0., (.5,))[2] == 0.
    assert abs(plateau(1., (.25,), KH, KH)[0]-plateau(1., (.5,), KH, KH)[0]) < 1e-12
    print("PASS: Fermi heat integral, passive contacts, matched states, symmetric-contact and equilibrium controls")
