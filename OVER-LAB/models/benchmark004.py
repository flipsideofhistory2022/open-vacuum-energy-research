"""MAXWELL-004: thermal qubit GKSL, analytic reference and resource closure."""
import hashlib,json,math,pathlib,platform,time
from quantum import *

H=[[0.,0.],[0.,1.]]
def bath(temp,rate=.4,dephase=.13):
    p=0. if temp==0 else 1/(1+math.exp(1/temp))
    down=rate*(1-p); up=rate*p
    cs=[[[0.,math.sqrt(down)],[0.,0.]],[[0.,0.],[math.sqrt(up),0.]],
        [[math.sqrt(dephase/2),0.],[0.,-math.sqrt(dephase/2)]]]
    return p,down,up,cs

def main():
    start=time.perf_counter(); cases=[]; maxerr=0.; maxtrace=0.; minchoi=1.; maxconv=0.
    for temp in (0.,.3,.7,2.):
        p,d,u,cs=bath(temp); g=[[1-p,0.],[0.,p]]
        assert distance(rhs(g,H,cs),[[0.,0.],[0.,0.]])<1e-13
        if temp: assert abs(math.log(u/d)+1/temp)<1e-13
        else: assert u==0 and energy(g,H)==0
        for r in (g,[[0.,0.],[0.,1.]],[[.5,.5],[.5,.5]],[[.7,.1+.2j],[.1-.2j,.3]]):
            for t in (.1,1.,5.):
                a=rk4(r,H,cs,t,math.ceil(t/.025)); b=rk4(r,H,cs,t,math.ceil(t/.0125))
                ref=qubit_exact(r,t,d,u,.13)
                err=distance(b,ref); conv=distance(a,b)
                assert err<2e-8 and conv<4e-7 and eig2(b)[0]>=-1e-10
                assert abs(trace(b)-1)<1e-12 and distance(b,dagger(b))<1e-12
                choi=choi_min_eigenvalue(t,d,u,.13); assert choi>=-1e-13
                q=energy(b,H)-energy(r,H); sigma=None
                if temp:
                    sigma=entropy(b)-entropy(r)-q/temp
                    assert sigma>=-1e-9
                maxerr=max(maxerr,err); maxconv=max(maxconv,conv); maxtrace=max(maxtrace,abs(trace(b)-1)); minchoi=min(minchoi,choi)
                cases.append(dict(temp_kBT_over_gap=temp,t=t,initial_excited=r[1][1].real,initial_coherence=abs(r[0][1]),final_excited=b[1][1].real,final_coherence=abs(b[0][1]),heat_into_system_over_gap=q,entropy_production_over_kB=sigma,exact_error=err,refinement_difference=conv,choi_min=choi))
    # Resource accounting: ideal externally powered rotation, finite thermal stroke,
    # ideal maximum unitary work extraction, asymptotic passive thermal reset.
    cycles=[]
    for temp in (.3,.7,2.):
        p,d,u,cs=bath(temp); g=[[1-p,0.],[0.,p]]
        for theta in (math.pi/4,math.pi/2,math.pi):
            r=rotate(g,rotation_y(theta)); win=energy(r,H)-p
            assert abs(win-(1-2*p)*math.sin(theta/2)**2)<1e-13
            for t in (.1,1.,5.):
                a=qubit_exact(r,t,d,u,.13)
                q1=energy(a,H)-energy(r,H); wout=ergotropy(a)
                passive=eig2(a)[0]; qreset=p-passive
                assert abs(win+q1-wout+qreset)<1e-12
                sigma=-(q1+qreset)/temp
                assert wout>=-1e-12 and wout<=win+1e-12 and sigma>=-1e-12
                cycles.append(dict(temp_kBT_over_gap=temp,theta_rad=theta,thermal_time=t,drive_work_over_gap=win,recovered_work_over_gap=wout,thermal_heat_over_gap=q1,reset_heat_over_gap=qreset,net_work_out_over_gap=wout-win,cycle_entropy_over_kB=sigma,recovery_fraction=wout/win))
    # Fault fixture: populations follow a valid vacuum bath, but coherence
    # damping is too weak. Positive rates alone cannot certify CP.
    bad=choi_min_eigenvalue(1.,.4,0.,-.1)
    good=choi_min_eigenvalue(1.,.4,0.,0.)
    assert bad<-.001 and good>=-1e-13
    # Same mutation maps |+> to an invalid density matrix; vacuum state itself
    # stays stationary, hence equilibrium population-only checks miss it.
    invalid=qubit_exact([[.5,.5],[.5,.5]],1.,.4,0.,-.1)
    # A near-ground coherent input exposes lack of positivity even when |+> does not.
    eps=.001; c=math.sqrt(eps*(1-eps))
    witness=qubit_exact([[1-eps,c],[c,eps]],1.,.4,0.,-.1)
    assert eig2(witness)[0]<0
    out=dict(experiment='MAXWELL-004',python=platform.python_version(),units='gap=1,hbar=1,kBT/gap; time=hbar/gap',cases=cases,cycles=cycles,max_exact_error=maxerr,max_refinement_difference=maxconv,max_trace_error=maxtrace,min_valid_choi_eigenvalue=minchoi,fault=dict(bad_choi_min=bad,valid_choi_min=good,witness_min_density_eigenvalue=eig2(witness)[0],plus_state_min_eigenvalue=eig2(invalid)[0]),source_sha256={n:hashlib.sha256(pathlib.Path(__file__).with_name(n).read_bytes()).hexdigest() for n in ('quantum.py','benchmark004.py')},elapsed_s=time.perf_counter()-start,status='PASS')
    print(json.dumps(out,indent=2))
if __name__=='__main__':main()
