// Motor: acha mãos e rosto na imagem, transforma um vídeo em modelo e compara a mão ao vivo com ele.
// Tudo é medido em "rostos": a posição da mão é relativa ao rosto, então a distância da câmera não importa.
const Motor = (() => {
  const OSSOS = [[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[0,17]];
  const TOL_LUGAR = .6, TOL_FORMA = .4, PARADO = 700;
  let hands, face, pronto, ultMaos = [], rosto = null, quadro = 0, fila = Promise.resolve();
  const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(Error('Não consegui carregar ' + src)); document.head.append(s); });
  // o servidor só entrega tipos conhecidos, então modelos e dados vão com final .wasm
  const url = f => 'm/' + f + (/\.(tflite|binarypb|data)$/.test(f) ? '.wasm' : '');
  function carregar() {
    return pronto ||= (async () => {
      await script('m/hands.js'); await script('m/face_detection.js');
      const leve = matchMedia('(pointer:coarse)').matches;
      hands = new Hands({ locateFile: url });
      hands.setOptions({ maxNumHands: 2, modelComplexity: leve ? 0 : 1, minDetectionConfidence: .5, minTrackingConfidence: .5 });
      hands.onResults(r => { ultMaos = (r.multiHandLandmarks || []).map((p, i) => ({ p: p.map(q => [q.x, q.y]), lado: r.multiHandedness?.[i]?.label === 'Left' ? 'E' : 'D' })); });
      face = new FaceDetection({ locateFile: url });
      face.setOptions({ model: 'short', minDetectionConfidence: .5 });
      face.onResults(r => { const b = r.detections?.[0]?.boundingBox; if (b) { const n = { x: b.xCenter, y: b.yCenter, h: b.height }; rosto = rosto ? { x: rosto.x * .6 + n.x * .4, y: rosto.y * .6 + n.y * .4, h: rosto.h * .6 + n.h * .4 } : n; } });
      const c = document.createElement('canvas'); c.width = c.height = 64; c.getContext('2d').fillRect(0, 0, 64, 64);
      await hands.send({ image: c }); await face.send({ image: c });
    })().catch(e => { pronto = null; throw e; });
  }
  const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  // Um quadro vira { D:{p,s,k}, E:{...} }: p = lugar, s = forma, k = tamanho da mão
  function medir(maos, f, asp) {
    const out = {};
    maos.forEach(m => {
      const q = m.p.map(([x, y]) => [x * asp, y]), palma = Math.max(d(q[0], q[9]), d(q[5], q[17]) * 1.5, .001);
      const c = [(q[0][0] + q[5][0] + q[17][0]) / 3, (q[0][1] + q[5][1] + q[17][1]) / 3];
      const h = { p: [(c[0] - f.x * asp) / f.h, (c[1] - f.y) / f.h], s: q.map(a => [(a[0] - c[0]) / palma, (a[1] - c[1]) / palma]), k: palma / f.h };
      let l = m.lado; if (out[l]) l = l === 'D' ? 'E' : 'D'; out[l] = h;
    });
    return out;
  }
  function ver(el, zerar) {
    const roda = async () => {
      if (zerar) { hands.reset?.(); rosto = null; quadro = 0; }
      const W = el.videoWidth || el.width, Hh = el.videoHeight || el.height;
      if (!W) return null;
      if (quadro++ % 5 === 0) await face.send({ image: el });
      await hands.send({ image: el });
      const f = rosto || { x: .5, y: .3, h: .22 };
      return { maos: ultMaos, rosto: { ...f }, temRosto: !!rosto, asp: W / Hh, m: medir(ultMaos, f, W / Hh) };
    };
    return fila = fila.then(roda, roda);
  }
  const difForma = (a, b) => a.reduce((s, p, i) => s + d(p, b[i]), 0) / 21;
  const media = v => v.reduce((a, b) => a + b, 0) / v.length;
  // quadros: [{t, m, tela:{D:[x,y],E:[x,y]}}]
  function criarModelo(quadros) {
    const lados = ['D', 'E'].filter(l => quadros.filter(q => q.m[l]).length >= Math.max(3, quadros.length * .5));
    if (!lados.length) { const n = l => quadros.filter(q => q.m[l]).length, l = n('D') >= n('E') ? 'D' : 'E'; if (n(l) < 3) return null; lados.push(l); }
    const qs = quadros.filter(q => lados.every(l => q.m[l]));
    if (qs.length < 3) return null;
    // tira o tremor: média de três quadros
    const liso = qs.map((q, i) => { const v = qs.slice(Math.max(0, i - 1), i + 2), m = {}; lados.forEach(l => m[l] = { p: [0, 1].map(e => media(v.map(x => x.m[l].p[e]))), s: q.m[l].s.map((_, j) => [0, 1].map(e => media(v.map(x => x.m[l].s[j][e])))), k: media(v.map(x => x.m[l].k)) }); return m; });
    const ac = [0]; const andou = { D: 0, E: 0 };
    for (let i = 1; i < liso.length; i++) { let s = 0; lados.forEach(l => { const a = d(liso[i][l].p, liso[i - 1][l].p); andou[l] += a; s = Math.max(s, a + .7 * difForma(liso[i][l].s, liso[i - 1][l].s)); }); ac.push(ac[i - 1] + s); }
    const tot = ac.at(-1), vai = Math.max(...lados.map(l => { const xs = liso.map(m => m[l].p[0]), ys = liso.map(m => m[l].p[1]); return Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)); }));
    const parado = vai < .35 && difForma(liso[0][lados[0]].s, liso.at(-1)[lados[0]].s) < .3;
    const n = parado ? 1 : Math.min(9, Math.max(3, Math.round(tot / .55) + 1)), pontos = [];
    for (let i = 0; i < n; i++) { const alvo = parado ? tot / 2 : tot * i / (n - 1); let j = ac.findIndex(a => a >= alvo - 1e-9); pontos.push(liso[j < 0 ? liso.length - 1 : j]); }
    const r3 = v => Math.round(v * 1000) / 1000, arr = m => Object.fromEntries(lados.map(l => [l, { p: m[l].p.map(r3), s: m[l].s.map(a => a.map(r3)), k: r3(m[l].k) }]));
    const g = andou.D >= andou.E && lados.includes('D') || lados.length === 1 && lados[0] === 'D' ? 'D' : 'E', passo = Math.max(1, Math.floor(qs.length / 40));
    const cam = qs.filter((_, i) => i % passo === 0 || i === qs.length - 1);
    return { v: 1, lados, guia: g, parado, pontos: pontos.map(arr), linha: cam.map(q => q.m[g].p.map(r3)), tela: cam.map(q => (q.tela?.[g] || [0, 0]).map(r3)) };
  }
  function espelhar(mo) {
    const t = { D: 'E', E: 'D' }, fl = a => [-a[0], a[1]];
    return { ...mo, lados: mo.lados.map(l => t[l]), guia: t[mo.guia], linha: mo.linha.map(fl), pontos: mo.pontos.map(m => Object.fromEntries(Object.entries(m).map(([l, h]) => [t[l], { ...h, p: fl(h.p), s: h.s.map(fl) }]))) };
  }
  const DEDOS = [['o polegar', 1, 4], ['o indicador', 5, 8], ['o dedo médio', 9, 12], ['o anelar', 13, 16], ['o mindinho', 17, 20]];
  const abre = (s, [, a, b]) => d(s[b], s[0]) / Math.max(.05, d(s[a], s[0]));
  function dica(h, alvo, livre, lug = TOL_LUGAR) {
    const x = h.p[0] - alvo.p[0], y = h.p[1] - alvo.p[1];
    if (Math.hypot(x, y) > lug) return Math.abs(y) >= Math.abs(x) ? (y > 0 ? 'Mais alto' : 'Mais baixo') : (x > 0 ? 'Mais à direita' : 'Mais à esquerda');
    if (livre) return '';
    const dif = DEDOS.map(f => [f[0], abre(alvo.s, f) - abre(h.s, f)]), ab = dif.slice(1).filter(v => v[1] > .35), fe = dif.slice(1).filter(v => v[1] < -.35);
    if (ab.length >= 3) return 'Abra a mão'; if (fe.length >= 3) return 'Feche a mão';
    const p = dif.sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))[0];
    if (Math.abs(p[1]) > .35) return (p[1] > 0 ? 'Estique ' : 'Dobre ') + p[0];
    return 'Gire a mão';
  }
  // sinais que balançam no lugar: mede um valor por quadro e conta as idas e voltas, em qualquer velocidade
  const VALOR = {
    dedo: hs => hs[0].s[8][0] - hs[0].s[5][0],
    pinca: hs => media(hs.map(h => d(h.s[4], h.s[12]))),
    indicador: hs => d(hs[0].s[8], hs[0].s[0]),
    medio: hs => media(hs.map(h => d(h.s[12], h.s[0])))
  };
  // Seguidor: os pontos do modelo precisam ser tocados na ordem, em qualquer velocidade
  function seguidor(mo, { livre = false } = {}) {
    let i = 0, desde = 0, ult = 0; const mv = mo.mov; let ida = 0, dir = 0, alto = 0, baixo = 0;
    // o detector troca direita e esquerda com frequência: cada mão pedida fica com a mão vista que mais se parece com ela
    const erro = (h, a) => d(h.p, a.p) + (livre || !a.s.length ? 0 : difForma(h.s, a.s));
    const acha = (m, pt) => { const ls = Object.keys(pt), hs = Object.values(m); if (ls.length === 1) return hs.length ? { [ls[0]]: hs.reduce((a, b) => erro(b, pt[ls[0]]) < erro(a, pt[ls[0]]) ? b : a) } : {}; if (hs.length < 2) return m; const [a, b] = ls, r = erro(hs[0], pt[a]) + erro(hs[1], pt[b]) <= erro(hs[1], pt[a]) + erro(hs[0], pt[b]); return { [a]: hs[r ? 0 : 1], [b]: hs[r ? 1 : 0] }; };
    const bate = (v, pt, folga = 0) => { const m = acha(v, pt); return Object.keys(pt).every(l => { const h = m[l]; return h && d(h.p, pt[l].p) <= (mo.lug || TOL_LUGAR) && (livre || difForma(h.s, pt[l].s) <= (mo.tol || TOL_FORMA) + folga); }); };
    return {
      get i() { return i; }, n: mv ? mv.n + 1 : mo.pontos.length,
      passo(m, agora) {
        const maos = Object.keys(m).length;
        if (!maos) { desde = 0; if (i && agora - ult > 2500) i = 0; return { i, dica: 'Mostre a mão' }; }
        if (!livre && Object.keys(mo.pontos[Math.min(i, mo.pontos.length - 1)]).length > maos) return { i, dica: 'Use as duas mãos' };
        if (mv) {
          const pt = mo.pontos[0], dentro = bate(m, pt, i ? .2 : 0);
          if (dentro) {
            const v = VALOR[mv.t](Object.values(acha(m, pt)));
            if (!i) { i = 1; ida = dir = 0; alto = baixo = v; } ult = agora;
            alto = Math.max(alto, v); baixo = Math.min(baixo, v);
            if (dir <= 0 && v - baixo > mv.a) { ida++; dir = 1; alto = v; baixo = v; } else if (dir >= 0 && alto - v > mv.a) { ida++; dir = -1; alto = v; baixo = v; }
            i = 1 + Math.min(ida, mv.n); return ida >= mv.n ? { i, dica: 'Isso', fim: true } : { i, dica: mv.dica };
          }
          if (i && agora - ult < 900) return { i, dica: mv.dica }; i = 0;
        } else if (mo.parado) {
          if (bate(m, mo.pontos[0])) { desde ||= agora; const q = Math.min(1, (agora - desde) / PARADO); return { i: q >= 1 ? 1 : 0, parte: q, dica: 'Segure', fim: q >= 1 }; }
          desde = 0;
        } else {
          if (i && agora - ult > 4000) i = 0;
          // aceita pular um ponto, porque a câmera perde quadros em movimento rápido
          const pula = i > 0 && i + 1 < mo.pontos.length - 1 && !bate(m, mo.pontos[i]) && bate(m, mo.pontos[i + 1]);
          if (pula) i++;
          if (bate(m, mo.pontos[i])) { i++; ult = agora; if (i >= mo.pontos.length) return { i, dica: 'Isso', fim: true }; }
        }
        const pt = mo.pontos[Math.min(i, mo.pontos.length - 1)];
        let pior = '', dist = -1; const ac = acha(m, pt);
        Object.keys(pt).forEach(l => { const h = ac[l]; if (!h) { if (dist < 9) { pior = 'Troque de mão'; dist = 9; } return; } const e = d(h.p, pt[l].p) + (livre ? 0 : difForma(h.s, pt[l].s)); if (e > dist) { dist = e; pior = dica(h, pt[l], livre, mo.lug); } });
        return { i, dica: i && !mo.parado && (pior === '' || dist < TOL_LUGAR + .5) ? 'Siga a linha' : pior || 'Siga a linha' };
      }
    };
  }
  return { carregar, ver, medir, criarModelo, espelhar, seguidor, OSSOS, difForma };
})();
