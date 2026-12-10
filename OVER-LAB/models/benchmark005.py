"""MAXWELL-005: two exchange-coupled qubits, local versus global GKSL."""
import math,json,hashlib,pathlib,platform,time
from quantum import add,scale,mul,dagger,trace,rhs,dissipator,distance

def zero(n=4): return [[0j]*n for _ in range(n)]
def diag(v): return [[x if i==j else 0. for j in range(len(v))] for i,x in enumerate(v)]
def f(w,t): return 1/(1+math.exp(w/t))
def flatten(a): return [x for row in a for x in row]
def unflatten(a): return [a[i:i+4] for i in range(0,16,4)]
def steady(h,cs):
    cols=[]
    for j in range(16):
        e=zero(); e[j//4][j%4]=1.
        cols.append(flatten(rhs(e,h,cs)))
    a=[list(row)+[0j] for row in zip(*cols)]
    a[-1]=[complex(i%5==0) for i in range(16)]+[1j*0+1]
    for k in range(16):
        m=max(range(k,16),key=lambda i:abs(a[i][k]))
        a[k],a[m]=a[m],a[k]; v=a[k][k]
        assert abs(v)>1e-14
        a[k]=[x/v for x in a[k]]
        for i in range(16):
            if i!=k:
                v=a[i][k]; a[i]=[x-v*y for x,y in zip(a[i],a[k])]
    return unflatten([row[-1] for row in a])
def pair(op,w,t,gamma):
    return [scale(op,math.sqrt(gamma*(1-f(w,t)))),scale(dagger(op),math.sqrt(gamma*f(w,t)))]
def heat(r,h,cs):
    d=zero()
    for c in cs:d=add(d,dissipator(r,c))
    return trace(mul(h,d)).real
def gibbs(e,t):
    w=[math.exp(-x/t) for x in e]; return diag([x/sum(w) for x in w])
def positive_x(r):
    # Both models conserve excitation-number sectors; no other coherence.
    assert max(abs(r[i][j]) for i in range(4) for j in range(4) if i!=j and {i,j}!={1,2})<1e-10
    assert distance(r,dagger(r))<1e-10
    a,b=r[1][1].real,r[2][2].real
    lo=(a+b-math.sqrt((a-b)**2+4*abs(r[1][2])**2))/2
    return min(lo,r[0][0].real,r[3][3].real)
def calculate(wa,wb,g,ta,tb,ga=.02,gb=.03):
    h=diag([0,wb,wa,wa+wb]); h[1][2]=h[2][1]=g
    sa=zero(); sa[0][2]=sa[1][3]=1.
    sb=zero(); sb[0][1]=sb[2][3]=1.
    delta=wa-wb; split=math.hypot(delta/2,g)
    theta=.5*math.atan2(2*g,delta); c=math.cos(theta); s=math.sin(theta)
    energies=[0,(wa+wb)/2-split,(wa+wb)/2+split,wa+wb]
    assert energies[1]>0 and energies[2]-energies[1]>10*max(ga,gb)
    u=[[1.,0.,0.,0.],[0.,c,s,0.],[0.,-s,c,0.],[0.,0.,0.,1.]]
    hd=diag(energies)
    assert distance(mul(mul(dagger(u),h),u),hd)<1e-12
    loc=[pair(sa,wa,ta,ga),pair(sb,wb,tb,gb)]
    glob=[]
    for op,t,gamma in ((sa,ta,ga),(sb,tb,gb)):
        op=mul(mul(dagger(u),op),u); cs=[]
        for w in energies[1:3]:
            a=zero()
            for i in range(4):
                for j in range(4):
                    if abs(energies[j]-energies[i]-w)<1e-12:a[i][j]=op[i][j]
            cs+=pair(a,w,t,gamma)
        glob.append(cs)
    rl=steady(h,loc[0]+loc[1]); rg=steady(hd,glob[0]+glob[1])
    jl=[heat(rl,h,cs) for cs in loc]; jg=[heat(rg,hd,cs) for cs in glob]
    for rho,ham,cs,j in ((rl,h,loc,jl),(rg,hd,glob,jg)):
        assert abs(trace(rho)-1)<1e-10 and positive_x(rho)>-1e-10
        assert distance(rhs(rho,ham,cs[0]+cs[1]),zero())<1e-10
        assert abs(sum(j))<1e-10
    # Independent closed population/coherence equations for local model.
    gamma=(ga+gb)/2; k=2*g*g*gamma/(gamma*gamma+delta*delta)
    i=k*(f(wa,ta)-f(wb,tb))/(1+k*(1/ga+1/gb))
    ref_l=(wa-ga*delta/(ga+gb))*i
    # Independent dressed-mode population formula for global model.
    ref_g=0.
    for w,x in zip(energies[1:3],(s*s,c*c)):
        a=ga*x; b=gb*(1-x)
        ref_g+=w*a*b/(a+b)*(f(w,ta)-f(w,tb))
    assert abs(jl[0]-ref_l)<1e-10 and abs(jg[0]-ref_g)<1e-10
    sl=-jl[0]/ta-jl[1]/tb; sg=-jg[0]/ta-jg[1]/tb
    assert sg>=-1e-10
    gibbs_error=None; local_gibbs_error=None
    if ta==tb:
        eq=gibbs(energies,ta)
        gibbs_error=distance(rg,eq)
        local_gibbs_error=distance(rl,mul(mul(u,eq),dagger(u)))
        assert gibbs_error<1e-10 and max(map(abs,jg))<1e-10
    return dict(wa=wa,wb=wb,g=g,ta=ta,tb=tb,ga=ga,gb=gb,local_heat_A=jl[0],local_heat_B=jl[1],global_heat_A=jg[0],global_heat_B=jg[1],local_entropy=sl,global_entropy=sg,local_reference_error=abs(jl[0]-ref_l),global_reference_error=abs(jg[0]-ref_g),local_energy_residual=abs(sum(jl)),global_energy_residual=abs(sum(jg)),global_gibbs_error=gibbs_error,local_gibbs_error=local_gibbs_error)
def main():
    start=time.perf_counter(); cases=[]
    for wa,wb in ((.8,1.2),(1.2,.8)):
        for g in (0.,.02,.08,.15):
            for ta,tb in ((1.,1.),(.9,1.),(1.,.9),(1.,.7)):
                cases.append(calculate(wa,wb,g,ta,tb))
    eq=next(x for x in cases if x['wa']==.8 and x['g']==.08 and x['ta']==x['tb']==1.)
    bad=next(x for x in cases if x['wa']==.8 and x['g']==.08 and x['ta']==.9 and x['tb']==1.)
    assert eq['local_heat_A']>1e-5 and abs(eq['global_heat_A'])<1e-10
    assert bad['local_entropy']<-1e-6 and bad['global_entropy']>1e-6
    assert all(max(abs(x['local_heat_A']),abs(x['global_heat_A']))<1e-10 for x in cases if x['g']==0.)
    out=dict(experiment='MAXWELL-005',python=platform.python_version(),units='hbar=kB=1; arbitrary energy scale',cases=cases,expected_reject_equal_T=eq,expected_reject_cold_to_hot=bad,max_reference_error=max(max(x['local_reference_error'],x['global_reference_error']) for x in cases),max_energy_residual=max(max(x['local_energy_residual'],x['global_energy_residual']) for x in cases),source_sha256={n:hashlib.sha256(pathlib.Path(__file__).with_name(n).read_bytes()).hexdigest() for n in ('quantum.py','benchmark005.py')},elapsed_s=time.perf_counter()-start,status='PASS')
    print(json.dumps(out,indent=2))
if __name__=='__main__': main()
