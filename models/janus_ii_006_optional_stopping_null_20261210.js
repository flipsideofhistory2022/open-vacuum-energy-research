function run(){
const N=1000,first=20,ls=[.05,.1,.2,.4,.8],logc=ls.map(x=>Math.log(Math.cosh(x)));
function dp(p,rule){let a=new Float64Array(2*N+3),o=N+1;a[o]=1;let h=0,hs=0,ht=0;
for(let n=1;n<=N;n++){let b=new Float64Array(a.length);for(let s=-(n-1);s<=n-1;s+=2){b[o+s+1]+=p*a[o+s];b[o+s-1]+=(1-p)*a[o+s]}a=b;for(let s=-n;s<=n;s+=2)if(rule(n,s)){h+=a[o+s];hs+=s*a[o+s];ht+=n*a[o+s];a[o+s]=0}}
let f=0,fs=0;for(let s=-N;s<=N;s+=2){f+=a[o+s];fs+=s*a[o+s]}let t=ht+N*f;if(Math.abs(h+f-1)>1e-10||Math.abs(hs+fs-(2*p-1)*t)>1e-8)throw Error("mass/mean");return {hit:h,remaining:f,mean_hit_sum:hs/h,mean_fail_sum:fs/f,mean_stopped_sum:hs+fs,mean_duration:t}}
const z=(n,s)=>n>=first&&s>=1.6448536269514722*Math.sqrt(n),fixed=(n,s)=>n===N&&z(n,s),any=(n,s)=>n>=first&&ls.reduce((a,x,i)=>a+Math.exp(x*s-n*logc[i]),0)/ls.length>=20;
let r=[];for(let p of [.5,.525,.55])for(let [test,rule] of [["fixed",fixed],["naive_repeated",z],["anytime_mixture",any]])r.push({p,test,...dp(p,rule)});if(r[2].hit>.05||r[1].hit<=r[0].hit)throw Error("null");
return ["JANUS-II-006 synthetic signed null, N=1000, first look=20; exact discrete recursion up to rounding.",...r.map(x=>JSON.stringify(x)),"PASS 9 mass and stopped expectation cases; anytime null crossing <=.05."].join("\n")+"\n"}
console.log(run().trimEnd());
