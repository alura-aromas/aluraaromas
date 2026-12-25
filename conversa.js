// Conversa da Alura e pagamento pela InfinitePay. O servidor é o Worker alura-atendimento, na Cloudflare.
// Tudo que vem do servidor entra como texto, nunca como HTML.
(() => {
  const A = window.ALURA; if (!A) return;
  const API = 'https://alura-atendimento.evandrobpjaconi.workers.dev/api/', PEDIDO = 'alura-pedido';
  const TESTE = /\/teste-/.test(location.pathname), PAGINA = location.origin + location.pathname;
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const manda = (rota, corpo) => fetch(API + rota, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) }).then(async r => ({ ok: r.ok, s: r.status, j: await r.json().catch(() => ({})) }));
  const zap = t => 'https://wa.me/' + A.FONE + '?text=' + encodeURIComponent(t + (A.AD ? '\nVim pelo ' + A.AD + '.' : ''));
  document.head.append(el('style', null, `
.cv{position:fixed;right:16px;bottom:104px;z-index:44;display:flex;flex-direction:column;align-items:flex-end}
.cv-b{display:flex;align-items:center;gap:7px;min-height:48px;padding:0 20px;border:0;border-radius:99px;background:linear-gradient(180deg,#707559,#52573e);color:#fff8ea;font:700 14px/1 Arial,sans-serif;box-shadow:0 12px 30px rgba(70,45,28,.3);cursor:pointer}
.cv-b i{width:9px;height:14px;border-radius:50% 50% 48% 48%/68% 68% 34% 34%;background:radial-gradient(circle at 50% 78%,#fff8d8 0 22%,#ffc65a 50%,#e8842a)}
.cv.on .cv-b{display:none}.cv-p{width:min(390px,calc(100vw - 24px));height:min(600px,calc(100dvh - 130px));display:flex;flex-direction:column;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:26px;overflow:hidden;box-shadow:0 28px 80px rgba(60,40,20,.36)}
.cv-t{display:flex;align-items:center;justify-content:space-between;padding:14px 10px 12px 22px;border-bottom:1px solid var(--line)}.cv-t p{margin:0;font:400 22px/1.15 Georgia,serif}.cv-t button{width:44px;height:44px;border:0;background:none;color:var(--ink);font:26px/1 Arial;cursor:pointer}
.cv-l{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.cv-m{max-width:86%;padding:12px 15px;border-radius:18px;font:400 15.5px/1.5 Arial,sans-serif;white-space:pre-wrap;overflow-wrap:anywhere}.cv-a{align-self:flex-start;background:#fffaf0;border:1px solid var(--line);border-bottom-left-radius:5px}.cv-v{align-self:flex-end;background:var(--olive);color:#fff8ea;border-bottom-right-radius:5px}.cv-w{opacity:.6}
.cv-c{align-self:flex-start;display:grid;grid-template-columns:62px 1fr;gap:4px 12px;align-items:center;width:min(300px,94%);padding:10px;border-radius:18px;background:rgba(100,104,76,.12)}.cv-c img{grid-row:span 2;width:62px;height:62px;border-radius:12px;object-fit:cover}.cv-c span{font:400 13.5px/1.35 Arial,sans-serif;color:var(--muted)}.cv-c b{display:block;font:400 18px/1.2 Georgia,serif;color:var(--ink)}.cv-c button{grid-column:1/-1;min-height:44px;margin-top:6px;border:0;border-radius:99px;background:var(--brown);color:#fff5e8;font:700 14px/1 Arial,sans-serif;cursor:pointer}
.cv-f{display:flex;gap:8px;padding:10px 14px 6px;border-top:1px solid var(--line)}.cv-f textarea{flex:1;min-width:0;height:46px;resize:none;padding:12px 14px;border:1px solid rgba(92,69,48,.3);border-radius:18px;background:#fffaf0;color:var(--ink);font:400 16px/1.3 Arial,sans-serif}.cv-f button{min-width:78px;border:0;border-radius:99px;background:var(--brown);color:#fff5e8;font:700 14px/1 Arial,sans-serif;cursor:pointer}.cv-f button:disabled{opacity:.5}
.cv-z{align-self:center;padding:9px 12px;font:700 14px/1.2 Arial,sans-serif;color:var(--brown);text-decoration:underline;text-underline-offset:4px}.cv-n{margin:0;padding:0 18px 13px;text-align:center;font:400 12px/1.4 Arial,sans-serif;color:var(--muted)}
#pagar{width:100%;min-height:48px;margin-top:10px;border:0;cursor:pointer}#pagar+p{margin-bottom:0!important}
#ob{margin:auto;width:min(460px,calc(100% - 24px));border-radius:26px;padding:34px 28px;text-align:center}#ob p{font:400 16px/1.55 Arial,sans-serif;color:var(--muted)}#ob .btn{display:flex;border:0}
.cv-p:focus{outline:0}.cv-n button{border:0;background:none;padding:8px 4px;margin:-8px 0;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.cv-n span{display:block;margin-top:4px}
@media(min-width:861px){.cv{right:24px;bottom:24px}.cv-p{height:min(620px,calc(100dvh - 48px))}}
.cv.on{z-index:60}
@media(max-width:860px){.cv{right:14px;bottom:84px}.cv-b{width:50px;height:50px;min-height:0;padding:0;justify-content:center;font-size:0;gap:0}.cv-b span{display:none}.cv-b i{width:14px;height:21px}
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
  const nota0 = el('p', 'cv-n', 'Inteligência artificial da Sapiência © 2026. Todos os direitos reservados. '), pri = el('button', null, 'Privacidade'), prt = el('span', null, 'As perguntas ficam guardadas sem nome nem contato, para melhorar o atendimento. Não envie dados pessoais.'); pri.type = 'button'; pri.setAttribute('aria-expanded', 'false'); prt.hidden = true; pri.onclick = () => { prt.hidden = !prt.hidden; pri.setAttribute('aria-expanded', String(!prt.hidden)); }; nota0.append(pri, prt);
  p.append(topo, lista, f, jen, nota0);
  raiz.append(p, abrir); document.body.append(raiz);
  const fala = (q, t) => { const b = el('div', 'cv-m cv-' + q, t); lista.append(b); lista.scrollTop = lista.scrollHeight; return b; };
  fala('a', 'Oi! Que momento você quer reservar hoje?');
  const alterna = v => { p.hidden = !v; raiz.classList.toggle('on', v); abrir.setAttribute('aria-expanded', String(v)); v ? (toque ? p.focus({ preventScroll: true }) : campo.focus()) : abrir.focus({ preventScroll: true }); encaixa(); };
  abrir.onclick = () => alterna(true); x.onclick = () => alterna(false);
  document.addEventListener('click', e => { if (e.target.closest('[data-conversa]')) alterna(true); });
  p.addEventListener('keydown', e => { if (e.key === 'Escape') alterna(false); });
  campo.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } });
  const FORA = 'Não consegui responder agora. Pode chamar a Jenifer pelo WhatsApp, aqui embaixo.';
  f.addEventListener('submit', async e => {
    e.preventDefault(); const t = campo.value.trim(); if (!t || ocupado) return;
    ocupado = ok.disabled = true; campo.value = ''; fala('v', t); conversa.push({ papel: 'pessoa', texto: t });
    jen.href = zap('Oi, Jenifer! Estava conversando no catálogo da Alura:\n' + conversa.filter(m => m.papel === 'pessoa').slice(-4).map(m => '• ' + m.texto.slice(0, 200)).join('\n'));
    const w = fala('a', '…'); w.classList.add('cv-w');
    try {
      const { ok: bom, s, j } = await manda('assistente', { mensagens: conversa.slice(-16), conversa: id, pagina: PAGINA }); w.remove();
      if (bom && j.texto) {
        conversa.push({ papel: 'assistente', texto: j.texto }); fala('a', j.texto);
        for (const i of j.produtos || []) { const q = A.by(i); if (!q) continue; const c = el('div', 'cv-c'), im = el('img'), sp = el('span'), b = el('button', null, 'Reservar momento'); im.src = A.IMG + q.i; im.alt = ''; sp.append(el('b', null, q.n), q.f, el('br'), A.R(q.p)); b.type = 'button'; b.dataset.a = i; c.append(im, sp, b); lista.append(c); }
        lista.scrollTop = lista.scrollHeight;
      } else fala('a', s === 429 ? 'Foram muitas mensagens seguidas. Espere uns minutos ou chame a Jenifer no WhatsApp.' : FORA);
    } catch { w.remove(); fala('a', FORA); }
    ocupado = ok.disabled = false; if (!toque) campo.focus();
  });

  // Pagamento: o botão só aparece quando a InfinitePay da Jenifer estiver ligada (na versão de teste ele aparece sempre).
  const env = document.getElementById('env'), nota = env.nextElementSibling;
  fetch(API + 'estado').then(r => r.json()).then(({ pagamento }) => {
    if (!pagamento && !TESTE) return;
    const b = el('button', 'btn dark', 'Pagar agora com Pix ou cartão'); b.id = 'pagar'; b.type = 'button'; env.after(b);
    nota.textContent = 'Pagamento seguro pela InfinitePay. A entrega e o valor dela são combinados depois com a Jenifer, pelo WhatsApp.';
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

  // Volta do pagamento: só diz "pago" depois que o servidor confirma com a InfinitePay.
  const v = new URLSearchParams(location.search);
  if (v.has('pago') && v.get('order_nsu')) (async () => {
    const n = v.get('order_nsu'), r = await manda('confere', { order_nsu: n, transaction_nsu: v.get('transaction_nsu'), slug: v.get('slug') }).catch(() => ({ j: {} }));
    let g = null; try { g = JSON.parse(localStorage.getItem(PEDIDO)); } catch {}
    const pago = r.j.pago === true, meu = g && g.n === n ? Object.entries(g.itens).filter(([i]) => A.by(i)).map(([i, q]) => `• ${q}x ${A.by(i).n}, ${A.by(i).f}`).join('\n') : '';
    const d = el('dialog'); d.id = 'ob'; const a = el('a', 'btn gold', pago ? 'Combinar a entrega com a Jenifer' : 'Falar com a Jenifer'); a.target = '_blank'; a.rel = 'noopener';
    a.href = zap(`Oi, Jenifer! ${pago ? 'Paguei' : 'Tentei pagar'} o pedido ${n} no catálogo.${meu ? '\n\n' + meu : ''}${meu && g.presente ? '\nÉ para presente.' : ''}\n\n${pago ? 'Vamos combinar a entrega?' : 'Pode conferir para mim?'}`);
    d.append(el('h2', 'title', pago ? 'Seu momento está reservado.' : 'Ainda não recebemos a confirmação.'), el('p', null, pago ? 'O pagamento foi confirmado. Agora é só combinar a entrega com a Jenifer.' : 'Se você já pagou, não se preocupe: a Jenifer confere para você.'), a);
    document.body.append(d); d.showModal(); if (pago) A.esvazia(); history.replaceState(null, '', location.pathname);
  })();
})();
