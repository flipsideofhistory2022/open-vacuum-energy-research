import numpy as np
from scipy.optimize import brentq
from numpy.polynomial.legendre import leggauss
k=1.380649e-23; e=1.602176634e-19; h=6.62607015e-34
Th=350.; Tc=300.; bias=.010; kEV=k/e

def band(lo,hi,n):
    x,w=leggauss(n); E=(hi+lo)/2+(hi-lo)*x/2; w=w*(hi-lo)/2*e/h
    a=1/(1+np.exp(E/(kEV*Th))); b=1/(1+np.exp((E-bias)/(kEV*Tc))); d=a-b
    return np.array([w@d,w@(a*(1-a)+b*(1-b)),w@(d*d),w@(E*d)*e])

def calc(n):
    L,M,H=[band(*p,n) for p in [(0.071,0.075),(0.095,0.105),(0.165,0.215)]]
    def stats(v,t):
        j,s,d2,q=v
        return np.array([t*j,t*s+t*(1-t)*d2,t*q])
    target=stats(M,.15); J,S,Q=target
    lo=max(0,(J-H[0])/L[0]); hi=min(1,J/L[0]);
    def residual(t):
        u=(J-t*L[0])/H[0]
        return (stats(L,t)+stats(H,u))[1]/S-1
    print('bracket',lo,hi,residual(lo),residual(hi))
    t=brentq(residual,lo,hi,xtol=1e-15); u=(J-t*L[0])/H[0]
    return target,stats(L,t)+stats(H,u),t,u

if __name__=='__main__':
    a,b,t,u=calc(64); af,bf,tf,uf=calc(128)
    print(f'Alternative transmissions: {t:.12f}, {u:.12f}')
    for name,v in [('A',a),('B',b)]:
        J,S,Q=v; P=bias*e*J; Qc=Q-P; sigma=Qc/Tc-Q/Th; lower=(P+2*k*Tc*J*np.arcsinh(J/S))/(1-Tc/Th)
        print(f'{name}: I={e*J*1e9:.12f} nA; ASD={np.sqrt(2*e*e*S)*1e15:.12f} fA/sqrtHz; F={S/J:.12f}; P={P*1e12:.12f} pW; Qh={Q*1e12:.12f} pW; Qc={Qc*1e12:.12f} pW; eta={100*P/Q:.12f}%; sigma={sigma:.12e} W/K; Qh_min={lower*1e12:.12f} pW')
        assert Q>P>0 and sigma>=0 and Q>=lower and S/J>1
    assert np.allclose(a[:2],b[:2],rtol=1e-12,atol=0)
    assert np.allclose(a,af,rtol=1e-12,atol=0) and np.allclose(b,bf,rtol=1e-12,atol=0)
    assert 0<=t<=1 and 0<=u<=1
    print(f'Heat ratio B/A={b[2]/a[2]:.12f}; PASS matching current/noise, quadrature and heat ledger.')
