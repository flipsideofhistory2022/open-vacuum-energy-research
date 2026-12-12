# Independent replay proposal; not executed in III015.
# python this.py /path/to/W50_Spratech
import csv,sys,math,json,hashlib
from collections import defaultdict,Counter
from pathlib import Path
root=Path(sys.argv[1])
raw=(root/'w50_data_220324.csv').read_bytes()
r=csv.reader(raw.decode('utf-8-sig').splitlines())
h=next(r)
keys=['P_gen_RM (W)','P_gen_RAW (W)','P_el (W)','P_NC(W)','P_RV (W)','P_OV (W)','P_snek1 (W)','P_ZNC (W)','Q1 (kW)','Q2 (kW)','Q2_RM (kW)']
idx=[h.index(k) for k in keys]
def sec(t):
    h,m,s=map(int,t.split(':'));return h*3600+m*60+s
ranges=[(410,'10:48:00','11:26:00'),(500,'13:37:00','14:07:00'),(570,'14:36:00','14:55:00')]
g=defaultdict(list); times=[]
for row in r:
    assert len(row)==len(h)
    t=sec(row[h.index('cas')]);times.append(t)
    rpm=float(row[h.index('n_gen (rpm)')])
    for p,a,b in ranges:
        if sec(a)<=t<=sec(b) and 3000<=rpm<=8000:
            v=[float(row[i]) for i in idx];assert all(map(math.isfinite,v));g[p,rpm].append(v)
with (root/'evaluated_data_2202324.csv').open() as f:
    e={(float(x['pressure']),float(x['n_shaft'])):float(x['P_shaft']) for x in csv.DictReader(f)}
out=[]
for (p,rpm),v in sorted(g.items()):
    m=[sum(x)/len(x) for x in zip(*v)]
    aux=sum(m[3:8]);shaft=e[p,rpm];assert math.isclose(m[0]/.2,shaft,abs_tol=1e-8)
    out.append([p,rpm,len(v),m[0],aux,m[0]+aux,m[2],shaft])
assert len(times)==26369 and len(h)==55 and len(out)==18 and sum(x[2] for x in out)==3794
assert all(x[5]<0 for x in out)
print(json.dumps(dict(blob=hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\x00'+raw).hexdigest(),gap_histogram=dict(Counter(b-a for a,b in zip(times,times[1:]))),groups=out),indent=2))
