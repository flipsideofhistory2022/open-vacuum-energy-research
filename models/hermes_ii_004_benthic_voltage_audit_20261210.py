"""Independent stdlib replay of HERMES-II-004; not executed in original iteration.
git clone https://github.com/weasal/HBOI_BMFC_SUM22.git
git -C HBOI_BMFC_SUM22 cat-file blob 9d0750bd1c31a44bbc46336f24603c8ce12a6f79 > benthic.xlsx
python models/hermes_ii_004_benthic_voltage_audit_20261210.py benthic.xlsx
"""
import hashlib, json, sys, zipfile, xml.etree.ElementTree as ET
from pathlib import Path
p=Path(sys.argv[1]); b=p.read_bytes()
assert len(b)==23834 and hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()=="9d0750bd1c31a44bbc46336f24603c8ce12a6f79"
ns={"m":"http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
with zipfile.ZipFile(p) as z:
    ss=["".join(t.text or "" for t in s.findall(".//m:t",ns)) for s in ET.fromstring(z.read("xl/sharedStrings.xml")).findall("m:si",ns)]
    root=ET.fromstring(z.read("xl/worksheets/sheet1.xml"))
    rows=[]
    for r in root.findall(".//m:sheetData/m:row",ns):
        idx=int(r.attrib["r"])
        if idx<3: continue
        d={"row":idx}
        for c in r.findall("m:c",ns):
            v=c.find("m:v",ns)
            if v is None: continue
            key="".join(x for x in c.attrib["r"] if x.isalpha())
            d[key]=ss[int(v.text)] if c.attrib.get("t")=="s" else float(v.text)
        rows.append(d)
assert len(rows)==31 and all(b["B"]>a["B"] for a,b in zip(rows,rows[1:]))
g=[dict(start=a["row"],end=b["row"],hours=24*(b["B"]-a["B"]),dV1=b["C"]-a["C"],dV2=b["E"]-a["E"]) for a,b in zip(rows,rows[1:])]
def stats(col):
    v=[r[col] for r in rows]
    return dict(min=min(v),max=max(v),negative=sum(x<0 for x in v),first=v[0],last=v[-1])
result=dict(rows=len(rows),elapsedHours=24*(rows[-1]["B"]-rows[0]["B"]),voltage1=stats("C"),voltage2=stats("E"),longestGap=max(g,key=lambda x:x["hours"]),largestDrop2=min(g,key=lambda x:x["dV2"]),notes=[dict(row=r["row"],note=r["G"]) for r in rows if "G" in r],gapsOver12h=sum(x["hours"]>12 for x in g))
assert abs(result["elapsedHours"]-292)<1e-7
assert abs(result["longestGap"]["hours"]-103.35)<1e-7
assert abs(result["largestDrop2"]["dV2"]+584.9)<1e-7
assert result["gapsOver12h"]==7
print(json.dumps(result,indent=2))
