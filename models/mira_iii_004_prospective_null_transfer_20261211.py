# Independent local replay of actual JS analysis; this Python wrapper not run in MIRA-III-004.
# python models/mira_iii_004_prospective_null_transfer_20261211.py /path/noise_long_term.ods
import sys, zipfile, xml.etree.ElementTree as ET, statistics as st, json, math, hashlib
from pathlib import Path
p=Path(sys.argv[1]); b=p.read_bytes()
assert hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()=="0811e30c042345853ef779d2bb6ecc9d2022e714"
ns={"table":"urn:oasis:names:tc:opendocument:xmlns:table:1.0","office":"urn:oasis:names:tc:opendocument:xmlns:office:1.0"}
def attr(k,n): return "{"+ns[k]+"}"+n
with zipfile.ZipFile(p) as z:
    root=ET.fromstring(z.read("content.xml"))
sheet=next(t for t in root.findall(".//table:table",ns) if t.get(attr("table","name"))=="Sheet2")
rows=[]
for row in sheet.findall("table:table-row",ns)[2:]:
    a=[]
    for c in row.findall("table:table-cell",ns):
        n=int(c.get(attr("table","number-columns-repeated"),"1"))
        v=c.get(attr("office","value"))
        a.extend([float(v) if v is not None else None]*min(n,5-len(a)))
        if len(a)==5:break
    assert len(a)==5 and all(v is not None and math.isfinite(v) for v in a)
    rows.append(a)
assert len(rows)==472
raw=[a[0]*1000 for a in rows]; mean=st.mean; sd=st.pstdev
train=raw[:225];test=raw[-225:]
out=dict(global_mean=mean(raw),population_sd=sd(raw),train=mean(train),test=mean(test),
 transfer=mean(test)-mean(train),global_centered=mean(test)-mean(raw),
 short_transfer=mean(test)-mean(raw[:22]),train_temperature=mean([a[3] for a in rows[:225]]),
 test_temperature=mean([a[3] for a in rows[-225:]]),nonoverlap=[])
for n in (1,5,15,45,75,225):
    m=[mean(raw[i:i+n]) for i in range(0,len(raw)-n+1,n)]
    out["nonoverlap"].append(dict(blocks=n,count=len(m),sd=sd(m),iidPrediction=sd(raw)/math.sqrt(n)))
print(json.dumps(out,indent=2))
