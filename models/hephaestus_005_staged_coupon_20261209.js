function run(log){
 const groups=["A","B","C","D"], sites=[]; 
 // Physical locations are deliberately treatment-free until pre-cap measurements and chip split.
 for(let c=0;c<4;c++)for(let j=0;j<6;j++){
  let x=600+(j%3)*900,y=600+Math.floor(j/3)*900;
  sites.push({id:`C${c+1}J${j+1}`,chip:`C${c+1}`,x,y});
 }
 log("site_id,chip,x_um,y_um,group");
 for(let s of sites)log(`${s.id},${s.chip},${s.x},${s.y},UNASSIGNED`);
 let n=0;for(let c=0;c<4;c++){const a=sites.filter(s=>s.chip===`C${c+1}`);for(let i=0;i<a.length;i++){if(a[i].x<450||a[i].x>2550||a[i].y<450||a[i].y>1950)throw Error("edge");for(let j=i+1;j<a.length;j++){if(Math.hypot(a[i].x-a[j].x,a[i].y-a[j].y)<900-1e-9)throw Error("pitch");n++}}}
 log(`# ${n} within-chip pair pitch checks passed (not process DRC).`);
 for(let q of [.3,.5,.7,.9]){let p2=1-(1-q)**6-6*q*(1-q)**5, p1=1-(1-q)**6;
 log(`# q=${q}: all four groups >=2 viable of 6 ${Math.pow(p2,4).toFixed(6)}; >=1 ${Math.pow(p1,4).toFixed(6)}; original 4 sites/group >=2 ${Math.pow(1-(1-q)**4-4*q*(1-q)**3,4).toFixed(6)}`)}
 for(let [fixed,run] of [[1500,1000],[6000,3500]]){let staged=fixed+run,full=fixed+3*run;log(`# cost scenario fixed=${fixed}, batch=${run}: initial=${staged}, full=${full}, upfront saved=${full-staged}`);for(let p of [.25,.5,.75])log(`# P(continue)=${p}: expected staged spend=${staged+p*2*run}`)}
}
run(console.log);
