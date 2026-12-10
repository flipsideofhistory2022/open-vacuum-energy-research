function run(log){
 const M=1,R=.1,H=.1,rpm=10000,w=rpm*2*Math.PI/60,Iz=.5*M*R*R,It=M*(3*R*R+H*H)/12,O=7.292115e-5,GM=3.986004418e14,Re=6371000,L=Iz*w,E=.5*Iz*w*w,m=10,B=65e-6;
 const D=x=>x*Math.PI/180;
 log(`I_spin=${Iz.toPrecision(9)} kg m2 I_trans=${It.toPrecision(9)} kg m2 spin E=${E.toFixed(9)} J (${(E/3600).toFixed(9)} Wh) L=${L.toFixed(9)} N m s; 1W initial shaft torque=${(1/w).toExponential(9)} N m`);
 for(const lat of [0,45,64.15,90]){let p=O*Math.sin(D(lat)),q=O*Math.cos(D(lat)),gyro=Math.abs((Iz*w+(Iz-It)*p)*q),bias=p*60/(2*Math.PI),cross=Iz*w*p;
 log(`vertical axis latitude=${lat} deg: Earth projection=${(p*180/Math.PI*3600).toFixed(9)} deg/h; transverse support torque=${gyro.toExponential(9)} Nm; signed axial frame speed offset=${bias.toExponential(9)} RPM; kinetic cross term=${cross.toExponential(9)} J; axial support power=0`);}
 log(`gravity-gradient max reorientation torque=${(1.5*GM/Re**3*Math.abs(Iz-It)).toExponential(9)} Nm; max orientation potential difference same number in J; axial spin torque=0 for axisymmetric rotor`);
 log(`static 65uT field and assumed dipole 10Am2: max dipole torque=${(m*B).toExponential(9)} Nm; maximum single orientation energy drop=${(2*m*B).toExponential(9)} J; closed cycle work=0`);
 for(const [db,period] of [[100e-9,86400],[1e-6,3600],[1e-6,60]])log(`hypothetical uniform B(t) sinusoid amplitude=${(db*1e9).toFixed(1)} nT period=${period}s external variation upper bound=${(4*m*db/period*1e12).toFixed(9)} pW (not attained output)`);
 let seed=133;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 let max=0;
 for(let j=0;j<2000;j++){const A=m*B*u(),phase=2*Math.PI*u(),a=2*Math.PI*u(),d=2*Math.PI*u();let t1=0,t2=0;for(let i=0;i<128;i++){t1-=A*Math.sin(a+phase+(i+.5)*2*Math.PI/128)*2*Math.PI/128;t2-=A*Math.sin(a+phase+(i+.5)*d/128)*d/128;}let exact=A*(Math.cos(a+d+phase)-Math.cos(a+phase));if(Math.abs(t1)>1e-14||Math.abs(t2-exact)>2e-7)throw Error("periodic work");max=Math.max(max,Math.abs(t1));}
 log(`PASS 2000 periodic static torque null and partial-work quadratures; max full-turn residual=${max.toExponential(6)} J`);
}
run(console.log);
