function experiment(){
let maxResidual=0,maxGridExcess=0,count=0; const examples=[];
function calc(b,x,c,L,g,F,R){const a=c+R;const denR=b*a-x*L+g*g,denI=b*L+x*a,den=denR**2+denI**2;const i2=g*g*F*F/den,v2=F*F*(a*a+L*L)/den;const pin=F*F*(a*denR+L*denI)/den;return {load:R*i2,coil:c*i2,mech:b*v2,pin};}
for(const b of [0.1,1,10])for(const x of [-3,0,3])for(const c of [.1,1,10])for(const L of [0,1,5])for(const g of [.1,1,10]){
const F=1, zr=c+g*g*b/(b*b+x*x),zi=L-g*g*x/(b*b+x*x),opt=Math.hypot(zr,zi),best=calc(b,x,c,L,g,F,opt),naive=calc(b,x,c,L,g,F,c);count++;
maxResidual=Math.max(maxResidual,Math.abs(best.pin-best.load-best.coil-best.mech));for(let k=-100;k<=100;k++){const P=calc(b,x,c,L,g,F,opt*Math.exp(k/20)).load;maxGridExcess=Math.max(maxGridExcess,P-best.load);}
if(best.load>F*F/(4*b)+1e-12)throw Error("mechanical ceiling");
if(x===0&&L===0&&b===1&&c===1)examples.push({g,opt,optimized:best.load,coilMatched:naive.load,ratio:best.load/naive.load,ceiling:F*F/(4*b)});
}
if(maxResidual>1e-10||maxGridExcess>1e-12)throw Error("acceptance");
return {status:"PASS",cases:count,gridComparisons:count*201,maxResidual,maxGridExcess,examples,zeroForce:calc(1,0,1,0,1,0,2).load};
}
console.log(JSON.stringify(experiment(),null,2));
