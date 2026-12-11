"""ARGUS-III-011: replay on independently obtained original workbook.
Requires openpyxl. Input: original finaldata.xlsx from pinned author commit.
No original dataset distributed. Python wrapper supplied, not run in this iteration;
actual independent ECMAScript extraction and calculations are archived in results.
"""
import sys, json, zipfile, statistics as s
from pathlib import Path
from openpyxl import load_workbook
p=Path(sys.argv[1])
with zipfile.ZipFile(p) as z:
    assert z.testzip() is None
    assert len(z.infolist())==13
assert p.stat().st_size==17100
w=load_workbook(p,data_only=True,read_only=True).active
def val(r,c): return float(w.cell(r,c).value)
rows=[]; mismatches=[]
for c in range(2,7):
    T=val(1,c); qc,qb=val(4,c),val(7,c)
    loads=[]
    for R,sc,sb,rc,rb in [(3,9,12,61,66),(7,16,19,71,76),(10,23,26,81,86)]:
        cv=[val(i,c) for i in range(rc,rc+3)]
        bv=[val(i,c) for i in range(rb,rb+3)]
        cm,bm=s.mean(cv),s.mean(bv)
        for arm,delta in [('core',val(sc,c)-cm),('background',val(sb,c)-bm)]:
            if abs(delta)>1e-9: mismatches.append(dict(T=T,R=R,arm=arm,delta_mV=delta))
        cp,bp=s.mean([x*x for x in cv])/R,s.mean([x*x for x in bv])/R
        loads.append(dict(R=R,core_uW=cp,background_uW=bp,summary_gain_pct=100*((val(sc,c)/val(sb,c))**2*qb/qc-1),repeat_gain_pct=100*(cp/bp*qb/qc-1)))
    temps=[val(i,c) for i in range(46,49)]
    pop=s.pvariance(temps); labeled=val(50,c)
    assert abs(pop-labeled)<1e-10
    assert max(loads,key=lambda x:x['core_uW'])['R']==7
    assert max(loads,key=lambda x:x['background_uW'])['R']==7
    rows.append(dict(T=T,loads=loads,coreTc_population_variance_K2=pop,coreTc_sample_sd_K=s.stdev(temps)))
assert len(mismatches)==1 and mismatches[0]['T']==45 and mismatches[0]['R']==3 and mismatches[0]['arm']=='core'
print(json.dumps(dict(rows=rows,mismatches=mismatches),indent=2))
