"""MAXWELL-001: bounded deterministic and multi-seed stochastic checks."""
import json, math, statistics, sys, time, hashlib, platform, pathlib
from transport import rates,stationary,trajectory,ledger,KB

def main():
    started=time.perf_counter(); cases=[]; gap=.12; cold=300
    for label,hot,load,asym in [('equilibrium',300,0,0.2),('engine',600,.03,0.2),('stall',600,.06,0.2),('reverse',600,.09,0.2)]:
        k=rates(cold,hot,gap,load,asym); p,j=stationary(k)
        affinity=(gap-load)/(KB*cold)-gap/(KB*hot)
        assert abs(math.log(math.prod(row[1] for row in k)/math.prod(row[3] for row in k))-affinity)<1e-12
        assert j*affinity>=-1e-14
        if label in ('equilibrium','stall'): assert abs(j)<1e-12
        else: assert (j>0)==(label=='engine')
        if label=='equilibrium':
            boltz=[math.exp(-e/(KB*cold)) for e in (0,-gap/2,gap/2)]
            assert max(abs(x-y/sum(boltz)) for x,y in zip(p,boltz))<1e-12
        qh=gap*j; qc=(load-gap)*j; power=load*j; entropy=-qh/hot-qc/cold
        assert abs(qh+qc-power)<1e-12 and entropy>=-1e-14
        runs=[]
        for duration in (20000,80000):
            js=[]; total_events=0
            for seed in range(4100,4120):
                counts,start,end,events=trajectory(k,p,duration,seed)
                ledger(counts,start,end,gap,load,cold,hot)
                js.append(counts[2]/duration); total_events+=events
            mean=statistics.mean(js); se=statistics.stdev(js)/math.sqrt(len(js))
            assert se>0 and abs(mean-j)<4*se
            runs.append(dict(seconds_per_seed=duration,mean=mean,se=se,ci95=[mean-2.093*se,mean+2.093*se],events=total_events))
        cases.append(dict(case=label,hot_K=hot,load_eV=load,asymmetry=asym,stationary_current_per_s=j,power_eV_per_s=power,entropy_eV_per_K_s=entropy,runs=runs))
    out=dict(experiment='MAXWELL-001',python=platform.python_version(),seeds=list(range(4100,4120)),source_sha256={n:hashlib.sha256(pathlib.Path(__file__).with_name(n).read_bytes()).hexdigest() for n in ('transport.py','benchmark.py')},cases=cases,elapsed_s=time.perf_counter()-started,status='PASS')
    print(json.dumps(out,indent=2))
if __name__=='__main__': main()
