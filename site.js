/* The home grid, the project viewer and the about page share one document.
   At rest the open slide is a normal <img> or <video>; while you drag, a WebGL canvas draws the liquid strip. */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const P = JSON.parse($('#dados').textContent), mq = matchMedia('(max-width:899px)'), calmo = matchMedia('(prefers-reduced-motion: reduce)'), calm = () => calmo.matches;
const cv = $('#cv'), carta = $('#carta'), info = $('#info'), rot = $('#rotulo'), dica = $('#dica');
const st = { tela: 'home', pasta: 'All', p: 0, s: 0, mov: false };
let G = {}, pos = 0, vel = 0, alvo = 0, mola = false, arr = null, raf = 0, ult = 0, volta = null, tm = 0;
const lista = () => P.filter(x => x.g.includes(st.pasta));
const wrap = (i, n) => ((i % n) + n) % n;
const slides = p => { const l = p.s.filter(x => x.o === undefined || x.o === (mq.matches ? 1 : 0)); return mq.matches && p.m ? [l[p.m], ...l.filter((_, i) => i !== p.m)] : l; };

/* ---------- sizes: the frame takes the shape of the image in it ---------- */
function mede() {
  const W = innerWidth, H = innerHeight, m = mq.matches;
  if (m) { const CW = Math.min(W * .7333, 360), CH = Math.max(240, Math.min(CW * 1.7, H - 400)); G = { W, m, CW, CH, LW: Math.min(W * .88, 560), T: 72, GAP: 16, R: 24, AM: .4, FQ: 1.4, CR: 2.5, CS: 11 }; }
  else { const CW = Math.max(480, Math.min(1180, W - 300, (H - 326) * 1.776)), CH = CW * .563; G = { W, m, CW, CH, LW: CW, T: 78, GAP: 44, R: 24, AM: 1, FQ: 1, CR: 8, CS: 34 }; }
  G.CY = G.T + G.CH / 2; G.SH = Math.max(H, G.T + G.CH + 60);
  G.dpr = Math.min(devicePixelRatio || 1, m ? 2 : 1.5);
  cv.style.height = G.SH + 'px'; cv.width = W * G.dpr; cv.height = G.SH * G.dpr;
  carta.style.setProperty('--rc', G.R + 'px'); info.style.width = m ? '' : Math.max(G.CW, 760) + 'px';
  $('#ant').style.top = $('#prox').style.top = G.CY - 28 + 'px';
}
/* portrait and square images are bound by the narrow column, wide ones may use more of a phone screen */
const cabe = a => { const w = Math.min(a > 1.15 ? G.LW : G.CW, G.CH * a); return { w, h: w / a }; };
const vaga = w => Math.max(w, G.CW) / 2 + G.GAP;
let q0 = { w: 1, h: 1 }, cresce = null;
function molda(b) {
  q0 = b; Object.assign(carta.style, { left: (G.W - b.w) / 2 + 'px', top: G.T + 'px', width: b.w + 'px', height: b.h + 'px' });
  const y = G.T + b.h; rot.style.top = y - (G.m ? b.h < 240 ? 64 : 78 : 136) + 'px'; dica.style.top = y + (G.m ? 12 : 14) + 'px'; info.style.top = y + (G.m ? 52 : 50) + 'px';
}
function ajusta(suave) { const b = cabe(slides(lista()[st.p])[st.s].a); if (!suave || calm()) { cresce = null; molda(b); } else { cresce = { de: q0, para: b, t: performance.now() }; chuta(); } }

/* ---------- screens and address ---------- */
function mostra(t) {
  st.tela = t; for (const k of ['home', 'projeto', 'about']) { const e = $('#' + k); e.hidden = t !== k; }
  $('#grande').hidden = t !== 'home'; videosDaGrade(); if (t !== 'projeto') para();
}
function rota(foco) {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h === 'about') { mostra('about'); dobras(); document.title = 'About, Stefani Reis'; if (foco) $('#fechaA').focus({ preventScroll: true }); return; }
  const k = { 'dial-fantasma': 'dial', 'dominio-publico': 'dominio' }[h] || h;
  if (P.some(x => x.k === k)) {
    if (st.tela === 'projeto' && lista()[st.p]?.k === k) return;
    if (!lista().some(x => x.k === k)) pasta('All');
    st.p = pos = alvo = lista().findIndex(x => x.k === k); st.s = 0; vel = 0; mola = false; st.mov = false; mostra('projeto'); mede(); entra(); digita(); $('#projeto').scrollTop = 0; if (foco) cv.focus({ preventScroll: true }); return;
  }
  const era = st.tela; mostra('home'); document.title = 'Stefani Reis'; if (era === 'projeto' && volta) $(`.tile[data-k="${volta}"]`)?.focus({ preventScroll: true });
}
const vai = h => { history.pushState({ d: 1 }, '', h ? '#' + h : location.pathname + location.search); rota(true); };
const casa = () => { if (history.state?.d) { history.back(); } else { history.replaceState(null, '', location.pathname + location.search); rota(true); } };
addEventListener('popstate', () => rota(true));

/* ---------- home ---------- */
function pasta(f) {
  st.pasta = f; $$('.pasta').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
  $$('.tile').forEach(t => t.disabled = !P.find(x => x.k === t.dataset.k).g.includes(f)); videosDaGrade();
}
let pausa = false;
function videosDaGrade() {
  const on = st.tela === 'home' && !pausa && !calm() && !document.hidden;
  const c = $('#cabeca'), gira = c.dataset[on ? 'anim' : 'still']; if (c.getAttribute('src') !== gira) c.src = gira;
  $$('.tile video').forEach(v => { if (on && !v.closest('.tile').disabled) { if (!v.src) { v.src = v.dataset.src; v.onplaying = () => v.classList.add('on'); } v.play().catch(() => {}); } else v.pause(); });
}
document.addEventListener('visibilitychange', videosDaGrade);
$('#pausa').onclick = e => { pausa = !pausa; const b = e.currentTarget; b.setAttribute('aria-label', pausa ? 'Play the moving covers' : 'Pause the moving covers'); b.querySelector('path').setAttribute('d', pausa ? 'M6 4l9 5.5L6 15z' : 'M6 4v11M13 4v11'); videosDaGrade(); };
$$('.pasta').forEach(b => b.onclick = () => pasta(b.dataset.f));
$$('.tile').forEach(t => t.onclick = () => abre(t));
function abre(t) {
  const k = t.dataset.k, p = P.find(x => x.k === k), voo = $('#voo'); volta = k; termina(); if (calm()) return vai(k);
  mede(); const c = cabe(slides(p)[0].a), r = t.getBoundingClientRect(), v = t.querySelector('video.on');
  voo.src = slides(p)[0].u; if (v) v.pause();
  const px = o => ({ left: o.left + 'px', top: o.top + 'px', width: o.width + 'px', height: o.height + 'px' });
  $('#home').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, fill: 'forwards', easing: 'ease-out' }).id = 'some';
  voo.animate([{ ...px(r), borderRadius: getComputedStyle(t).borderRadius, opacity: 0 }, { opacity: 1, offset: .3 }, { ...px({ left: (G.W - c.w) / 2, top: G.T, width: c.w, height: c.h }), borderRadius: G.R + 'px', opacity: 1 }], { duration: 440, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' }).onfinish = a => {
    vai(k); $('#home').getAnimations().forEach(x => x.id === 'some' && x.cancel()); voo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, delay: 120, fill: 'both' }).onfinish = z => { z.target.cancel(); a.target.cancel(); };
  };
}
function abertura() {
  const cx = innerWidth / 2, cy = innerHeight / 2, d = mq.matches ? [innerWidth * .4, innerHeight * .34] : [innerWidth * .35, innerHeight * .33], ease = 'cubic-bezier(.22,1,.36,1)';
  $$('.tile').forEach((el, i) => {
    const r = el.getBoundingClientRect(), a = i * 2.4, q = x => [cx + Math.cos(x) * d[0] - (r.left + r.width / 2), cy + Math.sin(x) * d[1] - (r.top + r.height / 2)], [x, y] = q(a), [x2, y2] = q(a + .35), s = i % 3 === 0 ? .95 : .6;
    el.animate([{ transform: `translate(${x}px,${y}px) scale(${s * .9})`, opacity: 0 }, { transform: `translate(${(x + x2) / 2}px,${(y + y2) / 2}px) scale(${s})`, opacity: 1, offset: .2 }, { transform: `translate(${x2}px,${y2}px) scale(${s})`, opacity: 1, offset: .5, easing: ease }, { transform: 'none', opacity: 1 }], { duration: 2200, delay: i * 20, fill: 'backwards' }).id = 'abre';
  });
  $$('[data-late]').forEach(el => el.animate([{ opacity: 0 }, { opacity: 0, offset: .7 }, { opacity: 1 }], { duration: 2200 }).id = 'abre');
  $('#grande').animate([{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .55 }, { opacity: 0 }], { duration: 1900 }).id = 'abre';
}
const termina = () => document.getAnimations().forEach(a => a.id === 'abre' && a.finish());
addEventListener('pointerdown', termina); addEventListener('wheel', termina, { passive: true });

/* ---------- project: the slide at rest ---------- */
let vez = 0;
function para() { vez++; carta.querySelectorAll('video').forEach(v => v.pause()); carta.classList.remove('on'); carta.replaceChildren(); }
function repousa(cruza) {
  const p = lista()[st.p], ss = slides(p), x = ss[st.s], n = ++vez, e = document.createElement(x.v ? 'video' : 'img');
  if (x.v) { Object.assign(e, { muted: true, loop: true, playsInline: true, src: x.v }); e.setAttribute('playsinline', ''); if (calm()) { e.controls = false; e.poster = x.u; e.preload = 'metadata'; } } else e.src = x.u;
  e.alt = '';
  const pronto = () => { if (n !== vez) return; if (!cruza) carta.replaceChildren(e); else carta.append(e); carta.classList.add('on'); chuta(); e.getBoundingClientRect(); e.classList.add('on'); if (cruza) setTimeout(() => { if (n === vez) carta.replaceChildren(e); }, 260); };
  if (x.v) { if (calm()) { pronto(); return; } if (!cruza) pronto(); let f = 0; const u = () => f++ || pronto(); e.addEventListener('playing', cruza ? u : () => {}, { once: true }); e.play().catch(() => cruza && u()); setTimeout(() => cruza && u(), 1500); }
  else e.decode().then(pronto, pronto);
  const q = ss[(st.s + 1) % ss.length]; if (q) new Image().src = q.u;
}
function textos() {
  const p = lista()[st.p], n = slides(p).length;
  $('#rotulo u').textContent = p.t; $('#info h2').textContent = p.t; $('.cat').textContent = p.c; $('.tags').textContent = p.g.slice(1).join(', ') + ', ' + p.y; $('#brief').textContent = p.b;
  const a = $('#abre'); a.hidden = !p.h; if (p.h) { a.href = p.h; a.firstChild.data = p.l; }
  dica.textContent = n < 2 ? 'Drag sideways for the next project' : mq.matches ? 'Tap for more images, drag for the next project' : 'Click the image to see more, drag sideways for the next project';
  $$('#projeto [data-c]').forEach(i => i.style.background = p[i.dataset.c]); conta(); cv.setAttribute('aria-label', p.t + ', slide ' + (st.s + 1) + ' of ' + n + '. Click for the next slide, drag for another project.'); document.title = p.t + ', Stefani Reis';
}
function conta() { const p = lista()[st.p], n = slides(p).length; $('#conta span').textContent = st.s + 1 + ' / ' + n; $('#conta').hidden = n < 2; $('#conta').setAttribute('aria-label', `Slide ${st.s + 1} of ${n}, next slide`); const sem = st.s > 0 || !!p.n; info.classList.toggle('passou', sem); rot.style.opacity = sem || st.mov ? 0 : 1; info.style.opacity = dica.style.opacity = st.mov ? 0 : 1; }
function entra() { ajusta(); textos(); $('#diz').textContent = lista()[st.p].t; repousa(); chuta(); }
const visto = {};
function digita() {
  clearInterval(tm); const p = lista()[st.p], s = $('#rotulo s'); if (calm() || visto[p.k]) { s.textContent = p.t; rot.classList.remove('dig'); return; }
  visto[p.k] = 1; let n = 0; s.textContent = ''; rot.classList.add('dig'); tm = setInterval(() => { s.textContent = p.t.slice(0, ++n); if (n >= p.t.length) { clearInterval(tm); setTimeout(() => rot.classList.remove('dig'), 700); } }, Math.min(45, 700 / p.t.length));
}
function passa(d = 1) { if (st.mov) return; const n = slides(lista()[st.p]).length; if (n < 2) return; st.s = wrap(st.s + d, n); ajusta(true); textos(); repousa(true); chuta(); }
function anda(d) { if (st.mov && mola) alvo += d; else alvo = Math.round(pos) + d; solta(); }
function comeca() { if (st.mov) return; st.mov = true; congela(); if (cresce) ajusta(); carta.classList.remove('on'); conta(); }
function solta() { comeca(); if (calm() || !gl) { pos = alvo; pousa(); return; } mola = true; chuta(); }
function pousa() {
  const n = lista().length, mudou = wrap(alvo, n) !== st.p; st.p = pos = alvo = wrap(alvo, n); vel = 0; mola = false; st.mov = false; quadro0 = null;
  if (mudou) { st.s = 0; history.replaceState(history.state, '', '#' + lista()[st.p].k); volta = lista()[st.p].k; digita(); }
  entra();
}
const passoX = () => vaga(q0.w) + G.CW / 2;
/* pointer: click for the next slide, drag for another project */
cv.onpointerdown = e => { if (e.button) return; arr = { x: e.clientX, y: e.clientY, p: pos, m: 0, t: performance.now(), lx: e.clientX }; mola = false; vel = 0; cv.setPointerCapture(e.pointerId); cv.classList.add('pega'); };
cv.onpointermove = e => {
  if (!arr) return; const dx = e.clientX - arr.x, t = performance.now(); arr.m = Math.max(arr.m, Math.abs(dx)); if (arr.m < 6 || !gl) return;
  comeca(); vel = -(e.clientX - arr.lx) / passoX() / Math.max(.008, (t - arr.t) / 1000); arr.t = t; arr.lx = e.clientX; pos = arr.p - dx / passoX(); chuta();
};
cv.onpointerup = cv.onpointercancel = e => {
  const d = arr; if (!d) return; arr = null; cv.classList.remove('pega');
  if (d.m < 6) { if (st.mov) { alvo = Math.round(pos); solta(); } else if (e.type === 'pointerup') { const x = e.clientX; const y = e.clientY + $('#projeto').scrollTop, d = x - G.W / 2; if (y > G.T + q0.h + 8 || y < G.T) return; Math.abs(d) <= q0.w / 2 ? passa() : Math.abs(d) > vaga(q0.w) - G.GAP / 2 && anda(Math.sign(d)); } return; }
  const o = Math.round(d.p), v = gl ? pos - d.p + Math.max(-.4, Math.min(.4, vel * .15)) : -(e.clientX - d.x) / G.CW; alvo = Math.abs(v) > .18 ? o + Math.sign(v) : o; solta();
};
$('#ant').onclick = $('#ant2').onclick = () => anda(-1); $('#prox').onclick = $('#prox2').onclick = () => anda(1); $('#conta').onclick = () => passa();
$('#sair').onclick = $('#fechaA').onclick = $('#fimA').onclick = casa; $('#irAbout').onclick = () => vai('about');
let roda = 0; $('#projeto').addEventListener('wheel', e => { if (Math.abs(e.deltaX) < 24 || Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.5) return; e.preventDefault(); const t = performance.now(); if (t - roda > 650 && !st.mov) { roda = t; anda(Math.sign(e.deltaX)); } }, { passive: false });
addEventListener('keydown', e => {
  if (e.key === 'Escape' && st.tela !== 'home') return casa(); if (st.tela !== 'projeto' || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'ArrowRight') anda(1); else if (e.key === 'ArrowLeft') anda(-1); else if ((e.key === ' ' || e.key === 'Enter') && document.activeElement === cv) { e.preventDefault(); passa(); }
});

/* ---------- project: the liquid strip ---------- */
let gl = null, U, vazio, quadro0 = null; const tex = {};
function carrega(u) {
  if (tex[u]) return tex[u]; const o = tex[u] = { ok: 0, a: 1 }, im = new Image();
  im.onload = async () => { let b = im; try { const w = Math.min(1100, im.naturalWidth); b = await createImageBitmap(im, { resizeWidth: w, resizeHeight: Math.round(w * im.naturalHeight / im.naturalWidth), resizeQuality: 'high' }); } catch {} o.t = poe(null, b); o.a = im.naturalWidth / im.naturalHeight; o.ok = 1; chuta(); };
  im.src = u; return o;
}
function poe(t, src) {
  if (!t) { t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); }
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); return t;
}
/* the video goes into the canvas on the frame it was showing */
function congela() { const v = carta.querySelector('video.on'); quadro0 = null; if (gl && v && v.readyState > 1) try { quadro0 = { t: poe(null, v), a: v.videoWidth / v.videoHeight, ok: 1 }; } catch {} }
function liga() {
  gl = cv.getContext('webgl', { premultipliedAlpha: true, antialias: false }); if (!gl) return;
  const vs = 'attribute vec2 a; varying vec2 v; void main(){ v = a; gl_Position = vec4(a, 0.0, 1.0); }';
  const fs = `precision highp float; varying vec2 v;
  uniform vec2 S; uniform float cy, pos, str, e, rad, AM, FQ, CR, CS, meu;
  uniform sampler2D t0, t1, t2, t3; uniform vec4 X, BW, BH, K;
  float box(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  vec4 tile(sampler2D t, vec2 q, float x, vec2 b, float k){
    vec2 l = q - vec2(x, 0.0); float al = (1.0 - smoothstep(-0.8, 0.8, box(l, b * 0.5, rad))) * k;
    return vec4(texture2D(t, clamp(l / b + 0.5, 0.001, 0.999)).rgb * al, al);
  }
  vec4 strip(vec2 q){
    return tile(t0, q, X.x, vec2(BW.x, BH.x), K.x) + tile(t1, q, X.y, vec2(BW.y, BH.y), K.y) + tile(t2, q, X.z, vec2(BW.z, BH.z), K.z) + tile(t3, q, X.w, vec2(BW.w, BH.w), K.w);
  }
  void main(){
    vec2 p = vec2(v.x * 0.5 * S.x, -v.y * 0.5 * S.y + 0.5 * S.y - cy);
    float a = abs(p.x), k = clamp((a - e) / (0.5 * S.x - e), 0.0, 1.0), sg = sign(p.x), pull = 0.42 + 0.34 * str;
    float x = min(a, e) + max(a - e, 0.0) * (1.0 - pull * k);
    float y = p.y / (1.0 + (0.42 + 0.5 * str) * pow(k, 2.6));
    y += sin(p.x * 0.011 + p.y * 0.012 * FQ + pos * 5.0) * 26.0 * AM * k * k * (0.45 + str);
    x += sin(p.y * 0.016 + pos * 7.0) * 30.0 * AM * k * k * (0.35 + str);
    float ch = (CR + CS * str) * k * k;
    vec4 r = strip(vec2(sg * (x - ch), y)), g = strip(vec2(sg * x, y)), b = strip(vec2(sg * (x + ch), y));
    vec4 c = vec4(r.r, g.g, b.b, max(g.a, max(r.a, b.a) * 0.85));
    float th = k * k * (0.35 + 0.65 * str); vec3 film = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + y * 0.0032 + x * 0.004 + pos));
    c.rgb += film * c.a * th * 0.2 * (0.35 + dot(c.rgb, vec3(0.33))); c *= 1.0 - 0.35 * smoothstep(0.82, 1.0, k);
    gl_FragColor = min(c, vec4(1.0));
  }`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl = null; return; }
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const l = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  const m = {}; U = n => m[n] || (m[n] = gl.getUniformLocation(pr, n)); vazio = poe(null, new ImageData(1, 1));
}
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; for (const k in tex) delete tex[k]; if (st.mov) { pos = alvo; pousa(); } });
cv.addEventListener('webglcontextrestored', () => { liga(); chuta(); });
function chuta() { if (raf || !gl && !cresce) return; ult = performance.now(); raf = requestAnimationFrame(passo); }
function passo(t) {
  raf = 0; if (st.tela !== 'projeto') return; const dt = Math.min(.05, (t - ult) / 1000 || .016); ult = t;
  if (mola) { for (let i = 0; i < 8; i++) { vel += (-90 * (pos - alvo) - 17 * vel) * dt / 8; pos += vel * dt / 8; } if (Math.abs(pos - alvo) < .0015 && Math.abs(vel) < .02) pousa(); }
  if (cresce) { const { de, para } = cresce, f = Math.min(1, Math.max(0, t - cresce.t) / 340), k = 1 - (1 - f) ** 4; molda({ w: de.w + (para.w - de.w) * k, h: de.h + (para.h - de.h) * k }); if (f >= 1) cresce = null; }
  if (gl) pinta(); if (mola || cresce) { raf = requestAnimationFrame(passo); }
}
function pinta() {
  const L = lista(), n = L.length, base = Math.floor(pos), f = pos - base, str = Math.min(1, Math.sin(Math.PI * f) * 1.05), K = [], T = [], B = [], some = !st.mov && carta.classList.contains('on');
  for (const d of [-1, 0, 1, 2]) {
    const w = wrap(base + d, n), p = L[w], eu = w === st.p, x = slides(p)[eu ? st.s : 0], t = eu && quadro0 || carrega(x.u);
    T.push(t); B.push(eu && !st.mov ? q0 : cabe(x.a)); K.push(!t.ok || some && d === 0 ? 0 : 1);
  }
  /* where each frame sits when the second one is centred, and when the third one is */
  const v = i => vaga(B[i].w), g = G.GAP, w = B.map(b => b.w), mix = (a, b) => a + (b - a) * f;
  const X = [mix(-v(1) - w[0] / 2, -v(2) - w[1] - g - w[0] / 2), mix(0, -v(2) - w[1] / 2), mix(v(1) + w[2] / 2, 0), mix(v(1) + w[2] + g + w[3] / 2, v(2) + w[3] / 2)];
  const cw = mix(Math.max(w[1], G.CW), Math.max(w[2], G.CW)), e0 = cw * .513, e1 = G.CW * (G.m ? .224 : .3);
  T.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t.ok ? t.t : vazio); gl.uniform1i(U('t' + i), i); });
  gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(U('S'), G.W, G.SH);
  for (const [k, v] of [['cy', G.T + mix(B[1].h, B[2].h) / 2], ['pos', pos], ['str', str], ['e', e0 + (e1 - e0) * str], ['rad', G.R], ['AM', G.AM], ['FQ', G.FQ], ['CR', G.CR], ['CS', G.CS]]) gl.uniform1f(U(k), v);
  for (const [k, v] of [['X', X], ['BW', w], ['BH', B.map(b => b.h)], ['K', K]]) gl.uniform4fv(U(k), v); gl.drawArrays(gl.TRIANGLES, 0, 3);
}

/* ---------- about: the folder outline follows its size ---------- */
function dobras() { $$('.fold').forEach(f => { const w = f.clientWidth, h = f.clientHeight, t = mq.matches ? 130 : 320; f.querySelector('svg').setAttribute('viewBox', `0 0 ${w} ${h}`); f.querySelector('path').setAttribute('d', `M32 1H${t}C${t + 44} 1 ${t + 44} 41 ${t + 88} 41H${w - 32}Q${w - 1} 41 ${w - 1} 72V${h - 32}Q${w - 1} ${h - 1} ${w - 32} ${h - 1}H32Q1 ${h - 1} 1 ${h - 32}V32Q1 1 32 1Z`); }); }
let rz; addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { if (st.tela === 'projeto') { const era = G.m; mede(); if (era !== G.m) st.s = 0; if (!st.mov) entra(); if (gl) pinta(); } if (st.tela === 'about') dobras(); }); });
document.fonts?.ready.then(() => st.tela === 'about' && dobras());

liga(); pasta('All'); rota();
let ja; try { ja = sessionStorage.getItem('abriu'); sessionStorage.setItem('abriu', '1'); } catch {}
if (st.tela === 'home' && !calm() && !ja) abertura();
})();
