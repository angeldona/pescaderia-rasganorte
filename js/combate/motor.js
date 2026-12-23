const LORE=['Guarda cubitos en el congelador desde antes de que existiera Azeroth.','Teje telarañas de queso fundido. Arrax le presta las servilletas.','Se rebozó en cristales. Nadie se atreve a morderlo.','Planta tótems como quien deja palillos en la mesa.','Un pozo de salsa agria con muy mal carácter.','Pareja inseparable de la caja de 20. Si los separas, lloran.','Para el tiempo cuando la freidora va demasiado rápida.','Siempre pincha el último nugget antes que tú.','El nugget que nadie pidió. Ni resucitarlo fue buena idea.','Vigila la entrada y cobra peaje en kétchup.','Se dejó tres semanas fuera de la nevera.','Tres turnos de cocina atrapados en el tiempo.','Ve menos que tú con el vapor de la freidora.','Mitad nugget, mitad cocodrilo, todo apetito.','Te grita que no queda salsa.','Solo cocina de noche, a la luz de la luna.','Comparte freidora y vida con su hipogrifo.','Cuida su huerto de guarniciones con demasiado celo.','Cambia de horno a congelador cada 45 segundos.','Tres druidas, una sola ración.','Lleva soñando con ser hamburguesa desde hace siglos.','El rey de la caja familiar.','La Madre de todos los Nuggets. Muy hecha.'];
let fin=null;const SP={};
function sprite(k,col,ras='',prop='',seed=1){if(!SP[k]){const c=document.createElement('canvas');c.width=c.height=168;const q=c.getContext('2d');q.scale(3,3);nugget(q,28,32,15,col,ras,prop,seed);SP[k]=c}return SP[k]}
function juega(){if(fin)fin();const x=R[raid][boss],id=idBoss(x),cod=C[id].split(' ')[rol],base=mez(par(x[rol+1]).map((v,i)=>[...v,cod[i]])),L=LOOK[id].match(/^([A-Z-]*)(.*)(\d)$/u);
mostrar('combate');G('pausa').hidden=true;const j=G('juego');j.innerHTML='<canvas width="1280" height="860" style="width:100%;touch-action:none;cursor:crosshair"></canvas>';
const cv=j.querySelector('canvas'),g=cv.getContext('2d'),fondo=sala(id),amb=ENT[DE[id]];
const B={x:0,y:-95,hit:0},P={x:0,y:rol?110:-20,h:100};
const al=[[0,-35,'🛡️'],[-60,-150,'⚔️'],[65,-150,'⚔️'],[-170,60,'🏹'],[170,60,'🔥'],[-90,130,'✚'],[90,130,'✚']].map(([x,y,e],n)=>({x,y,hx:x,hy:y,e,h:100,n,cd:Math.random()*2}));
const dps={'TÚ':0};let vida=100,i=0,m,vivo=true,pausa=false,fin_=null,keys={},tiros=[],fx=[],meta=null,cd=0,msg='',tm=0,t=0,ant=performance.now();
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),az=()=>({x:Math.random()*340-170,y:Math.random()*240-70}),Y=y=>218+y*.72;
const lim=o=>{o.y=Math.max(-190,Math.min(200,o.y));const w=285-Math.abs(o.y)*.6;o.x=Math.max(-w,Math.min(w,o.x))};
const ve=(a,o,v,dt)=>{const q=d(a,o);if(q>3){const p=Math.min(q,v*dt)/q;a.x+=(o.x-a.x)*p;a.y+=(o.y-a.y)*p;a.anda=1;lim(a)}else a.anda=0};
const chispa=(o,c,n=10,txt)=>{for(let k=0;k<n;k++)fx.push({x:320+o.x,y:Y(o.y)-25,vx:Math.random()*160-80,vy:Math.random()*-150,v:.6,c});if(txt)fx.push({x:320+o.x,y:Y(o.y)-60,vx:0,vy:-30,v:1,c,txt})};
// Chillhowl: combate propio. 5 m = 50 px, 20 m = 140 px
const CICLO=['rime','toss','stal','rime','squall','mover'],BORDE=[{x:-180,y:-80},{x:180,y:-80},{x:180,y:90},{x:-180,y:90}];
const CH={quien:rol?0:0,frio:[0,rol?0:2],yo:0,charcos:[],sitio:0};if(rol)al[1].e='🛡️';
const tanques=()=>rol?[al[0],al[1]]:[P,al[0]];
function sigCH(){const k=CICLO[i++%CICLO.length];if(!rol&&i==1)CH.quien=1;
const T={rime:['Rime Slam',['Si el otro tanque lleva 3 cargas, clic en el jefe para provocar','Tras el golpe, clic en el tanque hasta ponerlo en verde','Rime Slam va al tanque: mantente separado'][rol],4.8],
toss:['Snowlder Toss','Si la marca es tuya, espera a que se fije y sal de ella',3.8],stal:['Stalagmite Upheaval','Separaos: nadie a menos de 5 m de las estalagmitas',3.4],
squall:['Frigid Squall + Blizzard',rol==1?'Aléjate 20 m del jefe y cura a la raid':'El jefe te atrae: corre y acaba a más de 20 m',8],
mover:['Charco de hielo',rol?'El tanque aleja al jefe del charco':'Arrastra al jefe fuera del hielo, a la zona verde',5]}[k];
m={k,sit:T[0],sol:T[1],dur:T[2],t:0};meta=null;
if(k=='toss'){m.obj=Math.random()<.65?P:al[2+Math.random()*5|0];m.z={x:m.obj.x,y:m.obj.y}}
if(k=='stal'){const a=al[2+Math.random()*5|0];let b=Math.random()<.5?P:al[2+Math.random()*5|0];if(a==b)b=P;m.obj=[a,b]}
if(k=='mover'){CH.sitio=(CH.sitio+1)%4;m.z=BORDE[CH.sitio]}}
function posCH(a,n){const t2=tanques();if(a==t2[CH.quien])return m.k=='mover'?m.z:m.k=='squall'?a:{x:B.x+(B.x<0?-50:50),y:B.y+45};
if(n<2&&t2.includes(a))return{x:B.x,y:B.y+70};
const g2=n*.95+.3,o={x:Math.cos(g2)*(n%2?170:95),y:Math.sin(g2)*(n%2?130:80)+30};
if(m.k=='squall'&&m.t>2.5&&d(o,B)<190){const q=d(o,B)||1;return{x:B.x+(-B.x/(Math.hypot(B.x,B.y)||1))*200+Math.cos(g2)*70,y:B.y+(-B.y/(Math.hypot(B.x,B.y)||1))*180+Math.sin(g2)*60}}
if(m.k=='toss'&&m.obj==a&&m.t>2)return{x:m.z.x+90,y:m.z.y};return o}
function pasoCH(dt){const k=m.k,t2=tanques(),tk=t2[CH.quien];
if(CH.charcos.some(c=>d(c,P)<70)){P.h-=14*dt;if(P.h<=0)return acaba(false,'Te has quedado dentro de un charco de hielo.')}
if(k=='rime'&&!m.golpe&&m.t>=2.6){m.golpe=1;if(CH.frio[CH.quien]>=3){if(!rol&&CH.quien==1)return bien(false);CH.quien^=1}
const v=tanques()[CH.quien];CH.frio[CH.quien]++;CH.frio[CH.quien^1]=Math.max(0,CH.frio[CH.quien^1]-2);chispa(v,'#bfefff',18,'Rime Slam');v.h=rol==1?30:Math.max(30,v.h-30);m.v=v}
if(k=='toss'){if(m.t<2){m.z.x=m.obj.x;m.z.y=m.obj.y}if(m.t>=3.6){chispa(m.z,'#fff',30);if(d(P,m.z)<55)return bien(false)}}
if(k=='stal'){if(!m.pts&&m.t>=2.8)m.pts=m.obj.map(o=>({x:o.x,y:o.y,o}));if(m.pts){m.pts.forEach(q=>chispa(q,'#bfefff',14));const mal=m.pts.some(q=>q.o==P?al.some(a=>d(a,P)<45):d(P,q)<50);return bien(!mal)}}
if(k=='squall'){const tira=(o,v)=>{const q=d(o,B);if(q>45){o.x+=(B.x-o.x)/q*v*dt;o.y+=(B.y-o.y)/q*v*dt}};tira(P,75);if(rol==1)al.forEach(a=>a.h=Math.max(15,a.h-20*dt));
if(m.t>=m.dur){chispa(B,'#bfefff',50,'¡Furious Smash!');CH.charcos.push({x:B.x,y:B.y});if(CH.charcos.length>4)CH.charcos.shift();if(d(P,B)<140)return bien(false);if(rol==1&&al.some(a=>a.h<50)){m.sol='Demasiada raid baja de vida: cura durante la Blizzard';return bien(false)}return bien(true)}}
if(m.t<m.dur)return;
if(k=='rime'&&rol==1&&m.v.h<70){m.sol='Cura al tanque justo después de Rime Slam';return bien(false)}
if(k=='mover'){if(!rol&&CH.quien==0&&d(B,m.z)>125)return bien(false);return bien(true)}bien(true)}
function dibCH(){CH.charcos.forEach(c=>{zona(c,70,'#8fe0ff');letra('❄️',320+c.x,Y(c.y),20)});const k=m.k;
if(k=='toss'){zona(m.z,55,m.obj==P?'#ff3b1f':'#ffd24a');letra(m.obj==P?(m.t<2?'¡Te apunta!':'¡Muévete!'):'Snowlder',320+m.z.x,Y(m.z.y)-20,13);if(m.t>2){const u=Math.min(1,(m.t-2)/1.6);g.fillStyle='#fff';g.shadowColor='#8fe0ff';g.shadowBlur=14;g.beginPath();g.arc(320+B.x+(m.z.x-B.x)*u,Y(B.y+(m.z.y-B.y)*u)-60*(1-u)-Math.sin(u*3.14)*110,9+u*9,0,7);g.fill();g.shadowBlur=0}}
if(k=='stal'){m.obj.forEach(o=>{const u=Math.min(1,m.t/2.8),q={x:B.x+(o.x-B.x)*u,y:B.y+(o.y-B.y)*u};zona(q,o==P?50:30,'#8fe0ff');for(let n=0;n<3;n++)poli(g,'#dff6ff',[[310+q.x+n*8,Y(q.y)],[316+q.x+n*8,Y(q.y)-18-n%2*8],[322+q.x+n*8,Y(q.y)]])})}
if(k=='squall'){zona(B,245,'#5ab8ff');zona(B,140,'#ff3b1f');letra('Zona de Furious Smash (20 m)',320+B.x,Y(B.y)+108,11);for(let n=0;n<70;n++){const a=n*2.4+t*2,q=((n*31-t*120)%240+240)%240;g.fillStyle='#fff9';g.fillRect(320+B.x+Math.cos(a)*q,Y(B.y+Math.sin(a)*q),3,3)}}
if(k=='mover')zona(m.z,70,'#3dff6a');
if(k=='rime'&&!m.golpe)letra('Casteando Rime Slam…',320+B.x,Y(B.y)-155,13,'#bfefff');
tanques().forEach((o,n)=>CH.frio[n]&&letra('❄️'+CH.frio[n],320+o.x+24,Y(o.y)-45,13,'#bfefff'))}
function sig(){if(!id)return sigCH();const[sit,sol,k]=base[i++%base.length];m={sit,sol,k,t:0,dur:k=='k'?8:k=='h'||k=='m'?6.5:5};
if(k=='o'||k=='l')m.z={x:P.x,y:P.y};if(k=='b')m.ang=Math.atan2(P.y-B.y,P.x-B.x);
if(k=='j'){do m.z=az();while(d(m.z,P)<130||d(m.z,B)<70)}
if(k=='m'){do m.z={x:Math.random()<.5?-180:180,y:Math.random()*220-110};while(d(m.z,B)<150)}
if(k=='h')al.forEach(a=>{a.h=30+Math.random()*25;chispa(a,'#ff5a3c',5)});
if(k=='S'){m.al=al[1+Math.random()*6|0];if(/Mycosis|Marcas|Mark/.test(sit))m.z={x:-200,y:80}}
if(k=='k'){m.quieto=/ótem|Semilla|Nether/.test(sit);m.ad=[[-230,-40],[230,-20],[0,190]].map(([x,y])=>({x,y,h:3,hit:0}))}
if(k=='c')m.z={x:P.x<0?210:-210,y:-140}}
function acaba(gana,por){fin_={gana,por,t:0};if(gana)for(let k=0;k<6;k++)chispa({x:B.x+k*12-30,y:B.y},['#ffd24a','#c77dff'][k%2],12)}
function bien(ok){if(ok){chispa(P,'#6f6',8,'¡Bien!');sig()}else{P.h-=40;msg=`${m.sit}: ${m.sol}`;tm=3.5;chispa(P,'#ff4a3c',18,'-40');if(P.h<=0)acaba(false,msg);else sig()}}
function dispara(de,a,c,mio,cura){const l=d(de,a)||1;tiros.push({x:de.x,y:de.y,vx:(a.x-de.x)/l*430,vy:(a.y-de.y)/l*430,v:1,c,mio,cura})}
function toca(q){if(cd>0)return;cd=.28;if(!id&&!rol&&m.k=='rime'&&!m.golpe&&CH.quien==1&&CH.frio[1]>=3&&Math.hypot(B.x-q.x,B.y-40-q.y)<75){CH.quien=0;chispa(B,'#ffe45c',20,'¡Provocado!');return}const k=m.k,cerca=al.find(a=>Math.hypot(a.x-q.x,a.y-25-q.y)<36),enBoss=Math.hypot(B.x-q.x,B.y-40-q.y)<75;
if(rol==1&&cerca){if(k=='S'&&cerca==m.al){if(m.z&&d(cerca,m.z)>55){msg='Espera a que llegue a la zona verde antes de disipar.';tm=2;return}chispa(cerca,'#b7f',16,'Disipado');return sig()}dispara(P,cerca,'#6f8',1,cerca);return}
if(enBoss&&(k=='I'||k=='P')){chispa(B,'#ffe45c',20,k=='I'?'¡Interrumpido!':'¡Provocado!');return sig()}
dispara(P,{x:q.x,y:q.y+25},'#ffc84a',1)}
function paso(dt){const k=m.k;m.t+=dt;cd-=dt;tm-=dt;B.hit-=dt;
let vx=(keys.d||0)-(keys.a||0),vy=(keys.s||0)-(keys.w||0);if(meta&&d(meta,P)>5){vx=meta.x-P.x;vy=meta.y-P.y}const l=Math.hypot(vx,vy);P.anda=!!l;if(l){P.x+=vx/l*180*dt;P.y+=vy/l*180*dt;lim(P)}
const otro=al[0];
if(k!='P'&&k!='I'){const guia=id?(rol?otro:P):tanques()[CH.quien];if(m.k!='squall'&&k!='b'&&d(B,guia)>85)ve(B,guia,75,dt);else B.anda=0}
al.forEach((a,n)=>{let o={x:a.hx+B.x+Math.sin(t*.8+n)*28,y:a.hy+Math.cos(t*.6+n*2)*18};
if(n==0)o=rol==0&&k!='P'?{x:B.x+110,y:B.y+40}:{x:B.x+Math.sin(t*.5)*30,y:B.y+65};
if(k=='j')o={x:m.z.x+(n%4)*16-24,y:m.z.y+(n>3?18:-8)};if(k=='s')o={x:Math.cos(n*.9)*235,y:Math.sin(n*.9)*165};if(k=='a')o={x:(n-3)*70,y:185};
if(k=='b')o={x:B.x-Math.cos(m.ang)*(60+n*9)+(n%3-1)*30,y:B.y-Math.sin(m.ang)*(60+n*9)};
if((k=='o'||k=='l')&&Math.abs(o.x-m.z.x)<100)o.x=m.z.x+(n%2?130:-130);
if(k=='S'&&a==m.al&&m.z)o=m.z;if(k=='h')o={x:a.x,y:a.y};
if(!id)o=posCH(a,n);ve(a,o,125,dt);a.cd-=dt;const obj=m.ad&&k=='k'&&m.ad[n%m.ad.length]||B;if(a.cd<=0&&a.e!='✚'){a.cd=1.6+Math.random();dispara(a,obj,'#e8a33d');tiros[tiros.length-1].de=a}
if(k!='h')a.h=Math.min(100,a.h+12*dt)});
tiros=tiros.filter(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;b.v-=dt;
if(b.cura){const a=b.cura,q=d(a,b)||1;b.vx=(a.x-b.x)/q*430;b.vy=(a.y-b.y)/q*430;if(q<20){a.h=Math.min(100,a.h+30);chispa(a,'#6f8',6,'+30');return false}return b.v>0}
const ad=k=='k'&&m.ad.find(e=>d(e,b)<30);if(ad){ad.hit=.15;ad.h-=b.mio?1:.25;chispa(ad,'#fc6',4);if(ad.h<=0){chispa(ad,'#f80',20);m.ad.splice(m.ad.indexOf(ad),1)}return false}
if(d(b,B)<45){const tanque=b.de&&b.de.e=='🛡️',q=b.mio?.7:tanque?.25:.45,quien=b.mio?'TÚ':(tanque?'Tanque':b.de.e=='⚔️'?'Guerrero ':b.de.e=='🏹'?'Cazador ':'Mago ')+(tanque?'':b.de.n);dps[quien]=(dps[quien]||0)+Math.round(q*200);vida=Math.max(i<(id?base.length:CICLO.length+1)?5:0,vida-q);B.hit=.12;chispa({x:B.x+Math.random()*80-40,y:B.y-Math.random()*30},b.mio?'#ffe45c':'#fff',3,String(Math.round(q*200)));return false}return b.v>0});
if(vida<=0)return acaba(true);if(!id)return pasoCH(dt);
if(k=='k'){if(!m.quieto)m.ad.forEach((e,n)=>ve(e,al[5+n%2],32,dt));if(!m.ad.length)return bien(true)}
if(k=='c'){ve(m.z,P,105,dt);if(d(P,m.z)<24)return bien(false)}
if(m.t<m.dur)return;
if(k=='o')return bien(d(P,m.z)>75);if(k=='l')return bien(Math.abs(P.x-m.z.x)>60);if(k=='s')return bien(al.every(a=>d(a,P)>70));if(k=='a')return bien(d(P,B)>190);if(k=='j')return bien(d(P,m.z)<60);if(k=='m')return bien(d(B,m.z)<80);if(k=='h')return bien(al.every(a=>a.h>=70));if(k=='c')return bien(true);
if(k=='b'){const v=Math.atan2(P.y-B.y,P.x-B.x)-m.ang;return bien(Math.abs(Math.atan2(Math.sin(v),Math.cos(v)))>1.7)}bien(false)}
function zona(o,r,c){const q=r*(1+Math.sin(t*7)*.03),X=320+o.x,y=Y(o.y),h=g.createRadialGradient(X,y,0,X,y,q);h.addColorStop(0,c+'22');h.addColorStop(1,c+'99');g.beginPath();g.ellipse(X,y,q,q*.72,0,0,7);g.fillStyle=h;g.fill();g.setLineDash([9,7]);g.lineDashOffset=-t*30;g.strokeStyle=c;g.lineWidth=2.5;g.stroke();g.setLineDash([])}
function barra(x,y,w,h,v,c,txt){g.fillStyle='#000c';g.beginPath();g.roundRect(x-1,y-1,w+2,h+2,4);g.fill();g.fillStyle=c;g.fillRect(x,y,w*Math.max(0,Math.min(1,v)),h);g.fillStyle='#fff4';g.fillRect(x,y,w*Math.max(0,v),h/3);if(txt)letra(txt,x+w/2,y+h/2+1,11)}
function letra(s,x,y,n,c='#fff',max=600){g.font=`bold ${n}px Cinzel,serif`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=3;g.strokeStyle='#000c';g.strokeText(s,x,y,max);g.fillStyle=c;g.fillText(s,x,y,max)}
function pinto(sp,o,tam,fase,flash){const X=320+o.x,y=Y(o.y),salto=o.anda?Math.abs(Math.sin(t*11+fase))*7:0,r=Math.sin(t*3+fase)*.035;g.fillStyle='#0008';g.beginPath();g.ellipse(X,y+3,tam*.22,tam*.08,0,0,7);g.fill();g.save();g.translate(X,y-salto);g.rotate(o.anda?Math.sin(t*11+fase)*.1:0);g.scale(1-r,1+r);if(flash>0)g.filter='brightness(2.2)';g.drawImage(sp,-tam/2,-tam*.8,tam,tam);g.restore()}
function placa(x,y,w,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y+2,w,42,6);g.fill();g.strokeStyle='#3a2508';g.lineWidth=5;g.stroke();g.strokeStyle='#d9a93c';g.lineWidth=2;g.stroke();for(const a of[x+5,x+w-5])for(const b of[y+7,y+39]){g.fillStyle='#ffdf7a';g.beginPath();g.arc(a,b,1.8,0,7);g.fill()}}
function dibuja(dt){const k=m.k,rojo='#ff3b1f';g.setTransform(2,0,0,2,0,0);g.drawImage(fondo,0,0,640,430);
for(let n=0;n<55;n++){const y=((n*79+t*amb[5]*(1+n%3*.3))%430+430)%430,x=(n*137+Math.sin(t+n)*14)%640;g.globalAlpha=.25+n%4*.18;g.fillStyle=amb[4];g.beginPath();g.arc(x,y,1+n%3*.8,0,7);g.fill()}g.globalAlpha=1;
if(DE[id]=='niebla')for(let n=0;n<6;n++){g.fillStyle='#cfd8d214';g.beginPath();g.ellipse((n*150+t*18)%800-80,90+n*55,130,34,0,0,7);g.fill()}
if(k=='o')zona(m.z,75,rojo);if(k=='a')zona(B,190,rojo);if(k=='j')zona(m.z,60,'#3dff6a');if(k=='m'){zona(m.z,80,'#3dff6a');letra('Lleva aquí al jefe',320+m.z.x,Y(m.z.y),12)}if(k=='S'&&m.z)zona(m.z,55,'#3dff6a');
if(k=='l'){g.fillStyle=`rgba(255,60,30,${.3+Math.sin(t*9)*.1})`;g.fillRect(260+m.z.x,40,120,340)}
if(k=='b'){g.beginPath();g.moveTo(320+B.x,Y(B.y));g.ellipse(320+B.x,Y(B.y),260,187,0,m.ang-1.7,m.ang+1.7);g.fillStyle='#ff3b1f55';g.fill()}
if(!id)dibCH();const lista=al.map(a=>({y:a.y,f:()=>{pinto(sprite('a'+a.n+a.e,'#d99a45','',a.e,a.n),a,70,a.n);barra(304+a.x,Y(a.y)-50,32,4,a.h/100,a.h<70?'#fa3':'#3f6');if(k=='s')zona(a,45,rojo);if(k=='S'&&a==m.al){zona(a,24,'#b060ff');letra('☠️',320+a.x,Y(a.y)-64+Math.sin(t*6)*3,18)}if(k=='P'&&a.n==0)letra('❗',320+a.x,Y(a.y)-66,20)}}));
lista.push({y:P.y,f:()=>{zona(P,22,'#4da3ff');pinto(sprite('p'+rol,'#ffd24a','',['🛡️','✚','⚔️'][rol]),P,82,0);barra(302+P.x,Y(P.y)-58,36,5,P.h/100,'#6cf');letra('TÚ',320+P.x,Y(P.y)-68,10)}});
lista.push({y:B.y,f:()=>{if(!(fin_&&fin_.gana&&fin_.t>.8))pinto(sprite('b'+id,TINTE[L[3]],L[1],L[2],id),B,185,1,B.hit)}});
if(k=='k')m.ad.forEach((e,n)=>lista.push({y:e.y,f:()=>{e.hit-=dt;pinto(sprite('e'+L[3],'#4aa3e0','H',m.quieto?'🗿':''),e,80,n*2,e.hit);barra(304+e.x,Y(e.y)-55,32,4,e.h/3,'#f80')}}));
if(k=='c')lista.push({y:m.z.y,f:()=>pinto(sprite('c','#7b3a55','L'),m.z,88,3)});
lista.sort((a,b)=>a.y-b.y).forEach(e=>e.f());
tiros.forEach(b=>{for(let n=2;n>=0;n--){g.save();g.globalAlpha=1-n*.3;g.translate(320+b.x-b.vx*n*.03,Y(b.y)-25-b.vy*n*.02);g.rotate(t*14-n);g.fillStyle=b.c;g.shadowColor=b.c;g.shadowBlur=12;g.beginPath();g.ellipse(0,0,8-n,6-n,0,0,7);g.ellipse(5,-2,4,4,0,0,7);g.fill();g.restore()}});
fx=fx.filter(f=>{f.v-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;g.globalAlpha=Math.max(0,Math.min(1,f.v*2));if(f.txt)letra(f.txt,f.x,f.y,13,f.c);else{f.vy+=300*dt;g.fillStyle=f.c;g.fillRect(f.x,f.y,4,4)}g.globalAlpha=1;return f.v>0});
const tabla=Object.entries(dps).sort((a,b)=>b[1]-a[1]).slice(0,7);g.fillStyle='#000a';g.fillRect(520,46,114,18+tabla.length*13);letra('Daño hecho',577,55,10,'#ffe45c');tabla.forEach(([q,v],k)=>barra(523,65+k*13,108,11,v/Math.max(1,tabla[0][1]),q=='TÚ'?'#c8881a':'#356a9c',`${q.trim()}  ${v}`));barra(170,8,300,16,vida/100,'#e8671c',`${x[0]} · ${Math.ceil(vida)} %`);barra(220,28,200,5,1-m.t/m.dur,'#ffe45c');
const banner=(txt,y,c)=>{const esc=1+Math.max(0,.25-m.t)*1.6,f=g.createLinearGradient(0,0,640,0);f.addColorStop(0,'#0000');f.addColorStop(.5,'#000c');f.addColorStop(1,'#0000');g.fillStyle=f;g.fillRect(0,y,640,26);letra(txt,320,y+14,14*esc,c,610)};
banner(k=='I'?`Clic en el jefe: interrumpe (${m.sit})`:k=='P'?`Clic en el jefe: provoca (${m.sit})`:k=='S'?`Clic en el aliado ☠️: ${m.sol}`:k=='h'?'Clic en los aliados: súbelos a todos a verde':m.sol,40,'#ffe45c');if(tm>0)banner(msg,340,'#ff8a7a');
barra(205,365,230,13,P.h/100,'#e0a83c',`${Math.max(0,P.h)}/100`);
placa(150,383,150,'#2a2019');['w','a','s','d'].forEach((c,n)=>{g.fillStyle=keys[c]?'#ffe45c':'#ddd';g.beginPath();g.roundRect(170+n*29,390,23,20,4);g.fill();letra(c.toUpperCase(),181+n*29,401,12,keys[c]?'#c40':'#fff')});letra('Moverte',225,420,10);
placa(306,383,184,'#2a2019');letra(['🖱️ Clic: atacar','🖱️ Clic: curar / atacar','🖱️ Clic: atacar'][rol],398,400,12);letra(rol==0?'En el jefe: provocar':rol==1?'En ☠️: disipar':'En el jefe: interrumpir',398,419,10);
g.fillStyle='#2a2019';g.fillRect(8,8,30,30);letra(pausa?'▶':'II',23,24,15);
if(fin_){g.fillStyle='#05021acc';g.fillRect(0,0,640,430);letra(pausa?'PAUSA':fin_.gana?'🏆 ¡Jefe rebozado!':'💀 Te han expulsado del grupo',320,140,26,'#ffe45c');
if(fin_){letra(fin_.gana?`Botín: [${BOT[id]||'Cofre misterioso'}]`:fin_.por,320,190,13,fin_.gana?'#d79cff':'#fff');[['Reintentar',170],['Volver',350]].forEach(([s,X])=>{placa(X,240,120,'#8f1d12');letra(s,X+60,264,15)})}}}
const pon=v=>{if(fin_)v=false;pausa=v;G('pausa').hidden=!v;keys={};meta=null};G('p-seguir').onclick=()=>pon(false);G('p-reiniciar').onclick=juega;G('p-salir').onclick=pinta;const alSalir=()=>pon(true);addEventListener('blur',alSalir);
const kd=e=>{if(e.key=='Escape'){e.preventDefault();pon(!pausa);return}const c=e.key.toLowerCase();if('wasd'.includes(c)&&c.length==1){keys[c]=1;meta=null;e.preventDefault()}},ku=e=>delete keys[e.key.toLowerCase()];
addEventListener('keydown',kd);addEventListener('keyup',ku);fin=()=>{vivo=false;removeEventListener('blur',alSalir);removeEventListener('keydown',kd);removeEventListener('keyup',ku)};
const pos=e=>{const r=cv.getBoundingClientRect();return{px:(e.clientX-r.left)/r.width*640,py:(e.clientY-r.top)/r.height*430}},mundo=q=>({x:q.px-320,y:(q.py-218)/.72});
cv.onpointerdown=e=>{const q=pos(e),o=mundo(q);
if(fin_){if(q.py>235&&q.py<292){if(q.px>170&&q.px<290)juega();if(q.px>350&&q.px<470)pinta()}return}
if(pausa)return;if(q.px<42&&q.py<42){pon(true);return}
const blanco={x:o.x,y:(q.py-218)/.72};
if(e.pointerType!='mouse'&&d(o,B)>100&&!al.some(a=>d(o,a)<45)){meta=o;return}toca(blanco)};
cv.onpointermove=e=>{if(meta&&e.buttons)meta=mundo(pos(e))};cv.onpointerup=()=>meta=null;
function bucle(now){if(!vivo)return;if(!cv.offsetParent){fin();return}const dt=Math.min(.05,(now-ant)/1000);ant=now;if(!pausa){t+=dt;if(fin_)fin_.t+=dt;else paso(dt)}dibuja(pausa?0:dt);requestAnimationFrame(bucle)}
sig();requestAnimationFrame(bucle)}
