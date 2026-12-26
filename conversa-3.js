// Conversa da Alura e pagamento pela InfinitePay. O servidor é o Worker alura-atendimento, na Cloudflare.
// Tudo que vem do servidor entra como texto, nunca como HTML.
(() => {
  const A = window.ALURA; if (!A) return;
  const API = 'https://alura-atendimento.evandrobpjaconi.workers.dev/api/', PEDIDO = 'alura-pedido';
  const AQUI = document.currentScript.src;
  const TESTE = /\/teste-/.test(location.pathname), PAGINA = location.origin + location.pathname;
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const manda = (rota, corpo) => fetch(API + rota, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) }).then(async r => ({ ok: r.ok, s: r.status, j: await r.json().catch(() => ({})) }));
  const zap = t => 'https://wa.me/' + A.FONE + '?text=' + encodeURIComponent(t + (A.AD ? '\nVim pelo ' + A.AD + '.' : ''));
  document.head.append(el('style', null, `
.cv{position:fixed;right:16px;bottom:104px;z-index:44;display:flex;flex-direction:column;align-items:flex-end}
.cv-b{--b1:36px 58px 30px 66px/42px 30px 40px 26px;--b2:58px 34px 62px 32px/28px 42px 26px 40px;--b3:44px 70px 40px 48px/34px 28px 44px 32px;position:relative;isolation:isolate;display:flex;align-items:center;gap:9px;min-height:60px;padding:0 28px 0 22px;border:0;background:none;color:#fff8ea;font:400 18px/1 Alura,Georgia,serif;letter-spacing:.02em;cursor:pointer;-webkit-tap-highlight-color:transparent}
.cv-b::before,.cv-b::after{content:"";position:absolute;z-index:-1;animation:cvb 13s ease-in-out infinite alternate}
.cv-b::before{inset:0;border-radius:var(--b1);background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75 .5' numOctaves='3' seed='4'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 .96 0 0 0 0 .82 0 0 0 .62 -.27'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E"),radial-gradient(120% 150% at 18% 0,#7f8463,#5b6145 52%,#454a34);box-shadow:0 14px 30px #462d1c47,inset 0 1px 0 #ffffff38}
.cv-b::after{inset:-6px -7px -5px -5px;border:1.3px solid #6b705399;border-radius:var(--b3);animation-duration:17s;animation-direction:alternate-reverse}
@keyframes cvb{0%{border-radius:var(--b1)}50%{border-radius:var(--b2)}100%{border-radius:var(--b3)}}
.cv{display:flex;flex-direction:column;align-items:flex-end;gap:14px}.cv-b{transition:transform .4s cubic-bezier(.3,.9,.3,1),opacity .3s}.cv.some .cv-b{transform:translateY(150%);opacity:0;pointer-events:none}
.cv-q{position:relative;display:flex;align-items:flex-start;gap:2px;max-width:min(310px,calc(100vw - 40px));padding:15px 6px 16px 20px;background:#fffaf0;color:#2d2118;border-radius:30px 22px 9px 34px/26px 32px 11px 28px;box-shadow:0 18px 44px #3c281a40,inset 0 0 0 1px #5c453022;transform-origin:92% 100%;animation:cvq .5s cubic-bezier(.2,1.35,.4,1)}@keyframes cvq{from{opacity:0;transform:translateY(14px) scale(.86)}}
.cv-q button{all:unset;box-sizing:border-box;cursor:pointer}.cv-q button:first-child{font:italic 400 18px/1.32 Alura,Georgia,serif;text-wrap:pretty}.cv-q button:last-child{flex:none;width:40px;height:40px;margin:-10px 0 -12px;text-align:center;font:400 21px/40px Arial,sans-serif;color:#7a6049}.cv-q button:focus-visible{outline:2px solid #2d2118;outline-offset:3px;border-radius:8px}
@media(prefers-reduced-motion:reduce){.cv-q{animation:none}.cv-b{transition:none}}
.cv-b i{width:17px;height:27px;margin:-5px 0 0;background:url("${new URL('assets/chama.webp', AQUI)}") 50% 0/contain no-repeat;transform-origin:50% 88%;animation:cvc 1.9s ease-in-out infinite alternate}@keyframes cvc{0%{rotate:-3deg}50%{scale:.95 1.07}100%{rotate:3deg}}
.cv-b:hover::before{filter:brightness(1.09)}.cv-b:focus-visible{outline:2px solid #2d2118;outline-offset:8px;border-radius:30px}@media(prefers-reduced-motion:reduce){.cv-b::before,.cv-b::after,.cv-b i{animation:none}}
.cv.on .cv-b{display:none}.cv-p{width:min(390px,calc(100vw - 24px));height:min(600px,calc(100dvh - 130px));display:flex;flex-direction:column;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:26px;overflow:hidden;box-shadow:0 28px 80px rgba(60,40,20,.36)}
.cv-t{display:flex;align-items:center;justify-content:space-between;padding:14px 10px 12px 22px;border-bottom:1px solid var(--line)}.cv-t p{margin:0;font:400 22px/1.15 Georgia,serif}.cv-t button{width:44px;height:44px;border:0;background:none;color:var(--ink);font:26px/1 Arial;cursor:pointer}
.cv-l{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.cv-m{max-width:86%;padding:12px 15px;border-radius:18px;font:400 15.5px/1.5 Arial,sans-serif;white-space:pre-wrap;overflow-wrap:anywhere}.cv-a{align-self:flex-start;background:#fffaf0;border:1px solid var(--line);border-bottom-left-radius:5px}.cv-v{align-self:flex-end;background:var(--olive);color:#fff8ea;border-bottom-right-radius:5px}.cv-w{opacity:.6}
.cv-c{align-self:flex-start;display:grid;grid-template-columns:62px 1fr;gap:4px 12px;align-items:center;width:min(300px,94%);padding:10px;border-radius:18px;background:rgba(100,104,76,.12)}.cv-c img{grid-row:span 2;width:62px;height:62px;border-radius:12px;object-fit:cover}.cv-c span{font:400 13.5px/1.35 Arial,sans-serif;color:var(--muted)}.cv-c b{display:block;font:400 18px/1.2 Georgia,serif;color:var(--ink)}.cv-c button{grid-column:1/-1;min-height:44px;margin-top:6px;border:0;border-radius:99px;background:var(--brown);color:#fff5e8;font:700 14px/1 Arial,sans-serif;cursor:pointer}
.cv-f{display:flex;gap:8px;padding:10px 14px 6px;border-top:1px solid var(--line)}.cv-f textarea{flex:1;min-width:0;height:46px;resize:none;padding:12px 14px;border:1px solid rgba(92,69,48,.3);border-radius:18px;background:#fffaf0;color:var(--ink);font:400 16px/1.3 Arial,sans-serif}.cv-f button{min-width:78px;border:0;border-radius:99px;background:var(--brown);color:#fff5e8;font:700 14px/1 Arial,sans-serif;cursor:pointer}.cv-f button:disabled{opacity:.5}
.cv-z{align-self:center;padding:9px 12px;font:700 14px/1.2 Arial,sans-serif;color:var(--brown);text-decoration:underline;text-underline-offset:4px}.cv-n{margin:0;padding:0 18px 13px;text-align:center;font:400 12px/1.4 Arial,sans-serif;color:var(--muted)}
#pagar{width:100%;min-height:48px;margin-top:10px;border:0;cursor:pointer}#pagar+p{margin-bottom:0!important}
#ob{margin:auto;width:min(460px,calc(100% - 24px));border-radius:26px;padding:34px 28px;text-align:center}#ob p{font:400 16px/1.55 Arial,sans-serif;color:var(--muted)}#ob .btn{display:flex;border:0;margin-inline:auto}#ob{position:fixed;overflow:auto}#ob .title{padding-inline:14px;font-size:clamp(28px,7.4vw,34px)!important;line-height:1.15!important}#ob p{margin:14px 0 22px!important;text-wrap:balance}#ob .btn.btn.btn{padding-inline:16px!important}.ob-v.ob-v.ob-v.ob-v{position:fixed!important;z-index:45;top:14px;left:16px}.ob-v[hidden]{display:none!important}.ob-x{position:absolute;top:8px;right:10px;width:46px;height:46px;border:0;background:none;color:var(--ink);font:28px/1 Arial,sans-serif;cursor:pointer}.ob-s{margin-top:18px;min-height:44px;padding:8px 14px;border:0;background:none;color:#6b4a2d;font:italic 400 17px/1.2 Alura,Georgia,serif;text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:1px;cursor:pointer}.ob-x:focus-visible,.ob-s:focus-visible{outline:2px solid #2d2118;outline-offset:2px;border-radius:12px}
.cv-p:focus{outline:0}.cv-n button{border:0;background:none;padding:8px 4px;margin:-8px 0;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.cv-n span{display:block;margin-top:4px}
.cv-f button,.cv-c button{border-radius:22px 32px 20px 28px/26px 20px 27px 19px!important}
@media(min-width:861px){.cv{right:24px;bottom:24px}.cv-p{height:min(620px,calc(100dvh - 48px))}}
.cv.on{z-index:60}
@media(max-width:860px){.cv{right:14px;bottom:84px}.cv-b{--b1:58% 42% 47% 53%/48% 57% 43% 52%;--b2:45% 55% 58% 42%/56% 44% 56% 44%;--b3:54% 46% 42% 58%/43% 54% 46% 57%;width:56px;height:54px;min-height:0;padding:0;justify-content:center;font-size:0;gap:0}.cv-b span{display:none}.cv-b i{width:20px;height:32px;margin-top:-6px}
.cv.on{left:max(10px,calc(100vw - 440px));right:10px;bottom:calc(10px + var(--sobe,0px));align-items:stretch}.cv-p{width:auto;height:min(500px,calc(var(--alt,100dvh) - 20px));border-radius:22px}
.cv-t{padding:4px 4px 4px 16px}.cv-t p{font-size:18px}.cv-l{padding:12px}.cv-m{font-size:15px;line-height:1.45;padding:10px 13px}.cv-f{padding:8px 10px 2px}.cv-f textarea{height:44px;padding:10px 12px}.cv-f button{min-width:70px}.cv-z{padding:9px 12px 7px;font-size:13px}.cv-n{padding:0 12px 9px;font-size:11px}}`));

  // Conversa
  const toque = matchMedia('(pointer:coarse)').matches, vv = window.visualViewport;
  // No celular o teclado só abre quando a pessoa toca no campo; aí a janela se ajusta ao espaço que sobra.
  const encaixa = () => { if (!vv || !toque) return; const sobra = Math.max(0, innerHeight - vv.height - vv.offsetTop); raiz.style.setProperty('--sobe', sobra + 'px'); raiz.style.setProperty('--alt', vv.height + 'px'); lista.scrollTop = lista.scrollHeight; };
  if (vv) { vv.addEventListener('resize', () => encaixa()); vv.addEventListener('scroll', () => encaixa()); }
  const conversa = [], id = crypto.randomUUID ? crypto.randomUUID() : ''; let ocupado = false;
  const raiz = el('div', 'cv'), abrir = el('button', 'cv-b'), p = el('section', 'cv-p'); p.hidden = true; p.tabIndex = -1; p.id = 'conversa'; p.setAttribute('aria-label', 'Conversa com a Alura');
  abrir.type = 'button'; abrir.setAttribute('aria-expanded', 'false'); abrir.setAttribute('aria-controls', 'conversa'); abrir.append(el('i'), 'Converse', el('span', null, 'com a Alura')); abrir.setAttribute('aria-label', 'Converse com a Alura');
  const topo = el('div', 'cv-t'), x = el('button', null, '×'); x.type = 'button'; x.setAttribute('aria-label', 'Fechar conversa'); topo.append(el('p', null, 'Converse com a Alura'), x);
  const lista = el('div', 'cv-l'); lista.setAttribute('role', 'log'); lista.setAttribute('aria-live', 'polite');
  const f = el('form', 'cv-f'), campo = el('textarea'), ok = el('button', null, 'Enviar'); campo.maxLength = 1200; campo.placeholder = 'Escreva aqui'; campo.setAttribute('aria-label', 'Sua mensagem'); ok.type = 'submit'; f.append(campo, ok);
  const jen = el('a', 'cv-z', 'Falar direto com a Jenifer'); jen.target = '_blank'; jen.rel = 'noopener'; jen.href = zap('Oi, Jenifer! Estou no catálogo da Alura e queria falar com você.');
  const nota0 = el('p', 'cv-n', 'IA da Sapiência. '), pri = el('button', null, 'Privacidade'), prt = el('span', null, 'As perguntas ficam guardadas sem nome nem contato, para melhorar o atendimento. Não envie dados pessoais.'); pri.type = 'button'; pri.setAttribute('aria-expanded', 'false'); prt.hidden = true; pri.onclick = () => { prt.hidden = !prt.hidden; pri.setAttribute('aria-expanded', String(!prt.hidden)); }; nota0.append(pri, prt);
  p.append(topo, lista, f, jen, nota0);
  raiz.append(p, abrir); document.body.append(raiz);
  const fala = (q, t) => { const b = el('div', 'cv-m cv-' + q, t); lista.append(b); lista.scrollTop = lista.scrollHeight; return b; };
  const alterna = v => { if (v) { tiraToque(); if (!lista.childElementCount) { const t = leitura(); abre(OI + t.texto); } mede('chat_aberto'); } raiz.classList.remove('some'); p.hidden = !v; raiz.classList.toggle('on', v); abrir.setAttribute('aria-expanded', String(v)); v ? (toque ? p.focus({ preventScroll: true }) : campo.focus()) : abrir.focus({ preventScroll: true }); encaixa(); };
  abrir.onclick = () => alterna(true); x.onclick = () => alterna(false);
  document.addEventListener('click', e => { if (e.target.closest('[data-conversa]')) alterna(true); });
  // "Tirar uma dúvida" abre a conversa já falando do aroma. Sem este arquivo, o link leva ao WhatsApp da Jenifer.
  document.addEventListener('click', e => {
    const d = e.target.closest('[data-duvida]'), a = d && A.by(d.dataset.duvida); if (!a) return; e.preventDefault();
    const det = document.getElementById('det'); if (det && det.open) det.close();
    const t = `O que você quer saber sobre ${a.n}? Conto do aroma, do momento que combina com ele ou do refil.`, u = conversa[conversa.length - 1];
    if (!u || u.texto !== t) abre(lista.childElementCount ? t : 'Oi! ' + t);
    alterna(true); campo.placeholder = 'Pergunte sobre ' + a.n;
  });
  p.addEventListener('keydown', e => { if (e.key === 'Escape') alterna(false); });
  campo.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } });
  // Jornada (5 A's): o mesmo modelo do assistente da Sapiência. O botão some enquanto a pessoa rola e volta quando ela para.
  // Quando o comportamento mostra dúvida, ele oferece ajuda com uma pergunta sobre o que está na tela.
  // Sinais: parou, releu, comparou aromas, fechou os momentos sem enviar, está saindo. No máximo 2 toques, e um "×" encerra.
  // Fica só na memória da página: sem cookie. Para a base vai só o tipo do sinal, nunca o que a pessoa escreve.
  const OI = 'Oi! Eu ajudo a Jenifer por aqui. ', nome = i => (document.querySelector('#' + i + ' .chapter-name') || {}).textContent;
  const PARTES = {
    inicio: ['assimilacao', 'Que momento do seu dia você quer deixar mais gostoso?'],
    conheca: ['assimilacao', 'Onde você se sente mais em paz na sua casa? Eu acho o aroma desse lugar.'],
    ritual: ['atracao', 'Como é a sua noite ideal? Me conta e eu digo qual vela combina.'],
    lancamento: ['atracao', 'O que você quer que as pessoas sintam ao entrar na sua casa?'],
    'velas-atmos': ['arguicao', 'Ficou entre dois aromas? Me conta o momento e eu escolho com você.'],
    kits: ['acao', 'É para a sua casa ou para presente? Eu monto o kit com você.'],
    catalogo: ['arguicao', 'Qual cena combina mais com você hoje? Eu te mostro o aroma dela.'],
    semana: ['arguicao', 'Qual dia da sua semana merece um momento só seu?'],
    quem: ['atracao', 'E o seu momento, onde é? A Jenifer tem uma vela para ele.'],
    refil: ['arguicao', 'Quer saber como a sua próxima vela sai com desconto?'],
    presentes: ['acao', 'Para quem é o presente? Me conta como a pessoa é e eu sugiro o aroma.'],
    clientes: ['apologia', 'Qual aroma faria a sua casa virar assunto?'],
    lojas: ['acao', 'Como é o seu espaço? Eu te ajudo a escolher o aroma para receber as suas clientes.'],
  };
  const AROMAS = ['vela-aura', 'vela-oceano', 'vela-rubi', 'vespera', 'bruma', 'caramelatto', 'gaia'];
  const nasceu = Date.now(), vistos = new Set(), olhou = new Map(); let toques = 0, ultimo = 0, dispensou = false, balao = null, balaoY = 0, parado, volta, releu, yy = scrollY, dir = 0, viradas = [];
  const noMeio = i => { const e = document.getElementById(i); if (!e) return false; const r = e.getBoundingClientRect(), m = innerHeight / 2; return r.top <= m && r.bottom >= m && r.left < innerWidth / 2 && r.right > innerWidth / 2; };
  const leitura = () => {
    const a = AROMAS.find(noMeio); if (a) { const n = nome(a); return { secao: a, etapa: 'arguicao', texto: `Quer saber se ${n} combina com o seu momento? Me conta como ele é.` }; }
    const s = Object.keys(PARTES).find(noMeio) || 'inicio'; return { secao: s, etapa: PARTES[s][0], texto: PARTES[s][1] };
  };
  const mede = (tipo, d) => { const l = leitura(); if (window.ALURA_MEDIDA) ALURA_MEDIDA(tipo, { secao: l.secao, jornada: l.etapa, ...d }); };
  const abre = t => { fala('a', t); conversa.push({ papel: 'assistente', texto: t }); };
  const tiraToque = () => { if (balao) { balao.remove(); balao = null; } };
  const toca = (motivo, texto, etapa) => {
    const l = { ...leitura(), ...(texto && { texto }), ...(etapa && { etapa }) }, chave = texto ? motivo : l.secao, agora = Date.now();
    if (!p.hidden || dispensou || toques >= 2 || document.hidden || document.querySelector('dialog[open]') || vistos.has(chave)) return;
    if (agora - nasceu < 8000 || agora - ultimo < 45000) return;
    vistos.add(chave); toques++; ultimo = agora; mede('toque', { jornada: l.etapa, alvo: motivo }); tiraToque();
    const b = el('div', 'cv-q'), ir = el('button', null, l.texto), nao = el('button', null, '×'); ir.type = nao.type = 'button'; nao.setAttribute('aria-label', 'Dispensar'); b.setAttribute('role', 'status'); b.append(ir, nao);
    raiz.insertBefore(b, abrir); raiz.classList.remove('some'); balao = b; balaoY = scrollY;
    ir.onclick = () => { mede('toque_clicado', { jornada: l.etapa, alvo: motivo }); const u = conversa[conversa.length - 1]; if (!lista.childElementCount) abre(OI + l.texto); else if (!u || !u.texto.endsWith(l.texto)) abre(l.texto); alterna(true); responde(true); };
    nao.onclick = () => { mede('toque_dispensado', { jornada: l.etapa, alvo: motivo }); tiraToque(); dispensou = true; };
    setTimeout(() => { if (balao === b) tiraToque(); }, 22000);
  };
  const espera = () => { clearTimeout(parado); parado = setTimeout(() => toca('parou'), 16000); };
  // No celular o botão espera a primeira rolagem, para não cobrir os botões da abertura.
  const noTopo = () => raiz.classList.toggle('topo', scrollY < 80); noTopo(); addEventListener('scroll', noTopo, { passive: true });
  addEventListener('scroll', () => {
    const y = scrollY, d = y - yy; if (balao && Math.abs(y - balaoY) > 24) tiraToque(); if (Math.abs(d) < 6) return; const n = d > 0 ? 1 : -1, agora = Date.now();
    if (n !== dir) { if (dir === 1) { viradas = viradas.filter(t => agora - t < 30000); viradas.push(agora); if (viradas.length > 2) { viradas = []; clearTimeout(releu); releu = -1; } } dir = n; }
    yy = y; if (p.hidden && !balao) { raiz.classList.toggle('some', n === 1 && y > 200); clearTimeout(volta); volta = setTimeout(() => raiz.classList.remove('some'), 900); }
    if (releu) { clearTimeout(releu); releu = setTimeout(() => { releu = 0; toca('releu'); }, 1200); }
    espera();
  }, { passive: true });
  const compara = t => { const agora = Date.now(); olhou.set(t, agora); for (const [k, h] of olhou) if (agora - h > 60000) olhou.delete(k); if (olhou.size > 2) { const [a, b] = [...olhou.keys()].slice(-2); toca('comparou', `Está entre ${a} e ${b}? Me conta o momento e eu te digo qual.`, 'arguicao'); olhou.clear(); } };
  document.addEventListener('click', e => { espera(); const t = e.target.closest('.palco [role=tab], .paleta a'); if (t) setTimeout(() => compara(t.textContent.trim()), 1500); });
  const gav = document.getElementById('gav'), det = document.getElementById('det');
  if (gav) gav.addEventListener('close', () => { if (Object.keys(A.C).length) setTimeout(() => toca('deixou-momentos', 'Ficou alguma dúvida antes de reservar? Posso ajudar com o aroma, o presente ou o refil.', 'acao'), 4000); });
  if (det) det.addEventListener('close', () => { const n = (det.querySelector('#dn') || {}).textContent; if (n) setTimeout(() => compara(n), 1500); });
  document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY <= 0 && Date.now() - nasceu > 20000) toca('saindo'); });
  espera();
  const FORA = 'Não consegui responder agora. Pode chamar a Jenifer pelo WhatsApp, aqui embaixo.';
  f.addEventListener('submit', e => {
    e.preventDefault(); const t = campo.value.trim(); if (!t || ocupado) return;
    campo.value = ''; fala('v', t); conversa.push({ papel: 'pessoa', texto: t }); mede('pergunta');
    jen.href = zap('Oi, Jenifer! Estava conversando no catálogo da Alura:\n' + conversa.filter(m => m.papel === 'pessoa').slice(-4).map(m => '• ' + m.texto.slice(0, 200)).join('\n'));
    responde();
  });
  // automatica: a pessoa tocou no balão e ainda não escreveu; a Alura continua a conversa sozinha.
  async function responde(automatica) {
    if (ocupado) return; ocupado = ok.disabled = true;
    const w = fala('a', '…'); w.classList.add('cv-w');
    try {
      const { ok: bom, s, j } = await manda('assistente', { mensagens: conversa.slice(-16), conversa: id, pagina: PAGINA, ...(automatica && { auto: true }), contexto: (({ secao, etapa }) => ({ secao, etapa }))(leitura()) }); w.remove();
      if (bom && j.texto) {
        conversa.push({ papel: 'assistente', texto: j.texto }); fala('a', j.texto);
        for (const i of j.produtos || []) { const q = A.by(i); if (!q) continue; const c = el('div', 'cv-c'), im = el('img'), sp = el('span'), b = el('button', null, 'Reservar momento'); im.src = A.IMG + q.i; im.alt = ''; sp.append(el('b', null, q.n), q.f, el('br'), A.R(q.p)); b.type = 'button'; b.dataset.a = i; c.append(im, sp, b); lista.append(c); }
        lista.scrollTop = lista.scrollHeight;
      } else if (!automatica) fala('a', s === 429 ? 'Foram muitas mensagens seguidas. Espere uns minutos ou chame a Jenifer no WhatsApp.' : FORA);
    } catch { w.remove(); if (!automatica) fala('a', FORA); }
    ocupado = ok.disabled = false; if (!toque) campo.focus();
  }

  // Pagamento: o botão só aparece quando a InfinitePay da Jenifer estiver ligada (na versão de teste ele aparece sempre).
  const env = document.getElementById('env'), nota = env.nextElementSibling;
  fetch(API + 'estado').then(r => r.json()).then(({ pagamento }) => {
    if (!pagamento && !TESTE) return;
    const b = el('button', 'btn dark', 'Pagar agora com Pix ou cartão'); b.id = 'pagar'; b.type = 'button'; env.after(b);
    nota.textContent = 'Você paga agora só os aromas. O endereço vai junto com o pedido, e a Jenifer combina com você o valor e o dia da entrega pelo WhatsApp. Pagamento seguro pela InfinitePay.';
    b.onclick = async () => {
      if (!pagamento) { nota.textContent = 'Versão de teste: falta ligar a InfinitePay da Jenifer. Nada foi cobrado.'; return; }
      b.disabled = true; b.textContent = 'Abrindo o pagamento…';
      try {
        const itens = { ...A.C }, total = Object.entries(itens).reduce((t, [i, q]) => t + Math.round(A.by(i).p * 100) * q, 0), r = await manda('pagar', { itens, total, pagina: PAGINA });
        if (r.ok && r.j.url) { try { localStorage.setItem(PEDIDO, JSON.stringify({ n: r.j.pedido, itens, presente: document.getElementById('pr').checked })); } catch {} location.href = r.j.url; return; }
        nota.textContent = r.j.error || 'Não deu para abrir o pagamento agora. Envie pelo WhatsApp.';
      } catch { nota.textContent = 'Não deu para abrir o pagamento agora. Envie pelo WhatsApp.'; }
      b.disabled = false; b.textContent = 'Pagar agora com Pix ou cartão';
    };
  }).catch(() => {});

  // Pagou e ainda não chamou a Jenifer: o lembrete fica no alto até ela tocar, mesmo em outra visita (por até 7 dias).
  const ENTREGA = 'alura-entrega', guardaEntrega = h => { try { h ? localStorage.setItem(ENTREGA, JSON.stringify({ h, em: Date.now() })) : localStorage.removeItem(ENTREGA); } catch {} };
  const lembra = () => {
    let e = null; try { e = JSON.parse(localStorage.getItem(ENTREGA)); } catch {}
    if (!e || Date.now() - e.em > 6048e5 || !String(e.h).startsWith('https://wa.me/' + A.FONE) || document.querySelector('.ob-v')) return;
    const l = el('a', 'btn gold ob-v', 'Combinar a entrega'); l.href = e.h; l.target = '_blank'; l.rel = 'noopener'; l.onclick = () => { guardaEntrega(null); setTimeout(() => l.remove(), 400); }; document.body.append(l);
  };
  if (!new URLSearchParams(location.search).has('pago')) lembra();

  // Volta do pagamento: só diz "pago" depois que o servidor confirma com a InfinitePay.
  const v = new URLSearchParams(location.search);
  if (v.has('pago') && v.get('order_nsu')) (async () => {
    const n = v.get('order_nsu'), r = await manda('confere', { order_nsu: n, transaction_nsu: v.get('transaction_nsu'), slug: v.get('slug') }).catch(() => ({ j: {} }));
    let g = null; try { g = JSON.parse(localStorage.getItem(PEDIDO)); } catch {}
    const pago = r.j.pago === true, meu = g && g.n === n ? Object.entries(g.itens).filter(([i]) => A.by(i)).map(([i, q]) => `• ${q}x ${A.by(i).n}, ${A.by(i).f}`).join('\n') : '';
    const d = el('dialog'); d.id = 'ob'; const a = el('a', 'btn gold', pago ? 'Combinar a entrega com a Jenifer' : 'Falar com a Jenifer'); a.target = '_blank'; a.rel = 'noopener';
    a.href = zap(`Oi, Jenifer! ${pago ? 'Paguei' : 'Tentei pagar'} o pedido ${n} no catálogo.${meu ? '\n\n' + meu : ''}${meu && g.presente ? '\nÉ para presente.' : ''}\n\n${pago ? 'Vamos combinar a entrega?' : 'Pode conferir para mim?'}`);
    d.append(el('h2', 'title', pago ? 'Seu momento está reservado.' : 'Ainda não recebemos a confirmação.'), el('p', null, pago ? 'O pagamento dos aromas foi confirmado. Falta só um passo: chame a Jenifer para combinar o valor e o dia da entrega.' : 'Se você já pagou, não se preocupe: a Jenifer confere para você.'), a);
    // Sempre dá para sair daqui: no ×, em "Continuar no catálogo", tocando fora ou depois de abrir o WhatsApp.
    const xis = el('button', 'ob-x', '×'), segue = el('button', 'ob-s', 'Continuar no catálogo'); xis.type = segue.type = 'button'; xis.setAttribute('aria-label', 'Fechar'); d.append(segue, xis);
    if (pago) guardaEntrega(a.href); const sai = () => d.close(); d.addEventListener('close', () => { d.remove(); lembra(); }); xis.onclick = segue.onclick = sai; d.addEventListener('click', e => { if (e.target === d) sai(); }); a.addEventListener('click', () => { guardaEntrega(null); setTimeout(sai, 400); });
    document.body.append(d); d.showModal(); if (pago) A.esvazia(); history.replaceState(null, '', location.pathname);
  })();
})();
