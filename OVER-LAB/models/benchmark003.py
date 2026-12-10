"""MAXWELL-003: exact channel coarse-graining and marked paths."""
import hashlib,json,math,pathlib,platform,random,statistics,time
from ctmc import Edge,audit,evolve,generator,ledger,stationary_linear
from transport import rates,KB

G=.12
E=[0,-.06,.06]
def occupation(t): return 1/math.expm1(G/(KB*t))
def models(load,lo=300.,hi=900.):
    k=rates(300.,600.,G,load,.2)
    e=[Edge(i,(i+1)%3,k[i][1],k[(i+1)%3][3],q,t,w) for i,(q,t,w) in enumerate([(-.06,300.,0.),(G,600.,0.),(load-.06,300.,load)])]
    alpha=(occupation(600.)-occupation(lo))/(occupation(hi)-occupation(lo))
    assert 0<alpha<1
    hot=Edge(1,2,alpha*occupation(hi),alpha*(1+occupation(hi)),G,hi,0.)
    cold=Edge(1,2,(1-alpha)*occupation(lo),(1-alpha)*(1+occupation(lo)),G,lo,0.)
    return e,[e[0],hot,cold,e[2]],alpha

def kl(p,q): return sum(a*math.log(a/b) for a,b in zip(p,q))
def marked_path(q,channels,p,duration,seed):
    """Sample unmarked state law once; conditionally draw reservoir tags separately."""
    rng=random.Random(seed); tags=random.Random(seed+1000000)
    state=rng.choices(range(3),weights=p)[0]; initial=state
    t=0.; net=[0]*len(channels); coarse=[0]*3; events=0
    while True:
        total=-q[state][state]
        t+=rng.expovariate(total)
        if t>duration: break
        u=rng.random()*total
        dest=-1
        for j,rate in enumerate(q[state]):
            if j==state: continue
            dest=j
            if u<rate: break
            u-=rate
        choices=[(i,1,e.a) if e.i==state else (i,-1,e.b)
                 for i,e in enumerate(channels)
                 if (e.i==state and e.j==dest) or (e.j==state and e.i==dest)]
        i,sign,_=tags.choices(choices,weights=[c[2] for c in choices])[0]
        net[i]+=sign
        if dest==(state+1)%3: coarse[state]+=1
        else: coarse[dest]-=1
        state=dest; events+=1
    assert coarse==[net[0],net[1]+net[2],net[3]]
    heat=sum(n*e.heat for n,e in zip(net,channels)); work=sum(n*e.work for n,e in zip(net,channels))
    assert abs(heat-work-(E[state]-E[initial]))<1e-9
    return net,events

def main():
    start=time.perf_counter(); cases=[]; stationary=[]; maxerr=0.
    for load in (0.,.03,.06,.09):
        c,m,alpha=models(load)
        audit(c,E,KB); audit(m,E,KB)
        qc,qm=generator(3,c),generator(3,m)
        assert max(abs(a-b) for x,y in zip(qc,qm) for a,b in zip(x,y))<1e-14
        p=stationary_linear(qc); pm=stationary_linear(qm)
        assert max(abs(a-b) for a,b in zip(p,pm))<1e-12
        dc=ledger(c,E,p,p,p,KB); dm=ledger(m,E,p,p,p,KB)
        qh=G*dm['net_edges'][1]; ql=G*dm['net_edges'][2]
        # Efficiency is undefined outside resolved positive-power engine operation.
        engine=dm['work_eV']>1e-12 and qh>1e-12 and G*dc['net_edges'][1]>1e-12
        stationary.append(dict(load_eV=load,hot_heat_eV_s=qh,cold_parallel_heat_eV_s=ql,work_eV_s=dm['work_eV'],coarse_entropy_kB_s=dc['physical_entropy_kB'],marked_entropy_kB_s=dm['physical_entropy_kB'],efficiency_hot=dm['work_eV']/qh if engine else None,efficiency_coarse=dc['work_eV']/(G*dc['net_edges'][1]) if engine else None))
        u=[m[1].a/c[1].a,m[2].a/c[1].a]; d=[m[1].b/c[1].b,m[2].b/c[1].b]
        for initial in (p,[.2,.5,.3],[.8,.1,.1]):
            for t in (.1,1.,10.,100.):
                pc,zc=evolve(qc,initial,t); pp,zp=evolve(qm,initial,t)
                assert max(abs(a-b) for a,b in zip(pc+zc,pp+zp))<1e-9
                a=ledger(c,E,initial,pc,zc,KB); b=ledger(m,E,initial,pp,zp,KB)
                hidden=b['physical_entropy_kB']-a['physical_entropy_kB']
                formula=zc[1]*c[1].a*kl(u,d)+zc[2]*c[1].b*kl(d,u)
                err=abs(hidden-formula); maxerr=max(maxerr,err)
                assert err<1e-9 and hidden>=-1e-9
                assert abs(a['energy_residual_eV'])<1e-9 and abs(b['energy_residual_eV'])<1e-9
                assert min(a['physical_entropy_kB'],b['physical_entropy_kB'])>=-1e-9
                cases.append(dict(load_eV=load,initial=initial,duration_s=t,hidden_entropy_kB=hidden,kl_formula_kB=formula,coarse_entropy_kB=a['physical_entropy_kB'],marked_entropy_kB=b['physical_entropy_kB']))
    c,m,alpha=models(.06); q=generator(3,c); p=stationary_linear(q)
    ref=stationary[2]; assert abs(ref['work_eV_s'])<1e-12 and ref['hot_heat_eV_s']>0
    runs=[]
    for duration in (20000,80000):
        values=[]; event_count=0
        for seed in range(5100,5116):
            net,n=marked_path(q,m,p,duration,seed); event_count+=n
            values.append([net[3]/duration,G*net[1]/duration,G*net[2]/duration])
        means=[statistics.mean(x) for x in zip(*values)]
        se=[statistics.stdev(x)/math.sqrt(len(values)) for x in zip(*values)]
        targets=[0.,ref['hot_heat_eV_s'],ref['cold_parallel_heat_eV_s']]
        assert all(s>0 and abs(x-y)<4*s for x,y,s in zip(means,targets,se))
        runs.append(dict(duration_s=duration,seeds=list(range(5100,5116)),means=means,standard_errors=se,targets=targets,events=event_count,observables=['electron_current_per_s','hot_heat_eV_s','parallel_cold_heat_eV_s']))
    out=dict(experiment='MAXWELL-003',python=platform.python_version(),alpha=alpha,stationary=stationary,transient_cases=cases,max_hidden_entropy_identity_error_kB=maxerr,marked_runs=runs,source_sha256={n:hashlib.sha256(pathlib.Path(__file__).with_name(n).read_bytes()).hexdigest() for n in ('transport.py','ctmc.py','benchmark003.py')},elapsed_s=time.perf_counter()-start,status='PASS')
    print(json.dumps(out,indent=2))
if __name__=='__main__': main()
