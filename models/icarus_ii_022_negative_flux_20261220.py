"""ICARUS-II-022. Dimensionless energy in hbar/T."""
import json
import numpy as np
import sympy as sp
from scipy.optimize import brentq, minimize_scalar
from scipy.special import roots_legendre

z = sp.Symbol('z')
b = z*sp.exp(1-1/(1-z**2))
D = sp.lambdify(z, [sp.diff(b,z,i) for i in range(4)], 'numpy')

def mapping(x,a,r):
    t = np.asarray(x)/r
    mask = np.abs(t)<1
    d,e,f,g = np.where(mask, D(np.where(mask,t,0.)), 0.)
    v = 1+a*e
    assert np.min(v)>0
    l = a*f/r/v
    flux = (1.5*l*l-a*g/r**2/v)/(24*np.pi)
    return x+a*r*d,v,l,flux

def source(x):
    return mapping(x,-.6,1.)

grid = np.linspace(0,.99,10001)
j = np.flatnonzero(source(grid)[3]>=0)[0]
w = brentq(lambda t:source(t)[3],grid[j-1],grid[j],xtol=1e-15)

def run(n):
    t,weights = roots_legendre(n)
    x = w*t
    y = w+(1-w)*(t+1)/2
    inner = lambda f: w*(weights@f)
    outer = lambda f: (1-w)*(weights@f) # both sides
    _,_,l,F = source(x)
    _,_,ly,Fy = source(y)
    assert max(F)<0
    k = 48*np.pi
    tail = outer(ly**2)/k
    E = tail+inner(l*l)/k
    assert abs(inner(F)+outer(Fy)-E)<1e-9
    def final(a):
        v,s,m,G = mapping(x,a,w)
        assert max(abs(v))<w
        _,_,lv,Fv = source(v)
        assert max(Fv)<0
        direct = inner(s*s*Fv+G)+outer(Fy)
        square = tail+inner((m+s*lv)**2)/k
        assert abs(square-direct)<1e-9
        return square
    opt = minimize_scalar(final,bounds=(-.4,.4),method='bounded',
                          options={'xatol':1e-13})
    assert opt.success and abs(final(0)-E)<1e-9
    a = opt.x
    R = final(a)
    _,_,m,G = mapping(x,a,w)
    vac = inner(G)
    assert abs(vac-inner(m*m)/k)<1e-9 and vac>0
    # Jensen + integration by parts + Cauchy-Schwarz
    edge,slope,_,_ = source(w)
    floor = tail+6*np.log(slope*w/edge)**2/(w*k)
    assert R>=floor>0
    return dict(window_cap=1-floor/E,jensen_floor=floor,width_half=w,source=E,window_in=inner(F),a=a,
                window_out=inner(F)-E+R,vacuum_cost=vac,
                recovered=E-R,fraction=(E-R)/E,residual=R,
                residual_floor=tail,cycle_net_dump=-R)

low, high = run(256), run(512)
delta = max(abs(high[i]-low[i]) for i in high if i!='a')
assert delta<1e-9
print(json.dumps(dict(coarse=low,fine=high,max_energy_or_fraction_delta=delta),indent=2))
