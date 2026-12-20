"""python optics.py sim.xlsx. Inputs are the authors' DSMC tables."""
import openpyxl,sys,json,hashlib
from pathlib import Path
raw=Path(sys.argv[1]).read_bytes()
assert hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()=='ca965d31c059e214e6ee28dbe66f38bccbef525f'
book=openpyxl.load_workbook(sys.argv[1],data_only=True)
def run(sheet,n,f,q,count):
    data=list(book[sheet].values)
    rows=[]
    for j in range(1,n+1):
        assert data[f-1][j]==data[q-1][j]
        d=float(data[f-1][j].split('=')[1])
        for i in range(count):
            beta=data[f+i][0]
            assert beta==data[q+i][0]
            a=1-beta
            L=data[f+i][j]/data[f][j]
            H=data[q+i][j]/data[q][j]
            assert min(a,L,H)>0
            def gain(x,b):
                return a*L*(1+x)/(H+b*x)
            def parity(b):
                if a*L==b: return None
                x=(H-a*L)/(a*L-b)
                if x<0: return None
                assert abs(gain(x,b)-1)<1e-10
                return x
            for b in (a,1):
                assert abs(gain(1e16,b)-a*L/b)<1e-10
            if not i:
                assert L==gain(0,1)==gain(1,1)==1
                continue
            rows.append(dict(beta=beta,d=d,L=L,H=H,G0=gain(0,1),
                area=gain(1,a),fixed=gain(1,1),area_parity=parity(a),
                fixed_parity=parity(1)))
    return rows
he=run('Force',11,2,31,11)
ar=run('Ar',10,2,13,2)
for rows,ref in [(he,1.3781814558308565),(ar,1.38756649073159)]:
    row=next(r for r in rows if r['beta']==.5 and r['d']==100)
    assert abs(2*row['G0']-ref)<1e-10
def passes(r,k): return r['L']>1.01 and r[k]>1.01
stats={}
for k in ('G0','area','fixed'):
    stats[k]=dict(helium=sum(passes(r,k) for r in he),
        both=[r['d'] for r in ar if passes(r,k) and any(
        h['beta']==.5 and h['d']==r['d'] and passes(h,k) for h in he)])
print(json.dumps(dict(stats=stats,He=he,Ar=ar),indent=2))
