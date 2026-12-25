// Interações do catálogo: a luz que diminui, o livro de aromas e o caminho do pote.
(() => {
  const q = (s, r = document) => r.querySelector(s), qq = (s, r = document) => [...r.querySelectorAll(s)], calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // Diminua a luz
  const r = q('#ritual'), l = q('#luz');
  if (r && l) {
    const poe = v => { r.style.setProperty('--n', v / 100); r.classList.toggle('noite', v > 42); };
    let mexeu = false; l.addEventListener('input', () => { mexeu = true; poe(+l.value); });
    new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; o.disconnect(); if (mexeu) return;
      if (calmo) { l.value = 88; return poe(88); }
      const t0 = performance.now(), anda = t => { if (mexeu) return; const k = Math.min(1, (t - t0) / 2600), v = 88 * (1 - Math.pow(1 - k, 3)); l.value = v; poe(v); if (k < 1) requestAnimationFrame(anda); };
      requestAnimationFrame(anda); }, { threshold: .45 }).observe(r);
  }

  // Livro de aromas: cores embaixo acompanham o capítulo aberto
  qq('.livro').forEach(b => {
    const p = b.nextElementSibling, caps = qq('.section', b);
    const vai = id => { const c = document.getElementById(id); if (c) b.scrollTo({ left: c.offsetLeft - b.offsetLeft, behavior: calmo ? 'auto' : 'smooth' }); };
    const marca = () => { const i = Math.round(b.scrollLeft / b.clientWidth); qq('a', p).forEach((a, k) => a.setAttribute('aria-current', String(k === i))); caps.forEach((c, k) => { c.inert = k !== i; }); };
    b.addEventListener('scroll', () => requestAnimationFrame(marca), { passive: true }); addEventListener('resize', marca); marca();
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href').slice(1); if (!caps.some(c => c.id === id)) return;
      e.preventDefault(); vai(id); const y = b.getBoundingClientRect().top; if (Math.abs(y) > 80) scrollTo({ top: scrollY + y, behavior: calmo ? 'auto' : 'smooth' });
    });
    if (caps.some(c => '#' + c.id === location.hash)) setTimeout(() => { b.scrollLeft = document.getElementById(location.hash.slice(1)).offsetLeft - b.offsetLeft; b.scrollIntoView(); }, 60);
  });

  // O pote volta
  const v = q('.volta');
  if (v) {
    const ps = qq('.passo', v), txt = q('.meio p', v), cera = q('.cera', v), nivel = [.12, .04, .04, 1];
    let i = 0, tempo; const abre = k => { i = k; ps.forEach((b, j) => b.setAttribute('aria-pressed', String(j === k))); txt.textContent = ps[k].dataset.t; v.style.setProperty('--p', k === 3 ? 4 : k + 1); cera.style.transform = `scaleY(${nivel[k]})`; };
    ps.forEach((b, k) => b.addEventListener('click', () => { clearInterval(tempo); abre(k); })); abre(0);
    if (!calmo) new IntersectionObserver(e => { clearInterval(tempo); if (e[0].isIntersecting && !v.dataset.fim) tempo = setInterval(() => { if (i === 3) { v.dataset.fim = 1; return clearInterval(tempo); } abre(i + 1); }, 2400); }, { threshold: .5 }).observe(v);
    ps.forEach(b => b.addEventListener('click', () => { v.dataset.fim = 1; }));
  }

  // Momentos: quantos potes desta reserva podem voltar
  const A = window.ALURA, pf = q('#pf');
  if (A && pf) {
    const n = document.createElement('p'); n.className = 'volta-pote'; pf.prepend(n);
    const conta = () => { const k = Object.entries(A.C).filter(([i]) => !i.startsWith('spray')).reduce((t, [, x]) => t + x, 0); n.hidden = !k; n.textContent = k === 1 ? '1 pote desta reserva pode voltar para refil.' : k + ' potes desta reserva podem voltar para refil.'; };
    new MutationObserver(conta).observe(q('#ls'), { childList: true }); conta();
  }
})();
