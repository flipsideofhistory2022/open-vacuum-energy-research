import math
import numpy as np
from scipy.integrate import solve_ivp, quad
# Dimensionless oscillator: H=(p^2+q^2)/2 - f(t)q, f=A exp(-t^2/(2s^2)).
# Work from drive = -q df/dt. Heat to damping bath = gamma p^2.
def run(s,g,A=1):
    end=max(12*s,40 if g==0 else min(2000,40/g)); start=-12*s
    def f(t): return A*math.exp(-0.5*(t/s)**2)
    def rhs(t,y):
        q,p=y[:2]; ft=f(t); w=q*ft*t/s**2
        return [p,ft-q-g*p,w,g*p*p,max(w,0),max(-w,0)]
    sol=solve_ivp(rhs,(start,end),np.zeros(6),rtol=2e-10,atol=2e-12,max_step=min(.1,s/15),dense_output=True)
    assert sol.success
    q,p,W,Q,Win,Wout=sol.y[:,-1]; E=(q*q+p*p)/2-f(end)*q
    assert abs(W-E-Q)<2e-8*max(1,abs(W))
    assert abs(W-Win+Wout)<2e-8*max(1,abs(W))
    assert W>=-1e-9 and Q>=0
    if g==0:
        exact=math.pi*A*A*s*s*math.exp(-s*s)
        assert abs(W-exact)<2e-8*max(1,exact)
    return W,Q,E,Win,Wout
for s in [.25,.5,1,2,3,5]:
    for g in [0,.05,.5]:
        W,Q,E,Win,Wout=run(s,g)
        print(f's={s:4.2f} gamma={g:4.2f} Wnet={W:.9g} Q={Q:.9g} E={E:.9g} Win={Win:.9g} Wback={Wout:.9g}')
# Independent analytic energy ledger for any finite multiharmonic pulse with endpoints zero:
# W = |int f exp(it) dt|^2 / 2. Random piecewise constant force pulses.
rng=np.random.default_rng(408)
for i in range(10000):
    n=int(rng.integers(1,12)); t=np.r_[0,np.cumsum(rng.uniform(.01,5,n))]; f=rng.normal(size=n)
    z=np.sum(f*(np.exp(1j*t[1:])-np.exp(1j*t[:-1]))/1j)
    q=p=work=0.
    for j in range(n):
        work-=q*(f[j]-(f[j-1] if j else 0))
        dt=t[j+1]-t[j]; q,p=f[j]+(q-f[j])*np.cos(dt)+p*np.sin(dt),-(q-f[j])*np.sin(dt)+p*np.cos(dt)
    work+=q*f[-1]
    assert abs(work-.5*(q*q+p*p))<1e-9*max(1,abs(work))
    assert abs(work-.5*abs(z)**2)<1e-9*max(1,abs(work))
print('18 ODE ledgers; 10000 exact random pulse work identities passed')
