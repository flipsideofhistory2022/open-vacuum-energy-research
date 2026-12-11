# Proposed independent replay; not run in III014.
# python this.py /path/to/pinned/Experimental-data results/hermes_iii_009_tan_trace_summary_reconciliation_20261211.json
import sys,csv,json,math,statistics,hashlib
from pathlib import Path
root=Path(sys.argv[1])
targets=json.loads(Path(sys.argv[2]).read_text())['rows']
out=[]
for x in targets:
    raw=(root/x['file']).read_bytes()
    a=list(csv.reader(raw.decode().splitlines()))[1:]
    a=[list(map(float,r)) for r in a]
    assert len(a)>=20 and all(len(r)==5 and all(math.isfinite(v) for v in r) for r in a)
    c,h=[statistics.mean(r[i] for r in a[-20:]) for i in (1,3)]
    match=round(c,2)==x['expected_c'] and round(h,2)==x['expected_h']
    out.append(dict(file=x['file'],blob=hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\x00'+raw).hexdigest(),c=c,h=h,match=match,err2=(c-x['expected_c'])**2+(h-x['expected_h'])**2))
print(json.dumps(dict(rows=out,pair_matches=sum(r['match'] for r in out),rmse_K=math.sqrt(sum(r['err2'] for r in out)/(2*len(out)))),indent=2))
assert len(out)==8 and all(r['match'] for r in out)
