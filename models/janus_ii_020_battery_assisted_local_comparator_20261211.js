function run(){
 const p=[Math.sqrt(4/7)];p.push(p[0]/7);for(let k=1;k<511;k++)p.push(((2*k+1)*p[k]+k*p[k-1])/(7*(k+1)));
 const S=a=>-a.reduce((s,x)=>s+(x>0?x*Math.log(x):0),0),theta0=1/Math.log(3);
 const result=(up,down=0)=>{const s=S([down,1-up-down,up]),w=up-down;return {up,down,energyGain:w,entropy:s,freeEnergyAtPoint1:w-.1*s,freeEnergyAtMatchedGibbs:w-theta0*s}};
 const pair=result(p[0]*p[3],p[1]*p[1]),one=result(p[0]*p[3]),local=result(p[1]),all=result(1-p[0]),thermal=result(2/9);
 let g=0;for(let m=1;m<256;m++){const a=Array.from({length:m+1},(_,i)=>p[i]*p[m-i]);g+=a.reduce((s,x)=>s+x,0)-Math.min(...a);}
 const global=result(g),N=64,D=N*N*3,idx=(i,j,b)=>(i*N+j)*3+b,E=k=>Math.floor(k/(N*3))+Math.floor(k/3)%N+k%3;
 const mass=new Float64Array(D);for(let i=0;i<N;i++)for(let j=0;j<N;j++)mass[idx(i,j,1)]=p[i]*p[j];
 function check(name,swaps,expected){let map=Int32Array.from({length:D},(_,i)=>i);for(const [a,b] of swaps){if(map[a]!==a||map[b]!==b)throw Error("overlap");map[a]=b;map[b]=a;}let up=0,down=0,df=0,db=0;for(let a=0;a<D;a++){let b=map[a];if(map[b]!==a||E(a)!==E(b))throw Error("energy or bijection");if(b%3===2)up+=mass[a];if(b%3===0)down+=mass[a];db+=(b%3-a%3)*mass[a];df+=(E(b)-b%3-E(a)+a%3)*mass[a];}if(Math.abs(up-expected.up)>1e-12||Math.abs(down-expected.down)>1e-12||Math.abs(db+df)>1e-12)throw Error(name);return {name,states:D,swaps:swaps.length,db,df,up,down};}
 const tests=[check("pair",[[idx(0,3,1),idx(1,1,2)],[idx(1,1,1),idx(0,3,0)]],pair),check("local",Array.from({length:N},(_,j)=>[idx(1,j,1),idx(0,j,2)]),local),check("all-local",Array.from({length:N-1},(_,i)=>Array.from({length:N},(_,j)=>[idx(i+1,j,1),idx(i,j,2)])).flat(),all)];
 const sg=[];for(let m=1;m<N;m++){const a=Array.from({length:m+1},(_,i)=>({i,j:m-i,p:p[i]*p[m-i]})).sort((x,y)=>y.p-x.p);for(let k=0;k<m;k++)sg.push([idx(a[k].i,a[k].j,1),idx(k,m-1-k,2)]);}
 const lower=sg.reduce((s,[i])=>s+mass[i],0);tests.push(check("global truncated shell optimum",sg,result(lower)));if(Math.abs(lower-g)>1e-12||g>1-p[0]**2+1e-12||g<all.up-1e-12)throw Error("global bound");
 return JSON.stringify({units:"E=hbar omega; theta=kBT/E",theta0,pair,one,local,all,thermal,global,tests,globalTailDifference:g-lower,sourcePreparation:2,received:1,checks:"PASS energy-conserving bijections and shell-rank bounds"},null,2)+"\n";
}
console.log(run().trimEnd());
