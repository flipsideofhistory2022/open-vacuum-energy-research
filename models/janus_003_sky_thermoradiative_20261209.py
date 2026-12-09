import numpy as np
from scipy.optimize import minimize_scalar, brentq
h=6.62607015e-34;c=299792458.;k=1.380649e-23;e=1.602176634e-19
T=300.; benchmark=.35
# hemispheric photon spectral flux: 2*pi*(kT)^3/(h^3*c^2) x^2 dx
C=2*np.pi*(k*T)**3/(h**3*c**2)
def run(tau,r,N=1600,M=96):
    # ideal Eg at long wavelength edge of window, 13 um
    x0=h*c/(13e-6*k*T); x1=h*c/(8e-6*k*T)
    # exact integration split at window edge; midpoint rules
    xx=[];ww=[];win=[]
    for lo,hi,iswin in [(x0,x1,True),(x1,50.,False)]:
        dx=(hi-lo)/N;xx.extend(lo+(np.arange(N)+.5)*dx);ww.extend(np.full(N,dx));win.extend(np.full(N,iswin))
    x=np.array(xx); w=np.array(ww)*C*x*x; win=np.array(win); n=1/np.expm1(x)
    mu=(np.arange(M)+.5)/M; aw=2*mu/M
    # sky: isothermal atmosphere at T, 3 K space; ignore exponentially tiny space term above Eg
    tr=np.where(win[:,None],tau**(1/mu[None,:]),0.)
    sky=n[:,None]*(1-tr); neq=np.dot(w,n)
    def evaluate(v,kind,ledger=False):
        out=1/np.expm1(x+v); d=out[:,None]-sky
        if kind=='broad': flux=d
        elif kind=='window': flux=np.where(win[:,None],d,0.)
        else: flux=np.maximum(d,0.)
        delta=flux@aw; Jrad=w@delta
        # reverse nonradiative generation, phenomenological ideality 1; unchanged by filter
        Jnr=r*neq*(-np.expm1(-v)); P=k*T*v*(Jrad-Jnr)
        if ledger:
            Qrad=k*T*(w*x)@delta; Qhot=Qrad+P
            return P,Qrad,Qhot,Jrad,Jnr
        return P
    ans={}
    for kind in ['broad','window','ideal']:
        grid=np.linspace(0,4,41); scores=[evaluate(v,kind) for v in grid]; i=int(np.argmax(scores)); opt=minimize_scalar(lambda v:-evaluate(v,kind),bounds=(grid[max(i-1,0)],grid[min(i+1,len(grid)-1)]),method='bounded',options={'xatol':1e-10})
        v=opt.x; P,Qrad,Qhot,Jrad,Jnr=evaluate(v,kind,True)
        # zero bias feasible, including fully opaque sky
        if P<0: v=0.;P,Qrad,Qhot,Jrad,Jnr=evaluate(v,kind,True)
        ans[kind]=(P,v,Qrad,Qhot)
    assert ans['ideal'][0]+1e-8>=max(ans['window'][0],ans['broad'][0])
    return ans
if __name__=='__main__':
    for tau in [.2,.5,.8,.95]:
        for r in [0.,1.,9.,99.]:
            a=run(tau,r,400,48)
            print(f'tau={tau:.2f} r={r:5.1f} '+ ' '.join(f'{name}={vals[0]:.6f}' for name,vals in a.items()))
        for kind in ['broad','window','ideal']:
            f=lambda r:run(tau,r,400,48)[kind][0]-benchmark
            root=brentq(f,0,10000) if f(0)>0 else None
            print(f'  {kind} eta_required={1/(1+root):.6f}' if root is not None else f'  {kind} benchmark unattainable')
    a=run(.8,9,400,48); b=run(.8,9,800,96)
    for name in a:
        assert abs(a[name][0]-b[name][0])<.003
        P,v,Qrad,Qhot=b[name];assert Qrad>0 and Qhot>P>0
        print(f'check {name}: P={P:.7f} V={v*k*T/e:.7f} Qrad={Qrad:.7f} Qhot={Qhot:.7f} W/m2')
    a=run(0,0,100,16);assert max(z[0] for z in a.values())<1e-9
    print('quadrature convergence, matched-temperature null, ordering and energy-ledger sign checks passed')
