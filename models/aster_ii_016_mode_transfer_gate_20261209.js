function main(){
const Rlo=.123,Rhi=6.1,gL=1/Rhi,gH=1/Rlo,A=Math.min(1,gL),B=Math.min(1,gH),obs=17.238780804150455,ck=(v,m)=>{if(!v)throw Error(m)},f=x=>x.toFixed(8);
function cap(g,L=gL,H=gH,a=A,b=B){let w=(g-L)/(H-L);return Math.abs(1-w)*a+Math.abs(w)*b}
const E=(A+B)/(gH-gL),bmax=(gH*A+gL*B)/(gH-gL);
let o=["ASTER-II-016: conditional common affine offset transfer; graphical resistance labels; no trace-specific calibration.",`endpoints kOhm ${Rlo},${Rhi}; G mS ${f(gL)},${f(gH)}; joint endpoint current caps nA ${f(A)},${f(B)}`,`common voltage-coordinate shift cap uV ${f(E)}; common current-coordinate shift cap nA ${f(bmax)}`,`S5 mean nA ${f(obs)} (Mnemosyne approximate landmarks, not raw trace)`,"DUT ohm | shared affine false-current cap nA | minimum additional offset nA | minimum voltage-shift change uV if additional current offset <=1nA | physical burden uV for full observed current in passive resistor"];
for(let R of [.03,.123,.2,.534,1,2.2,4.6,6.1,10]){let g=1/R,M=cap(g);o.push([R*1000,M,Math.max(0,obs-M),Math.max(0,obs-M-1)/g,obs*R].map(f).join(" "))}
o.push(`worst shared cap inside reference G range ${f(Math.max(A,B))} nA; remaining S5 current scale ${f(obs-Math.max(A,B))} nA; nominal 10uV voltage-source error could alone generate mean at resistance <=${f(1000*10/obs)} ohm`);
let seed=816,r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<10000;i++){let L=.001+10*r(),H=L+.01+10*r(),a=.001+2*r(),b=.001+2*r(),g=30*r(),yL=a*(2*r()-1),yH=b*(2*r()-1),e=(yL-yH)/(H-L),b0=(H*yL-L*yH)/(H-L),p=b0-g*e,C=cap(g,L,H,a,b);ck(Math.abs(p)<=C+1e-10,"bound");let w=(g-L)/(H-L),l=Math.sign(1-w)*a,h=Math.sign(w)*b,ee=(l-h)/(H-L),bb=(H*l-L*h)/(H-L);ck(Math.abs(bb-g*ee-C)<1e-10,"sharp");ck(Math.abs(e)<=(a+b)/(H-L)+1e-10,"voltage");ck(Math.abs(b0)<=(H*a+L*b)/(H-L)+1e-10,"current");let R=.01+10*r(),V=20*(2*r()-1),j=V/R;ck(V*j>=0&&Math.abs(V*j/1000-V*V/(1000*R))<1e-10,"passive energy")}
o.push("PASS 10000 randomized affine transfer, sharpness, offset extrema and passive burden checks.");return o.join("\n")+"\n"
}
console.log(main().trimEnd());
