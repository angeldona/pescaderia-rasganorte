// aspecto de cada jefe: rasgos (E orejas, H cuernos, A astas, C corona, L patas, W alas, X cristales), accesorio, tono
const LOOK='E❄️0 L🕸️3 X💎2 E🗿0 -💧1 -💕0 -🔮2 -🗡️3 H🔥4 A🌿0 -🍄5 C⚔️0 -👁️3 -🐊5 -👻1 -🌙2 W🏹0 A🍃5 E🎯0 L🌹5 W🐲5 C🐾0 HW🔥4'.split(' ');
const TINTE=['#e8a33d','#8fc3d9','#c58be0','#8c7a8f','#4a3b45','#a9ad45'];
function idBoss(x){return Object.values(R).flat().indexOf(x)}
function poli(g,c,pts){g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.fill()}
function nugget(g,x,y,r,col,rasgos='',prop='',seed=1){g.save();g.translate(x,y);g.scale(r/40,r/40);let z=seed*97+13;const az=()=>(z=(z*16807)%2147483647)/2147483647;
for(const k of [-1,1]){if(rasgos.includes('W'))poli(g,'#5a2a35',[[k*25,0],[k*75,-35],[k*62,5],[k*70,25],[k*28,15]]);
if(rasgos.includes('L'))for(let n=0;n<4;n++){g.strokeStyle='#32180c';g.lineWidth=5;g.beginPath();g.moveTo(k*25,n*8-10);g.lineTo(k*50,n*14-30);g.lineTo(k*62,n*17-12);g.stroke()}
if(rasgos.includes('E'))poli(g,'#b56a1c',[[k*10,-36],[k*34,-60],[k*34,-24]]);
if(rasgos.includes('H'))poli(g,'#eee0c0',[[k*10,-36],[k*42,-66],[k*28,-26]]);
if(rasgos.includes('A')){g.strokeStyle='#6b4318';g.lineWidth=6;g.beginPath();g.moveTo(k*14,-36);g.lineTo(k*30,-62);g.lineTo(k*50,-66);g.moveTo(k*27,-56);g.lineTo(k*22,-72);g.stroke()}}
const pts=[...Array(30)].map((_,n)=>{const a=n/30*6.283,c=Math.cos(a),q=Math.sin(a),e=1+(az()-.5)*.11;return[Math.sign(c)*Math.abs(c)**.75*34*e,Math.sign(q)*Math.abs(q)**.75*43*e]});
const forma=()=>{g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath()};
forma();const gr=g.createRadialGradient(-12,-18,4,0,0,56);gr.addColorStop(0,'#f8cc62');gr.addColorStop(.55,'#d8901f');gr.addColorStop(1,'#8a4a0c');g.fillStyle=gr;g.fill();
g.save();forma();g.clip();g.globalAlpha=.22;g.fillStyle=col;g.fillRect(-45,-50,90,100);g.globalAlpha=1;
for(let n=0;n<260;n++){g.fillStyle=['#ffe39a88','#b5690f77','#f4b63f99','#7a3c0655','#fff1c466'][n%5];g.beginPath();g.ellipse(az()*76-38,az()*92-46,.6+az()*3.4,.5+az()*2,az()*3,0,7);g.fill()}g.restore();
forma();g.strokeStyle='#8a4b0e';g.lineWidth=1.5;g.stroke();g.lineCap='round';
const linea=(w,...c)=>{g.strokeStyle='#140a02';g.lineWidth=w;g.beginPath();g.moveTo(c[0],c[1]);g.quadraticCurveTo(c[2],c[3],c[4],c[5]);g.stroke()};
for(const k of [-1,1]){g.fillStyle='#fff';g.beginPath();g.moveTo(k*4,-7);g.quadraticCurveTo(k*13,-13,k*24,-7);g.quadraticCurveTo(k*14,-2,k*4,-7);g.fill();g.fillStyle='#140a02';g.beginPath();g.arc(k*13,-7.5,3.4,0,7);g.fill();
linea(2,k*3,-8,k*13,-13,k*26,-8);linea(1,k*7,-14,k*14,-16,k*22,-13);linea(4.5,k*4,-18,k*15,-26,k*28,-17)}
linea(2.2,-13,13,6,19,16,6);linea(1.6,23,1,17,9,17,19);
if(rasgos.includes('C'))poli(g,'#ffd23f',[[-22,-38],[-25,-68],[-10,-52],[0,-72],[10,-52],[25,-68],[22,-38]]);
if(rasgos.includes('X'))for(const k of [-22,0,22])poli(g,'#b267ff',[[k-8,-34],[k,-66],[k+8,-34]]);
g.font='30px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(prop,36,22);g.restore()}
function retrato(i){const c=document.createElement('canvas');c.width=c.height=128;const l=LOOK[i],m=l.match(/^([A-Z-]*)(.*)(\d)$/u);nugget(c.getContext('2d'),64,72,34,TINTE[m[3]],m[1],m[2],i);return c.toDataURL()}
