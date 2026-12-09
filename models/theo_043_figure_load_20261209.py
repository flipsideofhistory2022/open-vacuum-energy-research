"""Figure 4a, 33 nm. Optional PDF verification requires PyMuPDF."""
from hashlib import sha256
from math import isclose
from pathlib import Path
import sys

STEM = "theo_043_figure_load_20261209"
PDF_HASH = "97d574d4e58de59f3378b50106a99d48cb2728db906db7c72e012d522afd0b90"


def extract(path):
    import fitz
    assert sha256(path.read_bytes()).hexdigest() == PDF_HASH
    with fitz.open(path) as doc:
        draws = doc[5].get_drawings()
    # Major ticks at -150, +150 microvolt and 0, 100 nA.
    x0 = draws[110]["rect"].x0
    y0 = draws[123]["rect"].y0
    sx = 300 / (draws[113]["rect"].x0 - draws[107]["rect"].x0)
    sy = 100 / (y0 - draws[127]["rect"].y0)
    points = []
    for path in draws[173:180]:
        assert path["fill"] == (0, 0, 1)
        rect = path["rect"]
        u = (x0 - (rect.x0 + rect.x1) / 2) * sx
        current = (y0 - (rect.y0 + rect.y1) / 2) * sy
        points.append((round(u, 2), round(current, 2)))
    return points


def bounds(points, r_lo, r_hi, du, di):
    # u in microvolts, i in nA, r in kilohms; u*i/1000 in pW.
    lower = max(min(max(0, u-du)**2/r_hi, r_lo*max(0, i-di)**2)
                for u, i in points)
    upper = min(max((u+du)**2/r_lo, r_hi*(i+di)**2) for u, i in points)
    return lower/1000, upper/1000


MARKERS = [(70.12, 0.77), (60.12, 16.16), (50.11, 27.92), (40.11, 36.79), (30.1, 42.31), (20.09, 58.42), (10.09, 69.37)]


if __name__ == "__main__":
    if len(sys.argv) == 2:
        assert extract(Path(sys.argv[1])) == MARKERS
    print("Published marker centers (minus V in microvolts, I in nA):", MARKERS)
    for r in (0.680, 2.200):
        for du, di, tol in [(0, 0, 0), (1, 1, 0.01), (2, 3, 0.01)]:
            lo, hi = bounds(MARKERS, r*(1-tol), r*(1+tol), du, di)
            print(f"{r:.3f} kOhm du={du} uV di={di} nA tol={tol:.2f}: {lo:.6f} .. {hi:.6f} pW")
            assert 0 < lo <= hi
    # Independent analytic load lines through synthetic linear sources.
    for emf in (45, 95):
        for internal in (0.35, 1.2, 4.1):
            points = [(emf*j/8, emf*(1-j/8)/internal) for j in range(9)]
            for r in (0.68, 2.2):
                i = emf/(r+internal)
                p = r*i*i/1000
                lo, hi = bounds(points, r, r, 0, 0)
                assert lo-1e-12 <= p <= hi+1e-12
                assert isclose(emf*i/1000, p+internal*i*i/1000)
    print("PASS analytic circuit and energy checks")
