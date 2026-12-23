// aspecto de cada jefe: rasgos (E orejas, H cuernos, A astas, C corona, L patas, W alas, X cristales), accesorio, tono
const LOOK='IQ0 LOJ1 X2 RE3 G4 PU5 N6 KD7 HOP1 RF8 MRJ9 YSD3 POG7 TJS8 PNO0 UIP6 WBF4 RFN8 EBT3 SFR9 RCF8 CHSF2 WHTJ7'.split(' ');
const TINTE=['#7fd0ff','#5b2d6e','#a24dff','#8a5a2b','#1f7fa8','#d0468f','#3f8cff','#26222e','#4f9a3a','#9a9a3a'];
function idBoss(x){return Object.values(R).flat().indexOf(x)}
function poli(g,c,pts){g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.fill()}
function nugget(g,x,y,r,col,rasgos='',prop='',seed=1){g.save();g.translate(x,y);g.scale(r/40,r/40);let z=seed*97+13;const az=()=>(z=(z*16807)%2147483647)/2147483647;
const h=c=>rasgos.includes(c),bola=(x,y,q,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,q,0,7);g.fill()},trazo=(c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();p.forEach((v,i)=>g[i?'lineTo':'moveTo'](...v));g.stroke()};
// piezas que van detrás del cuerpo
if(h('P'))for(let q=62;q>42;q-=6)bola(0,0,q,col+'22');
if(h('U')){bola(0,-34,34,'#fff6c8');bola(10,-42,29,'#2a1c4a')}
if(h('T'))trazo(col,13,[20,28],[52,42],[66,22],[60,6]);
for(const k of [-1,1]){
if(h('W')){poli(g,col,[[k*22,-8],[k*74,-46],[k*66,-12],[k*76,8],[k*54,2],[k*52,26],[k*28,14]]);trazo('#0006',2,[k*22,-6],[k*74,-46]);trazo('#0006',2,[k*24,0],[k*76,8])}
if(h('L'))for(let q=0;q<4;q++){trazo('#2b1038',6,[k*26,q*10-14],[k*52,q*17-36],[k*66,q*19-10]);bola(k*66,q*19-10,3,'#c96bff')}
if(h('E')){poli(g,col,[[k*10,-36],[k*36,-62],[k*34,-22]]);poli(g,'#f4c9a0',[[k*19,-37],[k*31,-51],[k*30,-30]])}
if(h('H'))poli(g,'#eadcb8',[[k*10,-38],[k*46,-68],[k*28,-24]]);
if(h('R')){trazo('#5a3a18',7,[k*16,-34],[k*34,-58],[k*54,-64]);trazo('#5a3a18',4,[k*30,-52],[k*26,-72]);for(const [x,y] of [[54,-64],[26,-72],[42,-56]])bola(k*x,y,7,'#69b83f')}
if(h('I'))for(const [x,y,l] of [[26,-30,34],[34,-8,28],[32,18,22]])poli(g,'#d9f6ff',[[k*x,y-8],[k*(x+l),y-l*.6],[k*x,y+8]]);
if(h('S'))for(let q=-28;q<34;q+=15)poli(g,'#e8d9b0',[[k*28,q-6],[k*52,q-3],[k*28,q+6]]);
if(h('G'))for(const [x,y,q] of [[44,-24,9],[52,6,6],[40,30,7]]){poli(g,'#7fe3ff',[[k*x-q*.8,y],[k*x,y-q*2],[k*x+q*.8,y]]);bola(k*x,y+1,q*.85,'#7fe3ff')}}
if(h('B'))trazo('#8a5a22',5,[36,-46],[60,-22],[64,8],[46,38]),trazo('#eee',1.5,[36,-46],[46,38]);
const pts=[...Array(30)].map((_,n)=>{const a=n/30*6.283,c=Math.cos(a),q=Math.sin(a),e=1+(az()-.5)*.11;return[Math.sign(c)*Math.abs(c)**.75*34*e,Math.sign(q)*Math.abs(q)**.75*43*e]});
const forma=()=>{g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath()};
forma();const gr=g.createRadialGradient(-12,-18,4,0,0,56);gr.addColorStop(0,'#f8cc62');gr.addColorStop(.55,'#d8901f');gr.addColorStop(1,'#8a4a0c');g.fillStyle=gr;g.fill();
g.save();forma();g.clip();g.globalAlpha=rasgos.length?.62:.22;g.fillStyle=col;g.fillRect(-45,-50,90,100);g.globalAlpha=1;
for(let n=0;n<260;n++){g.fillStyle=['#ffe39a88','#b5690f77','#f4b63f99','#7a3c0655','#fff1c466'][n%5];g.beginPath();g.ellipse(az()*76-38,az()*92-46,.6+az()*3.4,.5+az()*2,az()*3,0,7);g.fill()}g.restore();
forma();g.strokeStyle='#8a4b0e';g.lineWidth=1.5;g.stroke();g.lineCap='round';
const linea=(w,...c)=>{g.strokeStyle='#140a02';g.lineWidth=w;g.beginPath();g.moveTo(c[0],c[1]);g.quadraticCurveTo(c[2],c[3],c[4],c[5]);g.stroke()};
for(const k of [-1,1]){g.fillStyle='#fff';g.beginPath();g.moveTo(k*4,-7);g.quadraticCurveTo(k*13,-13,k*24,-7);g.quadraticCurveTo(k*14,-2,k*4,-7);g.fill();g.fillStyle='#140a02';g.beginPath();g.arc(k*13,-7.5,3.4,0,7);g.fill();
linea(2,k*3,-8,k*13,-13,k*26,-8);linea(1,k*7,-14,k*14,-16,k*22,-13);linea(4.5,k*4,-18,k*15,-26,k*28,-17)}
linea(2.2,-13,13,6,19,16,6);linea(1.6,23,1,17,9,17,19);
if(h('K')){poli(g,'#15121c',[[-38,-6],[-34,-38],[0,-56],[34,-38],[38,-6],[24,-28],[0,-34],[-24,-28]])}
if(h('Y')){poli(g,'#9aa6b8',[[-33,-22],[-28,-45],[0,-54],[28,-45],[33,-22],[0,-30]]);trazo('#c0392b',7,[0,-54],[0,-68])}
if(h('D'))for(const k of [-1,1]){poli(g,'#dfe6ee',[[k*38,20],[k*62,-12],[k*48,24]]);trazo('#5a3a18',6,[k*42,22],[k*36,34])}
if(h('J'))for(let x=-18;x<=14;x+=8)poli(g,'#fff',[[x,14],[x+4,23],[x+8,14]]);
if(h('O'))for(const [x,y] of [[-20,-28],[0,-33],[20,-28]]){bola(x,y,5,'#fff');bola(x,y,2.5,'#c0102a')}
if(h('M'))for(const [x,y,q] of [[-22,-38,13],[4,-44,17],[26,-34,10]]){trazo('#eadfc0',5,[x,y],[x,y-8]);g.fillStyle='#b8452f';g.beginPath();g.ellipse(x,y-9,q,q*.6,0,3.14,6.28);g.fill();bola(x-q*.3,y-12,2,'#fff')}
if(h('F'))for(let q=-2;q<=2;q++){g.fillStyle=q%2?'#3f8f34':'#62b447';g.beginPath();g.ellipse(q*13,-42+Math.abs(q)*4,7,15,q*.4,0,7);g.fill()}
if(h('N'))for(const [x,y] of [[-48,-30],[48,-34],[50,24],[-50,22]]){g.shadowColor='#7fe0ff';g.shadowBlur=10;poli(g,'#bff4ff',[[x,y-9],[x+6,y],[x,y+9],[x-6,y]]);g.shadowBlur=0}
if(h('Q'))for(const k of [-1,1]){bola(k*42,28,14,'#f2fbff');bola(k*38,23,5,'#bfe6ff')}
if(rasgos.includes('C'))poli(g,'#ffd23f',[[-22,-38],[-25,-68],[-10,-52],[0,-72],[10,-52],[25,-68],[22,-38]]);
if(rasgos.includes('X'))for(const k of [-22,0,22])poli(g,'#b267ff',[[k-8,-34],[k,-66],[k+8,-34]]);
g.font='30px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(prop,36,22);g.restore()}
function retrato(i){const c=document.createElement('canvas');c.width=c.height=128;const l=LOOK[i],m=l.match(/^([A-Z-]*)(.*)(\d)$/u);nugget(c.getContext('2d'),64,72,34,TINTE[m[3]],m[1],m[2],i);return c.toDataURL()}
