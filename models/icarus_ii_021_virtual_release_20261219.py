import json
import numpy as np
from scipy.integrate import solve_ivp

def near(a,b):
    assert abs(a-b)<1e-9, (a,b)

def receiver(M):
    # joint amplitudes indexed by photon number and matter state
    rho=M@M.conj().T
    a=np.diag(np.sqrt(np.arange(1,len(M))),1)
    mean=np.trace(rho@a)
    n=np.trace(rho@(a.T@a)).real
    c=np.trace(rho@(a@a))-mean**2
    passive=np.linalg.eigvalsh(M.conj().T@M)[0]
    gauss_min=np.sqrt((n-abs(mean)**2+0.5)**2-abs(c)**2)-0.5
    assert -1e-10<=passive<=gauss_min+1e-10<=n+2e-10
    return dict(mode=n,displacement=abs(mean)**2,gaussian=n-gauss_min,
                local=n-passive,passive=passive)

def cycle(N,duration,tol,rwa=False):
    n=np.arange(N)
    a=np.diag(np.sqrt(n[1:]),1)
    s=np.array([[0.,1.],[0.,0.]])
    H0=np.diag(np.repeat(n,2)+np.tile([0,1],N))
    V=np.kron(a,s.T)+np.kron(a.T,s)
    if not rwa:
        V+=np.kron(a,s)+np.kron(a.T,s.T)
    Eg,P=np.linalg.eigh(H0+0.5*V)
    psi=P[:,0].astype(complex)
    near(np.linalg.norm(psi.reshape(N,2)[::2,1]),0)
    near(np.linalg.norm(psi.reshape(N,2)[1::2,0]),0)
    if duration:
        def rhs(t,y):
            z=y[:-1]
            v=V@z
            return np.r_[-1j*(H0@z+0.5*(1-t/duration)*v),
                         -0.5*np.vdot(z,v).real/duration]
        sol=solve_ivp(rhs,(0,duration),np.r_[psi,0j],method="DOP853",
                      rtol=tol,atol=tol/100)
        assert sol.success
        psi=sol.y[:-1,-1]
        off=sol.y[-1,-1].real
    else:
        off=-0.5*np.vdot(psi,V@psi).real
    near(np.vdot(psi,psi),1)
    M=psi.reshape(N,2)
    d=receiver(M)
    matter=np.linalg.norm(M[:,1])**2
    paid=Eg[0]+off
    near(paid,d['mode']+matter)
    near(d['displacement'],0)
    near(d['passive'],matter)
    return dict(on=Eg[0],off=off,paid=paid,matter=matter,**d,
                local_net=d['local']-paid,gaussian_net=d['gaussian']-paid)

rows={}
for label,d,rwa in [('sudden',0,False),('linear',1,False),('rwa',1,True)]:
    lo=cycle(20,d,1e-10,rwa)
    hi=cycle(40,d,1e-12,rwa)
    for k in hi: near(lo[k],hi[k])
    hi['max_change']=max(abs(lo[k]-hi[k]) for k in lo)
    if rwa: near(hi['paid'],0)
    else:
        assert 0<hi['gaussian']<=hi['local']<hi['paid']
        z=np.zeros((40,2),complex)
        z[0,0]=np.exp(-hi['paid']/2)
        for i in range(1,40): z[i,0]=z[i-1,0]*np.sqrt(hi['paid']/i)
        hi['direct']=receiver(z)['displacement']
        near(hi['direct'],hi['paid'])
    rows[label]=hi
print(json.dumps(rows,indent=2))
