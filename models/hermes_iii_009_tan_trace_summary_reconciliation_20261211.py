# Proposed independent replay, not executed in Python in III009.
# python this_file.py /path/to/pinned/Experimental-data
import sys,csv,math,json
from pathlib import Path
from openpyxl import load_workbook
p=Path(sys.argv[1])
s=load_workbook(p/'finaldata.xlsx',data_only=True,read_only=True)['Sheet1 (4)']
candidates=[]
for col in range(2,7):
    for arm,h,c in [('core',41,46),('background',51,56)]:
        for i in range(3):
            candidates.append(dict(label=s.cell(1,col).value,arm=arm,rep=i+1,c=s.cell(c+i,col).value,h=s.cell(h+i,col).value))
out=[]
for name in ['4001','4002','4003','4011','4012','4013','6001','6011']:
    with (p/(name+'.csv')).open() as f:
        rows=list(csv.reader(f))[1:]
    a=[(float(r[1]),float(r[3])) for r in rows]
    z=next(z for z in candidates if z['label']==int(name[:2])-10 and z['arm']==('background' if name[2]=='0' else 'core') and z['rep']==int(name[3]))
    def pair(x):
        return [sum(y[i] for y in x)/len(x) for i in range(2)]
    def err(x,z):
        return math.hypot(x[0]-z['c'],x[1]-z['h'])
    m,t=pair(a),pair(a[-10:])
    best=min(candidates,key=lambda q:err(m,q))
    out.append(dict(file=name,n=len(a),expected=z,best=best,full=m,tail=t,full_error=err(m,z),tail_error=err(t,z)))
print(json.dumps(dict(rows=out,full_RMSE=math.sqrt(sum(x['full_error']**2 for x in out)/16),tail_RMSE=math.sqrt(sum(x['tail_error']**2 for x in out)/16)),indent=2))