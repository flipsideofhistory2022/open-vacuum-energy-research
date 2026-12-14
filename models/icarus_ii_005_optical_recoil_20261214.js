function run(){const c=299792458,P=100;return [.9,.99,.999,.9999].map(q=>{const Ffar=2*P/(c*(1-q)),Fnear=-Ffar,escape=P/c;const net=Ffar+Fnear+escape;if(Math.abs(net-escape)>1e-15)throw Error("closure");return {q,Ffar,Fnear,net,externalMax:escape,localGain:Ffar/escape};});}
console.log(JSON.stringify(run(),null,2));
