// Práctica básica (aislada en su propio ámbito)
(()=>{
const L=[
{n:'Fuego en el suelo',t:'suelo',que:'El jefe marca zonas que explotan poco después.',ver:'Círculos naranjas bajo tus pies o cerca.',haz:'Sal del círculo antes de que se llene la barra.',ej:'Onyxia usa ataques de fuego que obligan a moverse.'},
{n:'Separarse',t:'separar',que:'Un efecto salta o daña a quien esté cerca de ti.',ver:'Aviso «¡Sepárense!».',haz:'Aléjate de todos los compañeros 🧝.',ej:'En Well of Sorrow, Power Overwhelming daña a quienes están cerca del afectado.'},
{n:'Juntarse',t:'juntar',que:'Un golpe enorme se reparte entre quienes estén en la marca.',ver:'Zona verde sobre un compañero.',haz:'Métete dentro para compartir el daño.',ej:'Mecánica general de raids.'},
{n:'Interrumpir',t:'Interrumpir',que:'El jefe lanza un hechizo peligroso que se puede cortar.',ver:'Barra de lanzamiento.',haz:'Pulsa Interrumpir antes de que termine.',ej:'Mecánica general de raids.',aviso:'El jefe está lanzando Descarga sombría…'},
{n:'Cambio de tanque',t:'Provocar',que:'Si el tanque muere, pierde amenaza o acumula demasiado daño, otro debe tomar al jefe.',ver:'El jefe deja de mirar al tanque.',haz:'Como segundo tanque, pulsa Provocar.',ej:'Ravus y Darlissa golpean con Ravish: si cae el tanque, hay que provocar enseguida.',aviso:'¡El tanque ha caído! El jefe busca otra víctima.'},
{n:'Disipar',t:'Disipar',que:'Un compañero recibe un veneno o maldición que hay que quitar.',ver:'Icono de efecto negativo sobre él.',haz:'Pulsa Disipar (según tu clase: veneno, maldición o magia).',ej:'Los desarrolladores avisan de que hará falta quitar maldiciones y venenos.',aviso:'☠️ Un compañero está envenenado.'},
{n:'Esbirros y tótems',t:'adds',que:'Aparecen enemigos extra que ayudan al jefe.',ver:'Tótems 🗿 en la arena.',haz:'Toca cada tótem para destruirlo.',ej:'Elder Tangleclaw: destruye sus tótems y guarda defensivas para cerca del 30 % de vida, cuando salen los cuatro.'},
{n:'Límite de tiempo (enrage)',t:'enrage',que:'Si tardas demasiado, el jefe se enfurece y acaba con el grupo.',ver:'Cuenta atrás.',haz:'Pulsa Atacar muy rápido.',ej:'Well of Sorrow se enfurece a los 5 minutos.'},
{n:'Jefe final',t:'mix',que:'Todas las mecánicas mezcladas, 8 aciertos.',ver:'Lee cada aviso.',haz:'Reacciona según lo aprendido.',ej:'Así se siente un combate real.'}];
const $=id=>document.getElementById(id),A=$('arena'),hechas=new Set;
let cur=0,vidas,pts,yo,fin,timer,ronda,activa=false;
const azar=(a,b)=>a+Math.random()*(b-a);
function pon(x,y,d,txt,cls,tag='div'){const e=document.createElement(tag);e.className='u '+(cls||'');e.style.cssText=`left:${x}%;top:${y}%;width:${d}%;height:${d}%`;e.textContent=txt;A.append(e);return e}
const dist=e=>Math.hypot(yo.x-parseFloat(e.style.left),yo.y-parseFloat(e.style.top));
function mueve(x,y){yo.x=x;yo.y=y;yo.el.style.left=x+'%';yo.el.style.top=y+'%'}
A.onclick=e=>{if(!activa)return;const r=A.getBoundingClientRect();mueve((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100)};
function boton(txt,fn){const b=document.createElement('button');b.textContent=txt;b.onclick=fn;$('acciones').append(b);return b}
function menu(){$('menu').innerHTML='';L.forEach((l,i)=>{const b=document.createElement('button');b.textContent=(hechas.has(i)?'✓ ':'')+l.n;b.setAttribute('aria-current',i==cur);b.onclick=()=>abre(i);$('menu').append(b)})}
function limpia(){activa=false;cancelAnimationFrame(timer);clearTimeout(ronda);$('acciones').innerHTML='';$('tiempo').style.width='100%'}
function escena(){A.innerHTML='';pon(50,18,18,'🐉');const p=yo||{x:50,y:70};yo={x:p.x,y:p.y};yo.el=pon(p.x,p.y,9,'🧙');yo.el.id='yo'}
function abre(i){limpia();cur=i;menu();const l=L[i];$('titulo').textContent=l.n;
$('info').innerHTML=[['Qué es',l.que],['Cómo se ve',l.ver],['Qué haces',l.haz],['Ejemplo',l.ej]].map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');
vidas=3;pts=0;yo=null;escena();marcador();$('msg').textContent='';boton('Empezar',empieza).className='go'}
const meta=()=>L[cur].t=='mix'?8:3;
function marcador(){$('vida').textContent='❤️'.repeat(vidas)+'  Aciertos: '+pts+' de '+meta()}
function cuenta(ms){const t0=performance.now();(function f(t){const q=Math.max(0,1-(t-t0)/ms);$('tiempo').style.width=q*100+'%';if(!activa)return;if(q<=0)return fin();timer=requestAnimationFrame(f)})(t0)}
function empieza(){limpia();escena();activa=true;
let t=L[cur].t;if(t=='mix'){const o=L.slice(0,7);t=o[Math.random()*7|0].t}
const l=L.find(x=>x.t==t),ms=cur==8?3200:4000;
if(t=='suelo'){$('msg').textContent='🔥 ¡Sal del fuego!';const z=[pon(yo.x,yo.y,34,'','zona'),pon(azar(25,75),azar(35,75),30,'','zona')];fin=()=>res(z.every(e=>dist(e)>parseFloat(e.style.width)/2),'El fuego te alcanzó.')}
else if(t=='separar'){$('msg').textContent='↔️ ¡Sepárense!';const g=[[yo.x+9,yo.y],[30,50],[70,52]].map(p=>pon(p[0],p[1],9,'🧝'));fin=()=>res(g.every(e=>dist(e)>22),'Estabas demasiado cerca de un compañero.')}
else if(t=='juntar'){$('msg').textContent='🤝 ¡Todos a la marca!';const x=yo.x>50?25:75,y=azar(45,70),z=pon(x,y,28,'🧝','buena');fin=()=>res(dist(z)<=14,'Fuera de la marca: el golpe no se repartió.')}
else if(t=='adds'){$('msg').textContent='🗿 ¡Destruye los tótems!';let q=3;[[22,45],[78,45],[50,82]].forEach(p=>{const b=pon(p[0],p[1],14,'🗿','','button');b.setAttribute('aria-label','Atacar tótem');b.onclick=e=>{e.stopPropagation();if(!activa)return;b.remove();if(!--q)res(true)}});fin=()=>res(false,'Quedaron tótems en pie.')}
else if(t=='enrage'){$('msg').textContent='⏳ ¡Mata al jefe antes de que se enfurezca!';let hp=20;const b=boton('⚔️ Atacar (vida del jefe: 100 %)',()=>{if(!activa)return;hp--;b.textContent=`⚔️ Atacar (vida del jefe: ${hp*5} %)`;if(!hp)res(true)});fin=()=>res(false,'El jefe se enfureció.')}
else{$('msg').textContent=l.aviso;['Interrumpir','Provocar','Disipar','Atacar'].forEach(a=>boton(a,()=>{if(activa)res(a==t,'Esa no era la acción: había que usar '+t+'.')}));fin=()=>res(false,'Tarde: había que usar '+t+'.')}
cuenta(t=='enrage'?6000:ms)}
function res(ok,por){activa=false;cancelAnimationFrame(timer);ok?pts++:vidas--;marcador();$('acciones').innerHTML='';
if(pts>=meta()){hechas.add(cur);menu();$('msg').textContent='🏆 ¡Mecánica superada!';if(cur<8)boton('Siguiente lección',()=>abre(cur+1)).className='go';boton('Repetir',()=>abre(cur));return}
if(!vidas){$('msg').textContent='💀 Wipe. '+por;boton('Reintentar',()=>abre(cur)).className='go';return}
$('msg').textContent=ok?'✅ ¡Bien hecho!':'❌ '+por;ronda=setTimeout(empieza,1800)}
abre(0);
})();
