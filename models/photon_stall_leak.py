from math import expm1, log
from photon_stall import GAP, KB, fermi, fluxes

TC = 300
def evaluate(load, hot, leak):
    # Orient edges as left lead -> L -> R -> right lead.
    fl = fermi(-GAP/2, TC)
    fr = fermi(GAP/2 - load, TC)
    nh = 1/expm1(GAP/(KB*hot))
    nc = 1/expm1(GAP/(KB*TC))
    up = nh + leak*nc
    down = 1 + nh + leak*(1 + nc)
    # Eliminate p0=1-pL-pR from the two stationarity equations.
    a, b = 1 + up, fl - down
    c, d = fr - up, 1 + down
    det = a*d - b*c
    pl, pr = (fl*d-b*fr)/det, (a*fr-c*fl)/det
    p0 = 1-pl-pr
    assert min(p0, pl, pr) >= 0
    jl = p0*fl-pl*(1-fl)
    jr = pr*(1-fr)-p0*fr
    jh = pl*nh-pr*(1+nh)
    jc = leak*(pl*nc-pr*(1+nc))
    assert max(abs(jl-jr), abs(jh+jc-jr)) < 1e-13
    qhot, qphonon = GAP*jh, -GAP*jc
    qleads = GAP/2*jl + (GAP/2-load)*jr
    work = load*jr
    assert abs(qhot-qphonon-qleads-work) < 1e-13
    assert (qphonon+qleads)/TC-qhot/hot >= -1e-15
    if leak == 0:
        assert abs(jr-fluxes(TC, hot, load, 1)[2]) < 1e-13
    return jr, qhot, qphonon, work

print("cold/hot   stall_mV   hot_eV/s    phonon_eV/s")
for leak in (0, 0.1, 1, 10):
    nh = 1/expm1(GAP/(KB*600))
    nc = 1/expm1(GAP/(KB*TC))
    expected = GAP + KB*TC*log((nh+leak*nc)/(1+nh+leak*(1+nc)))
    lo, hi = -0.01, 0.10
    assert evaluate(lo, 600, leak)[0] > 0 > evaluate(hi, 600, leak)[0]
    for _ in range(50):
        mid = (lo+hi)/2
        if evaluate(mid, 600, leak)[0] > 0:
            lo = mid
        else:
            hi = mid
    stall = (lo+hi)/2
    current, heat, cold, work = evaluate(stall, 600, leak)
    assert abs(stall-expected) < 1e-13 and abs(work) < 1e-13
    assert abs(heat-cold) < 1e-13
    if leak:
        assert heat > 0
    assert max(map(abs, evaluate(0, TC, leak))) < 1e-13
    print(f"{leak:8g} {1000*stall:10.5f} {heat:12.5g} {cold:12.5g}")
