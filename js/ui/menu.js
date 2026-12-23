const G=i=>document.getElementById(i),N=['Tanque','Sanador','DPS'];
let raid=Object.keys(R)[0],boss=0,rol=2,cola,n,ok,total;
const mez=a=>a.sort(()=>Math.random()-.5),par=x=>x.split('|').map(y=>y.split('>'));
function bot(c,t,on,fn){const b=document.createElement('button');b.textContent=t;if(on)b.setAttribute('aria-current','true');b.onclick=fn;c.append(b);return b}
// Navegación entre pantallas
const PANTALLAS=['titulo-juego','raids','jefes','ayuda','academia','combate'],PORTADA={};
let pantalla='titulo-juego';
function mostrar(id){if(id!='combate'&&fin)fin();pantalla=id;PANTALLAS.forEach(p=>G(p).hidden=p!=id)}
function completa(){const d=document;d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen?.()}
function atras(){mostrar(pantalla=='jefes'?'raids':'titulo-juego')}
function elegirRaid(){delete document.body.dataset.raid;tabs();mostrar('raids')}
function tabs(){const c=G('tabs');c.innerHTML='';Object.keys(R).forEach((k,n)=>{const e=bot(c,k,0,()=>{raid=k;boss=0;pinta()});e.style.backgroundImage=`linear-gradient(#0001,#000d),url(${PORTADA[k]||(PORTADA[k]=sala([0,9,22][n]).toDataURL())})`})}
function pinta(){mostrar('jefes');document.body.dataset.raid=Object.keys(R).indexOf(raid);
const c=G('bosses');c.innerHTML='';R[raid].forEach((x,i)=>{const e=bot(c,'',i==boss,()=>{boss=i;pinta()}),im=new Image();im.src=retrato(idBoss(x));im.alt=x[0];e.title=x[0];e.append(im)});
const ro=G('roles');ro.innerHTML='';N.forEach((x,i)=>bot(ro,x,i==rol,()=>{rol=i;pinta()}));
const x=R[raid][boss],id=idBoss(x);G('nombre').textContent=x[0];
G('aviso').textContent=x[4]?'Aún sin tácticas probadas: los consejos se deducen de sus habilidades.':'';
const z=G('sel');z.innerHTML=`<img alt="" src="${retrato(id)}"><p>${LORE[id]}</p>`;bot(z,'⚔️ ¡Al combate!',0,juega).className='go';
G('ficha').innerHTML=par(x[rol+1]).map(([a,d])=>`<dt>${a}</dt><dd>${d}</dd>`).join('')}
function cambia(k){const n=R[raid].length;boss=(boss+k+n)%n;pinta()}
function iniciarMenus(){G('b-jugar').onclick=elegirRaid;G('b-academia').onclick=()=>mostrar('academia');G('b-ayuda').onclick=()=>mostrar('ayuda');G('b-completa').onclick=G('p-completa').onclick=completa;
document.querySelectorAll('.volver').forEach(b=>b.onclick=atras);
addEventListener('keydown',e=>{if(pantalla=='combate')return;if(e.key=='Escape')atras();if(pantalla=='jefes'){if(e.key=='ArrowLeft')cambia(-1);if(e.key=='ArrowRight')cambia(1);if(e.key=='Enter'&&e.target.tagName!='BUTTON')juega()}})}
