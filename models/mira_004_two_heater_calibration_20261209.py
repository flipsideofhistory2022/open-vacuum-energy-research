"""Open-circuit two-node thermal calibration. mK, pW, nW/K (pW/mK)."""
from math import isclose


def inverse(m):
    (a, b), (c, d) = m
    det = a*d-b*c
    return ((d/det, -b/det), (-c/det, a/det))


def apply(m, vector):
    return tuple(a*vector[0]+b*vector[1] for a, b in m)


def run():
    ch, cc, k = 2.4, 3.6, 1.2
    g = ((ch+k, -k), (-k, cc+k))
    z = inverse(g)
    background = (24., 12.)  # pW left after zero-readout extrapolation
    fractions = (0.6, 0.3)
    def observe(drive, readout):
        q = tuple(h+b+f*p for h,b,f,p in zip(drive,background,fractions,readout))
        t = apply(z, q)
        assert isclose(ch*t[0]+cc*t[1], sum(q), abs_tol=1e-12)
        # Return paths for readout power deposited outside the two nodes.
        bypass = sum((1-f)*p for f,p in zip(fractions,readout))
        assert isclose(sum(drive)+sum(background)+sum(readout),
                       ch*t[0]+cc*t[1]+bypass, abs_tol=1e-12)
        return t

    low, high = (20., 30.), (60., 90.)
    base = observe((0.,0.), low)
    hot = observe((120.,0.), low)
    cold = observe((0.,120.), low)
    measured_z = tuple(((a-b)/120, (c-b)/120) for a,b,c in zip(hot,base,cold))
    fitted = inverse(measured_z)
    gh, gc = fitted[0], fitted[1]
    assert isclose(gh[1], gc[0], abs_tol=1e-12)
    print("contact_h contact_c bridge (nW/K):", *(round(v,6) for v in (sum(gh),sum(gc),-gh[1])))
    q0 = apply(fitted,base)
    q1 = apply(fitted,observe((0.,0.),high))
    eta = tuple((b-a)/(v-u) for a,b,u,v in zip(q0,q1,low,high))
    residual = tuple(q-e*p for q,e,p in zip(q0,eta,low))
    print("readout fractions:", *(round(v,6) for v in eta))
    print("extrapolated heat (pW):", *(round(v,6) for v in residual))
    # Independent drive/readout combination; no fitted observation reused.
    drive, probe = (72.,36.), (50.,40.)
    qtest = apply(fitted,observe(drive,probe))
    assert all(isclose(q, h+b+e*p, abs_tol=1e-12)
               for q,h,b,e,p in zip(qtest,drive,residual,eta,probe))
    # Construct a different passive network matching the hot-heater column.
    x,y = measured_z[0][0],measured_z[1][0]
    k2 = 0.7*k
    ch2,cc2 = (1-k2*(x-y))/x, k2*(x/y-1)
    z2 = inverse(((ch2+k2,-k2),(-k2,cc2+k2)))
    assert all(isclose(row[0],alt[0]) for row,alt in zip(z,z2))
    print("hot-only alternative (nW/K):", *(round(v,6) for v in (ch2,cc2,k2)))
    print("cold-electrode rise for 120 pW cold pulse (mK):",
          round(120*z[1][1],6), "versus", round(120*z2[1][1],6))
    # Constant differential sensor zero indistinguishable from local heat.
    shift = apply(g,(1.,0.))
    print("apparent heat from +1 mK hot sensor zero (pW):", *map(lambda v: round(v,6),shift))
    print("PASS: reciprocity, full power balance, held-out excitation and hot-only degeneracy")


if __name__ == "__main__":
    run()
