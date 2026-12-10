function run(log){
const A=1.3,D=.5,R=1;
function mean(A,c){if(c>=A)return 0;const z=c/A;return 2/Math.PI*(A*Math.sqrt(1-z*z)-c*Math.acos(z));}
function opt(A,D,R){if(A<=D)return [0,0];let l=0,h=A-D;for(let i=0;i<90;i++){const V=(l+h)/2,c=V+D;const d=mean(A,c)-V*2/Math.PI*Math.acos(c/A);if(d>0)l=V;else h=V;}let V=(l+h)/2;return [V,V*mean(A,V+D)/R];}
const [v,p]=opt(A,D,R),sep=2*p,ideal=A*A/(4*R);
const s=phi=>opt(2*A*Math.abs(Math.cos(phi/2)),D,2*R)[1];
let l=0,h=Math.PI;for(let i=0;i<80;i++){const m=(l+h)/2;if(s(m)>sep)l=m;else h=m;}let phi=(l+h)/2;
log(`A=${A} V D=${D} V R=${R} ohm (hypothetical); independent bus V=${v.toFixed(9)} V P=${sep.toFixed(9)} W; ideal matched AC pair=${ideal.toFixed(9)} W`);
for(const deg of [0,30,60,90,120,150,180])log(`phase=${deg} deg series_P=${s(deg*Math.PI/180).toFixed(9)} W ratio_to_separate=${(s(deg*Math.PI/180)/sep).toFixed(9)}`);
log(`crossover phase=${(phi*180/Math.PI).toFixed(9)} deg; series in-phase fraction ideal=${(s(0)/ideal).toFixed(9)}`);
for(const [C,V] of [[.01,.43],[.1,.15]])log(`bridge simulated C=${C} F final V=${V} V final energy=${(.5*C*V*V*1000).toFixed(6)} mJ; zero-initial equivalent=${(.5*C*V*V/3600*1e6).toFixed(9)} uW`);
let maxerr=0,seed=31;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let j=0;j<1000;j++){let a=.1+3*u(),d=a*u(),r=.1+10*u(),phase=Math.PI*u();let [v,p]=opt(2*a*Math.cos(phase/2),d,2*r),amp=2*a*Math.cos(phase/2);let sum=0;for(let i=0;i<2048;i++)sum+=Math.max(0,Math.abs(amp*Math.sin((i+.5)*2*Math.PI/2048))-v-d);const num=v*sum/2048/(2*r);maxerr=Math.max(maxerr,Math.abs(num-p));if(p>a*a/(4*r)+1e-12||p<0)throw Error("matched bound");}
log(`1000 random cases: max midpoint absolute discrepancy ${maxerr.toExponential(6)} W; PASS ideal matched AC bound.`);
}
run(console.log);
