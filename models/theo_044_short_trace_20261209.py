"""Deterministic compatibility of the Figure 6a short-circuit markers."""
from hashlib import sha256
from pathlib import Path
import sys

PDF_HASH = "97d574d4e58de59f3378b50106a99d48cb2728db906db7c72e012d522afd0b90"


def extract(path):
    import fitz
    assert sha256(path.read_bytes()).hexdigest() == PDF_HASH
    with fitz.open(path) as doc:
        drawings = doc[7].get_drawings()
    x0 = drawings[63]["rect"].x0
    x4 = drawings[67]["rect"].x0
    y0 = drawings[75]["rect"].y0
    y25 = drawings[80]["rect"].y0
    points = []
    for marker in drawings[82:132]:
        rect = marker["rect"]
        assert marker["fill"] == (0, 0, 0) and abs(rect.width-rect.height) < 0.02
        x, y = (rect.x0+rect.x1)/2, (rect.y0+rect.y1)/2
        points.append((round(4*(x-x0)/(x4-x0), 5), round(25*(y0-y)/(y0-y25), 5)))
    return points


def radius(points, drift):
    # With b(t) = drift*t, the corrected readings must admit a decreasing fit.
    z = [i - drift*t for t, i in points]
    return max([0.0] + [(v-min(z[:j]))/2 for j, v in enumerate(z) if j])


def required_drift(points, error):
    return max([0.0] + [(v-u-2*error)/(t-s) for j, (t, v) in enumerate(points)
                         for s, u in points[:j]])


def fits(points, error, drift):
    # Independent feasibility construction: highest possible successive levels.
    ceiling = float("inf")
    for t, i in points:
        center = i-drift*t
        ceiling = min(ceiling, center+error)
        if ceiling < center-error-1e-10:
            return False
    return True


# Time in hours, current in nA; graphic centers, not instrument samples.
POINTS = [
    (0.08237, 20.56407), (0.16556, 20.56407), (0.24882, 21.11556),
    (0.33208, 21.11556), (0.41534, 20.56407), (0.4986, 20.56407),
    (0.58187, 20.28139), (0.66513, 20.56407), (0.74834, 20.28139),
    (0.8316, 20.28139), (0.91486, 20.56407), (0.99812, 20.56407),
    (1.08329, 20.28139), (1.16655, 20.28139), (1.24981, 20.01258),
    (1.33301, 20.28139), (1.41627, 20.28139), (1.49953, 20.56407),
    (1.5828, 20.56407), (1.66607, 20.56407), (1.74926, 20.01258),
    (1.83252, 20.56407), (1.91578, 20.01258), (1.99904, 20.56407),
    (2.0823, 20.56407), (2.16556, 21.11556), (2.24882, 21.11556),
    (2.33202, 21.39888), (2.41528, 21.39888), (2.49854, 21.11556),
    (2.58181, 21.39888), (2.66507, 21.39888), (2.74826, 21.56873),
    (2.83153, 21.61089), (2.91479, 21.78088), (2.99805, 21.39888),
    (3.08131, 21.39888), (3.16457, 21.39888), (3.24975, 21.11556),
    (3.33301, 21.11556), (3.41627, 20.83274), (3.49946, 21.11556),
    (3.58273, 21.11556), (3.666, 20.56407), (3.74926, 20.56407),
    (3.83252, 20.56407), (3.91571, 21.11556), (3.99897, 21.11556),
    (4.08223, 20.56407), (4.16549, 20.83274),
]


if __name__ == "__main__":
    if len(sys.argv) == 2:
        assert extract(Path(sys.argv[1])) == POINTS
    assert len(POINTS) == 50 and all(a[0]<b[0] for a,b in zip(POINTS,POINTS[1:]))
    currents = [i for t,i in POINTS]
    span = POINTS[-1][0]-POINTS[0][0]
    q_microc = 3.6*sum((b[0]-a[0])*(b[1]+a[1])/2 for a,b in zip(POINTS,POINTS[1:]))
    rise, start, end = max((v-u,s,t) for j,(t,v) in enumerate(POINTS) for s,u in POINTS[:j])
    print(f"50 marker centers; first={POINTS[0]}, last={POINTS[-1]} (hour,nA)")
    print(f"span {span:.5f} h; range {min(currents):.5f} to {max(currents):.5f} nA")
    print(f"largest later rise {rise:.5f} nA from {start:.5f} to {end:.5f} h (one maximizing pair)")
    print(f"minimum simultaneous half-widths, nA: nonincreasing={radius(POINTS,0):.5f}, constant={(max(currents)-min(currents))/2:.5f}")
    print(f"piecewise-linear charge across centers {q_microc:.4f} microcoulomb")
    for err in [0, .25, .5, .75, 1.0]:
        drift = required_drift(POINTS,err)
        assert fits(POINTS,err,drift) and radius(POINTS,drift) <= err+1e-10
        if drift:
            assert not fits(POINTS,err,drift-1e-5)
        print(f"error +/-{err:.2f} nA: minimum additive drift ceiling {drift:.5f} nA/h")
    for drift in [0,.1,.3,1,5]:
        err = radius(POINTS,drift)
        assert fits(POINTS,err,drift)
        if err:
            assert not fits(POINTS,err-1e-6,drift)
    assert radius([(0,10),(1,9),(2,7)],0) == 0
    assert radius([(0,10),(1,12)],0) == 1
    print("PASS necessary bounds and independent feasible-witness construction")
