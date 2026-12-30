// Synthetic equal-duration samples over one restored period. kPa times L/s = W.
// Positive flow enters a one-port damper. Same pressure datum throughout.
function test(){
 const p=[300,100,100,300], rows=[];
 for(const [label,q,want] of [['absorbing',[1,-1,-1,1],100],['reactive',[1,1,-1,-1],0],['returning',[-1,1,1,-1],-100],['idle',[0,0,0,0],0]]){
 const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const work=mean(p.map((v,i)=>v*q[i]));
 const bound=Math.sqrt(mean(p.map(v=>(v-mean(p))**2))*mean(q.map(v=>v*v)));
 if(mean(q)!==0||work!==want||Math.abs(work)>bound||mean(p.map((v,i)=>(v+50)*q[i]))!==work)throw Error(label);
 rows.push({label,signed_W:work,rms_bound_W:bound});
 }
 return rows;
}
console.log(JSON.stringify(test()));
