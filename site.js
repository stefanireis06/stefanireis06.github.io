/* The home grid, the project viewer and the about page share one document.
   At rest the open slide is a normal <img> or <video>; while you drag, a WebGL canvas draws the liquid strip. */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const P = JSON.parse($('#dados').textContent), mq = matchMedia('(max-width:899px)'), calmo = matchMedia('(prefers-reduced-motion: reduce)'), calm = () => calmo.matches;
const cv = $('#cv'), carta = $('#carta'), info = $('#info'), rot = $('#rotulo');
const st = { tela: 'home', pasta: 'All', p: 0, s: 0, mov: false };
let G = {}, pos = 0, vel = 0, alvo = 0, mola = false, arr = null, raf = 0, ult = 0, volta = null, tm = 0;
const lista = () => P.filter(x => x.g.includes(st.pasta));
const wrap = (i, n) => ((i % n) + n) % n;
const slides = p => { const l = p.s.filter(x => x.o === undefined || x.o === (mq.matches ? 1 : 0)); return mq.matches && p.m ? [l[p.m], ...l.filter((_, i) => i !== p.m)] : l; };

/* ---------- sizes ---------- */
function mede() {
  const W = innerWidth, H = innerHeight, m = mq.matches;
  if (m) { const CW = Math.min(W * .7333, 360), CH = Math.max(240, Math.min(CW * 1.5, H - 400)); G = { W, m, CW, CH, CY: 72 + CH / 2, GAP: 18, R: 22, E0: CW * .514, E1: CW * .224, AM: .4, FQ: 1.4, CR: 2.5, CS: 11 }; }
  else { const CW = Math.max(480, Math.min(1180, W - 300, (H - 306) * 1.776)), CH = CW * .563; G = { W, m, CW, CH, CY: 78 + CH / 2, GAP: 44, R: 28, E0: CW * .512, E1: CW * .3, AM: 1, FQ: 1, CR: 8, CS: 34 }; }
  const { CW, CH, CY } = G; G.SH = Math.max(H, CY + CH / 2 + 40); G.L = (W - CW) / 2; G.T = CY - CH / 2;
  G.dpr = Math.min(devicePixelRatio || 1, m ? 2 : 1.5);
  cv.style.height = G.SH + 'px'; cv.width = W * G.dpr; cv.height = G.SH * G.dpr;
  Object.assign(carta.style, { left: G.L + 'px', top: G.T + 'px', width: CW + 'px', height: CH + 'px' }); carta.style.setProperty('--rc', G.R + 'px');
  rot.style.top = CY + CH / 2 - (m ? 78 : 136) + 'px'; info.style.top = CY + CH / 2 + (m ? 40 : 30) + 'px'; info.style.width = m ? '' : Math.max(CW, 760) + 'px'; carta.style.width = CW + 'px';
  $('#ant').style.top = $('#prox').style.top = CY - 28 + 'px';
}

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
  $$('.tile video').forEach(v => { if (on && !v.closest('.tile').disabled) { if (!v.src) { v.src = v.dataset.src; v.onplaying = () => v.classList.add('on'); } v.play().catch(() => {}); } else v.pause(); });
}
document.addEventListener('visibilitychange', videosDaGrade);
$('#pausa').onclick = e => { pausa = !pausa; const b = e.currentTarget; b.setAttribute('aria-label', pausa ? 'Play the moving covers' : 'Pause the moving covers'); b.querySelector('path').setAttribute('d', pausa ? 'M6 4l9 5.5L6 15z' : 'M6 4v11M13 4v11'); videosDaGrade(); };
$$('.pasta').forEach(b => b.onclick = () => pasta(b.dataset.f));
$$('.tile').forEach(t => t.onclick = () => abre(t));
function abre(t) {
  const k = t.dataset.k, p = P.find(x => x.k === k), voo = $('#voo'); volta = k; termina(); if (calm()) return vai(k);
  mede(); const r = t.getBoundingClientRect(), v = t.querySelector('video.on');
  voo.src = slides(p)[0].u; voo.style.objectPosition = p.fx * 100 + '% 50%'; if (v) v.pause();
  const px = o => ({ left: o.left + 'px', top: o.top + 'px', width: o.width + 'px', height: o.height + 'px' });
  $('#home').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, fill: 'forwards', easing: 'ease-out' }).id = 'some';
  voo.animate([{ ...px(r), borderRadius: getComputedStyle(t).borderRadius, opacity: 0 }, { opacity: 1, offset: .3 }, { ...px({ left: G.L, top: G.T, width: G.CW, height: G.CH }), borderRadius: G.R + 'px', opacity: 1 }], { duration: 440, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' }).onfinish = a => {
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
const enche = (x, s) => { const r = x.a / (G.CW / G.CH); return s === 0 || r > .72 && r < 1.42; };
/* the light of the project, dimmed, around slides that do not fill the card */
const fundo = p => [1, 3, 5].map((i, n) => .28 * parseInt(p.a.slice(i, i + 2), 16) / 255 + [.03, .04, .04][n]);
let vez = 0;
function para() { vez++; carta.querySelectorAll('video').forEach(v => v.pause()); carta.classList.remove('on'); carta.replaceChildren(); }
function repousa(cruza) {
  const p = lista()[st.p], ss = slides(p), x = ss[st.s], n = ++vez, e = document.createElement(x.v ? 'video' : 'img');
  if (x.v) { Object.assign(e, { muted: true, loop: true, playsInline: true, src: x.v }); e.setAttribute('playsinline', ''); if (calm()) { e.controls = false; e.poster = x.u; e.preload = 'metadata'; } } else e.src = x.u;
  if (!enche(x, st.s)) { e.className = 'cabe'; e.style.background = `rgb(${fundo(p).map(v => Math.round(v * 255))})`; } e.style.objectPosition = (st.s === 0 ? p.fx * 100 : 50) + '% 50%'; e.alt = '';
  const pronto = () => { if (n !== vez) return; if (!cruza) carta.replaceChildren(e); else carta.append(e); carta.classList.add('on'); e.getBoundingClientRect(); e.classList.add('on'); if (cruza) setTimeout(() => { if (n === vez) carta.replaceChildren(e); }, 260); };
  if (x.v) { if (calm()) { pronto(); return; } if (!cruza) pronto(); let f = 0; const u = () => f++ || pronto(); e.addEventListener('playing', cruza ? u : () => {}, { once: true }); e.play().catch(() => cruza && u()); setTimeout(() => cruza && u(), 1500); }
  else e.decode().then(pronto, pronto);
  const q = ss[(st.s + 1) % ss.length]; if (q) new Image().src = q.u;
}
function textos() {
  const p = lista()[st.p], n = slides(p).length;
  $('#rotulo u').textContent = p.t; $('#info h2').textContent = p.t; $('.cat').textContent = p.c; $('.tags').textContent = p.g.slice(1).join(', ') + ', ' + p.y; $('#brief').textContent = p.b;
  const a = $('#abre'); a.hidden = !p.h; if (p.h) { a.href = p.h; a.firstChild.data = p.l; }
  $$('#projeto [data-c]').forEach(i => i.style.background = p[i.dataset.c]); conta(); cv.setAttribute('aria-label', p.t + ', slide ' + (st.s + 1) + ' of ' + n + '. Click for the next slide, drag for another project.'); document.title = p.t + ', Stefani Reis';
}
function conta() { const p = lista()[st.p], n = slides(p).length; $('#conta span').textContent = st.s + 1 + ' / ' + n; $('#conta').hidden = n < 2; $('#conta').setAttribute('aria-label', `Slide ${st.s + 1} of ${n}, next slide`); info.classList.toggle('passou', st.s > 0); rot.style.opacity = st.s || st.mov ? 0 : 1; info.style.opacity = st.mov ? 0 : 1; }
function entra() { textos(); $('#diz').textContent = lista()[st.p].t; repousa(); chuta(); }
const visto = {};
function digita() {
  clearInterval(tm); const p = lista()[st.p], s = $('#rotulo s'); if (calm() || visto[p.k]) { s.textContent = p.t; rot.classList.remove('dig'); return; }
  visto[p.k] = 1; let n = 0; s.textContent = ''; rot.classList.add('dig'); tm = setInterval(() => { s.textContent = p.t.slice(0, ++n); if (n >= p.t.length) { clearInterval(tm); setTimeout(() => rot.classList.remove('dig'), 700); } }, Math.min(45, 700 / p.t.length));
}
function passa(d = 1) { if (st.mov) return; const n = slides(lista()[st.p]).length; if (n < 2) return; st.s = wrap(st.s + d, n); textos(); repousa(true); chuta(); }
function anda(d) { if (st.mov && mola) alvo += d; else alvo = Math.round(pos) + d; solta(); }
function comeca() { if (st.mov) return; st.mov = true; congela(); carta.classList.remove('on'); conta(); }
function solta() { comeca(); if (calm() || !gl) { pos = alvo; pousa(); return; } mola = true; chuta(); }
function pousa() {
  const n = lista().length, mudou = wrap(alvo, n) !== st.p; st.p = pos = alvo = wrap(alvo, n); vel = 0; mola = false; st.mov = false; quadro0 = null;
  if (mudou) { st.s = 0; history.replaceState(history.state, '', '#' + lista()[st.p].k); volta = lista()[st.p].k; digita(); }
  entra();
}
/* pointer: click for the next slide, drag for another project */
cv.onpointerdown = e => { if (e.button) return; arr = { x: e.clientX, y: e.clientY, p: pos, m: 0, t: performance.now(), lx: e.clientX }; mola = false; vel = 0; cv.setPointerCapture(e.pointerId); cv.classList.add('pega'); };
cv.onpointermove = e => {
  if (!arr) return; const dx = e.clientX - arr.x, t = performance.now(); arr.m = Math.max(arr.m, Math.abs(dx)); if (arr.m < 6 || !gl) return;
  comeca(); vel = -(e.clientX - arr.lx) / (G.CW + G.GAP) / Math.max(.008, (t - arr.t) / 1000); arr.t = t; arr.lx = e.clientX; pos = arr.p - dx / (G.CW + G.GAP); chuta();
};
cv.onpointerup = cv.onpointercancel = e => {
  const d = arr; if (!d) return; arr = null; cv.classList.remove('pega');
  if (d.m < 6) { if (st.mov) { alvo = Math.round(pos); solta(); } else if (e.type === 'pointerup') { const x = e.clientX; if (e.clientY > G.T + G.CH + 8 || e.clientY < G.T) return; x < G.L ? anda(-1) : x > G.L + G.CW ? anda(1) : passa(); } return; }
  const o = Math.round(d.p), v = gl ? pos - d.p + Math.max(-.4, Math.min(.4, vel * .15)) : -(e.clientX - d.x) / G.CW; alvo = Math.abs(v) > .18 ? o + Math.sign(v) : o; solta();
};
$('#ant').onclick = $('#ant2').onclick = () => anda(-1); $('#prox').onclick = $('#prox2').onclick = () => anda(1); $('#conta').onclick = () => passa();
$('#sair').onclick = $('#fechaA').onclick = casa; $('#irAbout').onclick = () => vai('about');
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
  uniform vec2 S, C; uniform float cy, gap, pos, str, e, rad, AM, FQ, CR, CS, meu;
  uniform sampler2D t0, t1, t2, t3; uniform vec4 A, X, K; uniform vec3 b0, b1, b2, b3;
  float box(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  vec4 pic(sampler2D t, vec2 l, float a, float fx, vec3 bg){
    float ca = C.x / C.y; vec2 s = l / C; float r = a / ca; bool fill = r > 0.72 && r < 1.42 || fx != 0.5;
    if (fill) { if (r > 1.0) s.x = s.x / r + (fx - 0.5) * (1.0 - 1.0 / r); else s.y *= r; }
    else { if (r > 1.0) s.y *= r; else s.x /= r; }
    vec4 c = texture2D(t, clamp(s + 0.5, 0.001, 0.999));
    float in1 = step(abs(s.x), 0.5) * step(abs(s.y), 0.5);
    return mix(vec4(bg, 1.0), vec4(c.rgb, 1.0), in1);
  }
  vec4 strip(vec2 q){
    float pitch = C.x + gap, base = floor(pos), sx = q.x / pitch + pos, id = floor(sx + 0.5);
    vec2 l = vec2((sx - id) * pitch, q.y); float al = 1.0 - smoothstep(-0.8, 0.8, box(l, C * 0.5, rad));
    float k = id - base; vec4 c = vec4(0.0);
    if (k < -0.5) { if (k > -1.5) c = pic(t0, l, A.x, X.x, b0) * K.x; }
    else if (k < 0.5) c = pic(t1, l, A.y, X.y, b1) * K.y;
    else if (k < 1.5) c = pic(t2, l, A.z, X.z, b2) * K.z;
    else if (k < 2.5) c = pic(t3, l, A.w, X.w, b3) * K.w;
    c.a *= al; return vec4(c.rgb * c.a, c.a);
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
function chuta() { if (raf || !gl) return; ult = performance.now(); raf = requestAnimationFrame(passo); }
function passo(t) {
  raf = 0; if (st.tela !== 'projeto' || !gl) return; const dt = Math.min(.05, (t - ult) / 1000 || .016); ult = t;
  if (mola) { for (let i = 0; i < 8; i++) { vel += (-90 * (pos - alvo) - 17 * vel) * dt / 8; pos += vel * dt / 8; } if (Math.abs(pos - alvo) < .0015 && Math.abs(vel) < .02) pousa(); }
  pinta(); if (mola) { raf = requestAnimationFrame(passo); }
}
function pinta() {
  const L = lista(), n = L.length, base = Math.floor(pos), f = pos - base, str = Math.min(1, Math.sin(Math.PI * f) * 1.05), A = [], X = [], K = [], T = [];
  for (const d of [-1, 0, 1, 2]) {
    const w = wrap(base + d, n), p = L[w], s = w === st.p ? st.s : 0, x = slides(p)[s], t = w === st.p && quadro0 || carrega(x.u);
    T.push(t); A.push(t.a); X.push(s === 0 ? (p.fx === .5 ? .501 : p.fx) : .5); K.push(t.ok ? 1 : 0); gl.uniform3fv(U('b' + (d + 1)), fundo(p));
  }
  T.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t.ok ? t.t : vazio); gl.uniform1i(U('t' + i), i); });
  gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(U('S'), G.W, G.SH); gl.uniform2f(U('C'), G.CW, G.CH);
  for (const [k, v] of [['cy', G.CY], ['gap', G.GAP], ['pos', pos], ['str', str], ['e', G.E0 + (G.E1 - G.E0) * str], ['rad', G.R], ['AM', G.AM], ['FQ', G.FQ], ['CR', G.CR], ['CS', G.CS]]) gl.uniform1f(U(k), v);
  gl.uniform4fv(U('A'), A); gl.uniform4fv(U('X'), X); gl.uniform4fv(U('K'), K); gl.drawArrays(gl.TRIANGLES, 0, 3);
}

/* ---------- about: the folder outline follows its size ---------- */
function dobras() { $$('.fold').forEach(f => { const w = f.clientWidth, h = f.clientHeight, t = mq.matches ? 130 : 320; f.querySelector('svg').setAttribute('viewBox', `0 0 ${w} ${h}`); f.querySelector('path').setAttribute('d', `M32 1H${t}C${t + 44} 1 ${t + 44} 41 ${t + 88} 41H${w - 32}Q${w - 1} 41 ${w - 1} 72V${h - 32}Q${w - 1} ${h - 1} ${w - 32} ${h - 1}H32Q1 ${h - 1} 1 ${h - 32}V32Q1 1 32 1Z`); }); }
let rz; addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { if (st.tela === 'projeto') { const era = G.m; mede(); if (era !== G.m) st.s = 0; pinta && gl && pinta(); if (!st.mov) entra(); } if (st.tela === 'about') dobras(); }); });
document.fonts?.ready.then(() => st.tela === 'about' && dobras());

liga(); pasta('All'); rota();
let ja; try { ja = sessionStorage.getItem('abriu'); sessionStorage.setItem('abriu', '1'); } catch {}
if (st.tela === 'home' && !calm() && !ja) abertura();
})();
