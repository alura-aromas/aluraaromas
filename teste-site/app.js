(()=>{
/* Pixel do Meta: cole aqui o número (só números). Vazio = desligado. */
const PIXEL='';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const {F,A,Z,I}=window.ALURA,CH='alura-sacola';
const R=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const guarda=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}};
const P={};
A.forEach(a=>{(a.linha==='atmos'?['spray','atmos','kit']:['classica']).forEach(f=>{
 const id=({spray:'spray-',atmos:'vela-',classica:'vela-',kit:'kit-'})[f]+(a.id==='bruma-branca'?'bruma':a.id);
 P[id]={id,a,f,n:a.nome,d:F[f].nome,p:F[f].preco,i:I+({spray:'spray-',kit:'home-spray-'}[f]||'vela-')+a.id+'.webp'}})});
const de=(aroma,f)=>Object.values(P).find(p=>p.a.id===aroma&&p.f===f);
/* de onde a pessoa veio: ?ad=a | b | loja, guardado enquanto ela navega */
const ad=new URLSearchParams(location.search).get('ad');if(ad)guarda('alura-ad',ad);
const AD=({a:'anúncio A',b:'anúncio B',loja:'anúncio para lojas'})[guarda('alura-ad')]||'';
const zap=t=>`https://wa.me/${Z}?text=${encodeURIComponent(t+(AD?`\n\nVim pelo ${AD}.`:''))}`;
$$('a[data-wa]').forEach(a=>a.href=zap(a.dataset.wa));
/* pixel */
let px=false;const ev=(n,d)=>{if(px)fbq('track',n,d)};
function liga(){if(!PIXEL||px)return;!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',PIXEL);px=true;ev('PageView')}
if(PIXEL){let ok=null;try{ok=localStorage.getItem('alura-cookies')}catch(e){}
 if(ok==='sim')liga();else if(!ok){const d=document.createElement('div');d.className='ck-aviso';d.innerHTML='<p>Podemos contar as visitas dos nossos anúncios? Usamos um cookie do Meta só para isso.</p><div class="acoes"><button class="btn" data-ck="sim">Pode</button><button class="btn vaz" data-ck="nao">Não, obrigada</button></div>';document.body.append(d)}}
/* momentos */
let C={};try{const x=JSON.parse(localStorage.getItem(CH))||{};for(const k in x)if(P[k]&&x[k]>0)C[k]=Math.floor(x[k])}catch(e){}
function momentos(){
 try{localStorage.setItem(CH,JSON.stringify(C))}catch(e){}
 const k=Object.keys(C),n=k.reduce((s,i)=>s+C[i],0),t=k.reduce((s,i)=>s+C[i]*P[i].p,0);
 $('#n').textContent=n;$('#barra').hidden=!n;$('#bt').textContent=`${n} ${n>1?'momentos reservados':'momento reservado'}, ${R(t)}`;
 $('#itens').innerHTML=k.map(i=>{const p=P[i];return`<li><img src="${p.i}" alt=""><div><b>${p.n}</b><small>${p.d}<br>${R(p.p*C[i])}</small></div><div class="qt"><button type="button" data-menos="${i}" aria-label="Tirar um ${p.n}">−</button><span>${C[i]}</span><button type="button" data-mais="${i}" aria-label="Mais um ${p.n}">+</button></div></li>`}).join('');
 $('#vazio').hidden=!!n;$('#cheio').hidden=!n;$('#total').textContent=R(t);
 const v=k.map(i=>P[i]).find(p=>p.f==='atmos'&&!C[de(p.a.id,'spray').id]&&!C[de(p.a.id,'kit').id]);
 const s=v?de(v.a.id,'spray'):n?Object.values(P).find(p=>p.f==='spray'&&!k.some(i=>P[i].a.id===p.a.id)):null;
 $('#mais').innerHTML=s?`<div class="mais"><img src="${s.i}" alt=""><span>${s.n} em home spray<br>${R(s.p)}</span><button type="button" data-a="${s.id}">Juntar</button></div>`:'';
 $('#env').href=zap(`Oi, Jenifer! Reservei meus momentos no site da Alura:\n\n${k.map(i=>`• ${C[i]}x ${P[i].n}, ${P[i].d}: ${R(P[i].p*C[i])}`).join('\n')}\n\nTotal: ${R(t)}, sem a entrega${$('#ba').value.trim()?`\nMeu bairro ou cidade: ${$('#ba').value.trim()}`:''}${$('#pr').checked?'\nÉ para presente.':''}${$('#cm').value?`\nComo conheci a Alura: ${$('#cm').value}.`:''}\n\nO que você tem pronto e quanto fica a entrega?`)}
const soma=i=>{C[i]=(C[i]||0)+1;momentos();ev('AddToCart',{content_ids:[i],content_type:'product',value:P[i].p,currency:'BRL'})};
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const x=b.dataset;
 if(b.href&&b.href.startsWith('https://wa.me/'+Z))ev('Contact');
 if('a' in x){soma(x.a);if(!$('#gav').open){const t=b.textContent;b.textContent='Reservado';setTimeout(()=>b.textContent=t,1600)}}
 else if('abre' in x)$('#gav').showModal();
 else if('fecha' in x)$('#gav').close();
 else if('mais' in x){C[x.mais]++;momentos()}
 else if('menos' in x){if(--C[x.menos]<1)delete C[x.menos];momentos()}
 else if('ck' in x){try{localStorage.setItem('alura-cookies',x.ck)}catch(e){}if(x.ck==='sim')liga();b.closest('.ck-aviso').remove()}
 else if('menu' in x){const on=$('#nav').classList.toggle('on');b.setAttribute('aria-expanded',on)}});
$('#gav').addEventListener('click',e=>{if(e.target===$('#gav'))$('#gav').close()});
['#ba','#pr','#cm'].forEach(i=>$(i).addEventListener('input',momentos));
momentos();
/* abertura: a agenda. O momento dela entra no lugar certo do dia. */
const ag=$('#agenda');if(ag){
 const M={dormiu:[21,'A casa dormiu','vespera','classica',"A louça pode esperar. O silêncio, não."],banho:[20,'Um banho demorado','bruma-branca','classica','Porta fechada, água quente e cheiro de roupa limpa.'],cafe:[16,'Um café, sentada','caramelatto','classica','E quente, que é para isso que ele foi feito.'],chegar:[19,'Chegar em casa cheirosa','oceano','spray','Uma borrifada e a casa também cuida de você.'],jantar:[20,'Um jantar sem pressa','rubi','atmos','Luz baixa, música e ninguém pedindo a sobremesa.'],cedo:[6,'Antes de todo mundo acordar','gaia','classica','Cheiro de mato e a janela só sua.']};
 const mostra=(k,anima)=>{const[h,t,ar,f,fr]=M[k],p=de(ar,f),li=[...ag.children],meu=ag.querySelector('.meu'),y=new Map(li.map(l=>[l,l.getBoundingClientRect().top]));
  meu.dataset.h=h;meu.children[0].textContent=h+'h';meu.children[1].textContent=t;
  li.sort((a,b)=>a.dataset.h-b.dataset.h).forEach(l=>ag.append(l));
  if(anima&&!matchMedia('(prefers-reduced-motion:reduce)').matches)li.forEach(l=>{const d=y.get(l)-l.getBoundingClientRect().top;if(d)l.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)'})});
  const s=$('#sug');s.style.cssText=`--c:${p.a.cor};--t:${p.a.tinta}`;s.innerHTML=`<img src="${p.i}" alt="${p.d} ${p.n}, Alura Aromas" width="900" height="900"><div><h2>${p.n}</h2><p>${fr} ${p.a.notas}.</p><p>${p.d}, <b>${R(p.p)}</b></p><button class="btn claro" type="button" data-a="${p.id}">Reservar momento</button><a href="aroma-${ar}.html">Conhecer o aroma</a></div>`;
  $$('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===k))};
 $$('[data-m]').forEach(b=>b.addEventListener('click',()=>mostra(b.dataset.m,true)));mostra('dormiu')}
/* catálogo: filtro por clima */
const cl=$('#clima');if(cl)cl.addEventListener('change',()=>{$$('.pd').forEach(p=>p.hidden=cl.value&&!p.dataset.c.split(' ').includes(cl.value));$$('.grupo').forEach(g=>g.hidden=!g.querySelector('.pd:not([hidden])'))});
/* página do aroma: formato */
const op=$('#ops');if(op){const muda=()=>{const p=P[op.querySelector(':checked').value];$('#reserva').dataset.a=p.id;const i=$('#foto'),src=p.f==='spray'?I+'home-spray-'+p.a.id+'.webp':p.i;$('#leg').textContent=p.f==='spray'?'Na foto, o spray está ao lado da vela. Aqui você reserva só o spray.':'';if(!i.src.endsWith(src)){i.src=src;i.alt=`${p.d} ${p.n}, Alura Aromas`}};op.addEventListener('change',muda);
 const f=new URLSearchParams(location.search).get('f'),r=f&&op.querySelector(`[data-f="${f}"]`);if(r)r.checked=true;muda()}
/* descubra o seu */
const q=$('#perg');if(q){const E={};
 const outro={vespera:'rubi','bruma-branca':'oceano',caramelatto:'rubi',gaia:'aura'};
 q.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;E[b.dataset.q]=b.dataset.v;$$(`[data-q="${b.dataset.q}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));
  if(!E.cheiro||!E.jeito||!E.quem)return;
  let ar=E.cheiro,nota='';const atm=['aura','oceano','rubi'];
  if(E.jeito!=='vela'&&!atm.includes(ar)){const o=A.find(a=>a.id===ar);nota=`${o.nome} é o cheiro que você descreveu, e por enquanto só existe em vela. Para ${E.jeito==='spray'?'borrifar':'ter vela e spray do mesmo aroma'}, sugerimos este.`;ar=outro[ar]}
  const p=de(ar,E.jeito==='spray'?'spray':E.jeito==='kit'?'kit':atm.includes(ar)?'atmos':'classica');
  const quem={mim:p.a.momento,presente:'Marque “é para presente” nos seus momentos e a Jenifer prepara com sacola e tag.',espaco:'Boa escolha para a recepção, o consultório ou o estúdio.'}[E.quem];
  const r=$('#resu');r.hidden=false;r.style.cssText=`--c:${p.a.cor};--t:${p.a.tinta}`;r.innerHTML=`<img src="${p.i}" alt="${p.d} ${p.n}"><div><h2>${p.n}</h2>${nota?`<p>${nota}</p>`:''}<p>${p.a.notas}. ${quem}</p><p>${p.d}, <b>${R(p.p)}</b></p><div class="acoes"><button class="btn" type="button" data-a="${p.id}">Reservar momento</button><a href="aroma-${ar}.html?f=${p.f}">Conhecer o aroma</a></div></div>`;
  r.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})}
/* a semana */
const sm=$('#semana');if(sm){const D=[['Segunda','seg','vela-aura','Para abrir a janela e dar o primeiro passo.'],['Terça','ter','vela-gaia','Cheiro de mato para renovar a casa.'],['Quarta','qua','vela-caramelatto','Meio da semana. Sentar cinco minutos. Ou três.'],['Quinta','qui','vela-vespera','Falta pouco. A casa baixa o volume, ou tenta.'],['Sexta','sex','vela-rubi','Luz baixa, música e uma noite reservada a você.'],['Sábado','sáb','vela-bruma','Lençol trocado. A bagunça a gente vê depois.'],['Domingo','dom','vela-oceano','Para respirar antes de recomeçar.']],L=new Set([(new Date().getDay()+6)%7]);
 sm.innerHTML=D.map((d,i)=>`<button class="dia" type="button" data-d="${i}" aria-label="${d[0]}"><i></i>${d[1]}</button>`).join('');
 const des=()=>{$$('.dia').forEach((b,i)=>b.setAttribute('aria-pressed',L.has(i)));const l=[...L].sort(),f=l.filter(i=>!C[D[i][2]]);
  $('#luzes').innerHTML=l.map(i=>{const p=P[D[i][2]];return`<li><img src="${p.i}" alt=""><div><b>${D[i][0]}, com ${p.n}</b><span>${D[i][3]}</span></div><em>${C[p.id]?'Reservado':R(p.p)}</em></li>`}).join('');
  const b=$('#rsem');b.hidden=!f.length;b.textContent=f.length>1?`Reservar estes ${f.length} momentos`:'Reservar este momento';$('#toda').textContent=L.size===7?'Apagar todas':'Acender a semana inteira'};
 sm.addEventListener('click',e=>{const b=e.target.closest('.dia');if(!b)return;const i=+b.dataset.d;L.has(i)?L.delete(i):L.add(i);des()});
 $('#toda').addEventListener('click',()=>{if(L.size===7)L.clear();else D.forEach((_,i)=>L.add(i));des()});
 $('#rsem').addEventListener('click',()=>{L.forEach(i=>{if(!C[D[i][2]])C[D[i][2]]=1});momentos();des()});des()}
})();
