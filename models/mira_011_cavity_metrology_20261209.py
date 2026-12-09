"""Conditional thermal-only exclusion on qualified DC windows. Units: uV, K, ohm."""
from math import sqrt, isclose


def window(mean, sign, error, rmax, s_upper, gradient_upper, residual):
    # S is effective open-circuit thermopower in uV/K on this heat path.
    v_lower = max(sign*mean-error, 0.)
    thermal = s_upper*gradient_upper + residual
    return v_lower*v_lower/rmax, v_lower-thermal


def main():
    for r, mean in ((680.,24.), (2200.,40.)):
        for gradient in (.1,.5):
            p, gap = window(mean,1,2.,r*1.001,100.,gradient,1.)
            print(f"{r:g} ohm, {mean:g} uV, dT cap {gradient:g} K: "
                  f"directional DC floor {p:.6f} pW, thermal-only margin {gap:+.3f} uV")
            assert p>=.5 and (gap>0)==(gradient==.1)
        cutoff=(mean-2.-1.)/100.
        assert abs(window(mean,1,2.,r*1.001,100.,cutoff,1.)[1])<1e-12
        assert window(-mean,1,2.,r*1.001,100.,.1,1.)[0]==0
    # A conventional thermal generator with passive matching can pass the DC screen.
    r, d, seebeck = 680., .5, 100e-6
    current = seebeck*d/(2*r)
    power = current**2*r
    conductance = 1e-9
    qh = conductance*d+seebeck*(300+d/2)*current-power/2
    qc = conductance*d+seebeck*(300-d/2)*current+power/2
    assert isclose(qh-qc,power,rel_tol=1e-11)
    assert qc/(300-d/2)-qh/(300+d/2)>0
    p,margin = window(current*r*1e6,1,2.,r*1.001,100.,d,0.)
    assert p>.5 and margin<0
    print(f"thermal control: load {power*1e12:.6f} pW, heat in/out "
          f"{qh*1e12:.6f}/{qc*1e12:.6f} pW, DC floor {p:.6f} pW")
    print("PASS: strict boundary, polarity, thermal control, energy and entropy")


if __name__ == "__main__":
    main()
