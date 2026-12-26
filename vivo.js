// Interações do catálogo: a luz que diminui, o livro de aromas e o caminho do pote.
(() => {
  const q = (s, r = document) => r.querySelector(s), qq = (s, r = document) => [...r.querySelectorAll(s)], calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // Diminua a luz: a cena real escurece e a chama acende no pavio
  const r = q('#ritual'), l = q('#luz');
  if (r && l) {
    const cena = q('.cena', r), cv = q('.fogo', r), halo = q('.halo', r); let n = 0;
    const poe = v => { n = v / 100; r.style.setProperty('--n', n); r.classList.toggle('noite', v > 46); };
    const lugar = () => {
      const W = cena.clientWidth, H = cena.clientHeight, m = matchMedia('(max-width:860px)').matches, [iw, ih, fx, fy, u] = m ? [900, 1408, .4776, .6714, .1366] : [1920, 1080, .2320, .5590, .2460];
      const e = Math.max(W / iw, H / ih), x = (m ? (W - iw * e) / 2 : 0) + fx * iw * e, y = H - ih * e + fy * ih * e, h = u * ih * e;
      Object.assign(cv.style, { left: x - h * .6 + 'px', top: y - h * 1.12 + 'px', width: h * 1.2 + 'px', height: h * 1.3 + 'px' }); Object.assign(halo.style, { left: x + 'px', top: y - h * .45 + 'px' }); halo.style.setProperty('--h', h * 5.5 + 'px');
      const d = Math.min(devicePixelRatio || 1, 2); cv.width = h * 1.2 * d; cv.height = h * 1.3 * d;
    };
    new ResizeObserver(lugar).observe(cena); lugar();
    const g = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true });
    if (g) {
      const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); return o; }, P = g.createProgram();
      g.attachShader(P, sh(g.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}'));
      g.attachShader(P, sh(g.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform float t,n;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec2 p=vec2(v.x*.6,(v.y*.5+.5)*1.3-.18);
  float a=smoothstep(.02,.3,n),alt=mix(.16,.74,smoothstep(.05,.95,n))*(1.+.05*(N(vec2(t*1.9,3.))-.5)+.03*sin(t*7.));
  float y=p.y/alt,s=clamp(y,0.,1.);
  float x=p.x+((N(vec2(p.y*2.4-t*1.5,t*.35))-.5)*.10+(N(vec2(t*.6,9.))-.5)*.05)*s*s;
  float w=.118*pow(max(s,.0001),.42)*pow(max(1.-s,0.),.78)*2.05*mix(.6,1.,smoothstep(.05,.7,n));
  float d=abs(x)/max(w,.0005),dentro=step(0.,y)*step(y,1.);
  float corpo=dentro*(1.-smoothstep(.55,1.02,d)),miolo=dentro*(1.-smoothstep(0.,.72,d))*smoothstep(.02,.32,s)*(1.-smoothstep(.55,.98,s));
  vec3 borda=mix(vec3(1.,.50,.12),vec3(1.,.34,.05),s),claro=vec3(1.,.90,.62);
  vec3 c=borda*corpo*mix(.35,1.,smoothstep(.0,.25,s))+claro*miolo*1.05;
  float base=exp(-pow((s-.05)/.10,2.))*(1.-smoothstep(.5,1.15,d))*dentro; c=mix(c,vec3(.16,.30,.95)*.75,base*.62);
  float som=exp(-pow(length(vec2(x*7.,(s-.13)*4.2)),2.)*1.4); c*=1.-.42*som;
  float aura=exp(-length(vec2(x*5.2,(p.y-alt*.45)*2.5))*2.1)*.34; c+=vec3(1.,.55,.18)*aura;
  float bx=smoothstep(1.,.62,abs(v.x))*smoothstep(1.,.75,abs(v.y)); c*=a*bx;
  gl_FragColor=vec4(c,max(c.r,max(c.g,c.b)));}`));
      g.linkProgram(P); g.useProgram(P); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(P, 0, 'p'); g.vertexAttribPointer(g.getAttribLocation(P, 'p'), 2, g.FLOAT, false, 0, 0);
      const ut = g.getUniformLocation(P, 't'), un = g.getUniformLocation(P, 'n'); let ve = false, roda = false;
      const pinta = t => { g.viewport(0, 0, cv.width, cv.height); g.uniform1f(ut, calmo ? 1.3 : t / 1000 % 900); g.uniform1f(un, n); g.drawArrays(g.TRIANGLES, 0, 3); };
      const quadro = t => { if (!ve || document.hidden) { roda = false; return; } pinta(t); requestAnimationFrame(quadro); }, liga = () => { if (ve && !roda) { roda = true; requestAnimationFrame(quadro); } };
      new IntersectionObserver(([e]) => { ve = e.isIntersecting; liga(); }).observe(cena); document.addEventListener('visibilitychange', liga);
    }
    let mexeu = false; l.addEventListener('input', () => { mexeu = true; poe(+l.value); });
    new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; o.disconnect(); if (mexeu) return;
      if (calmo) { l.value = 88; return poe(88); }
      const t0 = performance.now(), anda = t => { if (mexeu) return; const k = Math.min(1, (t - t0) / 2600), v = 88 * (1 - Math.pow(1 - k, 3)); l.value = v; poe(v); if (k < 1) requestAnimationFrame(anda); };
      requestAnimationFrame(anda); }, { threshold: .45 }).observe(r);
  }

  // Ondas de aroma: linhas que respiram em volta do que está escolhido e fogem do dedo.
  // Leve: 30 quadros por segundo, e só enquanto aparece na tela.
  const ondas = (cv, area, op) => {
    const g = cv.getContext('2d'); let W = 0, H = 0, cx = 0, cy = 0, px = -999, py = -999, t = Math.random() * 9, ve = false, roda = false, ant = 0, cor = '160,110,70';
    const mede = () => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5); if (!r.width) return; W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); const a = op.alvo(r); if (!cx) [cx, cy] = a; if (!roda) desenha(); };
    const desenha = () => {
      const r = cv.getBoundingClientRect(), [ax, ay] = op.alvo(r); cx += (ax - cx) * .09; cy += (ay - cy) * .09; g.clearRect(0, 0, W, H);
      for (let k = 1; k <= op.n; k++) {
        g.beginPath();
        for (let i = 0; i <= 84; i++) {
          const a = i / 84 * Math.PI * 2, R = op.base * k * (1 + .16 * Math.sin(3 * a + k * .7 + t * .6) + .09 * Math.sin(5 * a - k + t * .4)); let x = cx + Math.cos(a) * R * op.ex, y = cy + Math.sin(a) * R;
          const dx = x - px, dy = y - py, d = Math.hypot(dx, dy), l = op.raio; if (d < l) { const f = (l - d) / l * l * .22; x += dx / (d || 1) * f; y += dy / (d || 1) * f; }
          i ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.strokeStyle = `rgba(${cor},${Math.max(.07, op.forca * (1 - k / (op.n + 2)))})`; g.lineWidth = op.traco; g.stroke();
      }
    };
    const quadro = n => { if (!ve || document.hidden) { roda = false; return; } if (n - ant > 32) { t += .022; desenha(); ant = n; } requestAnimationFrame(quadro); };
    const liga = () => { if (!calmo && !roda && ve && !document.hidden) { roda = true; requestAnimationFrame(quadro); } };
    new ResizeObserver(mede).observe(cv); new IntersectionObserver(([e]) => { ve = e.isIntersecting; liga(); }).observe(cv); document.addEventListener('visibilitychange', liga);
    area.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; }, { passive: true });
    ['pointerleave', 'pointerup', 'pointercancel'].forEach(n => area.addEventListener(n, () => { px = py = -999; }));
    return c => { const m = c.match(/\w\w/g).map(x => parseInt(x, 16)); cor = m.join(','); if (calmo) { cx = cy = 0; mede(); } };
  };

  // Livro de aromas e menu suspenso andam juntos
  const FUNDO = { 'vela-aura': '#e9c3b1', 'vela-oceano': '#1f2f49', 'vela-rubi': '#6f1420', vespera: '#4a3322', bruma: '#b4c6ce', caramelatto: '#5a2816', gaia: '#3c4729' };
  qq('.palco').forEach(p => {
    const tabs = qq('[role=tab]', p), linha = p.closest('.linha'), b = linha && q('.livro', linha), caps = b ? qq('.section', b) : [], atalhos = linha ? qq('.paleta a', linha) : []; let i = 0;
    const alvo = r => { const f = q('.fr', tabs[i]).getBoundingClientRect(); return [f.left - r.left + f.width / 2, f.top - r.top + f.height * .56]; };
    const pinta = ondas(q('.ondas', p), p, { alvo, n: 11, base: Math.min(innerWidth, 900) * .048, ex: 1.35, raio: 130, forca: .85, traco: 1.4 });
    const abre = (k, rola) => {
      i = k; tabs.forEach((t, x) => { t.setAttribute('aria-selected', String(x === k)); t.tabIndex = x === k ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = x !== k; });
      const c = getComputedStyle(tabs[k]).getPropertyValue('--c').trim(); p.style.setProperty('--cor', c); pinta(c);
      if (linha) { linha.style.setProperty('--f', FUNDO[caps[k].id]); atalhos.forEach((a, x) => a.setAttribute('aria-current', String(x === k))); caps.forEach((s, x) => { s.inert = x !== k; }); if (rola) b.scrollTo({ left: b.clientWidth * k, behavior: calmo ? 'auto' : 'smooth' }); }
    };
    tabs.forEach((t, k) => { t.addEventListener('click', () => abre(k, true)); t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = (k + d + tabs.length) % tabs.length; abre(n, true); tabs[n].focus(); } }); });
    if (!calmo && matchMedia('(hover:hover)').matches) p.addEventListener('pointermove', e => tabs.forEach(t => { const r = t.getBoundingClientRect(), f = q('.fr', t); f.style.setProperty('--mx', (e.clientX - r.left - r.width / 2) * -.03); f.style.setProperty('--my', (e.clientY - r.top - r.height / 2) * -.025); }), { passive: true });
    const vai = id => { const s = tabs.findIndex(t => t.id === 'tab-' + id); if (s >= 0) { abre(s, true); return p; } const k = caps.findIndex(x => x.id === id); if (k >= 0) { abre(k, true); return b; } };
    if (b) { let espera; b.addEventListener('scroll', () => { clearTimeout(espera); espera = setTimeout(() => { const k = Math.round(b.scrollLeft / b.clientWidth); if (k !== i) abre(k); }, 70); }, { passive: true }); let lg = b.clientWidth; addEventListener('resize', () => { if (b.clientWidth !== lg) { lg = b.clientWidth; b.scrollLeft = lg * i; } }); }
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href').slice(1), onde = vai(id); if (!onde) return;
      e.preventDefault(); const y = onde.getBoundingClientRect().top; if (!a.closest('.paleta') || Math.abs(y) > innerHeight * .5) scrollTo({ top: scrollY + y - (onde === p ? 90 : 0), behavior: calmo ? 'auto' : 'smooth' });
    });
    abre(0); if (location.hash.length > 1) setTimeout(() => { const onde = vai(location.hash.slice(1)); if (onde) onde.scrollIntoView(); }, 80);
  });

  // Chega no lugar certo: as fotos carregam durante a rolagem e empurram a página, então confere ao parar.
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented) return; const id = a.getAttribute('href').slice(1), t = id && document.getElementById(id); if (!t) return;
    let vezes = 0, antes = null, largou = false; const larga = () => { largou = true; }; ['wheel', 'touchstart', 'keydown'].forEach(v => addEventListener(v, larga, { passive: true, once: true }));
    const margem = () => parseFloat(getComputedStyle(t).scrollMarginTop) || 0;
    const olha = () => { if (largou || vezes > 14) return; vezes++; const y = Math.round(t.getBoundingClientRect().top - margem());
      if (y === antes && Math.abs(y) > 6) t.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' }); antes = y; if (Math.abs(y) > 6 || vezes < 4) setTimeout(olha, 260); };
    setTimeout(olha, 500);
  });

  // Menu de baixo: a marca desliza até o item e as ondas nascem dele
  const nav = q('.bottom-nav');
  if (nav) {
    const m = q('.marca-nav', nav), ativo = () => q('a.active', nav) || q('a', nav);
    const pinta = ondas(q('.ondas', nav), nav, { alvo: r => { const a = ativo().getBoundingClientRect(); return [a.left - r.left + a.width / 2, r.height / 2]; }, n: 13, base: 15, ex: 1.5, raio: 60, forca: .6, traco: 1 }); pinta('#a9764a');
    const anda = () => { const a = ativo(); m.style.setProperty('--w', a.offsetWidth + 'px'); m.style.setProperty('--x', a.offsetLeft + 'px'); };
    new MutationObserver(anda).observe(nav, { subtree: true, attributes: true, attributeFilter: ['class'] }); new ResizeObserver(anda).observe(nav); anda();
  }

  // O contorno dos botões só se mexe enquanto o botão aparece na tela
  const vis = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('vis', e.isIntersecting))), cuida = r => qq('.btn', r).forEach(b => vis.observe(b));
  cuida(document); ['#loja', '#dica', '#dx'].forEach(s => { const r = q(s); if (r) new MutationObserver(() => cuida(r)).observe(r, { childList: true }); });

  // Dentro dos capítulos, o menu de aromas ocupa o lugar do menu de baixo
  const dentro = new Set(), olho = new IntersectionObserver(es => { es.forEach(e => dentro[e.isIntersecting ? 'add' : 'delete'](e.target)); document.body.classList.toggle('no-livro', !!dentro.size); }, { rootMargin: '-86% 0px -8% 0px' });
  qq('.capitulos').forEach(c => olho.observe(c));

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
