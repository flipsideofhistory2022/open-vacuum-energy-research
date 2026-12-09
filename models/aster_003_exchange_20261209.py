import numpy as np
from scipy.linalg import expm
from scipy.optimize import minimize_scalar

# Units: hbar=J=1; gap=20 (RWA exchange model), gamma/J=g.
X=np.array([[0,1],[1,0]],complex); Z=np.diag([1.,-1.]); I=np.eye(2)
N=np.diag([1.,0.]); K=np.kron
sp=np.array([[0,1],[0,0]],complex); sm=sp.T
V=K(sp,sm)+K(sm,sp); H=20*(K(N,I)+K(I,N))+V
Zs=[K(Z,I),K(I,Z)]
ket=np.array([0,1,0,1],complex)/np.sqrt(2) # A in +x, B ground
rho0=np.outer(ket,ket.conj()); Ein=10.

def analytic(x,g,p):
    q=np.sqrt(complex(g*g-4))
    D=np.exp(-g*x)*(np.cosh(q*x)+g*(np.sinh(q*x)/q if abs(q)>1e-12 else x))
    z=-(1+D.real)/2
    c=(1-2*p)*np.exp(-g*x)*np.sin(x)
    return (1+z),np.hypot(z,c)+z

def liouv(g):
    def f(r): return -1j*(H@r-r@H)+g/2*sum(z@r@z-r for z in Zs)
    B=np.eye(16,dtype=complex)
    return np.column_stack([f(v.reshape(4,4)).ravel() for v in B])

maxerr=0.; count=0
for g in [0,.01,.1,.3,1,2,3]:
    L=liouv(g)
    for x in np.linspace(0,4,21):
        r=(expm(L*x)@rho0.ravel()).reshape(4,4)
        rb=np.trace(r.reshape(2,2,2,2),axis1=0,axis2=2)
        assert abs(np.trace(H@r).real-Ein)<1e-9
        assert abs(np.trace(V@r))<1e-9
        assert np.linalg.eigvalsh(r).min()>-1e-10
        for p in [0,.1,.25,.5]:
            rr=(1-p)*rb+p*Z@rb@Z
            energy=20*rr[0,0].real
            w=energy-20*np.linalg.eigvalsh(rr)[0]
            E,W=analytic(x,g,p)
            err=max(abs(E-energy/Ein),abs(W-w/Ein)); maxerr=max(maxerr,err)
            assert err<1e-9 and -1e-10<=W<=E+1e-10 and E<=1+1e-10
            count+=1
print('NumPy',np.__version__,'cases',count,'max error',f'{maxerr:.3e}')
print('gamma/J | stored at swap | work at swap | best first-window work/time | time | work at optimum')
for g in [0,.01,.1,.3,1,2,3]:
    E,W=analytic(np.pi/2,g,0)
    f=lambda x: analytic(x,g,0)[1]/x
    sol=minimize_scalar(lambda x:-f(x),bounds=(1e-6,np.pi/2),method='bounded')
    print(f'{g:4g} {E:.8f} {W:.8f} {f(sol.x):.8f} {sol.x:.8f} {analytic(sol.x,g,0)[1]:.8f}')
print('At ideal swap, p=.1,.25,.5:',*[round(analytic(np.pi/2,0,p)[1],8) for p in [.1,.25,.5]])
