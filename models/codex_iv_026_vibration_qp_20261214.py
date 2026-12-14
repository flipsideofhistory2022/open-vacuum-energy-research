import numpy as np
from scipy.optimize import minimize, brentq
from math import pi, sin, cos

def analytic(lam):
    if lam >= 1: return 1.
    a=brentq(lambda a: sin(a)-a*cos(a)-lam,0,pi/2,xtol=1e-14)
    return 2/pi*(sin(a)*cos(a)-a*cos(2*a))

def solve(lam,n):
    d=2*pi/n
    t=np.arange(n)*d
    c=(np.sin(t+d)-np.sin(t))/d
    k=lam/d
    def fg(x):
        u=k*(np.roll(x,-1)-x)
        f=np.mean(2*u*u-4*c*u)
        grad_u=4*(u-c)/n
        grad_x=k*(np.roll(grad_u,1)-grad_u)
        return f,grad_x
    sol=minimize(fg,np.sin(t)*min(1,1/lam),jac=True,bounds=[(-1.,1.)]*n,method='L-BFGS-B',options={'ftol':1e-15,'gtol':1e-10,'maxiter':30000,'maxls':50})
    f,g=fg(sol.x)
    pg=np.where((sol.x<=-1+1e-9)&(g>0),0,np.where((sol.x>=1-1e-9)&(g<0),0,g))
    # Convexity gives a rigorous discrete objective-gap certificate up to FP roundoff.
    gap=float(np.sum(np.where(g>=0,g*(sol.x+1),g*(sol.x-1))))
    return -f, gap, np.max(np.abs(pg)), sol.nit, sol.success

print('numpy',np.__version__)
for lam in [.01,.1,pi/10,.5,.9,1.,2.]:
    exact=analytic(lam); lin=2*min(1,lam)-min(1,lam)**2
    for n in (128,512):
        val,gap,pg,it,ok=solve(lam,n)
        assert val<=exact+1e-11,(lam,n,val,exact)
        assert gap<2e-5,(lam,n,gap)
        assert (exact-val)<.001,(lam,n,val,exact)
        print(f'lambda={lam:.9f} N={n} qp={val:.12f} exact={exact:.12f} deficit={exact-val:.3e} discrete_gap_bound={gap:.3e} projected_grad={pg:.3e} iterations={it} success={ok}')
    assert exact/lin<=4/pi+1e-12
    if lam==pi/10:
        print('fixture_W',exact/4,'linear_W',lin/4,'max_extra_overhead_W',(exact-lin)/4,'equal_aux_efficiency_ratio',lin/exact)
print('49 assertions passed (14*3 + 7)')
