function run(){const V=.0069,P=69.7e-6,R=V*V/(4*P),I=V/(2*R),N=Math.ceil(100/P);const rows=[1,10,100,1000].map(n=>({n,seriesVoltage:n*V/2,seriesResistance:n*R,parallelCurrent:n*I,power:n*P}));if(Math.abs(I*I*R-P)>1e-15||N*P<100||(N-1)*P>=100)throw Error("check");return {V,P,R,I,N,rows,heatCeilingAtOnePercent:P/.01};}
console.log(JSON.stringify(run(),null,2));
