const eta=(z,h,c)=>(1-c/h)*(Math.sqrt(1+z)-1)/(Math.sqrt(1+z)+c/h);
const h=320,c=300,zt=[.063,.2,1.17749425];
const rows=zt.map(z=>({zt:z,eta:eta(z,h,c),W_per_100W:100*eta(z,h,c)}));
let checks=0;
for(let i=0;i<=100;i++){const z=i/10;if(eta(z,h,c)<0||eta(z,h,c)>1-c/h||eta(z,h,h)!==0||(i&&eta(z,h,c)<eta(z-.1,h,c)))throw Error("check");checks++}
const result={Th_K:h,Tc_K:c,rows,heat_ratio_device_to_pair:rows[2].eta/rows[0].eta,heat_ratio_material_to_pair:rows[2].eta/rows[1].eta,checks};
console.log(JSON.stringify(result,null,2));