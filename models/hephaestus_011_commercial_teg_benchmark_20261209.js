function run(log){
 const A=.056**2;
 for(let d of [5,10,15,20,25,30]){let p=.108*d*d-.5376*d+.479;log(`face_delta_K=${d}, fitted_mW_per_module=${p.toFixed(6)}, fitted_W_per_m2_module_face=${(p/1000/A).toFixed(6)}`);}
 const p=.16369;log(`Two module face areas=${2*A} m2; peak combined reported power=${p} W; correct sum-face density=${(p/(2*A)).toFixed(6)} W/m2; single-face denominator=${(p/A).toFixed(6)} W/m2`);
 for(const [name,pw,q] of [["Table7 0.6m/s 180C",.0208,1779],["Table7 1.7m/s 115C",.16369,3138]])log(`${name}: reported system electrical efficiency recalculated=${(100*pw/q).toFixed(8)} percent`);
 let count=0;for(let d=5;d<=30;d+=.025){let p=.108*d*d-.5376*d+.479;if(Math.abs(2*p/1000/(2*A)-p/1000/A)>1e-12)throw Error("normalization");count++}log(`${count} module count normalization checks passed`);
}
run(console.log);
