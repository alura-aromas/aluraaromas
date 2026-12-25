// Medida anônima do comportamento no catálogo, sem cookie e sem guardar nada no navegador.
// Vai para o atendimento da Alura (/api/evento), que grava na base de aprendizado da Sapiência sem IP.
// Nunca manda o que a pessoa digita: só página, parte da página, tempo e cliques em botões e links.
(() => {
  if (window.__medida || !window.crypto || !crypto.randomUUID) return;
  window.__medida = true;
  const API = 'https://alura-atendimento.evandrobpjaconi.workers.dev/api/evento';
  const sessao = crypto.randomUUID(), fila = [], tempo = new Map(), vista = new Map(), inicio = Date.now();
  let rolagemMax = 0, primeira = true;
  const pagina = () => location.pathname.toLowerCase().replace(/[^a-z0-9\-\/]/g, '').slice(0, 80) || '/';
  const limpa = (s, n) => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9\-\/#:. ]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
  const registra = (tipo, d = {}) => { if (fila.length < 200) fila.push({ tipo, pagina: pagina(), ...d }); };
  window.ALURA_MEDIDA = registra;

  const envia = (final) => {
    for (const [id, s] of tempo) if (s >= 3) registra('secao', { secao: id, valor: Math.min(86400, s) });
    tempo.clear();
    while (fila.length) {
      const p = new URLSearchParams(location.search);
      const corpo = JSON.stringify({ sessao, eventos: fila.splice(0, 30), referencia: primeira ? document.referrer : '',
        utm: { source: p.get('utm_source'), medium: p.get('utm_medium'), campaign: p.get('utm_campaign'), content: p.get('utm_content'), term: p.get('utm_term') } });
      primeira = false;
      // text/plain evita a pergunta prévia do navegador (CORS) e funciona no sendBeacon.
      if (final && navigator.sendBeacon) navigator.sendBeacon(API, new Blob([corpo], { type: 'text/plain' }));
      else fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: corpo, keepalive: true }).catch(() => {});
    }
  };

  registra('visita');
  const partes = [...document.querySelectorAll('section[id], article[id], [data-parte]')].filter((e, i, t) => /^[a-z0-9-]{1,30}$/.test(e.id) && !t.slice(0, i).some((o) => o.contains(e) || o.id === e.id));
  if ('IntersectionObserver' in window && partes.length) {
    const io = new IntersectionObserver((itens) => itens.forEach((it) => {
      const id = it.target.id;
      if (it.isIntersecting) vista.set(id, Date.now());
      else if (vista.has(id)) { tempo.set(id, (tempo.get(id) || 0) + Math.round((Date.now() - vista.get(id)) / 1000)); vista.delete(id); }
    }), { rootMargin: '-45% 0px -45% 0px' });
    partes.forEach((e) => io.observe(e));
  }
  addEventListener('scroll', () => { const h = document.documentElement.scrollHeight - innerHeight; if (h > 0) rolagemMax = Math.max(rolagemMax, Math.round(scrollY / h * 100)); }, { passive: true });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a, button'); if (!a || a.closest('form')) return;
    const parte = a.closest('[id]'); let nome = '';
    if (a.tagName === 'A') { try { const u = new URL(a.href, location.href); nome = u.origin === location.origin ? u.pathname + u.hash : (/wa\.me|whatsapp/.test(u.hostname) ? 'whatsapp' : u.hostname.replace(/^www\./, '')); } catch {} }
    else nome = 'botao:' + limpa(a.textContent, 60);
    registra('clique', { secao: parte && /^[a-z0-9-]{1,30}$/.test(parte.id) ? parte.id : undefined, alvo: limpa(nome, 80) || undefined });
  }, { capture: true });
  addEventListener('pagehide', () => {
    for (const [id, t] of vista) tempo.set(id, (tempo.get(id) || 0) + Math.round((Date.now() - t) / 1000));
    vista.clear();
    registra('saida', { valor: Math.min(86400, Math.round((Date.now() - inicio) / 1000)), alvo: 'rolagem:' + rolagemMax });
    envia(true);
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') envia(true); });
  setInterval(() => envia(false), 15000);
})();
