"""Liu 2025 12-hour summary, conditional charge bounds and synthetic mass controls."""
from math import isclose

F, ZN, O = 96485.33212, 65.38, 15.999
SECONDS, OHMS = 12*3600, 900
MG_PER_C = 1000*ZN/(2*F)


def fraction_floor(q_lower, metal_upper_mg, stored_charge_upper=0.):
    if q_lower<=0 or min(metal_upper_mg,stored_charge_upper)<0:
        raise ValueError("require positive terminal charge and nonnegative upper budgets")
    return max(0., 1-(metal_upper_mg/MG_PER_C+stored_charge_upper)/q_lower)


def main():
    v = .31
    lower = SECONDS*v*.95/OHMS
    nominal = SECONDS*v/OHMS
    m = nominal*MG_PER_C
    print(f"nominal charge={nominal:.6f} C Zn equivalent={m:.6f} mg")
    print(f"conditional 5% voltage-envelope lower charge={lower:.6f} C;"
          f" Zn equivalent={lower*MG_PER_C:.6f} mg")
    for target in (0,.1,.25,.5):
        print(f"target {target:.0%}: maximum metal-loss upper limit "
              f"{(1-target)*lower*MG_PER_C:.6f} mg (zero other store)")
    ratio = (ZN+O)/ZN
    for retained in (0,1/ratio,1):
        change = m*(retained*ratio-1)
        print(f"retained ZnO fraction={retained:.6f}; uncleaned electrode change={change:+.6f} mg")
        assert isclose(change+m,retained*ratio*m,abs_tol=1e-12)
    for store in (0.,1.):
        floor = fraction_floor(lower,4.5,store)
        print(f"synthetic 4.5 mg metal upper, store upper {store:g} C: residual >= {100*floor:.5f}%")
    # Independent time-step integration of a conventional, illustrative source.
    # All external electrons come from zinc; oxygen in the product is a mass input.
    dt,emf = 60,.72
    charge=work=loss=chemical=metal=0.
    for _ in range(SECONDS//dt):
        dq = v/OHMS*dt
        charge+=dq
        work+=v*dq
        loss+=(emf-v)*dq
        chemical+=emf*dq
        metal+=dq*MG_PER_C
    assert isclose(charge,nominal) and isclose(metal,m)
    assert isclose(chemical,loss+work) and fraction_floor(lower,m)==0
    print(f"synthetic zinc-source ledger: free-energy draw={chemical:.6f} J, "
          f"load={work:.6f} J, internal loss={loss:.6f} J")
    print("PASS: Faradaic charge, retained-product mass, 720-step work balance")


if __name__ == "__main__":
    main()
