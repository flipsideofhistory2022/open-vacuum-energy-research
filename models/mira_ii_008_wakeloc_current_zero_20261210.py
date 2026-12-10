"""Independent replay of actual MIRA-II-008 JS analysis; Python not executed in original run."""
import hashlib,json,sqlite3,sys,math
from pathlib import Path
p=Path(sys.argv[1]).resolve()
b=p.read_bytes()
assert len(b)==61440
assert hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()=="c5fa85069e645c35763c95282509ab6146c4777d"
with sqlite3.connect(p.as_uri()+"?mode=ro",uri=True) as db:
    rows=db.execute("SELECT rowid,irradiance,v_solar,i_solar,v_bat,i_bat FROM data ORDER BY rowid").fetchall()
assert len(rows)==1000 and all(x[0]==i+1 and all(math.isfinite(v) for v in x[1:]) and x[4]>0 for i,x in enumerate(rows))
low=[x for x in rows if x[1]*117/1.1<10]
groups=[low,[x for x in low if -x[4]*x[5]>-2.5e-6]]
assert list(map(len,groups))==[396,368]
out=[]
for g in groups:
    V=sum(x[4] for x in g)/len(g)
    P=-sum(x[4]*x[5] for x in g)/len(g)
    b0=-P/V
    p0=-sum(x[4]*(x[5]-b0) for x in g)/len(g)
    assert abs(p0)<1e-18
    out.append(dict(n=len(g),meanV=V,meanP_nW=P*1e9,offset_to_zero_nA=b0*1e9,residual_nW=p0*1e9,offset_for_21nW_nA=21/V,common_offset_10nA_power_nW=V*10,minV=min(x[4] for x in g),maxV=max(x[4] for x in g)))
assert abs(out[0]["meanP_nW"]+532.9468710396911)<1e-8
assert abs(out[1]["meanP_nW"]-12.499622404373708)<1e-8
print(json.dumps(dict(bytes=len(b),rows=len(rows),stats=out),indent=2))
