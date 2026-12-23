// entorno: suelo, borde del suelo, canto, fondo, partícula, velocidad vertical
const ENT={hielo:['#9cc4d8','#4d7394','#dff4ff','#0b1b2e','#fff',22],telar:['#4a3f52','#221b2b','#8b819a','#0d0912','#ddd',6],cristal:['#4b2f6e','#1e1236','#b479ff','#10061f','#d9a6ff',-12],hongos:['#4d4a2c','#232413','#8a7a3a','#0c1108','#c8ff7a',-14],pozo:['#2d4f66','#10222f','#6fd6ff','#050d18','#9fe8ff',-20],prision:['#43524a','#1c2622','#6f8f7d','#06100c','#8effc0',-8],sombra:['#3b2447','#150a1e','#7cff4f','#07030c','#8aff5a',-25],
cumbre:['#8a9a5b','#4a5a32','#d9c58a','#3a6ea5','#fff7b0',-6],laberinto:['#5c7a38','#2c4019','#3f6b25','#0e1f10','#d6ff8a',-8],niebla:['#4b5751','#252e2b','#6c766e','#1a2220','#cfd8d2',-3],agua:['#566b68','#2b3b3c','#9fc7bd','#0e3b4f','#bff6ff',-10],nieve:['#e4eef7','#9fb6cf','#fff','#1c2c4a','#fff',35],raices:['#6b4a2b','#33200f','#a57c45','#14100a','#9dff8a',-12],lava:['#4a2a22','#1d0d0a','#ff6a1f','#170402','#ff9a2e',-40]};
const DE='hielo telar cristal hongos pozo prision prision prision sombra cumbre laberinto laberinto laberinto niebla agua agua nieve nieve nieve raices raices raices lava'.split(' ');
function sala(id){const n=DE[id],[c1,c2,canto,cielo]=ENT[n],c=document.createElement('canvas');c.width=1280;c.height=860;const g=c.getContext('2d');g.scale(2,2);
let z=id*31+7;const az=(a=0,b=1)=>a+(z=(z*16807)%2147483647)/2147483647*(b-a);
const el=(x,y,rx,ry,col)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
const raya=(col,w,...p)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](...q));g.stroke()};
const borde=()=>{const izq=az()<.5,x=izq?az(8,62):az(578,632);return az()<.6?[x,az(40,390)]:[az(20,620),az(28,66)]};
g.fillStyle=cielo;g.fillRect(0,0,640,430);
if(n=='agua')for(let i=0;i<120;i++){const x=az(0,640),y=az(0,430);raya('#8fe3ff44',2,[x,y],[x+9,y-3],[x+18,y])}
if(n=='lava')for(let i=0;i<60;i++)el(az(0,640),az(0,430),az(8,45),az(4,18),['#ff5a0099','#ffb00066','#c92a0088'][i%3]);
el(320,234,306,205,'#0009');el(320,226,304,204,'#2b1a10');el(320,218,304,204,canto);
const q=g.createRadialGradient(320,190,30,320,218,300);q.addColorStop(0,c1);q.addColorStop(1,c2);el(320,218,294,196,q);
g.save();g.beginPath();g.ellipse(320,218,294,196,0,0,7);g.clip();
for(let i=0;i<1800;i++)el(az(20,620),az(20,420),az(.5,3.5),az(.4,2),['#ffffff12','#00000030','#ffffff08'][i%3]);
if(['prision','pozo','cumbre','agua'].includes(n))for(let r=60;r<300;r+=58){g.strokeStyle='#0005';g.lineWidth=2;g.beginPath();g.ellipse(320,218,r,r*.67,0,0,7);g.stroke();for(let a=0;a<6.28;a+=29/r*1.7)raya('#0004',2,[320+Math.cos(a)*r,218+Math.sin(a)*r*.67],[320+Math.cos(a)*(r+58),218+Math.sin(a)*(r+58)*.67])}
if(n=='hielo'){el(360,250,100,48,'#bfe9ff99');for(let i=0;i<30;i++){const x=az(40,600),y=az(40,390);raya('#ffffff66',1,[x,y],[x+az(-30,30),y+az(-15,15)],[x+az(-50,50),y+az(-25,25)])}}
if(n=='telar'){for(let i=0;i<16;i++){const a=i/16*6.283;raya('#ffffff2e',1.5,[320,218],[320+Math.cos(a)*300,218+Math.sin(a)*200])}for(let r=40;r<300;r+=36){const p=[];for(let i=0;i<=16;i++){const a=i/16*6.283;p.push([320+Math.cos(a)*r,218+Math.sin(a)*r*.67])}raya('#ffffff2e',1.5,...p)}}
if(n=='lava'||n=='cristal'||n=='sombra')for(let i=0;i<20;i++){let x=az(50,590),y=az(50,380);const p=[[x,y]];for(let k=0;k<5;k++)p.push([x+=az(-28,28),y+=az(-18,18)]);const col=n=='lava'?'#ff7a1f':n=='cristal'?'#c48aff':'#6dff4a';raya(col+'44',7,...p);raya(col,2,...p)}
if(n=='raices'||n=='hongos')for(let i=0;i<14;i++){const a=i/14*6.283;let x=320+Math.cos(a)*300,y=218+Math.sin(a)*200;const p=[[x,y]];for(let k=0;k<6;k++)p.push([x-=Math.cos(a)*24+az(-14,14),y-=Math.sin(a)*16+az(-10,10)]);raya('#2a170899',7,...p);raya('#8a6237aa',3,...p)}
g.restore();
for(let i=0;i<34;i++){const[x,y]=borde(),h=az(20,48);el(x,y+2,h*.4,h*.12,'#0007');
if(n=='hielo'||n=='cristal'){const col=n=='hielo'?['#e8fbff','#8ac4e6']:['#d7a8ff','#6d2fb0'];poli(g,col[0],[[x-h*.3,y],[x,y-h],[x,y]]);poli(g,col[1],[[x,y],[x,y-h],[x+h*.3,y]])}
else if(n=='hongos'){raya('#d9cfae',h*.2,[x,y],[x,y-h*.6]);el(x,y-h*.65,h*.45,h*.28,['#b5452f','#7b8f2a','#8a4d9e'][i%3]);el(x-h*.15,y-h*.72,h*.08,h*.06,'#fff9')}
else if(n=='telar'){el(x,y-h*.3,h*.28,h*.4,'#cfc8d8');for(let k=0;k<4;k++)raya('#ffffff55',1,[x,y-h*.4],[x+az(-45,45),y-az(10,55)])}
else if(n=='niebla'){raya('#1b1712',h*.18,[x,y],[x,y-h*1.2]);raya('#1b1712',3,[x-h*.5,y-h*1.3],[x,y-h*.7],[x+h*.5,y-h*1.1])}
else if(n=='nieve'){for(let k=0;k<3;k++){const b=y-k*h*.28;poli(g,'#24493f',[[x-h*.45+k*4,b],[x,b-h*.55],[x+h*.45-k*4,b]]);poli(g,'#fff',[[x-h*.14,b-h*.38],[x,b-h*.55],[x+h*.14,b-h*.38]])}}
else if(n=='laberinto'){for(let k=0;k<9;k++)el(x+az(-18,18),y-az(2,22),az(8,15),az(7,12),['#2f5a1e','#47792a','#203f15'][k%3]);el(x+az(-14,14),y-az(8,24),2.5,2.5,'#ffd6f0')}
else if(n=='prision'||n=='sombra'){raya('#25302c',11,[x,y],[x,y-h]);el(x,y-h,8,4,'#6f8f7d');for(let k=0;k<4;k++){g.strokeStyle='#889';g.lineWidth=2;g.beginPath();g.ellipse(x+9,y-h+8+k*7,2.5,4.5,0,0,7);g.stroke()}el(x,y-h-7,4,7,n=='sombra'?'#7cff4f':'#5fffb0')}
else if(n=='lava'){el(x,y-9,8,11,'#e8d5b0');el(x+11,y-6,7,9,'#cdb58c');el(x-2,y-12,2,3,'#7a5a3a')}
else if(n=='raices'){raya('#4a2e14',9,[x-12,y],[x-3,y-h*.6],[x+8,y-h]);el(x+8,y-h,10,7,'#4f8a35')}
else{raya(n=='cumbre'?'#cfc6a8':'#7d968f',14,[x,y],[x,y-h]);el(x,y-h,11,5,'#f3ead0');raya('#0004',2,[x-2,y-4],[x-2,y-h+6])}}
if(n=='pozo'){el(320,150,78,44,'#c9d8e0');el(320,148,66,35,'#0b4b6e');el(320,146,45,22,'#3fd0ffaa')}
if(n=='cumbre'){g.strokeStyle='#f6e7a8aa';g.lineWidth=3;for(const r of[70,120]){g.beginPath();g.ellipse(320,218,r,r*.67,0,0,7);g.stroke()}}
if(n=='lava')for(const X of[46,594]){el(X,218,34,62,'#0c0302');for(let k=0;k<7;k++)el(X+az(-20,20),218+az(-40,40),7,9,'#e8d5b0')}
const v=g.createRadialGradient(320,215,180,320,215,400);v.addColorStop(0,'#0000');v.addColorStop(1,'#000b');g.fillStyle=v;g.fillRect(0,0,640,430);return c}
