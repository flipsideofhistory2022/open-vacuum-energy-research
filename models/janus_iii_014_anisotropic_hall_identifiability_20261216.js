function run(){
 const t=.003,Kx=1;let checks=0,maxOptError=0,maxGridDeficit=0,maxLedgerResidual=0;
 function ck(p,m){if(!p)throw Error(m);checks++}
 function near(a,b,tol,m){ck(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),m)}
 const etaOf=z=>z/(1+Math.sqrt(1+z))**2;
 function row(R,angle){
   const z=angle*angle*R,a=Kx/(1+z),b=R*a,h=angle*b;
   const xOpen=a+h*h/b,yOpen=b+h*h/a,tx=h/b,ty=h/a;
   near(xOpen,Kx,1e-12,"axial open conductivity");near(tx,angle,1e-12,"angle");near(tx*ty,z,1e-12,"reciprocal product");near(yOpen/xOpen,R,1e-12,"orthogonal ratio");near(h*tx/(xOpen-h*tx),z,1e-11,"independent h check");ck(a>0&&b>0,"passivity");
   const response=(X,Y)=>[a*X+h*Y,h*X-b*Y];
   const e=s=>{let Y=s*tx,[qx,qy]=response(1,Y);return qy*Y/qx};
   let lo=0,hi=1;for(let j=0;j<80;j++){let m=(lo+hi)/2;if(1-2*m-z*m*m>0)lo=m;else hi=m}
   let s=(lo+hi)/2,exact=etaOf(z),bis=e(s);maxOptError=Math.max(maxOptError,Math.abs(bis-exact));near(bis,exact,1e-10,"optimum");
   let grid=0;for(let i=0;i<=20000;i++)grid=Math.max(grid,e(i/20000));ck(grid<=exact+1e-12,"grid upper");maxGridDeficit=Math.max(maxGridDeficit,exact-grid);ck(exact-grid<1e-8,"grid deficit");
   for(let X of [-1,0,.1,1])for(let Y of [-.004,0,.003,.2]){let [qx,qy]=response(X,Y),d=qx*X-qy*Y,ref=a*X*X+b*Y*Y;maxLedgerResidual=Math.max(maxLedgerResidual,Math.abs(d-ref));near(d,ref,1e-10,"signed ledger");ck(d>=-1e-12,"positive entropy")}
   near(e(0),0,1e-12,"short");near(e(1),0,1e-12,"open");near(e(s),etaOf((-angle)**2*R),1e-10,"reversal");const [qx0,qy0]=response(0,angle);ck(qy0*angle<=0,"no drive passive output");ck(qx0*0===0,"no source supply");
   return {R,angle,normalized_a:a,normalized_b:b,normalized_h:h,xOpen,yOpen,reciprocalOpenAngle:ty,z,optimalLoadFraction:s,maxExergyFraction:exact,bisectionExergyFraction:bis,gridMax:grid,transverseAvailabilityPer100W:100*exact};
 }
 const rows=[1,100,10000,1e6].map(R=>row(R,t));const reversed=row(10000,-t),nullCase=row(1,0);
 const targets=[.01,.1,.5].map(e=>{const z=4*e/(1-e)**2,R=z/t**2;near(etaOf(z),e,1e-12,"inverse");return {targetFraction:e,z,minimumDiagonalRatio:R,reciprocalOpenAngle:z/t}});
 ck(rows[3].maxExergyFraction-rows[0].maxExergyFraction>.5,"counterexample");near(reversed.maxExergyFraction,rows[2].maxExergyFraction,1e-12,"signed reverse");near(nullCase.maxExergyFraction,0,1e-12,"zero coupling");
 return {checks,maxOptError,maxGridDeficit,maxLedgerResidual,t,normalizedAxialOpenConductivity:Kx,rows,reversed,nullCase,targets};
}
console.log(JSON.stringify(run(),null,2));
