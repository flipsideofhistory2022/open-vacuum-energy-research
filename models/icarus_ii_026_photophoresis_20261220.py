"""ICARUS-II-026. python compare.py sim.xlsx"""
import openpyxl,sys,json,hashlib
from pathlib import Path
raw=Path(sys.argv[1]).read_bytes()
assert hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()=='ca965d31c059e214e6ee28dbe66f38bccbef525f'
book=openpyxl.load_workbook(sys.argv[1],data_only=True)
def test(sheet,n,f,q,offset):
    a=list(book[sheet].values)
    assert [a[i][0] for i in (f,f+offset,q,q+offset)]==[0,.5,0,.5]
    results={}
    for j in range(1,n+1):
        assert a[f-1][j]==a[q-1][j]
        d=a[f-1][j].split('=')[1]
        F,G,Q,H=[a[i][j] for i in (f,f+offset,q,q+offset)]
        assert min(F,G,Q,H)>0 and (F/Q)/(F/Q)==1
        lift=G/F
        gain=(G/H)/(F/Q)
        cost=H*(F/G)/Q
        assert abs(gain*cost-1)<1e-10
        results[d]=dict(force=lift,heat=H/Q,force_per_heat=gain,
            matched_heat_cost=cost,half_capture_gain=gain/2,
            win=lift>1.01 and gain>1.01)
    return results
he=test("Force",11,2,31,5)
ar=test("Ar",10,2,13,1)
both=[d for d in ar if he[d]['win'] and ar[d]['win']]
print(json.dumps(dict(He=he,Ar=ar,both=both),indent=2))
