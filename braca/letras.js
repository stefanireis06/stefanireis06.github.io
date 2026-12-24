// Letras: abre a fonte variável com o HarfBuzz e devolve o contorno de cada palavra em qualquer ponto dos eixos.
// Contorno próprio (em vez de CSS) porque assim a tela, o vídeo e o SVG saem iguais em todo navegador.
// Toda fonte responde aos mesmos três valores, de 0 a 1: w largura, p peso, i inclinação (de -1 a 1).
// Fonte sem eixo de largura abre o espaço entre as letras no lugar (esp).
const FONTES = [
  { id: 'roboto-flex', nome: 'Roboto Flex', ex: (w, p, i) => ({ wdth: 25 + 126 * w, wght: 100 + 900 * p, slnt: -10 * Math.max(0, i), opsz: 144 }), inc: 10, larg: [25, 151], peso: [100, 1000] },
  { id: 'archivo', nome: 'Archivo', ex: (w, p) => ({ wdth: 62 + 63 * w, wght: 100 + 800 * p }), larg: [62, 125], peso: [100, 900] },
  { id: 'mona-sans', nome: 'Mona Sans', ex: (w, p) => ({ wdth: 75 + 50 * w, wght: 200 + 700 * p }), larg: [75, 125], peso: [200, 900] },
  { id: 'roboto-serif', nome: 'Roboto Serif', ex: (w, p) => ({ wdth: 50 + 100 * w, wght: 100 + 800 * p, opsz: 144, GRAD: 0 }), larg: [50, 150], peso: [100, 900] },
  { id: 'playfair', nome: 'Playfair', ex: (w, p) => ({ wdth: 87.5 + 25 * w, wght: 300 + 600 * p, opsz: 300 }), larg: [88, 112], peso: [300, 900] },
  { id: 'fraunces', nome: 'Fraunces', ex: (w, p) => ({ wght: 100 + 800 * p, opsz: 144, SOFT: 0, WONK: 0 }), esp: 1, larg: [0, 100], peso: [100, 900] },
  { id: 'science-gothic', nome: 'Science Gothic', ex: (w, p, i) => ({ wdth: 50 + 150 * w, wght: 100 + 800 * p, slnt: -10 * Math.max(0, i), CTRS: 0 }), inc: 10, larg: [50, 200], peso: [100, 900] },
  { id: 'anybody', nome: 'Anybody', ex: (w, p) => ({ wdth: 50 + 100 * w, wght: 100 + 800 * p }), larg: [50, 150], peso: [100, 900] },
  { id: 'climate-crisis', nome: 'Climate Crisis', ex: (w, p) => ({ YEAR: 2050 - 71 * p }), esp: 1, larg: [0, 100], peso: [1979, 2050] }
];
const Letras = (() => {
  let hb; const abertas = {}, q = v => Math.round(v * 100) / 100, lim = v => Math.max(0, Math.min(1, v));
  const F = id => FONTES.find(f => f.id === id) || FONTES[0];
  async function abrir(id) {
    hb ||= hbjs(await createHarfBuzz({ locateFile: f => f }));
    if (abertas[id]) return abertas[id];
    const r = await fetch('f/' + id + '.ttf'); if (!r.ok) throw Error('fonte ' + r.status);
    const face = hb.createFace(hb.createBlob(await r.arrayBuffer()), 0), font = hb.createFont(face);
    return abertas[id] = { font, upem: face.upem, cache: new Map() };
  }
  // devolve { larg, y0, y1, gs: [{ d, p, x }] }, medidas em "em"; y para cima
  function palavra(id, txt, w, p, i, fino) {
    const a = abertas[id], f = F(id); const z = fino ? v => Math.round(v * 500) / 500 : q; w = z(lim(w)); p = z(lim(p)); i = f.inc ? z(Math.max(0, i)) : 0;
    const k = txt + '|' + (f.esp ? '' : w) + '|' + p + '|' + i; let r = a.cache.get(k);
    if (!r) {
      a.font.setVariations(f.ex(w, p, i)); const b = hb.createBuffer(); b.addText(txt); b.guessSegmentProperties(); hb.shape(a.font, b); const js = b.json(); b.destroy();
      let x = 0, y0 = 0, y1 = .1; const gs = [];
      js.forEach(g => {
        const d = a.font.glyphToPath(g.g), n = d.match(/-?\d+(\.\d+)?/g) || []; let gx0 = 1e9, gx1 = -1e9;
        for (let z = 0; z < n.length; z += 2) { const vx = +n[z] / a.upem, vy = +n[z + 1] / a.upem; if (vy < y0) y0 = vy; if (vy > y1) y1 = vy; if (vx < gx0) gx0 = vx; if (vx > gx1) gx1 = vx; }
        gs.push({ d, p: n.length ? new Path2D(d) : null, x: x + g.dx / a.upem, x0: gx0, x1: gx1 }); x += g.ax / a.upem;
      });
      r = { larg: x, y0, y1, gs, u: 1 / a.upem }; if (a.cache.size > 5000) a.cache.clear(); if (!fino) a.cache.set(k, r);
    }
    if (!f.esp) return r;
    const e = -.02 + .3 * w; return { ...r, larg: r.larg + e * (r.gs.length - 1), gs: r.gs.map((g, z) => ({ ...g, x: g.x + e * z })) };
  }
  return { abrir, palavra, F, tem: id => !!abertas[id] };
})();
