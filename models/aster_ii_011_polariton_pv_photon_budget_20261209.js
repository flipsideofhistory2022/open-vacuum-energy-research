function main(csv){
 const hc=1239.8419843320026,ck=(c,s)=>{if(!c)throw Error(s)},f=x=>x.toFixed(8),rows=csv.trim().split(/\r?\n/).slice(2).map(l=>{let v=l.split(",").map(Number);return [v[0],v[2]]});ck(rows.length===2002,"row count");
 function integr(a,b,ph=true){let total=0;for(let i=0;i<rows.length-1;i++){let [l,y]=rows[i],[r,z]=rows[i+1],L=Math.max(l,a),R=Math.min(r,b);if(R<=L)continue;let yL=y+(z-y)*(L-l)/(r-l),yR=y+(z-y)*(R-l)/(r-l),m=(L+R)/2,ym=(yL+yR)/2;total+=(R-L)*(ph?(L*yL+4*m*ym+R*yR)/(6*hc*10):(yL+yR)/2)}return total}
 function window(a,b){return integr(hc/b,hc/a)}
 const J0=13.30,J1=21.79,V0=.857,V1=.876,F0=.58,F1=.70,delta=J1-J0,w=window(2.005,2.435),edge=window(1.671,1.727),full=window(1.4,2.6),p0=J0*V0*F0,p1=J1*V1*F1;
 let o=["ASTER-II-011: ASTM G173-03 global tilt spectrum, pvlib CSV; piecewise linear spectral irradiance.","2026 FTO thickness comparison, both polaritonic:",`integrated irradiance W/m2=${f(integr(280,4000,false))}; data rows=${rows.length}`];o.push(`delta Jsc mA/cm2=${f(delta)}; V ratio=${f(V1/V0)}; J ratio=${f(J1/J0)}; FF ratio=${f(F1/F0)}; rounded parameter PCE ratio=${f(p1/p0)}`);
 o.push(`donor FWHM 2.005-2.435 eV photon current ceiling=${f(w)} mA/cm2; delta / ceiling=${f(delta/w)}; minimum gain outside window=${f(Math.max(0,delta-w))}`);
 for(let base of [0,.2,.4,.6,.8]){let cap=(1-base)*w;o.push(`assumed weighted initial window EQE ${base}: maximum gain in window ${f(cap)}; required outside gain ${f(Math.max(0,delta-cap))} mA/cm2`)}
 o.push(`broad 1.4-2.6 eV ceiling=${f(full)} mA/cm2; uniform weighted gain needed=${f(delta/full)}`);
 o.push(`2019 redshift-only window 1.671-1.727 eV: current ceiling=${f(edge)} mA/cm2; at .5 fill factor and 1.146 V gross edge-only PCE increment <=${f(.5*1.146*edge)} percentage points under fixed V and FF`);
 let oldJ=4.7/(1.151*.535),needed=4.7/(1.146*.5);o.push(`2019 rounded baseline inferred Jsc=${f(oldJ)}; SC Jsc to match 4.7% at quoted V and FF=${f(needed)}; required net gain=${f(needed-oldJ)} mA/cm2; allowed current loss elsewhere even with ideal new edge=${f(edge-(needed-oldJ))}`);
 let lo=0,hi=1.5;for(let i=0;i<60;i++){let z=(lo+hi)/2;if(window(2.22-z/2,2.22+z/2)<delta)lo=z;else hi=z}o.push(`symmetric donor-centered width needed with zero initial EQE and unity final=${f((lo+hi)/2)} eV`);
 let seed=827,r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<1000;i++){let a=300+600*r(),b=a+1+500*r(),m=a+(b-a)*r(),j=integr(a,b);ck(Math.abs(j-integr(a,m)-integr(m,b))<1e-10,"additivity");let cap=0,gain=0;for(let t=0;t<20;t++){let jj=integr(a+(b-a)*t/20,a+(b-a)*(t+1)/20),q0=r(),q1=r();cap+=jj*(1-q0);gain+=jj*(q1-q0)}ck(gain<=cap+1e-10&&Math.abs(j-integr(a,b,false)*((a+b)/2)/(hc*10))<=integr(a,b,false)*(b-a)/(2*hc*10)+1e-10,"cap and units")}
 o.push("PASS 1000 randomized photon-budget, partition and units checks.");return o.join("\n")+"\n"
}
const fs=require("fs"),crypto=require("crypto");const data=fs.readFileSync(process.argv[2]||"ASTMG173.csv");const hash=crypto.createHash("sha1").update("blob "+data.length+"\0").update(data).digest("hex");if(hash!=="9ccb12c10ea3238d13ab9a02425f013fdbbb4f6e")throw Error("Unexpected ASTM CSV blob SHA "+hash);console.log(main(data.toString("utf8")).trimEnd());
