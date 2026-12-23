const G=i=>document.getElementById(i),N=['Tanque','Sanador','DPS'];
let raid=Object.keys(R)[0],boss=0,rol=2,cola,n,ok,total;
const mez=a=>a.sort(()=>Math.random()-.5),par=x=>x.split('|').map(y=>y.split('>'));
function bot(c,t,on,fn){const b=document.createElement('button');b.textContent=t;if(on)b.setAttribute('aria-current','true');b.onclick=fn;c.append(b);return b}
const PORTADA={};function tabs(){const c=G('tabs');c.innerHTML='';[...Object.keys(R),'Práctica básica'].forEach(k=>{const e=bot(c,k,k==raid,()=>{raid=k;boss=0;pinta()});if(R[k])e.style.backgroundImage=`linear-gradient(#0002,#000c),url(${PORTADA[k]||(PORTADA[k]=sala([0,9,22][Object.keys(R).indexOf(k)]).toDataURL())})`})}
function pinta(){document.body.dataset.raid=Object.keys(R).indexOf(raid);tabs();const b=!R[raid];G('basico').hidden=!b;G('raids').hidden=b;if(b)return;
if(fin)fin();const c=G('bosses');c.innerHTML='';R[raid].forEach((x,i)=>{const e=bot(c,'',i==boss,()=>{boss=i;pinta()}),im=new Image();im.src=retrato(idBoss(x));im.alt=x[0];e.title=x[0];e.append(im)});
const r=G('roles');r.innerHTML='';N.forEach((x,i)=>bot(r,x,i==rol,()=>{rol=i;pinta()}));
const x=R[raid][boss],id=idBoss(x),n=R[raid].length;G('nombre').textContent=x[0]+'';
G('aviso').textContent=x[4]?'Aún sin tácticas probadas: los consejos se deducen de sus habilidades.':'';
const z=G('sel');z.innerHTML=`<p>${LORE[id]}</p><img alt="" src="${retrato(id)}"><nav></nav>`;const v=z.querySelector('nav'),ir=k=>{boss=(boss+k+n)%n;pinta()};
bot(v,'←',0,()=>ir(-1));bot(v,'⚔️ ¡Al combate!',0,juega).id='play';bot(v,'→',0,()=>ir(1));
G('ficha').innerHTML=par(x[rol+1]).map(([a,d])=>`<dt>${a}</dt><dd>${d}</dd>`).join('');G('juego').innerHTML=''}
