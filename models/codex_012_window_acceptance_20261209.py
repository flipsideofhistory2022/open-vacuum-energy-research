"""Audit one prespecified site, load and settled interval. Decimal SI-derived units.
CSV header: start_s,end_s,mean_uv. Times relative to start of window.
Rows are nonoverlapping, ordered, calibrated dwell means, not point samples.
Without arguments runs reproducible controls. See accompanying research note.
"""
import argparse
import csv
from decimal import Decimal as D


def audit(rows, duration, resistance, polarity, error=D("2"), tol=D(".001")):
    if not all(x.is_finite() for x in (duration, resistance, error, tol)):
        raise ValueError("nonfinite parameter")
    if min(duration, resistance)<=0 or error<0 or not 0<=tol<1 or polarity not in (-1,1):
        raise ValueError("invalid interval, resistance, sign or uncertainty")
    covered = weighted = last = D(0)
    for start, end, mean in rows:
        if not all(x.is_finite() for x in (start,end,mean)):
            raise ValueError("nonfinite observation")
        if not last<=start<end<=duration:
            raise ValueError("overlap, unordered row or interval outside window")
        covered += end-start
        weighted += (end-start)*mean*polarity
        last = end
    if not covered:
        raise ValueError("no covered time")
    mean = weighted/covered
    numerator = max(D(0),mean-error)**2
    rmax = resistance*(1+tol)
    # Compare before division and before rounding. uV^2/ohm is pW.
    meets = numerator>=D(".5")*rmax
    status = "incomplete" if covered!=duration else ("met" if meets else "unconfirmed")
    return status,mean,numerator/rmax,covered


def demo():
    for r in (680,2200):
        limit = D(2)+(D(".5")*D(r)*D("1.001")).sqrt()
        print(f"{r} ohm exact-form threshold evaluated to {limit:.12f} uV")
    cases = [
        ("rounded down",680,[(0,4,"20.448")],"unconfirmed"),
        ("next display step",680,[(0,4,"20.449")],"met"),
        ("second load",2200,[(0,4,"35.183")],"met"),
        ("opposite polarity",680,[(0,4,"-24")],"unconfirmed"),
        ("unequal dwells",680,[(0,1,"32"),(1,4,"16")],"unconfirmed"),
        ("steady",680,[(0,4,"24")],"met"),
        ("intermittent",680,[(0,2,"48"),(2,4,"0")],"met"),
        ("gap",680,[(0,1,"24"),(2,4,"24")],"incomplete"),
    ]
    for name,r,rows,expected in cases:
        status,mean,p,covered=audit([tuple(map(D,row)) for row in rows],D(4),D(r),1)
        assert status==expected
        print(f"{name}: {status} signed_mean={mean} uV lower={p:.9f} pW covered={covered}/4 s")
    for levels in ((24,24),(48,0)):
        # Synthetic ideal emf 2V behind a resistor equal to the 680-ohm load.
        # With two 2-second plateaus, energy units are pJ.
        load=sum(D(2)*v*v/D(680) for v in levels)
        source=sum(D(2)*(2*v)*v/D(680) for v in levels)
        assert source==2*load
        print(f"{levels}: source={source:.6f} load={load:.6f} internal={load:.6f} pJ")


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--csv")
    parser.add_argument("--duration-s",type=D)
    parser.add_argument("--resistance-ohm",type=D,choices=(D(680),D(2200)))
    parser.add_argument("--polarity",type=int,choices=(-1,1))
    args=parser.parse_args()
    if args.csv:
        if None in (args.duration_s,args.resistance_ohm,args.polarity):
            parser.error("CSV requires duration, nominal load and prespecified polarity")
        with open(args.csv,newline="") as handle:
            reader=csv.DictReader(handle)
            rows=(tuple(D(row[k]) for k in ("start_s","end_s","mean_uv")) for row in reader)
            status,mean,p,covered=audit(rows,args.duration_s,args.resistance_ohm,args.polarity)
        print(f"window DC threshold: {status}; covered={covered} s, signed mean={mean} uV, "
              f"covered-time directional lower bound={p} pW")
    else:
        demo()
