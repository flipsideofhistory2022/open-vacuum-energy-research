function calc(){
 const sources=[{id:"Wang2026_OE590196",area:2.7,G:802,L:97.28},{id:"Optik_indexed_120.38W_point",area:2.7,G:857,L:120.38}];let checks=0;const ck=(x,m)=>{if(!x)throw Error(m);checks++};const rows=[];
 for(const s of sources){const Q=s.area*s.G,e=s.L/Q,R=Q-s.L;ck(e>0&&e<1,"input");for(const pv of [.2,.22])for(const eta of [.5,.8,1]){const aux=1,ref=Q*pv-aux,laser=eta*s.L-aux,needed=(ref-laser)/R,T0=300,Tmin=T0/(1-needed);const heat=[350,400,500].map(T=>{const c=1-T0/T,gross=eta*s.L+c*R,net=gross-aux,f=needed/c;ck(gross<=Q+1e-10,"balance");ck((net>ref)===(f<1),"gate");return {T,c,net,required_heat_capture_fraction:f}});ck(Math.abs(eta*s.L+needed*R-aux-ref)<1e-9,"threshold");ck(Math.abs(1-T0/Tmin-needed)<1e-12,"Carnot threshold");rows.push({...s,Q,e,R,pv,eta,aux,ref,laser,ratio:laser/ref,needed,Tmin,areaFor100NetLinearExtrapolation:(100+aux)/(eta*s.L/s.area),heat})}}
 return {source_points:sources,rows,checks};
}
console.log(JSON.stringify(calc(),null,2));
