function run(){
const E=1.87,R=.29,I=41.3*.08,P=I*(E-R*I),Is=[42.5*.04,46.8*.04],Es=[2.02,1.61],sum=Is.reduce((a,b)=>a+b),half=Is.reduce((a,b,j)=>a+b*Es[j]/2,0),gain=.56;
const out=[`config2 inferred current A=${I} affine terminal W=${P} inferred voltage V=${E-R*I}`,`config3 conditional half-OCV terminal W=${half}, difference_W=${half-P}, relative_percent=${100*(half/P-1)}`,`config3 current sum A=${sum}, weighted voltage at half OCV=${half/sum}, weighted voltage for .56W gain=${(P+gain)/sum}`,`table A2 vs B1 OCV 2.5M .5cm/s: 1.40 vs 1.44 V; fixed .35ohm affine peaks=${1.4**2/(4*.35)},${1.44**2/(4*.35)}`];
for(const x of [.001,.01,.1,.5,1,2,10])out.push(JSON.stringify({load_over_internal:x,physical_normalized:x/(1+x)**2,printed_normalized:1/(1+x),factor:1+1/x}));
let seed=3434;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<10000;i++){const E=.01+5*rand(),R=.01+5*rand(),L=.001+10*rand(),q=E/(R+L),p=q*q*L,correct=E*E*L/(R+L)**2,printed=E*E/(R+L);if(Math.abs(p-correct)>1e-10||Math.abs(printed/p-(1+R/L))>1e-8||p>E*E/(4*R)+1e-10)throw Error("load");}
out.push("10000 seeded resistor-power, printed-form ratio and maximum checks passed.");return out.join("\n")+"\n"}
console.log(run().trimEnd());
