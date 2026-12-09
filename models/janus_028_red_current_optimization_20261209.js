// Factual samples and graphic read-offs from MNEMOSYNE-016.
function run(rows,ny){
const R0=[4.28,6.73],A=9.294,hours=696;
const points=rows.map(([day,pos,i1,v1,i2,v2],j)=>({day,I:[i1,i2],V:[v1,v2],gross:i1*v1+i2*v2,hyd:i1*v1+i2*v2-(1193.7-ny[j])*.4/(1193.7-852.5)*A}));
const integral=xs=>xs.slice(1).reduce((s,x,j)=>s+24*(points[j+1].day-points[j].day)*(x+xs[j])/2,0);
const H=integral(points.map(x=>x.hyd)),G=integral(points.map(x=>x.gross));
function calc(d,f=1,eta=1){const R=R0.map(x=>x*f);const vals=points.map(p=>{let v=p.I.map((i,k)=>Math.max(0,p.V[k]+R[k]*i-d));const power=v.reduce((s,e,k)=>s+e*e/(4*R[k]),0);return power-p.hyd/eta});return {d,f,eta,Wh:integral(vals),positive:vals.filter(x=>x>0).length}}
function root(f,eta){if(calc(0,f,eta).Wh<0)return null;let a=0,b=20;for(let i=0;i<70;i++){let m=(a+b)/2;if(calc(m,f,eta).Wh>0)a=m;else b=m}return (a+b)/2}
let out=[`G_Wh=${G}, H_Wh=${H}, hyd_mean_W=${H/hours}, n=${points.length}`];
for(const f of [.5,1,2])for(const eta of [1,.85,.7])out.push(JSON.stringify({f,eta,breakEven_d_V:root(f,eta),scenarios:[0,.5,1.5,2].map(d=>calc(d,f,eta))}));
let seed=2828;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<10000;i++){const R=.01+20*rng(),E=10*rng(),d=12*rng(),I=20*rng(),imax=Math.max(0,E-d)/(2*R),max=imax*(E-d-R*imax);if(I*(E-d-R*I)>max+1e-10||max<0)throw Error("maximum");const k=rng();if(Math.abs(max-(imax*k)*(E-d-R*imax*k)-R*(imax*(1-k))**2)>1e-9&&E>=d)throw Error("identity")}
out.push("10000 randomized affine maximization checks passed.");return out.join("\n")+"\n"}
console.log(run([[1,"A",0.866,2.09,0.519,2.902],[2,"A",0.866,1.568,0.518,2.456],[7,"B",0.807,2.067,0.64,2.239],[8,"A",0.793,2.171,0.583,2.611],[9,"B",0.759,2.051,0.594,2.234],[13,"B",0.759,2.294,0.594,2.696],[14,"B",0.759,2.31,0.594,2.833],[15,"B",0.759,2.306,0.594,2.533],[16,"A",0.746,2.389,0.537,3.073],[17,"A",0.746,2.48,0.537,3.277],[20,"B",0.759,2.395,0.594,3.055],[21,"A",0.746,2.502,0.537,3.263],[22,"A",0.747,2.542,0.537,3.295],[23,"B",0.759,2.431,0.593,2.86],[26,"A",0.746,2.392,0.537,3.02],[27,"B",0.713,2.338,0.407,2.978],[28,"A",0.747,2.01,0.39,2.951],[30,"B",0.759,2.395,0.594,2.979]],[1066,1173,1121,1092,1135,1121,1123,1149,1121,1105,1127,1136,1120,1139,1157,1105,1130,1146]).trimEnd());
