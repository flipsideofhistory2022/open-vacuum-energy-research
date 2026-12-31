"""One bounded theoretical contract: stationary passive OU forcing, fixed mass-normalized source covariance."""
import json, platform, hashlib
from pathlib import Path
import numpy as np
import scipy
from scipy.linalg import solve_continuous_lyapunov, eigh
from scipy.integrate import quad_vec

checks = 0
worst = {}
def check(ok, label):
    global checks
    checks += 1
    if not bool(ok):
        raise AssertionError(label)
def close(a, b, label, tol=2e-9):
    a,b=np.asarray(a),np.asarray(b)
    err=float(np.max(np.abs(a-b)) / max(1.0, float(np.max(np.abs(a))),float(np.max(np.abs(b)))))
    worst[label]=max(worst.get(label,0.0),err)
    check(err <= tol, label)
def ceilings(V, Om, wmin, gam):
    kap=Om+wmin*wmin/Om
    optimal=np.sqrt(gam*(gam+kap))
    best=V/(np.sqrt(gam)+np.sqrt(gam+kap))**2
    upper=V/(kap+gam)
    return optimal,best,upper

def model(name, K, L, R, Om, gam, wmin, commuting=False):
    K,L,R=map(lambda x:np.asarray(x,dtype=float),(K,L,R))
    n=len(K); I=np.eye(n); z=np.zeros((n,n)); C=gam*I+L
    for H in (K,L,R):
        close(H,H.T,"input symmetry")
    check(np.min(np.linalg.eigvalsh(K)) >= wmin**2-1e-12, "stiffness floor")
    check(np.min(np.linalg.eigvalsh(L)) >= -1e-12,"passive load")
    check(np.min(np.linalg.eigvalsh(R)) >= -1e-12,"source covariance")
    A=np.block([[z,I,z],[-K,-C,I],[z,z,-Om*I]])
    Q=np.zeros_like(A); Q[2*n:,2*n:]=2*Om*R
    check(np.max(np.real(np.linalg.eigvals(A))) < 0,"stable augmented drift")
    S=solve_continuous_lyapunov(A,-Q); S=(S+S.T)/2
    close(A@S+S@A.T+Q,np.zeros_like(A),"Lyapunov")
    check(np.min(np.linalg.eigvalsh(S)) >= -1e-10,"covariance PSD")
    close(S[2*n:,2*n:],R,"OU variance")
    V= S[n:2*n,n:2*n]
    Xfa=S[:n,2*n:]; Vfa=S[n:2*n,2*n:]
    exact_Vfa=Om*np.linalg.solve(K+Om*C+Om*Om*I,R)
    close(Vfa,exact_Vfa,"cross moment")
    close(Vfa,Om*Xfa,"OU stationary kinematics")
    pin=float(np.trace(Vfa)); pl=float(np.trace(L@V)); pi=float(gam*np.trace(V))
    close(pin,pl+pi,"energy balance")
    check(min(pin,pl,pi)>=-1e-12,"nonnegative separate powers")
    lo,star,up=ceilings(float(np.trace(R)),Om,wmin,gam)
    check(pl<=pin+1e-12<=up+2e-12,"universal cap")
    # Independent positive-frequency quadrature of velocity covariance.
    def density(w):
        H=1j*w*np.linalg.solve(K-w*w*I+1j*w*C,I)
        return np.real(H@R@H.conj().T)*(2*Om/(Om*Om+w*w))/np.pi
    freqs=np.sqrt(np.linalg.eigvalsh(K))
    pts=sorted(set([0.0]+[float(f) for f in freqs]+[float(Om)]))
    vals=[]; errs=[]
    for tol in (1e-8,1e-11):
        cov=np.zeros((n,n)); e=0.
        for a,b in zip(pts,pts[1:]+[np.inf]):
            vi,ei=quad_vec(density,a,b,epsabs=tol,epsrel=tol,limit=250)
            cov+=vi;e+=ei
        vals.append(cov);errs.append(float(e))
    close(vals[0],vals[1],"quadrature refinement")
    close(vals[1],V,"spectral vs Lyapunov")
    if commuting:
        close(K@L,L@K,"modal commutation")
        # All chosen commuting fixtures have distinct stiffness or dimension 1.
        lam,U=eigh(K)
        Lm=U.T@L@U; Rm=U.T@R@U
        close(Lm,np.diag(np.diag(Lm)),"diagonal load")
        l=np.diag(Lm); p=np.diag(Rm)
        kap=Om+lam/Om
        expected=float(np.sum(p*l/((gam+l)*(kap+gam+l))))
        close(pl,expected,"exact modal formula")
        check(pl<=star+1e-12,"optimized single cap in modal class")
    return dict(case=name,n=n,omega_min=wmin,OU_rate=Om,gamma_i=gam,
      force_covariance_trace=float(np.trace(R)),K=K.tolist(),L=L.tolist(),R=R.tolist(),
      commuting=commuting,source_power=pin,intrinsic_loss=pi,useful_power=pl,
      optimized_single=star,universal_cap=up,optimal_single_load=float(lo),
      useful_over_single=pl/star if star else None,
      quadrature_error_estimates=errs)

def run():
    Om=1.0; gam=.1; wmin=1.; lo,star,up=ceilings(1,Om,wmin,gam)
    e=np.array([1.,0.]); r=np.outer(e,e); theta=.62
    U=np.array([[np.cos(theta),-np.sin(theta)],[np.sin(theta),np.cos(theta)]])
    K=U@np.diag([1.,4.])@U.T
    l2,_,_=ceilings(1,Om,2.,gam)
    L=U@np.diag([lo,l2])@U.T
    rows=[]
    rows.append(model("single optimized",[[1]],[[lo]],[[1]],Om,gam,wmin,True))
    close(rows[-1]["useful_power"],star,"single reaches bound")
    rows.append(model("two modes aligned",np.diag([1.,4.]),np.diag([lo,l2]),r,Om,gam,wmin,True))
    close(rows[-1]["useful_power"],star,"spectator mode adds no power")
    rows.append(model("coupled rotated modes",K,L,r,Om,gam,wmin,True))
    rows.append(model("same K noncommuting load",K,np.array([[.65,.25],[.25,.25]]),r,Om,gam,wmin))
    rows.append(model("noncommuting transformed basis",U.T@K@U,U.T@np.array([[.65,.25],[.25,.25]])@U,U.T@r@U,Om,gam,wmin))
    close(rows[-1]["useful_power"],rows[-2]["useful_power"],"basis invariance")
    rows.append(model("zero force",K,L,np.zeros((2,2)),Om,gam,wmin,True))
    close(rows[-1]["useful_power"],0,"zero source control")
    rows.append(model("zero load",K,np.zeros((2,2)),r,Om,gam,wmin,True))
    close(rows[-1]["useful_power"],0,"zero load control")
    rows.append(model("same fixed trace rank-two independent force",K,L,np.eye(2)/2,Om,gam,wmin,True))
    # Different cutoff control: same source covariance trace within each pair.
    for Om2 in (.35,3.):
        l1,s1,_=ceilings(1,Om2,1,gam);l2,_,_=ceilings(1,Om2,2,gam)
        rows.append(model("single cutoff "+str(Om2),[[1]],[[l1]],[[1]],Om2,gam,1,True))
        close(rows[-1]["useful_power"],s1,"single cutoff optimum")
        rows.append(model("coupled cutoff "+str(Om2),K,U@np.diag([l1,l2])@U.T,r,Om2,gam,1,True))
    # Source-anchored arithmetic illustration, not a calibrated array.
    f0=3532.7; w=2*np.pi*f0; stiffness=.43
    m=stiffness/w**2; Q=2.83e6; gi=w/Q; psd=2.07e-36
    V=psd*w/(2*m) # S(f0)=2*m*V/w when Omega=w.
    opt,pstar,pupper=ceilings(V,w,w,gi)
    relative_headroom=(1+np.sqrt(gi/(gi+2*w)))**2-1
    close(pupper/pstar-1,relative_headroom,"headroom identity")
    check(pstar<pupper<psd/(4*m),"conditional dimensional ceilings")
    return dict(runtime={"python":platform.python_version(),"numpy":np.__version__,"scipy":scipy.__version__,
       "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest()},
       assertions=checks,residuals=worst,fixtures=rows,
       illustration={"f_Hz":f0,"mode_mass_kg":float(m),"assumed_Q":Q,"gamma_i_per_s":float(gi),
       "conditional_PSD_N2_per_Hz":psd,"OU_rate_per_s":float(w),
       "fixed_mass_normalized_force_variance":float(V),"single_opt_W":float(pstar),
       "all_passive_upper_W":float(pupper),"max_possible_relative_gain":float(relative_headroom),
       "optimal_load_per_s":float(opt),"absolute_headroom_W":float(pupper-pstar)})

if __name__=="__main__":
    print(json.dumps(run(),indent=2,allow_nan=False))
