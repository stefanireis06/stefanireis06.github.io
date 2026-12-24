{
const $ = i => document.getElementById(i), lim = v => Math.max(0, Math.min(1, v)), suave = x => x * x * (3 - 2 * x), PI = Math.PI, mix = (a, b, k) => a + (b - a) * k, r3 = v => Math.round(v * 1000) / 1000;
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, largo = matchMedia('(min-width:720px) and (min-height:521px)'), amplo = matchMedia('(min-width:1100px)');
const FMT = [['Tela', 0], ['1:1', 1], ['4:5', .8], ['9:16', .5625], ['16:9', 16 / 9], ['A3', .7071]];
const FUN = { camera: 'Câmera', cor: 'Cor', parede: 'Parede', foto: 'Foto sua' };
const MOV = { vivo: 'Nas mãos', take: 'Meu gesto', quica: 'Quica', aperta: 'Aperta', desliza: 'Desliza', respira: 'Respira' };
const DUR = { quica: 850, aperta: 1700, desliza: 2400, respira: 4600 };
// paleta: fundo, letra, elementos
const PAL = [['#14181A', '#FFFFFF', '#FF7A5C'], ['#E6E4DE', '#14181A', '#D4412A'], ['#A67B4C', '#17110D', '#F1E4CF'], ['#3A0F17', '#F2D8C9', '#E2593B'], ['#1F2B22', '#E4E6D3', '#C7A44A'], ['#1E2B45', '#E9ECEF', '#E0876A'], ['#C9CCCB', '#101314', '#2F49C8'], ['#B5261B', '#F4E9DA', '#120B0A'], ['#0F2E2B', '#F3EFE2', '#E8B04B'], ['#D9C2AD', '#241A14', '#7A1F2B'], ['#101820', '#DDE6EA', '#5FA8D3'], ['#4A2C3B', '#F7DDE1', '#F2A65A']];
// cada camada (o texto e cada elemento) guarda o próprio movimento e a pose em que as mãos a deixaram
const pose = (w = .66, p = .5, i = 0) => { const d = (w * .64 + .16) / 2, y = p * .45 + .27, k = i ? Math.sign(i) * (Math.abs(i) * .78 + .12) * .18 : 0; return { w, p, i, L: [.5 - d, y + k], R: [.5 + d, y - k], um: false }; };
const mv = (o = {}) => ({ mov: 'vivo', suav: 55, exag: 35, atra: 90, vel: 100, take: null, pose: pose(), ...o });
const S = { v: 3, txt: 'o que cabe entre duas mãos', peq: '', ft: 'anybody', tam: innerWidth > innerHeight ? innerWidth < 1360 ? 44 : 56 : 92, fora: [], fmt: 0, fun: 'camera', pal: 0, n: 3, ali: 1, lay: .5, x: 0, y: 0, r: 0, c: 0, cor: null, esc: 16, sat: 72, t: mv(), b: { ...mv({ atra: 0, pose: pose(0, .5) }), x: 0, y: 0, s: 1, r: 0 }, els: [] };
Perfil.configura({
  oque: 'pôster', resumo: d => d.txt ? 'Pôster: “' + String(d.txt).replace(/[<>&]/g, '') + '”.' : d.els ? 'Pôster sem frase.' : 'Nenhum pôster ainda.',
  // gesto gravado muito longo não cabe num link: vai o pôster sem ele
  leva: d => JSON.stringify(d).length < 24000 ? d : { ...d, t: { ...d.t, take: null }, b: { ...d.b, take: null }, els: d.els.map(e => ({ ...e, m: { ...e.m, take: null } })) },
  junta: (a, b) => JSON.stringify(a) === JSON.stringify(b) || confirm('Já existe um pôster com esse código neste aparelho: “' + a.txt + '”. Trocar pelo do link?') ? b : a,
  adota: c => Fotos.adota(c),
  nota: 'As fotos ficam só neste navegador e não vão no link. Um gesto gravado muito longo também não cabe nele.'
});
let guardado = false, sel = null, prox = 2; // sel = camada que está nas mãos: null é o texto principal, -1 é o fundo, os outros números são S.els
try {
  const g = Perfil.ler();
  if (g && typeof g.txt === 'string' && Array.isArray(g.els) && g.t?.pose) {
    if (!g.v) { const { mov, suav, exag, atra, vel, take } = g; g.t = mv({ mov, suav, exag, atra, vel, take }); g.els = (g.els || []).map(({ ob, v, ...e }) => ({ ...e, m: mv({ suav, exag, atra: 0, pose: v ? pose(v.w, v.p, v.i) : pose(.7, .4) }) })); for (const k of ['mov', 'suav', 'exag', 'atra', 'vel', 'take']) delete g[k]; g.v = 2; }
    if (g.v < 3) { const inv = e => e.mi === 2; g.els = [...g.els.filter(e => !inv(e)), ...g.els.filter(inv).map(e => ({ ...e, fr: true }))]; g.v = 3; } // antes, quem invertia ficava sempre por cima
    // quem só tinha aberto a versão antiga guardou o exemplo dela sem mexer: esse troca pelo exemplo novo, o resto fica como está
    const e0 = g.els?.[0], intacto = g.txt === S.txt && g.peq === 'duas mãos / uma frase / uma tomada' && g.ft === 'roboto-flex' && g.tam === 100 && !g.x && !g.y && !g.r && !g.c && !g.fmt && !g.pal && !g.cor && g.fun === 'camera' && !g.fora?.length && g.t?.mov === 'vivo' && g.b?.mov === 'vivo' && g.b.s === 1 && !g.b.x && !g.b.y && g.els?.length === 1 && e0.k === 'disco' && e0.x === .5 && e0.y === .5 && e0.s === 1 && !e0.r && e0.c === 1 && !e0.mi && e0.m?.mov === 'vivo';
    const deOntem = g.txt === S.txt && !g.peq && g.ft === 'anybody' && [32, 84].includes(g.tam) && !g.x && !g.y && !g.r && !g.c && !g.fmt && !g.pal && !g.cor && g.fun === 'camera' && !g.fora?.length && !g.ali && g.lay === 1 && g.t?.mov === 'vivo' && g.els?.length === 1 && e0.k === 'disco' && e0.s < .75 && e0.x === .5 && !e0.r && e0.c === 1 && !e0.mi && e0.m?.mov === 'vivo';
    if (!intacto && !deOntem) { Object.assign(S, g); guardado = true; } S.els = S.els.filter(e => e.m?.pose && (e.k === 'texto' ? typeof e.txt === 'string' && Array.isArray(e.fora) : /^(cor|foto)$/.test(e.k) || [...String(e.k)].length === 1 || [Formas.FORMAS, Formas.PADROES].some(o => Object.hasOwn(o, e.k)))); if (!S.b?.pose) S.b = { ...mv({ atra: 0, pose: pose(0, .5) }), x: 0, y: 0, s: 1, r: 0 }; prox = Math.max(1, ...S.els.map(e => e.id)) + 1;
  }
} catch {}
const cam = (id = sel) => id === -1 ? S.b : S.els.find(e => e.id === id)?.m || S.t, camadas = () => [null, ...S.els.map(e => e.id), -1], elSel = () => S.els.find(e => e.id === sel);
// textos: o principal mora em S, os outros em S.els, com os mesmos campos. txDe devolve o dono da frase, tx o que a aba Texto edita
const txDe = id => id === null ? S : S.els.find(e => e.id === id && e.k === 'texto'), tx = () => txDe(sel) || S, palavrasDe = T => T.txt.trim().split(/\s+/).filter(Boolean), palavras = () => palavrasDe(S);
for (const id of camadas()) { const l = cam(id); if (l.mov === 'take' && !l.take) l.mov = 'vivo'; }
if (!FONTES.some(f => f.id === S.ft)) S.ft = 'roboto-flex'; if (!(Array.isArray(S.cor) && S.cor.length === 3 && S.cor.every(c => /^#[0-9a-f]{6}$/i.test(c)))) S.cor = null; if (!PAL[S.pal]) S.pal = 0;
const pal = () => S.cor || PAL[S.pal];
let guarda; const salvar = () => { clearTimeout(guarda); guarda = setTimeout(() => Perfil.por(S), 300); };

// ---------- desfazer ----------
const podeDesfazer = v => $('desfaz').disabled = $('mini').disabled = !v, pilha = [], semPose = (k, v) => k === 'pose' ? undefined : v;
function marca() { if (!$('aviso').hidden && !$('aviso').lastElementChild.hidden) aviso(''); const c = JSON.stringify(S, semPose); if (pilha.at(-1)?.c !== c) pilha.push({ c, f: JSON.stringify(S) }); if (pilha.length > 40) pilha.shift(); podeDesfazer(true); }
function desfaz() { const f = pilha.pop(); if (f) { Object.assign(S, JSON.parse(f.f)); usarFonte(S.ft); abreFontes(); ativa(sel === -1 || elSel() ? sel : null); } podeDesfazer(pilha.length); }

// ---------- palco: onde fica o pôster ----------
let W = 1, H = 1, SH = 1, R = { x: 0, y: 0, w: 1, h: 1 }, PAD = { t: 0, r: 0, b: 0, l: 0 }, DPR = 1, livre = false, aberto = false, aba = 'texto';
const tela = $('tela'), ctx = tela.getContext('2d', { alpha: false }), caixaPalco = $('palco');
// a tela cheia vai por baixo dos painéis; os outros formatos ficam entre os botões de cima e os de baixo
function geo() {
  const cel = !largo.matches, baixinho = innerHeight <= 520; W = Math.max(1, caixaPalco.clientWidth); H = SH = Math.max(160, caixaPalco.clientHeight); const m = cel ? 16 : 32, topo = cel ? 76 : amplo.matches ? 84 : 140, pe = cel ? baixinho ? 76 : 128 : 172;
  const a = { x: m, y: topo, w: W - 2 * m, h: Math.max(80, SH - topo - pe) }, z = FMT[S.fmt][1];
  if (!z) { R = { x: 0, y: 0, w: W, h: SH }; PAD = cel ? { t: topo, r: m, b: pe, l: m } : { t: pe, r: m, b: pe, l: m }; }
  else { const w = Math.min(a.w, a.h * z), h = w / z, p = Math.min(w, h) * .05; R = { x: a.x + (a.w - w) / 2, y: a.y + (a.h - h) / 2, w, h }; PAD = { t: p, r: p, b: p, l: p }; }
  DPR = Math.min(2, devicePixelRatio || 1, Math.sqrt(3.2e6 / (W * H))); const cw = Math.round(W * DPR), ch = Math.round(H * DPR); if (tela.width !== cw || tela.height !== ch) { tela.width = cw; tela.height = ch; }
  $('guia').setAttribute('viewBox', `0 0 ${W} ${H}`);
}
// do dedo na janela para o ponto no palco, mesmo com ele encolhido em cima da folha
const ponto = e => { const q = caixaPalco.getBoundingClientRect(), k = q.width / W || 1; return [(e.clientX - q.left) / k, (e.clientY - q.top) / k]; };

// ---------- moldura no computador, folha no celular ----------
// as mesmas peças mudam de casa conforme a largura
function monta() {
  const pc = largo.matches, poe = (el, onde) => $(onde).append($(el));
  poe('menu', pc ? 'noMenu' : 'noMenu2'); poe('topo', pc ? 'noTopo' : 'noTopo2'); poe('ajmov', pc && amplo.matches ? 'noMov' : 'noMov2'); poe('miolo', pc ? 'painel' : 'noMiolo2');
  if (pc) { poe('ctrl', 'noCtrl'); if (aba === 'formato' || aba === 'movimento' && amplo.matches) aba = 'texto'; } else document.body.append($('ctrl'));
  const mv2 = document.querySelector('[data-aba=movimento]'), gs = document.querySelector('[data-aba=gestos]'); (pc ? gs : mv2).append($('gestos'));
  Folha.mede(); mostra(); geo(); tudo();
}
function mostra() {
  const pc = largo.matches; if (pc) { $('painel').hidden = !aberto || livre; $('aside').hidden = livre; $('mov').parentNode.style.visibility = livre && !gravando ? 'hidden' : ''; } else Folha.vai(aberto);
  document.body.classList.toggle('aberta', aberto && !pc); $('puxa').setAttribute('aria-expanded', aberto); $('puxa').setAttribute('aria-label', aberto ? 'Fechar ajustes' : 'Abrir ajustes');
  [...$('esconde').children].forEach((t, i) => t.toggleAttribute('aria-hidden', false) || t.setAttribute('aria-hidden', !!i !== livre));
  document.querySelectorAll('[data-ir]').forEach(b => b.setAttribute('aria-pressed', aberto && !livre && b.dataset.ir === aba));
}
function abre(k) { aba = k; aberto = true; livre = false; $('miolo').scrollTop = $('painel').scrollTop = 0; mostra(); tudo(); }
function fecha() { aberto = false; mostra(); }
// a folha é um objeto: segue o dedo, e quando a pessoa solta a mola termina de onde estava
const Folha = (() => {
  const K = 260, C = 32; let ab = 500, fe = 216, y = 0, vy = 0, alvoY = 0, roda = 0, d = null; const el = $('folha');
  const pinta = () => { const vao = ab - fe, q = vao ? 1 - y / vao : 0, sc = Math.max(.2, (innerHeight - ab - 24) / Math.max(1, caixaPalco.clientHeight)); el.style.transform = `translateY(${y}px)`; const k = mix(1, Math.min(1, sc), Math.max(0, q)); caixaPalco.style.transform = q > .001 ? `translateY(${12 * q}px) scale(${k})` : ''; caixaPalco.style.borderRadius = q > .001 ? 24 / k * Math.min(1, q * 3) + 'px' : ''; };
  const passo = n => { const dt = Math.min(.05, (n - roda) / 1000); roda = n; for (let i = 0; i < 4; i++) { vy += ((alvoY - y) * K - vy * C) * dt / 4; y += vy * dt / 4; } if (Math.abs(alvoY - y) < .4 && Math.abs(vy) < 8) { y = alvoY; vy = 0; roda = 0; return pinta(); } pinta(); requestAnimationFrame(passo); };
  const corre = () => { if (calmo) { y = alvoY; vy = 0; return pinta(); } if (!roda) { roda = performance.now(); requestAnimationFrame(passo); } };
  const pega = $('puxa');
  for (const b of [pega, $('menu')]) {
    b.addEventListener('pointerdown', e => { if (largo.matches || innerHeight <= 520) return; d = { id: e.pointerId, y0: e.clientY, s0: y, y: e.clientY, t: performance.now(), v: 0, foi: false }; });
    b.addEventListener('click', e => { if (Folha.puxou) { e.stopPropagation(); e.preventDefault(); } }, true);
  }
  addEventListener('pointermove', e => { if (!d || e.pointerId !== d.id) return; const n = performance.now(), dy = e.clientY - d.y0; if (!d.foi) { if (Math.abs(dy) < 8) return; d.foi = true; Folha.puxou = true; } d.v = mix(d.v, (e.clientY - d.y) / Math.max(1, n - d.t) * 1000, .5); d.y = e.clientY; d.t = n; roda = 0; vy = 0; y = Math.max(0, Math.min(ab - fe, d.s0 + dy)); alvoY = y; pinta(); });
  const larga2 = e => { if (!d || e.pointerId !== d.id) return; const q = d; d = null; if (!q.foi) return; vy = q.v; aberto = Math.abs(q.v) > 400 ? q.v < 0 : y < (ab - fe) / 2; mostra(); setTimeout(() => Folha.puxou = false, 50); }; addEventListener('pointerup', larga2); addEventListener('pointercancel', larga2);
  pega.onclick = () => { aberto = !aberto; mostra(); };
  return { puxou: false, vai(v) { if (innerHeight <= 520) { el.style.transform = caixaPalco.style.transform = caixaPalco.style.borderRadius = ''; return; } alvoY = v ? 0 : ab - fe; corre(); },
    mede() { const st = document.documentElement.style; if (largo.matches) { caixaPalco.style.transform = caixaPalco.style.borderRadius = ''; return; } fe = 116 + $('ctrl').offsetHeight; ab = Math.round(Math.min(540, innerHeight * .64)); st.setProperty('--fa', ab + 'px'); st.setProperty('--ph', innerHeight - fe + 40 + 'px'); roda = 0; vy = 0; y = alvoY = aberto ? 0 : ab - fe; if (innerHeight > 520) pinta(); } };
})();
new ResizeObserver(geo).observe(caixaPalco); addEventListener('resize', () => { Folha.mede(); geo(); }); largo.addEventListener('change', monta); amplo.addEventListener('change', monta);

// ---------- mãos ----------
// L e R em 0 a 1 do palco. um = só uma mão em cena, r = giro do pulso.
const M = .5, POSE = { neutro: { L: [.29, M], R: [.71, M] }, afastar: { L: [.1, M], R: [.9, M] }, juntar: { L: [.41, M], R: [.59, M] }, diagonal: { L: [.25, M + .16], R: [.75, M - .16] }, descer: { L: [.29, M + .23], R: [.71, M + .23] }, subir: { L: [.29, M - .24], R: [.71, M - .24] },
  leva1: { um: 1, R: [.71, M], d: 400 }, leva2: { um: 1, R: [.56, M - .18], d: 1000 }, leva3: { um: 1, R: [.84, M + .16], d: 1300 }, leva4: { um: 1, R: [.71, M], d: 1000 } };
const LEVA = ['leva1', 'leva2', 'leva3', 'leva4'], SEQ = ['juntar', 'afastar', 'neutro', 'diagonal', 'neutro', 'descer', 'subir', 'neutro', ...LEVA, 'neutro'];
const seq = () => { const e = elSel(); return sel === -1 && S.fun === 'cor' ? ['descer', 'subir', 'neutro'] : !e || Formas.tipo(e.k) !== 'padrao' ? [...SEQ] : reage(e.k) ? [...SEQ] : SEQ.slice(0, 8); }, reage = k => !/^(moldura|frase)$/.test(k); // moldura e frase repetida não têm centro para puxar
const TOCA = { afastar: ['juntar', 'afastar'], juntar: ['afastar', 'juntar'], diagonal: ['neutro', 'diagonal'], descer: ['subir', 'descer'], subir: ['descer', 'subir'], leva: ['neutro', ...LEVA, 'neutro'] };
const V = { L: [...S.t.pose.L], R: [...S.t.pose.R], r: 0, um: false, some: 0 }, alvo = { L: [...V.L], R: [...V.R], r: 0 };
let fila = null, volta = false, ini = 0, de = null, para = null, ativo = '', base = null, fixo = medir(V.L, V.R), hist = [];
function medir(L, D) { const d = (L[1] - D[1]) / .36; return { w: lim((D[0] - L[0] - .16) / .64), p: lim(((L[1] + D[1]) / 2 - .27) / .45), i: Math.sign(d) * lim((Math.abs(d) - .12) / .78) }; }
let ensaio = null; // na demonstração a frase passeia e volta para o lugar dela
function umaMao(v) { if (V.um === v) return; V.um = v; base = null; if (v && fila) { const o = txDe(sel) || elSel() || S.b; ensaio = { o, x: o.x, y: o.y, r: o.r }; } else if (!v && ensaio) { const { o, ...q } = ensaio; Object.assign(o, q); ensaio = null; } }
function acende(k) { if (ativo === k) return; ativo = k; document.querySelectorAll('[data-g]').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === k)); }
function toca(nomes, laco) { if (Mao.ligada) return aviso('Com a câmera ligada, quem mexe é a sua mão.', 3000); if (cam().mov !== 'vivo') movePor('vivo'); fila = [...nomes]; volta = laco; proxima(performance.now()); }
function proxima(n) {
  if (!fila?.length) { if (volta) fila = Array.isArray(volta) ? [...volta] : seq(); else { fila = null; return; } }
  const k = fila.shift(), p = POSE[k]; ini = n; de = { L: [...alvo.L], R: [...alvo.R], r: alvo.r }; para = { L: p.L || [...alvo.L], R: p.R, r: p.r || 0, d: p.d || 1500 };
  acende({ neutro: '', giraz: 'girar' }[k] ?? k.replace(/\d/, '')); if (p.um && !V.um) alvo.R = [...alvo.R]; umaMao(!!p.um);
}
function passoVivo(n, dt) {
  if (fila && para) { const t = (n - ini) / para.d, k = suave(lim(t)); for (const m of ['L', 'R']) alvo[m] = [0, 1].map(j => mix(de[m][j], para[m][j], k)); alvo.r = mix(de.r, para.r, k); if (t > 1.3) proxima(n); }
  const k = 1 - Math.exp(-dt / (Mao.ligada ? 70 : 45)); for (const m of ['L', 'R']) V[m] = V[m].map((v, j) => mix(v, alvo[m][j], k)); V.r = mix(V.r, alvo.r, k); V.some = mix(V.some, V.um ? 1 : 0, 1 - Math.exp(-dt / 90));
  if (!V.um) { if (V.some < .4 && !segura) fixo = medir(V.L, V.R); } else sozinha();
  cam().pose = { ...fixo, L: V.L, R: V.R, um: V.um };
  hist.push({ t: n, ...fixo, L: V.L, R: V.R, um: V.um, r: V.r, ali: txDe(sel)?.ali }); while (hist.length > 90) hist.shift();
}
// pinça: a camada vai junto dos dedos e fica onde eles abrirem. Mão aberta não leva nada
function sozinha() {
  const e = elSel(), o = noEl(); if (!o) return; base ||= { x: V.R[0], y: V.R[1], ex: o.x, ey: o.y, er: o.r };
  o.x = base.ex + (V.R[0] - base.x) * W / R.w; o.y = base.ey + (V.R[1] - base.y) * SH / R.h; if (e && e.k !== 'texto') o.r = base.er + (Math.abs(V.r) > 14 ? V.r - Math.sign(V.r) * 14 : 0);
}
// movimentos prontos: as próprias mãos se mexem sozinhas. t em ms, já com a velocidade
function pronto(k, t) {
  const o = (d, f = 0) => .5 - .5 * Math.cos((t / d + f) * 2 * PI), D = DUR[k];
  if (k === 'quica') { const a = Math.abs(Math.sin(t / D * PI)), y = M + .24 - .46 * a, x = .3 - .13 * (1 - a) ** 2; return { L: [x, y], R: [1 - x, y] }; }
  if (k === 'aperta') { const v = suave(o(D)), x = .1 + .31 * v; return { L: [x, M + .1 * v], R: [1 - x, M + .1 * v] }; }
  if (k === 'desliza') { const v = o(D) - .5; return { L: [.27 + v * .18, M + .36 * v], R: [.73 + v * .18, M - .36 * v] }; }
  const v = o(D), u = o(D, .2); return { L: [.36 - .24 * v, M + .2 - .38 * u], R: [.64 + .24 * v, M + .2 - .38 * u] };
}
// uma forma também sai do lugar: pula quando quica, vai de um lado ao outro quando desliza
const salto = (k, u) => k === 'quica' ? { x: 0, y: -.26 * Math.abs(Math.sin(u * PI)), r: 0 } : k === 'desliza' ? { x: -.17 * Math.cos(u * 2 * PI), y: 0, r: 0 } : null;
function doTake(l, u, id) {
  const T = l.take, x = u * (T.q.length - 1), j = Math.floor(x), a = T.q[j], b = T.q[Math.min(j + 1, T.q.length - 1)], k = x - j, z = T.q[0], c = u > .84 ? suave((u - .84) / .16) : 0;
  const v = f => mix(mix(a[f], b[f], k), z[f], c); // q: [w, p, i, lx, ly, rx, ry, uma mão, e depois: texto = linhas, altura, alinhamento; elemento = quanto andou em x, y e giro]
  return { w: v(0), p: v(1), i: v(2), L: [v(3), v(4)], R: [v(5), v(6)], um: !!a[7], ...(txDe(id) ? { n: a[8], lay: v(9), ali: a[10], off: a.length === 13 ? { x: v(11), y: v(12), r: 0 } : null } : { off: { x: v(8), y: v(9), r: v(10) } }) };
}
// relógio: FI anda de 0 a 1 no loop mais longo. As outras camadas cabem um número inteiro de vezes nele, então o pôster sempre fecha
let FI = 0; const dur = l => l.mov === 'vivo' ? 0 : (l.mov === 'take' ? l.take?.d || 0 : DUR[l.mov]) / (l.vel / 100), ciclo = () => Math.max(0, ...camadas().map(id => dur(cam(id)))), vezes = (l, C) => Math.max(1, Math.round(C / dur(l))), resto = x => ((x % 1) + 1) % 1;
const fase = (l, fi, C) => resto(fi * vezes(l, C) - (l.mov === 'take' ? l.take.f || 0 : 0));
// o que as mãos dizem para uma camada, com atraso em ms. parado = ignora a mão ao vivo (na hora de exportar)
function vetor(id, atraso, fi, C, parado) {
  const l = cam(id);
  if (l.mov === 'vivo') { if (id !== sel || parado || !hist.length) return l.pose; const t = hist.at(-1).t - atraso; for (let j = hist.length - 1; j > 0; j--) if (hist[j].t <= t) return hist[j]; return hist[0]; }
  const u = fase(l, fi - atraso / C, C); if (l.mov === 'take') return doTake(l, u, id);
  const h = pronto(l.mov, u * DUR[l.mov]); return { ...medir(h.L, h.R), ...h, um: false, off: txDe(id) ? null : salto(l.mov, u) };
}

// ---------- molas: suavidade e cartoon ----------
const pk = (id, j) => 'p' + (id ?? '') + '_' + j; // chave da mola de cada palavra
const ZERO = { x: 0, y: 0, r: 0 };
class Molas {
  constructor() { this.m = {}; this.vs = {}; }
  passo(dt, fi, C, parado) {
    const anda = (k, a, l, off) => {
      const K = 300 * Math.pow(.06, l.suav / 100), A = 1.05 - .88 * l.exag / 100, G = 1 + l.exag / 160, D = 2 * Math.sqrt(K) * A, KP = K * 6, DP = 2 * Math.sqrt(KP) * Math.max(.45, A);
      const m = this.m[k] ||= { w: a.w, p: a.p, i: a.i, vw: 0, vp: 0, vi: 0, ...ZERO, vx: 0, vy: 0, vr: 0 }; if (!dt) return;
      for (let z = 0, d = Math.min(.08, dt) / 4; z < 4; z++) { for (const c of ['w', 'p', 'i']) { const to = c === 'i' ? a[c] : .5 + (a[c] - .5) * G; m['v' + c] += ((to - m[c]) * K - m['v' + c] * D) * d; m[c] += m['v' + c] * d; } if (off) for (const c of ['x', 'y', 'r']) { m['v' + c] += ((off[c] - m[c]) * KP - m['v' + c] * DP) * d; m[c] += m['v' + c] * d; } }
    };
    const v1 = (id, atr = 0) => this.vs[id ?? 't'] = vetor(id, atr, fi, C, parado), frase = (T, id, l) => palavrasDe(T).forEach((_, j) => anda(pk(id, j), T.fora.includes(j) ? { w: .45, p: .25, i: 0 } : vetor(id, j * l.atra, fi, C, parado), l)); this.vs = {};
    let v = v1(null); frase(S, null, S.t); anda('et', v, S.t, v.off || ZERO); v = v1(-1, S.b.atra); anda('e-1', v, S.b, v.off || ZERO);
    for (const e of S.els) { const t = Formas.tipo(e.k); v = v1(e.id, t === 'texto' ? 0 : e.m.atra); if (t === 'texto') frase(e, e.id, e.m); anda('e' + e.id, v, e.m, t === 'padrao' ? null : v.off || ZERO); }
  }
  de(k) { return this.m[k] || { w: .5, p: .5, i: 0, vw: 0, ...ZERO }; }
}

// ---------- cena: a lista do que vai no pôster, igual para tela, vídeo e SVG ----------
const luz = c => { const v = [1, 3, 5].map(j => parseInt(c.slice(j, j + 2), 16)); return v[0] * .3 + v[1] * .59 + v[2] * .11; }, claro = c => luz(c) > 128;
function cores() { if (S.cor) return S.cor; const [f, l, e] = PAL[S.pal]; if (S.fun === 'camera' || S.fun === 'foto') return claro(l) ? [f, l, e] : [l, claro(f) ? f : '#FFFFFF', e]; if (S.fun === 'parede') return [l, claro(l) ? luz(f) > 62 ? '#17110D' : f : l, claro(e) ? '#F6EFE3' : e]; return [f, l, e]; }
function quebra(ps, n) { // até n linhas, o mais parecidas possível
  const tenta = m => { const ls = [[]]; let c = 0; ps.forEach((p, i) => { const t = p.length + (c ? 1 : 0); if (c && c + t > m) { ls.push([]); c = 0; } ls.at(-1).push(i); c += p.length + (c ? 1 : 0); }); return ls; };
  for (let m = Math.max(1, ...ps.map(p => p.length)); m < 500; m++) { const l = tenta(m); if (l.length <= n) return l; } return [ps.map((_, i) => i)];
}
const incl = (i, ft = S.ft) => { const f = Letras.F(ft); return Math.tan((f.inc && i > 0 ? 14 - f.inc : 14) * i * PI / 180); };
function glifos(out, P, x, y, fs, tan, sy, cor, mi) { for (const g of P.gs) if (g.p) out.push({ p: g.p, d: g.d, m: [fs * P.u, 0, tan * fs * P.u, -fs * P.u * sy, x + g.x * fs, y], cor, mi }); }
const jan = v => .08 + 1.1 * v; // tamanho da janela de cor ou foto: em 1 cobre o pôster com folga
function elemento(out, e, X, Y, mm, Pena, molas, cs) {
  const m = molas.de('e' + e.id), w = lim(m.w), p = lim(m.p), i = Math.max(-1, Math.min(1, m.i)), cor = cs[[1, 2, 0][e.c]], t = Formas.tipo(e.k), v = molas.vs[e.id] || e.m.pose, pos = { x: e.x + m.x, y: e.y + m.y, r: e.r + m.r };
  if (t === 'padrao') {
    const s = e.s, w2 = X / s, h2 = Y / s, hs = (v.um ? [v.R] : [v.L, v.R]).map(q => [((q[0] * W - R.x) * X / R.w - X / 2) / s + w2 / 2, ((q[1] * SH - R.y) * Y / R.h - Y / 2) / s + h2 / 2]), mt = [s, 0, 0, s, 0, 0];
    if (e.k === 'frase') { const P = Letras.palavra(S.ft, S.txt.trim() || 'Braça', w, p, i), fs = Y / (7 + 11 * (1 - w)) * s, lw = (P.larg + .5) * fs, tan = incl(i); let l = 0; for (let y = fs * .74; y < Y + fs; y += fs * .98, l++) for (let x = -(l % 2) * lw / 2 - fs; x < X; x += lw) glifos(out, P, x, y, fs, tan, 1, cor, e.mi); return; }
    const c = new Pena(); Formas.PADROES[e.k][1](c, w2, h2, w, p, i, hs); out.push({ ...c.fim(), m: mt, cor, mi: e.mi, par: 1 }); return;
  }
  if (t === 'bloco') { // cor ou foto: as mãos abrem e fecham a janela; a foto fica no lugar atrás dela
    const c = new Pena(), bw = X * jan(w) * e.s, bh = Y * jan(p) * e.s, a = pos.r * PI / 180, C = Math.cos(a), Z = Math.sin(a), k = -Math.tan(.42 * i), im = e.k === 'foto' && I.fotos[e.foto]; if (e.k === 'foto' && !im) return; c.r(-bw / 2, -bh / 2, bw, bh);
    const op = { ...c.fim(), m: [C, Z, C * k - Z, Z * k + C, pos.x * X, pos.y * Y], cor, mi: e.mi, par: 1 }; if (im) { const fw = X * jan(1) * e.s, fh = Y * jan(1) * e.s, q = cobre(im.width, im.height, fw, fh); op.foto = im; op.m2 = [C, Z, -Z, C, pos.x * X, pos.y * Y]; op.box = [q[0] - fw / 2, q[1] - fh / 2, q[2], q[3]]; } out.push(op); return;
  }
  const s = e.s * mm, a = pos.r * PI / 180, C = Math.cos(a), Z = Math.sin(a), px = pos.x * X, py = pos.y * Y;
  if (t === 'forma') { const c = new Pena(), k = -Math.tan(.42 * i); Formas.FORMAS[e.k][1](c, w, p); out.push({ ...c.fim(), m: [C * s, Z * s, (C * k - Z) * s, (Z * k + C) * s, px, py], cor, mi: e.mi, par: 1 }); return; }
  const P = Letras.palavra(S.ft, e.k, w, p, i), g = P.gs.filter(q => q.p); if (!g.length) return; const x0 = Math.min(...g.map(q => q.x + q.x0)), x1 = Math.max(...g.map(q => q.x + q.x1)), ys = P.gs.flatMap(q => (q.d.match(/-?\d+(\.\d+)?/g) || []).filter((_, j) => j % 2).map(q => q * P.u)), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const fs = s / Math.max(.35, y1 - y0) * .9, k = incl(i); for (const q of g) { const ox = (q.x - (x0 + x1) / 2) * fs, oy = (y0 + y1) / 2 * fs, u = fs * P.u; out.push({ p: q.p, d: q.d, m: [C * u, Z * u, (C * k + Z) * u, (Z * k - C) * u, px + C * (ox - k * oy) - Z * oy, py + Z * (ox - k * oy) + C * oy], cor, mi: e.mi }); }
}
let linhas = {}; // onde cada frase caiu, para saber quando o toque é nela
// uma frase: quebra, encaixa, põe no lugar e gira. Serve para o texto principal e para os outros
function texto(out, T, id, X, Y, pad, baixo, molas, cs, mi) {
  const ps = palavrasDe(T), ch = id ?? 't'; if (!ps.length || !Letras.tem(T.ft)) return; const v = molas.vs[ch] || cam(id).pose, mo = molas.de('e' + ch), ft = T.ft, ex = lim(cam(id).exag / 100), cor = cs[[1, 2, 0][T.c || 0]];
  const ls = quebra(ps, Math.min(v.n || T.n, ps.length)), lay = v.lay ?? T.lay, ali = v.ali ?? T.ali, LH = .88, GAP = .22, bw = X - pad.l - pad.r, bh = Y - pad.t - pad.b - baixo;
  const med = f => { let raz = .1, y0 = 0, y1 = .1; const L = ls.map((l, j) => { let x = 0; const w = l.map(i => { const P = f(i), r = { P, i, x }; x += P.larg + GAP; if (!j) y1 = Math.max(y1, P.y1); if (j === ls.length - 1) y0 = Math.min(y0, P.y0); return r; }); raz = Math.max(raz, x - GAP); return { w, larg: x - GAP }; }); return { L, raz, y0, y1, alt: y1 + (ls.length - 1) * LH - y0 }; };
  const ref = med(i => Letras.palavra(ft, ps[i], .62, .5, 0)), N = med(i => { const m = molas.de(pk(id, i)); return Letras.palavra(ft, ps[i], m.w, m.p, m.i); });
  const fs = Math.min(bw / ref.raz, bh / ref.alt, bw / N.raz, bh / N.alt) * T.tam / 100, ox = (T.x + mo.x) * X, oy = (T.y + mo.y) * Y, o = [], ln = []; let y = oy + pad.t + (bh - N.alt * fs) * lay + N.y1 * fs;
  for (const l of N.L) { const x = ox + pad.l + (bw - l.larg * fs) * ali / 2; for (const q of l.w) { const m = molas.de(pk(id, q.i)), sy = 1 + ex * Math.max(-.2, Math.min(.28, -m.vw * .08)); glifos(o, q.P, x + q.x * fs, y, fs, incl(Math.max(-1, Math.min(1, m.i)), ft), sy, cor, mi); } ln.push([x, y - fs * .74, x + l.larg * fs, y + fs * .16]); y += LH * fs; }
  const x0 = Math.min(...ln.map(t => t[0])), x1 = Math.max(...ln.map(t => t[2])), cx = (x0 + x1) / 2, cy = (ln[0][1] + ln.at(-1)[3]) / 2, g = ((T.r || 0) + mo.r) * PI / 180, C = Math.cos(g), Z = Math.sin(g);
  if (g) for (const q of o) { const [a, b, c, d, e, f] = q.m; q.m = [C * a - Z * b, Z * a + C * b, C * c - Z * d, Z * c + C * d, C * (e - cx) - Z * (f - cy) + cx, Z * (e - cx) + C * (f - cy) + cy]; }
  linhas[ch] = { ln, cx, cy, C, Z, a: (x1 - x0) / 2 + 10, b: (ln.at(-1)[3] - ln[0][1]) / 2 + 6 }; out.push(...o);
}
function cena(X, Y, pad, molas, Pena) {
  const out = [], cs = cores(), mm = Math.min(X, Y * 1.25, Math.max(X, Y)), tem = Letras.tem(S.ft); linhas = {};
  const pq = S.peq.split('/').map(s => s.trim()), temP = pq.some(Boolean), tp = Math.max(Y * .001 + 11.5, Math.min(X, Y) * .027), mold = S.els.find(e => e.k === 'moldura');
  // com moldura, a frase recua para dentro dela
  if (mold) { const m = molas.de('e' + mold.id), M = Math.min(X, Y), b = M * (.02 + .03 * lim(m.w) + .002 + .07 * lim(m.p)) * mold.s + M * .035; pad = { t: Math.max(pad.t, b), r: Math.max(pad.r, b), b: Math.max(pad.b, b), l: Math.max(pad.l, b) }; }
  const faixa = temP ? Y - pad.b - tp * 1.75 : Y; // padrão para antes do texto pequeno, senão ninguém lê
  const els = f => S.els.filter(f).forEach(e => {
    if ((Formas.tipo(e.k) === 'sinal' || e.k === 'frase') && !tem) return; const o = []; if (e.k === 'texto') texto(o, e, e.id, X, Y, pad, temP ? tp * 2 : 0, molas, cs, e.mi); else elemento(o, e, X, Y, mm, Pena, molas, cs); if (e.mi === 1 && !claro(cs[0])) for (const q of o) q.mi = 2; const corta = Formas.tipo(e.k) === 'padrao' && e.k !== 'moldura' ? faixa : 0;
    if (e.mi === 2) { const troca = c => c === cs[1] ? cs[0] : c === cs[0] ? cs[1] : c; out.push({ inv: o, par: o[0]?.par, cor: cs[1], corta, X, Y, dentro: out.filter(q => !q.inv).map(q => ({ ...q, cor: troca(q.cor), mi: 0 })) }); } else if (corta) for (const q of o) out.push({ ...q, corta, X }); else out.push(...o);
  });
  els(e => !e.fr); const frente = S.els.filter(e => e.fr), pi = frente.findIndex(e => e.mi === 2), antes = pi < 0 ? frente : frente.slice(0, pi); texto(out, S, null, X, Y, pad, temP ? tp * 2 : 0, molas, cs, 0);
  els(e => antes.includes(e));
  if (tem && temP) { const cw = (X - pad.l - pad.r) / pq.length; pq.forEach((t, j) => { if (!t) return; const P = Letras.palavra(S.ft === 'climate-crisis' && Letras.tem('roboto-flex') ? 'roboto-flex' : S.ft, t, .55, .42, 0), fs = Math.min(tp, cw * .94 / P.larg); glifos(out, P, pad.l + cw * j, Y - pad.b - fs * .1, fs, 0, 1, cs[1], 0); }); }
  els(e => e.fr && !antes.includes(e));
  return out;
}
const MISTURA = ['source-over', 'multiply', 'screen'];
function pintaCena(c, ops, k, ox, oy) {
  const zera = () => c.setTransform(k, 0, 0, k, ox, oy), recorta = o => { zera(); c.beginPath(); c.rect(0, 0, o.X, o.corta); c.clip(); }; let faixa = 0;
  for (const o of ops) {
    if ((o.corta && !o.inv ? o.corta : 0) !== faixa) { if (faixa) c.restore(); faixa = o.corta && !o.inv ? o.corta : 0; if (faixa) { c.save(); recorta(o); } }
    if (o.inv) { const p = new Path2D(); for (const q of o.inv) p.addPath(q.p, new DOMMatrix(q.m)); c.save(); if (o.corta) recorta(o); zera(); o.par ? c.clip(p, 'evenodd') : c.clip(p); c.fillStyle = o.cor; c.fillRect(0, 0, o.X, o.Y); pintaCena(c, o.dentro, k, ox, oy); c.restore(); continue; }
    if (o.foto) { c.save(); zera(); c.transform(...o.m); c.clip(o.p); zera(); c.transform(...o.m2); c.globalCompositeOperation = MISTURA[o.mi || 0]; c.drawImage(o.foto, ...o.box); c.restore(); continue; }
    zera(); c.transform(...o.m); c.globalCompositeOperation = MISTURA[o.mi || 0]; c.fillStyle = o.cor; o.par ? c.fill(o.p, 'evenodd') : c.fill(o.p);
  }
  if (faixa) c.restore(); c.globalCompositeOperation = 'source-over';
}

// ---------- fundos ----------
const img = src => { const i = new Image(); i.src = src; return i; }, I = { fundo: img('img/fundo.jpg'), mao: img('img/mao.webp'), parede: img('img/parede.jpg'), foto: null, fotos: {} }, video = $('video'); let filme = null; const donoFilme = () => filme && camadas().map(cam).find(l => l.mov === 'take' && l.take?.c === filme.id);
const cobre = (iw, ih, w, h, py = .5, px = .5) => { const k = Math.max(w / iw, h / ih); return [(w - iw * k) * px, (h - ih * k) * py, iw * k, ih * k]; };
// a câmera cobre o palco inteiro; tudo em coordenadas da tela, para o pôster e o entorno baterem
// o fundo também é camada: afastar aproxima, a diagonal gira, uma mão arrasta. Nunca deixa a borda aparecer
function jeito(c, cx, cy, w, h, mo) {
  const m = mo.de('e-1'), x = Math.max(-.5, Math.min(.5, S.b.x + m.x)), y = Math.max(-.5, Math.min(.5, S.b.y + m.y)), a = Math.max(-1, Math.min(1, m.i)) * 8 * PI / 180, z = Math.max((1 + 1.2 * lim(m.w)) * S.b.s, 1 + 2 * Math.max(Math.abs(x), Math.abs(y))) * (Math.cos(a) + Math.abs(Math.sin(a)) * Math.max(w / h, h / w));
  c.translate(cx + x * w, cy + y * h); c.rotate(a); c.scale(z, z); c.translate(-cx, -cy);
}
const veu = mo => { const p = lim(mo.de('e-1').p) - .5; return Math.abs(p) < .01 ? null : p > 0 ? `rgba(8,10,11,${(p * 1.1).toFixed(3)})` : `rgba(255,255,255,${(-p * .45).toFixed(3)})`; }; // descer escurece, subir clareia
const tinge = c => { if (S.sat < 100) { c.globalCompositeOperation = 'saturation'; c.fillStyle = `rgba(128,128,128,${1 - S.sat / 100})`; c.fillRect(0, 0, W, SH); c.globalCompositeOperation = 'source-over'; } if (S.esc) { c.fillStyle = `rgba(20,14,11,${S.esc / 100})`; c.fillRect(0, 0, W, SH); } };
function fundoCamera(c, k, ox, oy, v, mo) {
  c.setTransform(k, 0, 0, k, ox, oy); const viva = Mao.ligada && video.readyState >= 2, vid = viva && !exportando && cam().mov === 'vivo' ? video : donoFilme() && filme.readyState >= 2 ? filme : viva ? video : null;
  c.save(); if (mo) jeito(c, R.x + R.w / 2, R.y + R.h / 2, R.w, R.h, mo);
  if (vid) { const [x, y, w, h] = cobre(vid.videoWidth, vid.videoHeight, W, SH); c.translate(W, 0); c.scale(-1, 1); c.drawImage(vid, x, y, w, h); c.restore(); tinge(c); return; }
  if (I.fundo.complete && I.fundo.naturalWidth) c.drawImage(I.fundo, ...cobre(I.fundo.naturalWidth, I.fundo.naturalHeight, W, SH)); else { c.fillStyle = '#2A2F31'; c.fillRect(0, 0, W, SH); } c.restore();
  if (!I.mao.complete || !I.mao.naturalWidth) return; const hh = Math.min(SH * .98, W * .78), hw = hh * 533 / 800, inc = (v.L[1] - v.R[1]) * -26, some = cam().mov === 'vivo' && !exportando ? V.some : v.um ? 1 : 0;
  const mao = (q, m, g, a) => { if (a < .02) return; c.save(); c.globalAlpha = a; c.translate(q[0] * W, q[1] * SH); c.rotate(g * PI / 180); c.scale(m, 1); c.drawImage(I.mao, -.403 * hw, -.419 * hh, hw, hh); c.restore(); };
  mao([v.L[0] - .1 * some, v.L[1] + .5 * some], -1, inc, 1 - some); mao(v.R, 1, inc * (1 - some) + (v.r || 0), 1);
}
function fundo(c, X, Y, k, ox, oy, mo) { // fundo do pôster, em coordenadas do pôster
  c.save();
  if (S.fun === 'camera') { const z = X * k / R.w; c.setTransform(1, 0, 0, 1, 0, 0); c.beginPath(); c.rect(ox, oy, X * k, Y * k); c.clip(); fundoCamera(c, z, ox - R.x * z, oy - R.y * z, mo.vs[sel ?? 't'], mo); }
  else {
    c.setTransform(k, 0, 0, k, ox, oy); const im = S.fun === 'parede' ? I.parede : S.fun === 'foto' ? I.foto : null, iw = im?.naturalWidth || im?.width; c.fillStyle = pal()[0]; c.fillRect(0, 0, X, Y);
    if (iw) { c.beginPath(); c.rect(0, 0, X, Y); c.clip(); c.save(); jeito(c, X / 2, Y / 2, X, Y, mo); c.drawImage(im, ...cobre(iw, im.naturalHeight || im.height, X, Y, .5, S.fun === 'parede' ? .66 : .5)); c.restore(); if (S.fun === 'foto') { c.fillStyle = 'rgba(20,14,11,.22)'; c.fillRect(0, 0, X, Y); } }
  }
  const s = veu(mo); if (s) { c.setTransform(k, 0, 0, k, ox, oy); c.fillStyle = s; c.fillRect(0, 0, X, Y); } c.restore();
}

// ---------- laço ----------
const molas = new Molas(); let ant = 0, exportando = false, erros = 0;
function quadro(n) {
  requestAnimationFrame(quadro); if (document.hidden) { ant = n; return; } const dt = Math.min(100, n - (ant || n - 16)); ant = n; if (exportando) return;
  try {
    if (cam().mov === 'vivo') passoVivo(n, dt); if (gravando === 'sim') fitar(n); const C = ciclo(); if (C) FI = (FI + dt / C) % 1; rodaFilme(FI, C);
    molas.passo(dt / 1000, FI, C); const v = molas.vs[sel ?? 't']; if ($('sai').hidden) palco(v); else previa(); marcas(C); leituras(v, C, n, dt / 1000);
  } catch (e) { if (!erros++) console.error(e); }
}

// o vídeo da câmera acompanha a camada em que ele foi gravado e recomeça junto com ela
function rodaFilme(fi, C) { const l = donoFilme(); if (!l) return; const u = fase(l, fi, C), taxa = Math.max(.25, Math.min(4, l.take.d / (C / vezes(l, C)))); if (Math.abs(filme.playbackRate - taxa) > .01) filme.playbackRate = taxa; if (u < (filme.u ?? 1)) { try { filme.currentTime = 0; filme.play().catch(() => {}); } catch {} } filme.u = u; }
function marcas(C) { for (const b of $('faixa').querySelectorAll('[data-c]')) { const l = cam(+b.dataset.c || null); b.lastChild.style.transform = `scaleX(${l.mov === 'vivo' ? 0 : fase(l, FI, C).toFixed(3)})`; } }
function palco(v) {
  const k = DPR, tl = !FMT[S.fmt][1]; ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#1D1613'; ctx.fillRect(0, 0, tela.width, tela.height);
  if (!tl) { fundoCamera(ctx, k, 0, 0, v); ctx.setTransform(k, 0, 0, k, 0, 0); ctx.fillStyle = 'rgba(29,22,19,.6)'; ctx.fillRect(0, 0, W, SH); }
  ctx.save(); ctx.setTransform(k, 0, 0, k, 0, 0); ctx.beginPath(); ctx.rect(R.x, R.y, R.w, R.h); ctx.clip(); fundo(ctx, R.w, R.h, k, R.x * k, R.y * k, molas); pintaCena(ctx, cena(R.w, R.h, PAD, molas, PenaTela), k, R.x * k, R.y * k); ctx.restore(); guia(v);
}
const [l1, l2] = $('regua').children, [cl, cr] = $('guia').querySelectorAll('circle');
function guia(v) {
  const vivo = cam().mov === 'vivo', some = V.some, a = [v.L[0] * W, v.L[1] * SH], b = [v.R[0] * W, v.R[1] * SH]; $('regua').style.opacity = cl.style.opacity = vivo ? 1 - some : 0; cr.style.opacity = vivo ? 1 : 0; cr.setAttribute('r', 5 + 9 * some); cr.style.fillOpacity = 1 - some;
  if (vivo) { for (const l of [l1, l2]) { l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]); l.setAttribute('x2', b[0]); l.setAttribute('y2', b[1]); } cl.setAttribute('cx', a[0]); cl.setAttribute('cy', a[1]); cr.setAttribute('cx', b[0]); cr.setAttribute('cy', b[1]); }
  // cantos: mostram qual camada está nas mãos. Ficam quando servem de alça para o tamanho; no padrão e no fundo só piscam
  const c = caixaAtiva(), mostra = c && (c.alca || performance.now() < marcaAte); $('caixa').style.opacity = mostra ? 1 : 0; if (!mostra) return;
  const q = 12; $('caixa').setAttribute('d', [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => `M${c.x + x * c.a - x * q} ${c.y + y * c.b}H${c.x + x * c.a}V${c.y + y * c.b - y * q}`).join(''));
}
let marcaAte = 0;
const caixa = e => { const m = molas.de('e' + e.id), b = Formas.tipo(e.k) === 'bloco', s = e.s * Math.min(R.w, R.h * 1.25, Math.max(R.w, R.h)) / 2; return { x: R.x + (e.x + m.x) * R.w, y: R.y + (e.y + m.y) * R.h, a: b ? R.w * jan(lim(m.w)) * e.s / 2 : s * 1.12, b: b ? R.h * jan(lim(m.p)) * e.s / 2 : s * 1.06, alca: 1 }; };
function caixaAtiva() { const e = elSel(); if (txDe(sel)) { const t = linhas[sel ?? 't']; return t ? { x: R.x + t.cx, y: R.y + t.cy, a: Math.abs(t.C) * t.a + Math.abs(t.Z) * t.b, b: Math.abs(t.Z) * t.a + Math.abs(t.C) * t.b, alca: 1 } : null; } return e && Formas.tipo(e.k) !== 'padrao' ? caixa(e) : { x: R.x + R.w / 2, y: R.y + R.h / 2, a: R.w / 2 - 12, b: R.h / 2 - 12 }; }
const naLetra = (id, x, y) => { const t = linhas[id ?? 't']; if (!t) return false; const dx = x - R.x - t.cx, dy = y - R.y - t.cy, X = t.cx + t.C * dx + t.Z * dy, Y = t.cy - t.Z * dx + t.C * dy; return t.ln.some(q => X > q[0] - 8 && X < q[2] + 8 && Y > q[1] && Y < q[3]); };
for (let i = 0; i <= 30; i++) $('riscos').insertAdjacentHTML('beforeend', `<path d="M120 24V${i % 5 ? 34 : 40}" transform="rotate(${-90 + i * 6} 120 112)"/>`);
// as leituras mostram a mão de verdade: o ponteiro é a largura agora, e a curva é o que ela fez nos últimos segundos ou faz no loop
const letrinha = (el, w, p, i, g = 0) => { const T = tx(); if (!Letras.tem(T.ft)) return; const P = Letras.palavra(T.ft, 'a', w, p, i, true), q = P.gs.find(q => q.d); if (!q) return; const k = 88 * P.u; el.setAttribute('d', q.d); el.setAttribute('transform', `rotate(${g}) translate(0 20) matrix(${k} 0 ${-incl(i, T.ft) * -k} ${-k} ${-P.larg * 44} 0)`); };
// cada leitura persegue o valor com uma mola sem quique, então a tela nunca pula mesmo quando a câmera lê aos trancos
const lt = { w: { x: .5, v: 0 }, p: { x: .5, v: 0 }, i: { x: 0, v: 0 }, g: { x: 0, v: 0 } }, PT = 44, JANELA = 3600;
const segue = (k, a, dt) => { const m = lt[k], K = 95, D = 2 * Math.sqrt(K); for (let z = 0; z < 3; z++) { m.v += ((a - m.x) * K - m.v * D) * dt / 3; m.x += m.v * dt / 3; } return m.x; };
let trilha = [], ys = Array(PT).fill(.5), modo = '', trocaEm = 0, loopY = null, loopEm = 0;
function curva(C, n, dt) {
  const l = cam(), vivo = l.mov === 'vivo' || !C, m = vivo + '|' + sel + '|' + l.mov; if (m !== modo) { modo = m; trocaEm = n; loopY = null; }
  let alvoY; if (vivo) { let j = 0; alvoY = ys.map((_, i) => { const t = n - JANELA + JANELA * i / (PT - 1); while (j < trilha.length - 2 && trilha[j + 1].t < t) j++; const a = trilha[j], b = trilha[j + 1] || a; return a ? mix(a.w, b.w, lim((t - a.t) / Math.max(1, b.t - a.t))) : .5; }); }
  else { if (!loopY || n - loopEm > 200) { loopEm = n; loopY = ys.map((_, j) => vetor(sel, 0, j / (PT - 1) * .9999, C).w); } alvoY = loopY; }
  const k = n - trocaEm < 700 ? 1 - Math.exp(-dt / .1) : 1; ys = ys.map((y, i) => mix(y, alvoY[i], k));
  const p = ys.map((y, i) => [i / (PT - 1) * 100, 37 - 34 * lim(y)]); let d = `M${p[0][0]} ${p[0][1].toFixed(2)}`; for (let i = 1; i < PT - 1; i++) d += `Q${p[i][0].toFixed(2)} ${p[i][1].toFixed(2)} ${((p[i][0] + p[i + 1][0]) / 2).toFixed(2)} ${((p[i][1] + p[i + 1][1]) / 2).toFixed(2)}`; return d + `L100 ${p[PT - 1][1].toFixed(2)}`;
}
function leituras(v, C, n, dt) {
  const T = txDe(sel), g = T ? T.r : elSel()?.r, w = segue('w', lim(v.w), dt), p = segue('p', lim(v.p), dt), i = segue('i', v.i || 0, dt), gr = segue('g', grau(g), dt), noSai = !$('sai').hidden;
  trilha.push({ t: n, w }); while (trilha.length > 2 && trilha[1].t < n - JANELA) trilha.shift();
  if (!noSai && (livre || !largo.matches && !aberto)) return;
  const d = curva(C, n, dt); if (noSai) { $('xcv').setAttribute('d', d); return; }
  if (largo.matches && amplo.matches) { const t = Math.round(lim(w) * 100) + ''; if ($('vw').textContent !== t) $('vw').textContent = t; $('ponta').setAttribute('transform', `rotate(${(-90 + 180 * lim(w)).toFixed(2)} 120 112)`); letrinha($('ap'), .5, lim(p), 0); letrinha($('ag'), lim(w), .5, i, gr); for (const [k, x] of [['gw', w * 100], ['gp', p * 100], ['gg', gr]]) if (document.activeElement !== $(k) || Mao.ligada) $(k).value = x; }
  $('cv').setAttribute('d', d); const f = cam().mov !== 'vivo' && C ? (FI * 100).toFixed(2) : -9; $('cvl').setAttribute('x1', f); $('cvl').setAttribute('x2', f);
  if (sel && V.um) controlesEl();
}
// largura e peso também saem do dedo ou do teclado; com a câmera ligada, quem manda é a mão
function poePose(o) { if (camera()) return aviso('Com a câmera ligada, quem mexe é a sua mão.', 3000); fila = null; acende(''); if (cam().mov !== 'vivo') movePor('vivo'); if (V.um) umaMao(false); const q = pose(o.w ?? fixo.w, o.p ?? fixo.p, fixo.i); alvo.L = [...q.L]; alvo.R = [...q.R]; salvar(); }

// ---------- dedo, mouse e teclado ----------
const dedos = new Map(); let pega = null, solto = 0;
const pos = e => { const q = ponto(e); return [q[0] / W, q[1] / SH]; }, noEl = () => sel === null ? S : sel === -1 ? (S.fun === 'cor' ? null : S.b) : S.els.find(e => e.id === sel && Formas.tipo(e.k) !== 'padrao'); // noEl: o que dá para levar de lugar na camada que está nas mãos
const ehTx = e => e === S || e.k === 'texto', tamDe = e => ehTx(e) ? e.tam / 100 : e.s, poeTam = (e, v) => { if (ehTx(e)) e.tam = Math.round(Math.max(8, Math.min(180, v * 100))); else e.s = Math.max(e === S.b ? 1 : .05, Math.min(e === S.b ? 3 : 2.5, v)); };
const cerca = (q, k) => [Math.max(k === 'R' && !V.um ? alvo.L[0] + .12 : .05, Math.min(k === 'L' ? alvo.R[0] - .12 : .95, q[0])), Math.max(.2, Math.min(.8, q[1]))];
// em qualquer camada: um dedo em cima dela leva de lugar, dois dedos são as duas mãos e o canto muda o tamanho
const camera = () => Mao.ligada && cam().mov === 'vivo';
tela.addEventListener('pointerdown', e => {
  tela.setPointerCapture(e.pointerId); const [ex, ey] = ponto(e), q = pos(e), d = { x: ex, y: ey, x0: ex, y0: ey, foi: false, k: '', t: performance.now() }, el = noEl(), px = k => Math.hypot(ex - V[k][0] * W, ey - V[k][1] * SH), vivo = cam().mov === 'vivo'; dedos.set(e.pointerId, d); solto = 0;
  const raio = e.pointerType === 'touch' ? 34 : 22, outros = [...dedos.values()].filter(o => o !== d), outro = outros.find(o => o.k === 'el'), mao1 = outros.find(o => o.k === 'L' || o.k === 'R'), c = caixaAtiva();
  if (!camera()) {
    if (outro && el) { if (d.t - outro.t < 350) { el.x = pega.x; el.y = pega.y; } const [a, b] = outro.x < d.x ? [outro, d] : [d, outro]; if (V.um) umaMao(false); a.k = 'L'; b.k = 'R'; a.foi = b.foi = true; pega = null; tomaMaos(); alvo.L = [lim(a.x / W), cerca([.5, a.y / SH], 'L')[1]]; alvo.R = [lim(b.x / W), cerca([.5, b.y / SH], 'R')[1]]; return; }
    if (mao1) { d.k = V.um || outros.length > 1 ? '' : mao1.k === 'R' ? 'L' : 'R'; return; }
  }
  if (el && c?.alca && Math.abs(Math.abs(ex - c.x) - c.a) < raio && Math.abs(Math.abs(ey - c.y) - c.b) < raio) { d.k = 'canto'; pega = { s: tamDe(el), d: Math.hypot(ex - c.x, ey - c.y), c }; return; }
  if (vivo && !camera() && Math.min(px('R'), V.um ? 1e9 : px('L')) < raio * 1.3) { d.k = px('R') < px('L') || V.um ? 'R' : 'L'; return; }
  if (el && (!txDe(sel) || naLetra(sel, ex, ey))) { d.k = 'el'; pega = { c: [d.x, d.y], x: el.x, y: el.y }; return; }
  if (camera()) return; const dist = k => Math.hypot(q[0] - V[k][0], (q[1] - V[k][1]) * SH / W); d.k = V.um || dist('R') < dist('L') ? 'R' : 'L';
});
function tomaMaos() { umaMao(false); fila = null; acende(''); if (cam().mov !== 'vivo') { const v = molas.vs[sel ?? 't']; movePor('vivo'); for (const k of ['L', 'R']) { V[k] = [...v[k]]; alvo[k] = [...v[k]]; } hist = []; } if (gravando === 'espera') comecar(); aviso(''); }
tela.addEventListener('pointermove', e => {
  const d = dedos.get(e.pointerId); if (!d) return; [d.x, d.y] = ponto(e); const era = d.foi; if (!d.foi && Math.hypot(d.x - d.x0, d.y - d.y0) > 6) d.foi = true; if (!d.foi || !d.k) return;
  if (d.k === 'el' || d.k === 'canto') {
    const el = noEl(); if (!el || !pega) return; if (!era) { umaMao(false); marca(); fila = null; acende(''); if (d.k === 'el' && gravando === 'espera') comecar(); }
    if (d.k === 'canto') poeTam(el, pega.s * Math.hypot(d.x - pega.c.x, d.y - pega.c.y) / pega.d); else { el.x = pega.x + (d.x - pega.c[0]) / R.w; el.y = pega.y + (d.y - pega.c[1]) / R.h; base = null; } controlesEl(); return;
  }
  if (!era) tomaMaos(); alvo[d.k] = cerca(pos(e), d.k); alvo.r = 0;
});
const larga = e => {
  const d = dedos.get(e.pointerId); if (!d) return; dedos.delete(e.pointerId); salvar(); if (e.type === 'pointerup' && !d.foi) tocou(d.x, d.y); if (!dedos.size && e.pointerType === 'touch' && gravando === 'sim' && !Mao.ligada) solto = performance.now();
};
tela.addEventListener('pointerup', larga); tela.addEventListener('pointercancel', larga);
// o toque escolhe a camada que está embaixo do dedo. Se houver mais de uma, tocar de novo passa para a de trás
const porCima = () => { const g = f => S.els.filter(f).reverse().map(e => e.id); return [...g(e => e.fr), null, ...g(e => !e.fr), -1]; }; // da frente para trás, como num painel de camadas
function tocou(x, y) {
  const ordem = porCima(), dentro = x > R.x && x < R.x + R.w && y > R.y && y < R.y + R.h;
  const a = ordem.filter(id => { if (txDe(id)) return naLetra(id, x, y); if (id === -1) return dentro; const e = S.els.find(e => e.id === id); if (Formas.tipo(e.k) === 'padrao') return e.k !== 'moldura' && dentro; const c = caixa(e), k = Formas.tipo(e.k) === 'bloco' ? 1 : .9; return Math.abs(x - c.x) < c.a * k && Math.abs(y - c.y) < c.b * k; });
  if (a.length) ativa(a[(a.indexOf(sel) + 1) % a.length]);
}
tela.addEventListener('wheel', e => { const el = sel === null ? null : noEl(); if (!el) return; e.preventDefault(); poeTam(el, tamDe(el) * Math.exp(-e.deltaY / 600)); controlesEl(); salvar(); }, { passive: false });
addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !/^(txt|peq|hex)$/.test(e.target.id)) { e.preventDefault(); return desfaz(); }
  if (e.key === 'Escape') { if (!$('sai').hidden) return abreSai(false); if (livre) return esconder(false); if (e.target.closest?.('#painel,#folha') && aberto) return fecha(); if (sel) ativa(null); return; }
  if (e.target !== tela) return; const el = noEl(); if (/Delete|Backspace/.test(e.key)) return tirar();
  const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!k) return; e.preventDefault();
  if (el && sel) { el.x += k[0] * .01; el.y += k[1] * .01; return salvar(); }
  if (camera()) return; fila = null; acende(''); if (cam().mov !== 'vivo') movePor('vivo'); const a = .03;
  if (e.shiftKey) { alvo.L = cerca([alvo.L[0], alvo.L[1] + k[0] * a], 'L'); alvo.R = cerca([alvo.R[0], alvo.R[1] - k[0] * a], 'R'); } else { alvo.L = cerca([alvo.L[0] - k[0] * a, alvo.L[1] + k[1] * a], 'L'); alvo.R = cerca([alvo.R[0] + k[0] * a, alvo.R[1] + k[1] * a], 'R'); }
});

// ---------- câmera ----------
// duas mãos abertas mudam a letra. Só a pinça (polegar no indicador) leva de lugar, então uma mão passando não mexe em nada
let segura = false, faltaDesde = 0, dois = 0, voltou = false, fecha3 = 0, abre3 = 0;
function pinca(h) { marca(); segura = true; umaMao(true); V.R = [...h.pc]; alvo.R = [...h.pc]; V.r = alvo.r = h.g; giro0 = h.g; abre3 = faltaDesde = 0; aviso(''); }
let giro0 = 0;
function abrePinca() { umaMao(false); const q = pose(fixo.w, fixo.p, fixo.i); for (const k of ['L', 'R']) { V[k] = [...q[k]]; alvo[k] = [...q[k]]; } V.r = alvo.r = 0; segura = true; dois = fecha3 = faltaDesde = 0; voltou = true; controlesEl(); salvar(); }
function aoVer(hs, t) {
  if (cam().mov !== 'vivo') return; const [ox, oy, w, h] = cobre(video.videoWidth || 16, video.videoHeight || 9, W, SH), P = a => [(ox + a[0] * w) / W, (oy + a[1] * h) / SH], q = hs.map(o => ({ c: P(o.c), pc: P(o.pc), p: o.p, g: o.g }));
  if (q.length && !vistas) { vistas = 1; fila = null; aviso(noEl() ? 'Duas mãos abertas mudam a letra. Para levar de lugar, junte o polegar e o indicador e arraste.' : 'Afaste, junte, incline e desça as mãos.', 6000); }
  if (V.um) {
    const d = o => Math.hypot(o.pc[0] - alvo.R[0], o.pc[1] - alvo.R[1]), a = q.sort((x, y) => d(x) - d(y))[0];
    if (!a) { faltaDesde ||= t; if (t - faltaDesde > 400) abrePinca(); return; }
    faltaDesde = 0; if (a.p > .5) { if (++abre3 > 2) abrePinca(); return; } // abrindo os dedos, a frase já não anda
    abre3 = 0; alvo.R = a.pc; alvo.r = a.g - giro0; return;
  }
  const f = q.filter(o => o.p < .28); if (f.length === 1 && noEl()) { segura = true; if (++fecha3 > 2) pinca(f[0]); return; } fecha3 = 0;
  if (q.length === 2) { voltou = false; if (++dois > 3) { faltaDesde = 0; alvo.L = q[0].c; alvo.R = q[1].c; alvo.r = 0; segura = false; } return; }
  // ficou uma mão só ou nenhuma: segura a letra como estava antes de elas baixarem, senão ir até o mouse estraga a pose
  dois = 0; faltaDesde ||= t; segura = true;
  if (!voltou && t - faltaDesde > 250) { voltou = true; const a = hist.find(v => v.t > faltaDesde - 450); if (a) { fixo = { w: a.w, p: a.p, i: a.i }; for (const k of ['L', 'R']) { V[k] = [...a[k]]; alvo[k] = [...a[k]]; } } }
}
let vistas = 0;
async function ligarCam(volta2) {
  $('bcam').disabled = $('bcam2').disabled = true; aviso('Ligando a câmera e o leitor de mãos'); try { sessionStorage.setItem('braca-cam', Date.now() + '|' + (sel || '')); } catch {}
  try { vistas = 0; await Mao.ligar(video, aoVer); fila = null; acende(''); umaMao(false); if (cam().mov !== 'vivo') movePor('vivo'); if (S.fun !== 'camera' && !ciclo()) por('fun', 'camera'); aviso('Mostre as duas mãos abertas para a câmera.', 9000); }
  catch (e) { console.error(e); aviso(volta2 ? '' : e.name === 'NotAllowedError' ? 'A câmera não abriu aqui. Libere o acesso nas configurações do navegador e tente de novo. Por enquanto, mexa com dois dedos.' : e.name === 'NotFoundError' ? 'Não achei câmera neste aparelho. Mexa com dois dedos ou com o mouse.' : 'O leitor de mãos não carregou. Confira a internet e tente de novo.', 9000); }
  try { sessionStorage.removeItem('braca-cam'); } catch {} camUi();
}
function camUi() { const l = Mao.ligada; for (const b of [$('bcam'), $('bcam2')]) { b.lastElementChild.textContent = l ? 'Desligar câmera' : 'Ligar câmera'; b.setAttribute('aria-label', b.lastElementChild.textContent); b.setAttribute('aria-pressed', l); b.disabled = false; } $('demo').disabled = l; frases(); }
$('bcam2').onclick = $('bcam').onclick = () => { if (!Mao.ligada) return ligarCam(); Mao.desligar(video); segura = false; umaMao(false); alvo.L = [.29, M]; alvo.R = [.71, M]; alvo.r = 0; camUi(); aviso(''); };

// ---------- gravar ----------
let gravando = '', fita = [], t0 = 0, conta, fitaVid = null, fitaId = 0, fi0 = 0, lugar = null; const MAX = 8000;
const poeGrava = (e, t = '') => { $('grava').dataset.e = e; const n = { espera: 'Cancelar', conta: 'Cancelar', sim: 'Parar' }[e] || 'Gravar gesto'; $('grava').setAttribute('aria-label', n); $('grava').title = n; $('tempo').hidden = !e; $('mov').style.visibility = e ? 'hidden' : ''; $('tempo').textContent = t; };
function comecar() { const e = noEl(); gravando = 'sim'; poeGrava('sim', '0,0 s'); fita = []; t0 = performance.now(); fitaId = Date.now(); fi0 = FI; lugar = e ? { x: e.x, y: e.y, r: e.r } : null; solto = 0; aviso(''); if (Mao.ligada) try { const tipo = ['video/webm;codecs=vp9', 'video/webm', 'video/mp4'].find(m => MediaRecorder.isTypeSupported(m)), partes = [], id = String(fitaId), r = new MediaRecorder(Mao.fluxo, { mimeType: tipo, videoBitsPerSecond: 5e6 }); r.ondataavailable = e => e.data.size && partes.push(e.data); r.onstop = () => { if (!camadas().some(c => cam(c).take?.c === id)) return; const v = document.createElement('video'); v.id = id; v.muted = v.playsInline = v.loop = true; v.src = URL.createObjectURL(new Blob(partes, { type: tipo })); v.play().catch(() => {}); if (filme) URL.revokeObjectURL(filme.src); filme = v; }; r.start(); fitaVid = r; } catch (e) { console.error(e); } }
function fitar(n) { const v = hist.at(-1), e = noEl(); fita.push([n - t0, [v.w, v.p, v.i, ...v.L, ...v.R, v.um ? 1 : 0, ...(e && ehTx(e) ? [e.n, e.lay, e.ali, e.x - lugar.x, e.y - lugar.y] : e ? [e.x - lugar.x, e.y - lugar.y, e.r - lugar.r] : [0, 0, 0])].map(r3)]); const s = (Math.max(0, n - t0) / 1000).toFixed(1).replace('.', ','); $('tempo').textContent = s + ' s'; if (n - t0 >= MAX || solto && n - solto > 900) parar(); }
function parar() {
  clearInterval(conta); $('conta').hidden = true; const foi = gravando === 'sim', fim = solto || performance.now() - (foi && Mao.ligada && performance.now() - t0 < MAX ? 450 : 0); gravando = ''; poeGrava(''); if (voltaPainel) esconder(false); voltaPainel = false; try { if (fitaVid?.state === 'recording') fitaVid.stop(); } catch {} fitaVid = null;
  if (!foi) return aviso(''); fita = fita.filter(f => f[0] <= fim - t0); const d = fita.at(-1)?.[0] || 0; if (d < 500) return aviso('Foi curto demais. Tente um gesto mais longo.', 3500);
  const N = Math.min(240, Math.round(d / 33)), l = cam(), e = noEl(); let j = 0; const q = Array.from({ length: N }, (_, i) => { const t = d * i / (N - 1); while (j < fita.length - 1 && fita[j + 1][0] <= t) j++; return fita[j][1]; });
  if (e && lugar) Object.assign(e, lugar); movePor('take', { d: Math.round(d), q, c: String(fitaId), f: 0 }); l.take.f = resto(fi0 * vezes(l, ciclo())); salvar();
  aviso(S.els.length || sel ? 'Só esta camada ficou com esse gesto. Escolha outra e grave o dela.' : 'Seu gesto está em loop. Agora dá para ajustar e exportar.', 4500);
}
let voltaPainel = false;
$('grava').onclick = () => {
  if (gravando) return parar(); if (cam().mov !== 'vivo') movePor('vivo'); fila = null; acende('');
  if (!Mao.ligada) { gravando = 'espera'; poeGrava('espera', 'Esperando seu gesto'); if (!largo.matches && aberto) fecha(); return aviso(matchMedia('(pointer:coarse)').matches ? noEl() ? 'Dois dedos são as mãos, um dedo leva de lugar. Quando soltar, vira loop.' : 'Mexa com dois dedos no pôster. Quando soltar, vira loop.' : noEl() ? 'Arraste uma mão ou a própria camada. Aperte Parar quando acabar.' : 'Arraste uma mão para começar. Aperte Parar quando acabar.'); }
  gravando = 'conta'; poeGrava('conta', 'Prepare as mãos'); if (!livre) { voltaPainel = largo.matches; largo.matches ? esconder(true) : fecha(); } mostra(); let n = 3; $('conta').hidden = false; $('conta').textContent = n; conta = setInterval(() => { if (--n) $('conta').textContent = n; else { clearInterval(conta); $('conta').hidden = true; comecar(); } }, 800);
};

// ---------- interface ----------
function aviso(m, some, acao, faz) { clearTimeout(aviso.t); const [s, b] = $('aviso').children; s.textContent = m; $('aviso').hidden = !m; b.hidden = !acao; b.textContent = acao || ''; b.onclick = () => { aviso(''); faz?.(); }; if (some) aviso.t = setTimeout(() => $('aviso').hidden = true, some); }
function por(k, v) { marca(); S[k] = v; if (k === 'fmt' || k === 'fun') geo(); tudo(); salvar(); }
// troca o movimento só da camada que está nas mãos
function movePor(v, take) { marca(); const l = cam(); l.mov = v; if (take) l.take = take; if (v === 'vivo') { const p = l.pose; for (const k of ['L', 'R']) { V[k] = [...p[k]]; alvo[k] = [...p[k]]; } fixo = { w: p.w, p: p.p, i: p.i }; hist = []; } else { fila = null; acende(''); if (V.um) umaMao(false); } tudo(); salvar(); }
// põe outra camada nas mãos. A anterior fica como estava: parada na pose, ou no loop dela
function ativa(id) {
  if (gravando && id !== sel) parar(); if (id !== sel && /^(txt|peq)$/.test(document.activeElement?.id)) document.activeElement.blur(); sel = id; base = null; fila = null; acende(''); segura = Mao.ligada; voltou = true; const p = cam().pose; fixo = { w: p.w, p: p.p, i: p.i };
  for (const k of ['L', 'R']) { V[k] = [...p[k]]; alvo[k] = [...p[k]]; } V.r = alvo.r = 0; umaMao(!!p.um); base = null; V.some = p.um ? 1 : 0; hist = []; marcaAte = performance.now() + 1600; tudo(); salvar();
}
const G = (k, t) => `<button class="w" data-g="${k}" aria-pressed="false">${t}</button>`, PEGA = `Para levar de lugar, ${G('leva', 'junte o polegar e o indicador')} e arraste. Sem câmera, arraste com o dedo ou o mouse.`, DIZ = {
  texto: [`Duas mãos mexem na letra. ${G('afastar', 'Afastar')} expande, ${G('juntar', 'juntar')} condensa, a ${G('diagonal', 'diagonal')} inclina, ${G('descer', 'descer')} pesa e ${G('subir', 'subir')} afina.`, PEGA],
  forma: [`Duas mãos mexem na forma. ${G('afastar', 'Afastar')} alarga, ${G('juntar', 'juntar')} estreita, a ${G('diagonal', 'diagonal')} inclina, ${G('descer', 'descer')} engrossa e ${G('subir', 'subir')} afina.`, PEGA],
  padrao: [`Duas mãos mexem no padrão. ${G('afastar', 'Afastar')} abre, ${G('juntar', 'juntar')} fecha, a ${G('diagonal', 'diagonal')} inclina, ${G('descer', 'descer')} engrossa e ${G('subir', 'subir')} afina.`, PEGA],
  bloco: [`Duas mãos mexem no tamanho. ${G('afastar', 'Afastar')} alarga, ${G('juntar', 'juntar')} estreita, a ${G('diagonal', 'diagonal')} inclina, ${G('descer', 'descer')} aumenta a altura e ${G('subir', 'subir')} diminui.`, PEGA],
  fundo: [`Duas mãos mexem no fundo. ${G('afastar', 'Afastar')} dá zoom, ${G('juntar', 'juntar')} volta, a ${G('diagonal', 'diagonal')} gira, ${G('descer', 'descer')} escurece e ${G('subir', 'subir')} clareia.`, PEGA],
  fundocor: [`Duas mãos mexem na cor do fundo. ${G('descer', 'Descer')} escurece e ${G('subir', 'subir')} clareia.`, ''] };
let dito = '';
function frases() { const e = elSel(), t = txDe(sel) ? 'texto' : sel === -1 ? S.fun === 'cor' ? 'fundocor' : 'fundo' : { sinal: 'forma' }[Formas.tipo(e.k)] || Formas.tipo(e.k), so = t === 'fundocor' || t === 'padrao'; $('p2').hidden = so; if (dito === t) return; dito = t; ativo = ''; $('p1').innerHTML = DIZ[t][0]; $('p2').innerHTML = DIZ[t][1]; document.querySelectorAll('[data-g]').forEach(b => b.onclick = () => toca(TOCA[b.dataset.g], false)); }
// nomes das camadas, com número quando há duas iguais
const textos = () => [...(palavras().length || sel === null || !S.els.some(e => e.k === 'texto') ? [null] : []), ...S.els.filter(e => e.k === 'texto').map(e => e.id).sort((a, b) => a - b)];
const nomeDe = id => { if (id === -1) return 'Fundo'; if (txDe(id)) { const t = textos(); return t.length > 1 ? 'Texto ' + (t.indexOf(id) + 1) : 'Texto'; } const e = S.els.find(x => x.id === id), g = S.els.filter(x => x.k === e.k).sort((a, b) => a.id - b.id); return Formas.nome(e.k) + (g.length > 1 ? ' ' + (g.indexOf(e) + 1) : ''); };

function faixa() {
  const f = $('faixa'), x = f.scrollLeft, t = textos(); f.replaceChildren(...porCima().filter(id => !txDe(id) || t.includes(id)).map(id => { const b = document.createElement('button'), l = cam(id), [n, m, u] = ['span', 'small', 'i'].map(t => document.createElement(t)); b.className = 'c'; b.dataset.c = id || 0; b.setAttribute('aria-pressed', id === sel); n.textContent = nomeDe(id); m.textContent = l.mov === 'vivo' ? id === sel ? 'nas mãos' : 'parado' : MOV[l.mov].toLowerCase(); b.append(n, m, u); b.onclick = () => { ativa(id); f.querySelector('[aria-pressed=true]')?.focus({ preventScroll: true }); }; const nada = txDe(id) && !palavrasDe(txDe(id)).length; if (nada) m.textContent = 'vazio'; if (id !== sel || (nada && !id) || (id === -1 && S.fun === 'cor')) return b;
    // o x fica só na camada escolhida, para ninguém apagar sem querer ao trocar de camada
    const g = document.createElement('span'), z = document.createElement('button'); g.className = 'ca'; z.className = 'x'; z.title = 'Remover ' + nomeDe(id); z.setAttribute('aria-label', z.title); z.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9"/></svg>'; z.onclick = tirar; g.append(b, z); return g; }));
  f.scrollLeft = x; 
}
function grupo(el, itens, on, faz, off = () => false) { el.replaceChildren(...itens.map(([k, n]) => { const b = document.createElement('button'); b.className = 'o'; b.textContent = n; b.disabled = off(k); b.setAttribute('aria-pressed', !!on(k)); b.onclick = () => { const i = [...el.children].indexOf(b); faz(k); el.children[i]?.focus({ preventScroll: true }); }; return b; })); }
function tudo() {
  document.querySelectorAll('[data-aba]').forEach(d => d.classList.toggle('on', d.dataset.aba === aba)); $('titulo').textContent = { texto: 'Texto', elementos: 'Elementos', cores: 'Cores', fundo: 'Fundo', camadas: 'Camadas', gestos: 'Gestos', movimento: 'Movimento' }[aba] || ''; const cs = cores(); document.documentElement.style.setProperty('--cor', corViva(cs[2])); document.documentElement.style.setProperty('--corf', corViva(cs[2], 1)); cs.forEach((c, i) => document.querySelectorAll('.k' + i).forEach(k => k.setAttribute('fill', c)));
  const T = tx(); if (document.activeElement !== $('txt')) $('txt').value = T.txt; if (document.activeElement !== $('peq')) $('peq').value = S.peq; pintaFontes(T); $('qtx').textContent = textos().length > 1 ? nomeDe(T === S ? null : T.id) : 'Frase';
  for (const [k, u] of [['tam', '%'], ['suav', '%'], ['exag', '%'], ['atra', ' ms'], ['vel', '%']]) { const v = (k === 'tam' ? T : cam())[k]; $(k).value = v; $(k).nextElementSibling.textContent = v + u; }
  grupo($('quem'), palavrasDe(T).map((p, i) => [i, p]), i => !T.fora.includes(i), i => { marca(); T.fora = T.fora.includes(i) ? T.fora.filter(x => x !== i) : [...T.fora, i]; tudo(); salvar(); });
  grupo($('topo'), FMT.map((f, i) => [i, f[0]]), i => S.fmt === i, i => por('fmt', i)); $('fmtN').textContent = FMT[S.fmt][0] === 'Tela' ? 'Formato' : FMT[S.fmt][0];
  grupo($('fun'), Object.entries(FUN), k => S.fun === k, k => { if (k === 'foto') { destino = 'base'; return $('foto').click(); } por('fun', k); });
  grupo($('mov'), Object.entries(MOV), k => cam().mov === k, k => { if (gravando) parar(); if (cam().mov !== k) movePor(k); }, k => k === 'take' && !cam().take);
  $('pal').replaceChildren(...PAL.map((p, i) => { const b = document.createElement('button'); b.setAttribute('aria-label', 'Paleta ' + (i + 1)); b.setAttribute('aria-pressed', !S.cor && S.pal === i); for (const c of p) { const s = document.createElement('span'); s.style.background = c; b.append(s); } b.onclick = () => { marca(); S.cor = null; S.pal = i; tudo(); salvar(); $('pal').children[i].focus({ preventScroll: true }); }; return b; }));
  pintaCor(); $('ajcam').hidden = S.fun === 'cor'; for (const k of ['esc', 'sat']) { $(k).closest('label').hidden = S.fun !== 'camera'; poeNum(k, S[k] + '%', S[k]); } poeNum('zoom', Math.round(S.b.s * 100) + '%', S.b.s * 100);
  $('nome').textContent = nomeDe(sel); $('qual').textContent = nomeDe(sel) + ': ' + MOV[cam().mov].toLowerCase(); $('quemMao').textContent = largo.matches ? nomeDe(sel) + ' nas mãos' : 'Camadas'; frases(); faixa(); controlesEl(); if (!$('sai').hidden) poeSai(); document.querySelectorAll('[data-ir]').forEach(b => b.setAttribute('aria-pressed', aberto && !livre && b.dataset.ir === aba));
}
const poeNum = (k, t, v) => { $(k).value = v; $(k).nextElementSibling.textContent = t; };
// na interface, a cor do pôster só entra se der para ver em cima do café (ou do creme da folha)
function corViva(c, f) { const l = luz(c); return f ? l > 170 ? '#161514' : c : l < 90 ? '#F3F2EF' : c; }
let fonteDe = ''; function pintaFontes(T) { $('nfonte').textContent = Letras.F(T.ft).nome; if (!$('fonte').children.length) $('fonte').append(...FONTES.map(f => { const b = document.createElement('button'), [w, d] = AMOSTRAS[f.id]; b.className = 'o am'; b.dataset.f = f.id; b.title = f.nome; b.setAttribute('aria-label', f.nome); b.innerHTML = `<svg viewBox="0 -800 ${w} 900" aria-hidden="true">${d}</svg>`; b.onclick = () => trocaFonte(f.id); return b; })); [...$('fonte').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.f === T.ft)); if (fonteDe !== T.ft && Letras.tem(T.ft)) { fonteDe = T.ft; const P = Letras.palavra(T.ft, 'a', .6, .75, 0), q = P.gs.find(q => q.d), k = 30 * P.u; if (q) { $('ia').setAttribute('d', q.d); $('ia').setAttribute('transform', `matrix(${k} 0 0 ${-k} ${14 - P.larg * 15} 22)`); } } }
// ---------- cor: matiz, saturação e brilho, ou o HEX direto. Mexer numa cor solta a paleta
const paraHsv = x => { const [r, g, b] = [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16) / 255), M = Math.max(r, g, b), d = M - Math.min(r, g, b), h = !d ? 0 : M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return { h: Math.round(h * 60) % 360, s: M ? d / M : 0, v: M }; };
const paraHex = ({ h, s, v }) => '#' + [5, 3, 1].map(n => { const k = (n + h / 60) % 6; return Math.round(255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1)))).toString(16).padStart(2, '0'); }).join('').toUpperCase();
let alvoCor = 2, hsv = { h: 0, s: 0, v: 1 };
function poeCor(x) { const c = cores().map(v => v.toUpperCase()); c[alvoCor] = x; S.cor = c; tudo(); salvar(); }
function pintaCor() {
  const cs = cores(), x = cs[alvoCor].toUpperCase(); if (paraHex(hsv) !== x) { const n = paraHsv(x); hsv = n.s && n.v ? n : { ...n, h: hsv.h }; }
  $('alvos').replaceChildren(...[[1, 'Letra'], [2, 'Forma'], [0, 'Fundo']].map(([i, n], j) => { const b = document.createElement('button'), a = document.createElement('i'); b.className = 'o'; a.style.background = cs[i]; b.append(a, n); b.setAttribute('aria-pressed', alvoCor === i); b.onclick = () => { alvoCor = i; pintaCor(); $('alvos').children[j].focus({ preventScroll: true }); }; return b; }));
  $('sv').style.background = `linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent),hsl(${hsv.h} 100% 50%)`; $('sv').firstChild.style.cssText = `left:${hsv.s * 100}%;top:${100 - hsv.v * 100}%`; $('sv').setAttribute('aria-valuenow', Math.round(hsv.v * 100)); $('sv').setAttribute('aria-valuetext', `Saturação ${Math.round(hsv.s * 100)}, brilho ${Math.round(hsv.v * 100)}`); $('matiz').value = hsv.h;
  if (document.activeElement !== $('hex')) $('hex').value = x; const longe = alvoCor === 0 && S.fun !== 'cor'; if (document.activeElement !== $('hex')) { $('hexn').hidden = !longe; $('hexn').textContent = longe ? 'Esta cor aparece com o fundo em Cor.' : ''; }
}
{
  const sv = $('sv'), vai = e => { const q = sv.getBoundingClientRect(); hsv = { ...hsv, s: lim((e.clientX - q.left) / q.width), v: 1 - lim((e.clientY - q.top) / q.height) }; poeCor(paraHex(hsv)); }; let on = false;
  sv.onpointerdown = e => { marca(); on = true; sv.setPointerCapture(e.pointerId); vai(e); }; sv.onpointermove = e => on && vai(e); sv.onpointerup = sv.onpointercancel = () => on = false;
  sv.onkeydown = e => { const k = { ArrowLeft: ['s', -.02], ArrowRight: ['s', .02], ArrowUp: ['v', .02], ArrowDown: ['v', -.02] }[e.key]; if (!k) return; e.preventDefault(); marca(); hsv = { ...hsv, [k[0]]: lim(hsv[k[0]] + k[1]) }; poeCor(paraHex(hsv)); };
  $('matiz').onpointerdown = marca; $('matiz').oninput = e => { hsv = { ...hsv, h: +e.target.value }; if (hsv.s < .02 || hsv.v < .02) { hsv.s = Math.max(hsv.s, .7); hsv.v = Math.max(hsv.v, .8); } poeCor(paraHex(hsv)); };
  $('hex').onfocus = e => { marca(); e.target.select(); }; $('hex').oninput = e => { const x = '#' + e.target.value.replace(/[^0-9a-f]/gi, '').toUpperCase(), ok = x.length === 7; $('hexn').hidden = ok; $('hexn').textContent = ok ? '' : 'Use 6 dígitos, como FF7A5C.'; if (ok) { hsv = paraHsv(x); poeCor(x); } }; $('hex').onblur = () => pintaCor(); $('hex').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };
}
const amostras = (el, on, faz, cs = cores()) => $(el).replaceChildren(...[1, 2, 0].map((c, i) => { const b = document.createElement('button'); b.style.background = cs[c]; b.setAttribute('aria-label', ['Cor da letra', 'Cor de destaque', 'Cor do fundo'][i]); b.setAttribute('aria-pressed', on === i); b.onclick = () => { faz(i); $(el).children[i]?.focus({ preventScroll: true }); }; return b; }));
const grau = g => Math.round((((g || 0) + 180) % 360 + 360) % 360 - 180);
function controlesEl() {
  const T = tx(); $('tam').value = T.tam; $('tam').nextElementSibling.textContent = T.tam + '%'; { const m = Math.min(6, palavrasDe(T).length || 1); $('tn').max = m; $('tn').disabled = m < 2; $('tn').value = Math.min(m, T.n); $('tn').nextElementSibling.textContent = Math.min(m, T.n); [...$('tali').children].forEach((b, i) => b.setAttribute('aria-pressed', T.ali === i)); } $('tgiro').value = grau(T.r); $('tgiro').nextElementSibling.textContent = grau(T.r) + '°'; amostras('tcores', T.c || 0, i => { marca(); tx().c = i; controlesEl(); salvar(); });
  const e = S.els.find(x => x.id === sel); $('sel').hidden = !e || e.k === 'texto'; if (!e) return; const pd = Formas.tipo(e.k) === 'padrao', cs = cores();
  const tm = Math.round(tamDe(e) * 100); $('es').value = tm; $('es').nextElementSibling.textContent = tm + '%'; $('lgiro').hidden = pd; const g = grau(e.r); $('er').value = g; $('er').nextElementSibling.textContent = g + '°';
  $('cores').style.visibility = e.k === 'foto' ? 'hidden' : ''; amostras('cores', e.c, i => muda('c', i), cs);
  $('efr').textContent = e.fr ? 'Na frente' : 'Atrás'; $('emi').textContent = ['Normal', 'Mistura', 'Inverte'][e.mi || 0]; for (const k of ['efr', 'emi']) $(k).classList.add('f');
}
// ---------- ordem das camadas: arrastar os nomes. De cima (frente) para baixo (trás); o fundo não sai do fim
function poeOrdem(ids) { const o = ids.filter(id => id !== -1), i = o.indexOf(null), acha = id => S.els.find(e => e.id === id); o.forEach((id, j) => { if (id !== null) acha(id).fr = j < i; }); S.els = o.filter(id => id !== null).reverse().map(acha); }
function leva(ordem, id, viz, depois) { const o = ordem.filter(x => x !== id); o.splice(o.indexOf(viz) + (depois ? 1 : 0), 0, id); return o; }
let arr = null, semClique = 0;
{
  const f = $('faixa'), idDe = n => +n.dataset.c || null, caixinha = b => b.closest('.ca') || b;
  const pegaCamada = () => {
    const a = arr; clearTimeout(a.t); if (gravando) parar(); marca(); a.on = true; a.antes = porCima(); a.x0 = a.x; 
    a.pos = [...f.querySelectorAll('[data-c]')].map(b => { const c = caixinha(b); return { id: idDe(b), el: c, x: c.offsetTop, w: c.offsetHeight }; }); a.eu = a.pos.find(p => p.id === a.id); a.de = a.pos.indexOf(a.eu); a.para = a.de;
    try { f.setPointerCapture(a.p); } catch {} f.classList.add('arrasta'); a.eu.el.classList.add('pego'); navigator.vibrate?.(8); a.roda = setInterval(() => { const q = f.getBoundingClientRect(), v = 0; if (v) { 0; move(); } }, 16);
  };
  const move = () => {
    const a = arr, dx = a.x - a.x0 + 0, meio = a.eu.x + a.eu.w / 2 + dx, outros = a.pos.filter(p => p !== a.eu && p.id !== -1); let para = 0; for (const p of outros) if (meio > p.x + p.w / 2) para++;
    a.eu.el.style.transform = `translateY(${dx}px)`; const passo = a.eu.w + 8; outros.forEach((p, j) => { const era = a.pos.indexOf(p) < a.de; p.el.style.transform = `translateY(${era && j >= para ? passo : !era && j < para ? -passo : 0}px)`; });
    if (para === a.para) return; a.para = para; const viz = outros[para] || outros.at(-1); poeOrdem(para === a.de ? a.antes : leva(a.antes, a.id, viz.id, !outros[para])); a.viz = outros[para]; a.vizTras = outros[para - 1];
  };
  const solta = ok => {
    const a = arr; if (!a) return; arr = null; clearTimeout(a.t); clearInterval(a.roda); if (!a.on) return; semClique = performance.now(); f.classList.remove('arrasta'); if (!ok) poeOrdem(a.antes); const mudou = ok && a.para !== a.de; if (!mudou) { pilha.pop(); podeDesfazer(pilha.length); } ativa(a.id);
    if (mudou) aviso(nomeDe(a.id) + (a.viz ? ' na frente de ' + nomeDe(a.viz.id) : ' atrás de ' + nomeDe(a.vizTras.id)) + '.', 2200);
  };
  f.addEventListener('pointerdown', e => { const b = e.target.closest('[data-c]'); if (!b || e.button || arr || b.dataset.c === '-1' || f.querySelectorAll('[data-c]').length < 3) return; arr = { id: idDe(b), p: e.pointerId, x: e.clientY, y: e.clientX, x1: e.clientY, toque: e.pointerType !== 'mouse' }; if (arr.toque) arr.t = setTimeout(pegaCamada, 280); });
  addEventListener('pointermove', e => { const a = arr; if (!a || e.pointerId !== a.p) return; a.x = e.clientY; if (!a.on) { const d = Math.hypot(e.clientY - a.x1, e.clientX - a.y); if (a.toque) { if (d > 10) { clearTimeout(a.t); arr = null; } return; } if (d < 6) return; pegaCamada(); a.x0 = a.x1; } move(); });
  addEventListener('pointerup', e => { if (arr?.p === e.pointerId) solta(true); }); addEventListener('pointercancel', e => { if (arr?.p === e.pointerId) solta(false); });
  f.addEventListener('touchmove', e => { if (arr?.on) e.preventDefault(); }, { passive: false }); f.addEventListener('contextmenu', e => e.preventDefault());
  f.addEventListener('click', e => { if (performance.now() - semClique < 300) { e.stopPropagation(); e.preventDefault(); } }, true);
  // teclado: Alt com as setas move a camada escolhida
  f.addEventListener('keydown', e => { const d = e.altKey && { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!d || sel === -1) return; e.preventDefault(); const t = textos(), o = porCima().filter(id => id !== -1 && (!txDe(id) || t.includes(id))), viz = o[o.indexOf(sel) + d]; if (viz === undefined) return; marca(); poeOrdem(leva(porCima(), sel, viz, d > 0)); tudo(); salvar(); f.querySelector('[aria-pressed=true]')?.focus(); });
}
function muda(k, v) { const e = S.els.find(x => x.id === sel); if (!e) return; marca(); e[k] = v; if (k === 'mi' && v === 2 && !e.fr) e.fr = true; if (k === 'fr' || k === 'mi') faixa(); controlesEl(); salvar(); }
$('efr').onclick = () => muda('fr', !S.els.find(e => e.id === sel).fr); $('emi').onclick = () => muda('mi', ((elSel().mi || 0) + 1) % (elSel().k === 'foto' ? 2 : 3));
function tirar() { if (gravando) parar(); const n = nomeDe(sel); marca(); if (sel === -1) { S.fun = 'cor'; ativa(-1); return aviso('A imagem saiu do fundo. Ficou só a cor.', 4000, 'Desfazer', desfaz); } if (!sel) { S.txt = ''; S.fora = []; ativa(null); return aviso('A frase saiu. Para voltar, escreva em Texto.', 5000, 'Desfazer', desfaz); } S.els = S.els.filter(e => e.id !== sel); ativa(null); aviso(n + ' saiu do pôster.', 4000, 'Desfazer', desfaz); }
$('ex').onclick = tirar;
function adiciona(k) { marca(); const t = Formas.tipo(k), e = { id: prox++, k, x: t === 'padrao' ? .5 : .66, y: .5, s: t === 'padrao' ? 1 : t === 'forma' ? .85 : .9, r: 0, c: 1, fr: false, mi: 0, m: mv({ atra: 0 }) }; if (gravando) parar(); S.els.push(e); ativa(e.id); dicaOrdem(); }
// miniaturas: o próprio desenho, no meio do caminho entre fino e grosso
const mini = k => { const c = new PenaSvg(), t = Formas.tipo(k); if (t === 'forma') { Formas.FORMAS[k][1](c, k === 'maos' ? .1 : .42, .42); return `<svg viewBox="-.62 -.62 1.24 1.24"><path fill-rule="evenodd" d="${c.fim().d}"/></svg>`; } if (t === 'padrao') { if (k === 'frase') return '<svg viewBox="0 0 26 26"><path d="M1 3h24v3H1zM1 9h24v3H1zM1 15h24v3H1zM1 21h24v3H1z" fill="none" stroke="currentColor"/></svg>'; Formas.PADROES[k][1](c, 100, 100, .9, k === 'moldura' ? .7 : .4, 0, [[70, 40]]); return `<svg viewBox="0 0 100 100" style="overflow:hidden"><path fill-rule="evenodd" d="${c.fim().d}"/></svg>`; } return `<svg viewBox="0 0 26 26"><text x="13" y="${{ ',': 15, '*': 27, '~': 21 }[k] || 21}" text-anchor="middle" font-size="26" font-weight="500">${k === '&' ? '&amp;' : k}</text></svg>`; };
$('lib').append(...[...Object.keys(Formas.FORMAS), ...Object.keys(Formas.PADROES), ...Object.keys(Formas.SINAIS)].map(k => { const b = document.createElement('button'); b.innerHTML = mini(k); b.setAttribute('aria-label', 'Pôr ' + Formas.nome(k)); b.title = Formas.nome(k); b.onclick = () => adiciona(k); return b; }));
// sorteio com receita: um elemento manda, o resto apoia
function sorteia(qual) {
  if (gravando) parar(); marca(); const um = a => a[Math.floor(Math.random() * a.length)], en = (a, b) => a + Math.random() * (b - a), E = (k, o = {}) => ({ id: prox++, k, x: .5, y: .5, s: 1, r: 0, c: 1, fr: o.mi === 2, mi: 0, m: mv({ atra: 0, vel: Math.round(en(50, 90)), mov: k === 'moldura' ? 'vivo' : um(['vivo', 'vivo', 'respira', 'desliza', 'aperta']), pose: pose(en(.2, .95), k === 'moldura' ? en(0, .5) : en(.12, .85), Math.random() < .3 ? en(-.7, .7) : 0) }), ...o }), lado = um([.12, .88]);
  const R1 = [() => [E(um(['disco', 'espiral']), { x: lado, y: en(.55, .9), s: en(1, 1.5) }), E('moldura', { c: 0 })], () => [E('pontos', { s: um([1, 1.6]) })], () => [E('linhas', { s: um([1, 1.8]) }), E('disco', { x: en(.5, .8), y: en(.5, .7), s: en(.6, .9), mi: 2 })], () => [E(um(['&', '?', '@', '*']), { x: lado, y: en(.5, .7), s: en(1.4, 2), r: en(-18, 18) })],
    () => [E('alvo', { x: um([.5, lado]), y: en(.72, .9), s: en(1, 1.6) })], () => [E('feixe')], () => [E('ondas', { s: um([1, 1.5]) })], () => [E('maos', { x: .5, y: .72, s: .8 }), E('moldura')], () => [E('petalas', { x: lado, y: en(.6, .85), s: en(1.1, 1.6) })], () => [E('degrau', { x: .5, y: .5, s: en(1.1, 1.5), r: um([0, 90]) })],
    () => [E('barras', { x: .5, y: .5, s: 1.4, r: um([0, 90]) }), E('folha', { x: um([.3, .7]), y: .5, s: 1.1, mi: 2 })], () => [E('sol', { x: lado, y: en(.6, .85), s: en(.9, 1.4) })], () => [E('xadrez', { s: um([1.4, 2]), mi: 2 })], () => [E('frase', { s: um([1, 1.5]) })], () => [E(um(['disco', 'petalas', 'sol']), { x: um([.35, .65]), y: en(.4, .65), s: en(.8, 1.2), mi: 2 })], () => { const l = um([.22, .78]); return [E('cor', { x: l, y: .5, m: mv({ atra: 0, vel: 60, mov: um(['vivo', 'desliza']), pose: pose(.4, 1, um([0, 0, .5, -.5])) }) }), ...(Math.random() < .6 ? [E(um(['disco', 'alvo', 'petalas']), { x: 1 - l, y: en(.4, .7), s: en(.6, 1) })] : [])]; }];
  // texto e foto que ela pôs não somem no sorteio
  S.els = [...S.els.filter(e => e.k === 'foto' || e.k === 'texto'), ...(R1[qual] || um(R1))()]; S.x = S.y = S.r = 0; let p; do p = Math.floor(Math.random() * PAL.length); while (p === S.pal); S.pal = p; S.cor = null; if (!Mao.ligada && S.fun !== 'foto') S.fun = um(['cor', 'cor', 'cor', 'camera', 'parede']); const m = Math.min(6, palavras().length || 1); S.n = Math.max(1, Math.min(m, um([2, 3, 4, 5, 6]))); S.ali = um([0, 0, 0, 1, 2]); S.lay = um([0, 0, .5, 1]); S.tam = um([70, 85, 100, 100]); if (!S.fmt) S.fmt = 2; if (S.t.mov === 'vivo' && !Mao.ligada) S.t.pose = pose(en(.05, 1), en(.2, 1), Math.random() < .25 ? .8 : 0); geo(); ativa(null);
}
$('sorteia').onclick = () => sorteia();
async function usarFonte(id) { if (!Letras.tem(id)) aviso('Carregando a fonte'); try { await Letras.abrir(id); if (id === 'climate-crisis') await Letras.abrir('roboto-flex'); } catch (e) { console.error(e); return aviso('Esta fonte não carregou. Confira a internet e escolha de novo.', 6000); } if ($('aviso').textContent.startsWith('Carregando')) aviso(''); }
async function trocaFonte(id) { await usarFonte(id); if (Letras.tem(id)) { marca(); tx().ft = id; tudo(); salvar(); } }
const abreFontes = () => S.els.forEach(e => e.k === 'texto' && !Letras.tem(e.ft) && Letras.abrir(e.ft).catch(() => {}));
$('txt').onfocus = $('peq').onfocus = marca;
$('txt').oninput = e => { const T = tx(), n = palavrasDe(T).length; T.txt = e.target.value; if (palavrasDe(T).length !== n) T.fora = []; tudo(); salvar(); }; $('peq').oninput = e => { S.peq = e.target.value; salvar(); };
for (const k of ['txt', 'peq']) $(k).onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };
for (const k of ['tam', 'suav', 'exag', 'atra', 'vel']) { $(k).onpointerdown = marca; $(k).oninput = e => { (k === 'tam' ? tx() : cam())[k] = +e.target.value; $(k).nextElementSibling.textContent = e.target.value + (k === 'atra' ? ' ms' : '%'); salvar(); }; }
for (const [i, k, d] of [['es', 's', 100], ['er', 'r', 1]]) { $(i).onpointerdown = marca; $(i).oninput = e => { const el = S.els.find(x => x.id === sel); if (el) { if (k === 's') poeTam(el, +e.target.value / d); else el[k] = +e.target.value; controlesEl(); salvar(); } }; }
$('tgiro').onpointerdown = marca; $('tgiro').oninput = e => { tx().r = +e.target.value; controlesEl(); salvar(); };
for (const [k, faz] of [['esc', v => S.esc = v], ['sat', v => S.sat = v], ['zoom', v => S.b.s = v / 100]]) { $(k).onpointerdown = marca; $(k).oninput = e => { faz(+e.target.value); $(k).nextElementSibling.textContent = e.target.value + '%'; salvar(); }; }
$('gw').oninput = e => poePose({ w: e.target.value / 100 }); $('gp').oninput = e => poePose({ p: e.target.value / 100 }); $('gw').onpointerdown = $('gp').onpointerdown = $('gg').onpointerdown = marca;
$('gg').oninput = e => { const T = txDe(sel), o = T || elSel(); if (!o || Formas.tipo(o.k) === 'padrao' && !T) return aviso('Esta camada não gira.', 2000); o.r = +e.target.value; controlesEl(); salvar(); };
document.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => { const k = b.dataset.ir; aberto && !livre && aba === k ? fecha() : abre(k); }); $('fecha').onclick = fecha;
document.querySelectorAll('#novo [data-n]').forEach(b => b.onclick = () => novaCamada(b.dataset.n));
$('tn').onpointerdown = marca; $('tn').oninput = e => { tx().n = +e.target.value; controlesEl(); salvar(); }; [...$('tali').children].forEach((b, i) => b.onclick = () => { marca(); tx().ali = i; controlesEl(); salvar(); });
$('meio').onclick = () => { marca(); Object.assign(tx(), { x: 0, y: 0, ali: 1, lay: .5 }); controlesEl(); salvar(); };
$('demo').onclick = () => { marca(); toca(seq(), true); };

// ---------- camadas novas ----------
// as fotos ficam guardadas no navegador dela, para não sumir quando a página recarrega
const Fotos = (() => { let db; const abre = () => db ||= new Promise((ok, no) => { const q = indexedDB.open('braca', 1); q.onupgradeneeded = () => q.result.createObjectStore('f'); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }), faz = async (modo, f) => { const d = await abre(); return new Promise((ok, no) => { const q = f(d.transaction('f', modo).objectStore('f')); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }); }; // cada código tem as suas fotos: a chave leva o dono na frente
  const todas = () => faz('readonly', s => s.getAllKeys()), D = (Perfil.codigo || 'visita') + '/'; return { por: (k, b) => faz('readwrite', s => s.put(b, D + k)), pega: k => faz('readonly', s => s.get(D + k)), chaves: async () => (await todas()).filter(k => String(k).startsWith(D)).map(k => k.slice(D.length)), tira: k => faz('readwrite', s => s.delete(D + k)),
    async adota(c) { for (const k of await todas()) if (String(k).startsWith('visita/')) { const b = await faz('readonly', s => s.get(k)); await faz('readwrite', s => s.put(b, c + k.slice(6))); await faz('readwrite', s => s.delete(k)); } } }; })();
let destino = 'base';
async function abreFoto(blob, max = 2000) { const i = new Image(), u = URL.createObjectURL(blob); i.src = u; await i.decode(); const k = Math.min(1, max / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.tipo = /png|webp|svg/.test(blob.type) ? 'image/png' : 'image/jpeg'; return c; }
$('foto').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return; let c; try { c = await abreFoto(f); } catch { return aviso('Não consegui abrir essa imagem. Tente JPG ou PNG.', 4000); }
  const k = destino === 'base' ? 'base' : 'f' + Date.now(); if (k === 'base') { I.foto = c; por('fun', 'foto'); } else { I.fotos[k] = c; entra({ k: 'foto', foto: k, c: 0, m: mv({ atra: 0, pose: pose(1, 1) }) }); aviso('A foto cobre tudo. Junte as mãos para ela virar uma janela.', 4500); }
  c.toBlob(b => b && Fotos.por(k, b).catch(() => {}), c.tipo, .88);
};
async function voltaFotos() {
  try {
    const usa = [...(S.fun === 'foto' || Perfil.codigo ? ['base'] : []), ...S.els.map(e => e.foto).filter(Boolean)]; for (const k of await Fotos.chaves()) if (!usa.includes(k)) Fotos.tira(k).catch(() => {});
    for (const k of usa) { if (k === 'base' && S.fun !== 'foto') continue; const b = await Fotos.pega(k); if (!b) continue; const c = await abreFoto(b); k === 'base' ? I.foto = c : I.fotos[k] = c; }
  } catch {}
  const n = S.els.length; S.els = S.els.filter(e => e.k !== 'foto' || I.fotos[e.foto]); if (S.fun === 'foto' && !I.foto) S.fun = 'cor'; if (n !== S.els.length) aviso('Uma foto não voltou. Ponha de novo em Camadas.', 5000); if (sel && sel !== -1 && !elSel()) ativa(null); else tudo();
}
// fundos novos entram logo acima do fundo, embaixo de todo o resto
function entra(o) { const e = { id: prox++, x: .5, y: .5, s: 1, r: 0, c: 1, fr: false, mi: 0, ...o }; marca(); if (gravando) parar(); if (Formas.tipo(e.k) === 'bloco') { const i = S.els.findIndex(x => Formas.tipo(x.k) !== 'bloco'); S.els.splice(i < 0 ? S.els.length : i, 0, e); } else S.els.push(e); ativa(e.id); if (e.k !== 'foto') dicaOrdem(); }
let dica = false; try { dica = !!localStorage.getItem('braca-ordem'); } catch {}
function dicaOrdem() { if (dica) return; dica = true; try { localStorage.setItem('braca-ordem', '1'); } catch {} aviso(matchMedia('(pointer:coarse)').matches ? 'Segure o nome de uma camada e arraste para mudar a ordem.' : 'Arraste o nome de uma camada para mudar a ordem.', 5000); }
function novaCamada(k) {
  if (k === 'forma') { abre('elementos'); $('lib').firstElementChild.focus({ preventScroll: true }); return aviso('Escolha um desenho.', 3000); }
  if (k === 'foto') { destino = 'camada'; return $('foto').click(); }
  if (k === 'cor') { const n = S.els.filter(e => e.k === 'cor').length; return entra({ k: 'cor', x: n % 2 ? .78 : .22, c: n % 2 ? 0 : 1, m: mv({ atra: 0, pose: pose(.4, 1) }) }); }
  if (!palavras().length) { marca(); S.txt = 'outra frase'; ativa(null); }
  else { // texto novo: experimenta os cantos e fica no que menos cobre a frase que já está lá
    const e = { k: 'texto', txt: 'outra frase', ft: S.ft, tam: 34, fora: [], n: 2, ali: 0, lay: 1, x: 0, y: 0, r: 0, c: 0, fr: true, m: mv({ pose: pose(.5, .5) }) }, ja = Object.values(linhas).flatMap(t => t.ln), quer = [[1, 2], [1, 0], [0, 2], [0, 0], [.5, 2], [.5, 0]]; let bom = [1e9];
    for (const tam of [34, 26, 18]) for (const [lay, ali] of quer) { Object.assign(e, { tam, lay, ali }); texto([], e, 'teste', R.w, R.h, PAD, 28, molas, cores(), 0); const n = linhas.teste?.ln || []; let em = 0; for (const p of n) for (const q of ja) em += Math.max(0, Math.min(p[2], q[2]) - Math.max(p[0], q[0])) * Math.max(0, Math.min(p[3], q[3]) - Math.max(p[1], q[1])); const custo = em + (34 - tam) * 12; if (custo < bom[0]) bom = [custo, tam, lay, ali]; }
    delete linhas.teste; Object.assign(e, { tam: bom[1], lay: bom[2], ali: bom[3] }); entra(e);
  }
  abre('texto'); $('txt').focus({ preventScroll: true }); $('txt').select();
}
function esconder(v) { livre = v; mostra(); }
$('esconde').onclick = () => esconder(!livre); $('desfaz').onclick = $('mini').onclick = desfaz;

// ---------- exportar ----------

let saida = 0; const px = $('previa'), pctx = px.getContext('2d', { alpha: false }), SAI = [['Vídeo do loop', 'MP4', 'Baixar vídeo'], ['Imagem', 'PNG', 'Baixar imagem'], ['Vetor', 'SVG', 'Baixar vetor']];
function abreSai(v) { if (exportando) return; $('sai').hidden = !v; if (v) { if (!ciclo() && !saida) saida = 1; poeSai(); $('volta').focus({ preventScroll: true }); } else $('exporta').focus({ preventScroll: true }); }
function poeSai(rot) {
  const D = ciclo(), dur = D ? Math.max(1, Math.ceil(4500 / D)) * D / 1000 : 0, [X, Y] = saida ? S.fmt === 5 ? [2480, 3508] : tam(2160) : tam(1080);
  $('xd').textContent = dur ? dur.toFixed(1).replace('.', ',') + ' s' : 'parado'; $('xf').textContent = FMT[S.fmt][0]; $('xp').textContent = saida === 2 ? 'livre' : X + ' × ' + Y; $('xqual').textContent = 'Largura de ' + nomeDe(sel);
  $('saidas').replaceChildren(...SAI.map(([n, t], i) => { const b = document.createElement('button'), q = document.createElement('small'); b.className = 'o'; q.textContent = t; b.append(n, q); b.setAttribute('aria-pressed', saida === i); b.disabled = exportando || !i && !D; b.onclick = () => { saida = i; poeSai(); $('saidas').children[i].focus({ preventScroll: true }); }; return b; }));
  $('xnota').textContent = !D ? 'Para sair em vídeo, grave um gesto ou escolha uma animação em pelo menos uma camada.' : ''; $('baixa').textContent = rot || SAI[saida][2]; $('baixa').disabled = exportando; $('volta').disabled = exportando;
}
function medePrevia() { const q = $('cx'), z = R.w / R.h, w = Math.min(q.clientWidth, q.clientHeight * z), k = Math.min(2, devicePixelRatio || 1), X = Math.max(2, Math.round(w * k)), Y = Math.max(2, Math.round(w / z * k)); if (px.width !== X || px.height !== Y) { px.width = X; px.height = Y; px.style.width = w + 'px'; px.style.height = w / z + 'px'; } }
function previa() { medePrevia(); compor(pctx, px.width, molas); }
$('exporta').onclick = () => { if (gravando) parar(); abreSai(true); }; $('volta').onclick = () => abreSai(false); $('baixa').onclick = () => [filmar, sairPng, sairSvg][saida]();
const par = v => Math.round(v / 2) * 2, arq = () => 'braca-' + (palavras().slice(0, 4).join('-').toLowerCase().normalize('NFD').replace(/[^a-z0-9-]/g, '') || 'poster');
const tam = (lado = 1080) => { const z = R.w / R.h; return z > 1 ? [par(lado * Math.min(z, 16 / 9 + .6)), par(lado * Math.min(z, 16 / 9 + .6) / z)] : [par(lado), par(lado / z)]; };
// SVG vai como texto, o resto já vem em Blob
async function guardar(filename, data) { const b = data instanceof Blob ? data : new Blob([data], { type: 'image/svg+xml' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); aviso('Salvo nos seus downloads.', 2500); }
function compor(c, X, molas2) { const k = X / R.w; fundo(c, R.w, R.h, k, 0, 0, molas2); pintaCena(c, cena(R.w, R.h, PAD, molas2, PenaTela), k, 0, 0); }
async function sairPng() { const [X, Y] = S.fmt === 5 ? [2480, 3508] : tam(2160), c = document.createElement('canvas'); c.width = X; c.height = Y; compor(c.getContext('2d', { alpha: false }), X, molas); const b = await new Promise(r => c.toBlob(r, 'image/png')); b ? guardar(arq() + '.png', b) : aviso('A imagem não saiu. Tente um formato menor.', 5000); }
function svg() {
  const n = v => +v.toFixed(5), X = R.w, Y = R.h; let f = `<rect width="${n(X)}" height="${n(Y)}" fill="${pal()[0]}"/>${veu(molas) ? `<rect width="${n(X)}" height="${n(Y)}" fill="${veu(molas)}"/>` : ''}`;
  if (S.fun !== 'cor') { const c = document.createElement('canvas'), k = Math.min(3, 1600 / X); c.width = X * k; c.height = Y * k; fundo(c.getContext('2d', { alpha: false }), X, Y, k, 0, 0, molas); f = `<image width="${n(X)}" height="${n(Y)}" href="${c.toDataURL('image/jpeg', .9)}"/>`; }
  let id = 0, defs = ''; const ret = (Xr, h) => { defs += `<clipPath id="r${++id}"><rect width="${n(Xr)}" height="${n(h)}"/></clipPath>`; return `url(#r${id})`; }, traco = (o, cor) => `<path${cor ? ` fill="${o.cor}"` : ''}${o.par ? ` ${cor ? 'fill' : 'clip'}-rule="evenodd"` : ''}${cor && o.mi ? ' style="mix-blend-mode:' + MISTURA[o.mi] + '"' : ''} transform="matrix(${o.m.map(n).join(' ')})" d="${o.d}"/>`;
  const faixas = {}, um = o => { let s; if (o.foto) { defs += `<clipPath id="i${++id}">${traco(o)}</clipPath>`; s = `<g clip-path="url(#i${id})"${o.mi ? ` style="mix-blend-mode:${MISTURA[o.mi]}"` : ''}><image transform="matrix(${o.m2.map(n).join(' ')})" x="${n(o.box[0])}" y="${n(o.box[1])}" width="${n(o.box[2])}" height="${n(o.box[3])}" preserveAspectRatio="none" href="${o.foto.toDataURL(o.foto.tipo, .88)}"/></g>`; } else if (o.inv) { defs += `<clipPath id="i${++id}">${o.inv.map(q => traco(q)).join('')}</clipPath>`; s = `<g clip-path="url(#i${id})"><rect width="${n(X)}" height="${n(Y)}" fill="${o.cor}"/>${o.dentro.map(um).join('')}</g>`; } else s = traco(o, 1); return o.corta ? `<g clip-path="${faixas[o.corta] ||= ret(o.X, o.corta)}">${s}</g>` : s; };
  const corpo = cena(X, Y, PAD, molas, PenaSvg).map(um).join(''); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(X)} ${n(Y)}"><defs>${defs}</defs>${f}${corpo}</svg>`;
}
function sairSvg() { guardar(arq() + '.svg', svg()); }
async function filmar() {
  const D = ciclo(); if (!D) return; const T = D * Math.max(1, Math.ceil(4500 / D)), [X, Y] = tam(1080), c = document.createElement('canvas'); c.width = X; c.height = Y; const x = c.getContext('2d', { alpha: false });
  const tipo = ['video/mp4;codecs=avc1.640028', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find(m => window.MediaRecorder?.isTypeSupported(m)); if (!tipo || !c.captureStream) return aviso('Este navegador não grava vídeo. Tente no Chrome ou no Safari.', 6000);
  exportando = true; poeSai('Gravando, 0%'); medePrevia();
  try {
    const dono = donoFilme(), z0 = dono ? (dono.take.f || 0) / vezes(dono, D) : 0, em = t => resto(z0 + t / D), ms = new Molas(); for (let t = -Math.max(2 * D, 2500); t < 0; t += 16) ms.passo(.016, em(t), D, true); if (dono) { filme.u = 0; filme.currentTime = 0; await filme.play().catch(() => {}); }
    ms.passo(0, em(0), D, true); compor(x, X, ms); const rec = new MediaRecorder(c.captureStream(60), { mimeType: tipo, videoBitsPerSecond: 14e6 }), partes = []; rec.ondataavailable = e => e.data.size && partes.push(e.data); const fim = new Promise((ok, no) => { rec.onstop = ok; rec.onerror = no; }); rec.start(); const i = performance.now(); let a = 0;
    await new Promise(ok => { const q = () => { const t = performance.now() - i; if (t >= T) return ok(); rodaFilme(em(t), D); ms.passo((t - a) / 1000, em(t), D, true); a = t; compor(x, X, ms); pctx.setTransform(1, 0, 0, 1, 0, 0); pctx.drawImage(c, 0, 0, px.width, px.height); $('baixa').textContent = 'Gravando, ' + Math.round(t / T * 100) + '%'; requestAnimationFrame(q); }; q(); });
    rec.stop(); await fim; exportando = false; await guardar(arq() + (tipo.includes('mp4') ? '.mp4' : '.webm'), new Blob(partes, { type: tipo }));
  } catch (e) { console.error(e); aviso('O vídeo não saiu. Tente de novo.', 5000); }
  exportando = false; ant = 0; if (!$('sai').hidden) poeSai();
}

// quando há mais ajuste embaixo, o fim do painel se apaga em vez de cortar a linha no meio
const temMais = () => { const m = $('miolo'); m.classList.toggle('mais', m.scrollHeight - m.scrollTop - m.clientHeight > 4); };
$('miolo').addEventListener('scroll', temMais, { passive: true }); { const o = new ResizeObserver(temMais); o.observe($('miolo')); document.querySelectorAll('[data-aba]').forEach(d => o.observe(d)); }

// ---------- começo ----------
$('cod').innerHTML = Perfil.botao('cod'); { const a = Perfil.aviso; if (a) setTimeout(() => aviso(a, 6000), 600); }
umaMao(false); monta(); camUi(); requestAnimationFrame(quadro); abreFontes(); voltaFotos();
usarFonte(S.ft).then(() => { tudo(); let q = ['0']; try { q = (sessionStorage.getItem('braca-cam') || '0').split('|'); } catch {} if (+q[0] && Date.now() - q[0] < 40000) { if (+q[1]) ativa(+q[1]); return ligarCam(true); } if (S.t.mov === 'vivo') { if (calmo) { alvo.L = [.25, .66]; alvo.R = [.75, .34]; } else if (!guardado) toca(['diagonal', 'neutro', ...SEQ.slice(0, 8)], SEQ.slice(0, 8)); } });
if (location.hostname === 'localhost') window.__b = { S, V, alvo, Mao, svg, filmar, aoVer, molas, sorteia, adiciona, por, geo, movePor, ativa, cam, ciclo, I, novaCamada, entra, linhasDe: () => linhas, vid: video, get FI() { return FI; }, get R() { return R; }, get sel() { return sel; } };
}
