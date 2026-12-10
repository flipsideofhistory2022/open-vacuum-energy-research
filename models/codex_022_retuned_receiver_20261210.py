"""Reproduce with Python 3 and its standard library. Rates normalized to h0."""
from math import pi, sqrt, tan

H, K, LB, LD = 1., .1, .1, .05
A, B = H + LB, K + LD
S, V = (A+B)/2, A*B/4


def direct(w, h):
    width = (h+K+LB)/2
    return h*K*w/(2*width*(width+w))


def optima(w):
    u = sqrt(V*(V+w*(w+S)))  # squared coherent coupling
    d = V+u
    pair = H*K*u*w*(w+S)/(2*S*d*(d+w*(w+S)))
    h = sqrt((K+LB)*(K+LB+2*w))
    return sqrt(u), h, pair


def difference(w):
    _, h, pair = optima(w)
    return pair-direct(w, h)


def ledger(w, g, h, pair, n=8192):
    # Midpoint integration after x=w*tan(theta). Real response is even.
    sums = [0.]*4
    for i in range(n):
        x = w*tan((i+.5)*pi/(2*n))
        if pair:
            bright = sqrt(h)*(B/2-1j*x)/((A/2-1j*x)*(B/2-1j*x)+g*g)
            dark = -1j*g*bright/(B/2-1j*x)
        else:
            bright = sqrt(h)/((h+LB+K)/2-1j*x)
            dark = 0j
        parts = (abs(1-sqrt(h)*bright)**2, LB*abs(bright)**2,
                 LD*abs(dark)**2, K*abs(dark if pair else bright)**2)
        assert abs(sum(parts)-1) < 2e-14
        for j, part in enumerate(parts):
            sums[j] += part*w/(2*n)
    return sums


print("w g_pair h_direct J_pair J_direct_opt ratio_fixed ratio_retuned")
for w in (.01,.05,.1,.25,.5,1,3,10):
    g, h, jp = optima(w)
    jd = direct(w,h)
    for is_pair, rate, target in ((True,H,jp),(False,h,jd)):
        parts = ledger(w,g,rate,is_pair)
        assert abs(parts[-1]-target)<1e-12 and abs(sum(parts)-w/2)<1e-12
        if w == .1:
            title = "pair" if is_pair else "direct"
            print(title, "reflected bright_loss dark_loss receiver",
                  *(f"{v:.9f}" for v in parts))
    print(*(f"{v:.9f}" for v in (w,g,h,jp,jd,jp/direct(w,H),jp/jd)))

previous = .001
for i in range(1, 601):
    current = 10**(-3+i/100)
    if difference(previous)*difference(current)<0:
        low, high = previous, current
        for _ in range(50):
            mid = (low+high)/2
            if difference(low)*difference(mid)<=0:
                high = mid
            else:
                low = mid
        print("bracketed retuned crossover w", f"{(low+high)/2:.9f}")
    previous = current
