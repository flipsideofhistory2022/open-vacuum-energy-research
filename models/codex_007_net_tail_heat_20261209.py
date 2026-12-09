"""Net spectral heat test; standard Python. Energies eV and time seconds."""
from itertools import product
from math import exp, expm1, isclose
from codex_005_calibrated_stall_20261209 import KB, bound
from codex_006_spectral_tail_20261209 import rates


def tree(gap, leak, gamma, left, right, v, hot, cold=300.):
    """Independent stationary tree weights, keeping both bath fluxes."""
    a = left/(1+exp(-gap/(2*KB*cold)))
    cr = right/(1+exp((gap/2-v)/(KB*cold)))
    ar, c = left-a, right-cr
    nh, nc = (1/expm1(gap/(KB*t)) for t in (hot,cold))
    u, d = gamma*(nh+leak*nc), gamma*(1+nh+leak*(1+nc))
    weights = (ar*c+ar*d+u*c, a*d+a*c+cr*d, cr*u+cr*ar+a*u)
    p0, pl, pr = (w/sum(weights) for w in weights)
    j = pr*c-p0*cr
    jh, jc = gamma*(pl*nh-pr*(1+nh)), gamma*leak*(pl*nc-pr*(1+nc))
    q, qc = gap*jh, (gap-v)*j-gap*jc
    assert abs(j-jh-jc)<1e-12 and abs(j-p0*a+pl*ar)<1e-12
    assert abs(q-qc-v*j)<1e-12 and qc/cold-q/hot>=-1e-13
    return j,q,qc


def main():
    safe = 0
    for gap, r, left, right, v, hot in product((.04,.06,.12,.24,.36),
            (0,.1,1,10,100), (.2,2), (.1,3), (.009,.05), (400,600)):
        j,q,qc = tree(gap,r,1,left,right,v,hot)
        ref = rates(gap,r,1,left,right,v,hot)
        assert all(isclose(x,y,abs_tol=1e-12) for x,y in zip((j,q,qc),ref))
        if v <= gap*(1-300/hot):
            safe += 1
            assert q/gap >= max(0,j)-1e-12
    print("400 stationary cross-checks; sign-qualified cases:",safe)
    assert max(map(abs,tree(.12,10,1,2,3,0,300)))<1e-12
    v, edge = .009, .13
    flows = [tree(d,10,g,2*g,3*g,v,600) for d,g in ((.12,1),(.24,.003),(.36,.002))]
    terminal = sum(f[0] for f in flows)-.01*v
    heat = sum(f[1] for f in flows)
    cold = sum(f[2] for f in flows)+.01*v*v
    assert abs(heat-cold-v*terminal)<1e-12
    tail = flows[1:]
    qtail = sum(f[1] for f in tail)
    # Synthetic channel-specific responsivities and bounded readout offset.
    signal = .62*tail[0][1]+.75*tail[1][1]
    heat_upper = (signal+1e-6)/.5
    cap = heat_upper/edge
    residual = terminal-1e-4-cap
    assert .0091 < edge*(1-305/580)
    assert heat_upper>=qtail and cap>=sum(max(0,f[0]) for f in tail)
    assert residual>0
    print(f"tail heat={qtail:.9g} signal={signal:.9g} upper={heat_upper:.9g} eV/s")
    print(f"tail electron cap={cap:.9g}/s; in-band lower={residual:.9g}/s")
    print(f"common-r ceiling={bound(edge,.0089,295,620):.9f}")
    print(f"hot={heat:.9g} cold={cold:.9g} work={v*terminal:.9g} eV/s")
    # Emitting branch and generating branch in one band; tune only rate scale.
    bad = tree(.06,0,1,2,3,.05,600)
    good = tree(.18,0,1,2,3,.05,600)
    scale = -good[1]/bad[1]
    assert bad[1]<0<good[1] and scale>0
    assert abs(scale*bad[1]+good[1])<1e-15 and good[0]>0
    print(f"outside sign condition: cutoff=.04 eV, v=.05 eV, emitting scale={scale:.8f}")
    print(f"net tail heat=0 (by construction); positive branch flux={good[0]:.9g}/s; "
          f"signed total={good[0]+scale*bad[0]:.9g}/s")


if __name__ == "__main__":
    main()
