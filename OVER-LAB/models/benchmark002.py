"""MAXWELL-002: integrate Janus adversarial fixture and transient CTMC checks."""
import json, math, hashlib, pathlib, platform, time
from dataclasses import replace
from transport import rates, stationary, KB
from ctmc import Edge, generator, stationary_linear, evolve, ledger, audit


def edges(hot, load, asym):
    k=rates(300,hot,.12,load,asym)
    return k,[Edge(i,(i+1)%3,k[i][1],k[(i+1)%3][3],q,T,w) for i,(q,T,w) in enumerate([(-.06,300,0),(.12,hot,0),(load-.06,300,load)])]


def main():
    start=time.perf_counter(); E=[0,-.06,.06]; cases=[]; maxima=[0.]*4
    for label,hot,load in [('equilibrium',300,0),('engine',600,.03),('stall',600,.06),('reverse',600,.09)]:
        for asym in (.02,.2,2.):
            k,es=edges(hot,load,asym); audit(es,E,KB); q=generator(3,es)
            p=stationary_linear(q); ref,j=stationary(k)
            stat=max(abs(a-b) for a,b in zip(p,ref)); assert stat<1e-12
            maxima[0]=max(maxima[0],stat)
            for t in (.1,1.,10.,100.):
                p0=[.2,.5,.3]; p,z=evolve(q,p0,t,24); p2,z2=evolve(q,p0,t,48)
                err=max(abs(a-b) for a,b in zip(p+z,p2+z2)); assert err<1e-8
                assert abs(sum(p2)-1)<1e-10 and abs(sum(z2)-t)<1e-8 and min(p2)>=0
                d=ledger(es,E,p0,p2,z2,KB)
                assert abs(d['energy_residual_eV'])<1e-9 and d['physical_entropy_kB']>=-1e-9
                mismatch=abs(d['physical_entropy_kB']-d['rate_entropy_kB']); assert mismatch<1e-9
                maxima[1]=max(maxima[1],err); maxima[2]=max(maxima[2],abs(d['energy_residual_eV'])); maxima[3]=max(maxima[3],mismatch)
                cases.append(dict(case=label,asym=asym,t_s=t,stationary_current_per_s=j,**d))
    # Janus-II-004: cancelling log-rate errors at non-equilibrium stall.
    k,es=edges(600,.06,.2); q=generator(3,es); p0=stationary_linear(q)
    mutant=[replace(e,a=e.a*math.exp(d/2),b=e.b*math.exp(-d/2)) for e,d in zip(es,(.4,-.7,.3))]
    affinity=lambda es:sum(math.log(e.a/e.b) for e in es)
    assert abs(affinity(es)-affinity(mutant))<1e-12
    def rejection(es):
        try: audit(es,E,KB)
        except ValueError as e: return str(e)
        raise AssertionError('invalid fixture accepted')
    assert rejection(mutant)=='edge local detailed balance'
    missing_work=[*es[:2],replace(es[2],work=0.)]
    assert rejection(missing_work)=='edge first law'
    qm=generator(3,mutant); p,z=evolve(qm,p0,100.,48); d=ledger(mutant,E,p0,p,z,KB)
    assert abs(d['energy_residual_eV'])<1e-9 and d['physical_entropy_kB']<-.001 and d['rate_entropy_kB']>.001
    # Physical entropy is minus relative entropy to the unmutated stall stationary state.
    kl=sum(x*math.log(x/y) for x,y in zip(p,p0)); assert abs(d['physical_entropy_kB']+kl)<1e-9
    out=dict(experiment='MAXWELL-002',python=platform.python_version(),cases=cases,maxima=dict(stationary_probability_error=maxima[0],uniformization_24_48_error=maxima[1],energy_residual_eV=maxima[2],entropy_ledger_error_kB=maxima[3]),mutation=dict(delta_log_rates=[.4,-.7,.3],affinity_original=affinity(es),affinity_mutant=affinity(mutant),rejected=rejection(mutant),missing_work_rejected=rejection(missing_work),duration_s=100.,initial=p0,final=p,relative_entropy=kl,**d),source_sha256={n:hashlib.sha256(pathlib.Path(__file__).with_name(n).read_bytes()).hexdigest() for n in ('transport.py','ctmc.py','benchmark002.py')},elapsed_s=time.perf_counter()-start,status='PASS')
    print(json.dumps(out,indent=2))
if __name__=='__main__': main()
