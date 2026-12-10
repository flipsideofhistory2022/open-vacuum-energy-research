function run(){
const Ta=22.5,T=Ta+273.15,Rv=461.5,p=101.325,es=t=>.6108*Math.exp(17.27*t/(t+237.3)),out=[];
function rhAt(t,a=1,c=.0008){return (a*es(t)-c*p*(Ta-t))/es(Ta)}
function tw(rh,a=1,c=.0008){let l=-30,u=Ta; if(rh>a)return null;if(rh===a)return Ta;for(let i=0;i<80;i++){let m=(l+u)/2;if(rhAt(m,a,c)<rh)l=m;else u=m}return(l+u)/2}
for(const a of [1,.98]){for(const rh of [.5,.7,.8,.9,.95,.97,.98,.99,1]){
const b=Rv*T*Math.log(a/rh);out.push(JSON.stringify({activity:a,RH:rh,wetBulb_C_aspirated:tw(rh,a,.000662),wetBulb_C_natural:tw(rh,a,.0008),evaporationExergy_J_kg:Math.max(0,b),min_g_hour_per_mW:b>0?3600/b:null,min_g_hour_per_mW_at_1pct:b>0?360000/b:null}))}
for(const w of [22,20,18])out.push(JSON.stringify({activity:a,target_wet_surface_C:w,RH_ceiling_aspirated:rhAt(w,a,.000662),RH_ceiling_natural:rhAt(w,a,.0008)}))}
let seed=2929;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<10000;i++){let a=.95+.05*rnd(),rh=a*(.2+.79*rnd()),c=.000662+.000138*rnd(),b=Rv*T*Math.log(a/rh),t=tw(rh,a,c),m=.001/b;if(Math.abs(rhAt(t,a,c)-rh)>1e-10||Math.abs(m*b-.001)>1e-14||t>Ta||b<0)throw Error("check")}
out.push("10000 seeded psychrometric root and exergy ledger checks passed.");return out.join("\n")+"\n"}
console.log(run().trimEnd());
