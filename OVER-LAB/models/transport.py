"""Reusable three-state transport CTMC, eV, K, s; standard library."""
import math, random
KB = 8.617333262145e-5

def rates(cold, hot, gap, load, asym):
    f = lambda x: 1/(1+math.exp(x/(KB*cold)))
    l, r = f(-gap/2), f(gap/2-load)
    n = 1/math.expm1(gap/(KB*hot))
    return ((1,l,2,asym*r),(2,n,0,1-l),(0,asym*(1-r),1,1+n))

def stationary(k):
    (_,a,_,cr),(_,b,_,ar),(_,c,_,br)=k
    w = (ar*c+ar*br+b*c,a*br+a*c+cr*br,cr*b+cr*ar+a*b)
    p = tuple(x/sum(w) for x in w)
    j = tuple(p[i]*k[i][1]-p[(i+1)%3]*k[(i+1)%3][3] for i in range(3))
    assert max(j)-min(j)<1e-12
    return p,j[2]

def trajectory(k,p,seconds,seed):
    rng=random.Random(seed)
    state=rng.choices(range(3),weights=p)[0]; start=state
    t=0.; counts=[0,0,0]; events=0
    while True:
        dest,forward,back,reverse=k[state]
        t+=rng.expovariate(forward+reverse)
        if t>seconds: break
        if rng.random()*(forward+reverse)<forward:
            counts[state]+=1; state=dest
        else:
            counts[back]-=1; state=back
        events+=1
    return counts,start,state,events

def ledger(counts,start,end,gap,load,cold,hot):
    l,h,r=counts; E=(0,-gap/2,gap/2)
    qh=gap*h; qc=-gap*l/2+(load-gap/2)*r; work=load*r
    du=E[end]-E[start]
    assert abs(qh+qc-work-du)<1e-9
    return qh,qc,work,-qh/hot-qc/cold
