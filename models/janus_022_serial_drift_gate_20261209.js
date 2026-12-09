function run(){
const out=[],seqs=[];function go(s,c){if(s.length===8){seqs.push(s);return}for(let i=0;i<4;i++)if(c[i]<2){let d=c.slice();d[i]++;go(s+"ABCD"[i],d)}}go("",[0,0,0,0]);
function weight(s,b){return [...s].map(x=>x==="A"?3:b==="all"?-1:x===b?-3:0)}
function coeff(w){const lin=w.reduce((a,x,i)=>a+i*x,0);let p=0,q=0,k=[];for(let i=0;i<6;i++){p+=w[i];q+=p;k.push(q)}return {lin,k,n:k.reduce((a,x)=>a+Math.abs(x),0)}}
const ok=seqs.filter(s=>["B","C","D"].every(b=>coeff(weight(s,b)).lin===0));
const ranked=ok.map(s=>({s,all:coeff(weight(s,"all")).n,max:Math.max(...["B","C","D"].map(b=>coeff(weight(s,b)).n))})).sort((a,b)=>a.max-b.max||a.all-b.all);
out.push(`Sequences ${seqs.length}; all pair linear-balanced ${ok.length}`);
out.push("Minimax "+JSON.stringify(ranked.filter(x=>x.max===ranked[0].max&&x.all===ranked[0].all)));
for(const s of ["AABBCCDD","ABCDDCBA",ranked[0].s]){out.push(s+" "+JSON.stringify(["all","B","C","D"].map(b=>{const z=coeff(weight(s,b));return {b,linear:z.lin/6,kernel:z.k.map(x=>x/6),L1:z.n/6}})));}
let seed=2222;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<10000;i++){const s=ok[Math.floor(rand()*ok.length)],b=["all","B","C","D"][Math.floor(rand()*4)],w=weight(s,b),z=coeff(w),d=[rand(),rand()],v=[];for(let j=0;j<6;j++){v.push(2*rand()-1);d.push(2*d[j+1]-d[j]+v[j])}const a=d.reduce((x,t,j)=>x+t*w[j],0),k=v.reduce((x,t,j)=>x+t*z.k[j],0);if(Math.abs(a-k)>1e-10||Math.abs(a)>z.n+1e-10)throw Error("identity");}
out.push("10000 seeded finite-difference identities passed.");
return out.join("\n")+"\n"}
console.log(run().trimEnd());
