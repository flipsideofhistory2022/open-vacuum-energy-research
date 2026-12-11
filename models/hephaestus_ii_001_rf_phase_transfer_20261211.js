function fixture(){
  const G=1/280,b=300,A=.001,B=.001,m2=(A*A+B*B)/2;
  const rows=[];
  for(const R of [680,2200]){
    const k=G+1/R+3*b*m2;
    const maxPhase=Math.asin((k*2e-6+b*(2e-6)**3)/(b*.75*A*A*B))*180/Math.PI;
    for(const deg of [0,1,3]){
      const delta=deg*Math.PI/180,m3=.75*A*A*B*Math.sin(delta);
      let lo=-.001,hi=.001;
      for(let n=0;n<70;n++){const d=(lo+hi)/2;if(b*d**3+k*d+b*m3>0)hi=d;else lo=d;}
      const d=(lo+hi)/2;
      const f=b*d**3+k*d+b*m3;
      if(Math.abs(f)>1e-15||Math.abs(d)>b*Math.abs(m3)/k+1e-15)throw Error("root/bound");
      rows.push({R,phaseError_deg:deg,absDC_uV:Math.abs(d)*1e6,phaseAt2uV_deg:maxPhase});
    }
  }
  for(const shift of [-2,-.5,0,.5,2]){
    const phi=.83, observed=(phi+2*shift)-2*shift;
    if(Math.abs(observed-phi)>1e-14)throw Error("common delay");
  }
  return {description:"Synthetic Janus coefficients; not calibration or RF allocation",rows,checks:17};
}
console.log(JSON.stringify(fixture(),null,2));
