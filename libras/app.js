{
const $ = s => document.querySelector(s), app = $('#app');
// ---------- conteúdo: cada vizinho é uma conversa
// s: sinal -> a fala do vizinho em português, só para dar a situação (não é a ordem da frase em Libras)
const VIZ = [
  { id: 'lia', c: ['#1E3F8F', '#FFD27A'], nome: 'Lia', ap: 82, assunto: 'Quer saber seu nome', jan: [226, 487, 78, 38], f: { oi: 'Oi! Você é nova no prédio?', eu: 'Eu moro aqui no 82.', 'você': 'E você, veio de onde?', nome: 'Qual é o seu nome?', prazer: 'Prazer, viu?', conhecer: 'Já conhece o pessoal daqui?', amigo: 'Aqui todo mundo acaba virando amigo.' },
    fr: { 'oi, amigo!': ['oi', 'amigo'], 'prazer em conhecer você': ['prazer', 'conhecer', 'você'], 'eu conheço você': ['eu', 'conhecer', 'você'], 'eu e você somos amigos': ['eu', 'você', 'amigo'], 'que nome bonito': ['nome', 'bonita'], 'ele é amigo': ['ele', 'amigo'], 'ele não é amigo': ['ele', 'amigo', 'não'] } },
  { id: 'cida', c: ['#7A1C2B', '#FFB9A6'], nome: 'Cida', ap: 81, assunto: 'Tem fofoca quentinha', jan: [53, 489, 90, 34], f: { contar: 'Preciso te contar uma coisa.', segredo: 'É segredo, hein?', 'não': 'Não espalha!', ele: 'Sabe ele, do 54?', namorar: 'Está namorando.', brigar: 'E ontem já brigaram no elevador.', sempre: 'É sempre assim.', mentira: 'Ele disse que era mentira.', verdade: 'Só que eu vi. É verdade.', acreditar: 'Você acredita?' }, fx: { eu: 'Eu nem sou de fofoca, mas...' },
    // frases na ordem da Libras. As de DIC são trechos do exemplo de MENTIR no dicionário do INES; as outras seguem o padrão dos exemplos dele
    fr: { 'eu conto um segredo': ['eu', 'contar', 'segredo'], 'o segredo eu não conto': ['segredo', 'contar', 'não'], 'ele está namorando': ['ele', 'namorar'], 'ele sempre briga': ['ele', 'brigar', 'sempre'], 'ele sempre mente': ['ele', 'mentira', 'sempre'], 'eu não minto': ['eu', 'mentira', 'não'], 'eu conto a verdade': ['eu', 'contar', 'verdade'], 'é verdade, ele namora': ['verdade', 'ele', 'namorar'], 'eu não acredito': ['eu', 'acreditar', 'não'], 'não acredito nele': ['eu', 'acreditar', 'não', 'ele', 'mentira', 'sempre'] },
    or: ['eu', 'contar', 'segredo', 'eu conto um segredo', 'não', 'o segredo eu não conto', 'ele', 'namorar', 'ele está namorando', 'brigar', 'sempre', 'ele sempre briga', 'mentira', 'ele sempre mente', 'eu não minto', 'verdade', 'eu conto a verdade', 'é verdade, ele namora', 'acreditar', 'eu não acredito', 'não acredito nele'] },
  { id: 'dora', c: ['#1B5747', '#F4E7A8'], nome: 'Dora', ap: 71, assunto: 'Chegou de viagem', jan: [148, 546, 74, 30], f: { casa: 'Enfim em casa!', gato: 'O gato nem olhou na minha cara.', cidade: 'Que cidade linda, você precisa ir.', trabalho: 'E amanhã já tem trabalho.', hoje: 'Hoje eu só quero deitar.', saudade: 'Mas já estou com saudade de lá.' },
    fr: { 'que cidade bonita': ['cidade', 'bonita'], 'estou com saudade de casa': ['eu', 'saudade', 'casa'], 'estou com saudade do gato': ['eu', 'saudade', 'gato'], 'o gato espera em casa': ['casa', 'gato', 'esperar'], 'hoje eu trabalho': ['hoje', 'eu', 'trabalho'], 'hoje eu não trabalho': ['hoje', 'eu', 'trabalho', 'não'] } },
  { id: 'jo', c: ['#6E2148', '#FFBCD3'], nome: 'Jô', ap: 73, assunto: 'Está a fim de alguém', jan: [310, 546, 92, 34], f: { gostar: 'Acho que estou gostando de alguém.', bonita: 'Ela é tão bonita.', solteira: 'Será que é solteira?', 'abraço': 'Ganhei um abraço na portaria.', beijo: 'Quase rolou um beijo.', 'ciúme': 'Aí a ex apareceu. Que ciúme!' },
    fr: { 'eu gosto dela': ['eu', 'gostar', 'ele'], 'ela é bonita': ['ele', 'bonita'], 'ela é solteira': ['ele', 'solteira'], 'eu quero um abraço': ['eu', 'querer', 'abraço'], 'eu quero um beijo': ['eu', 'querer', 'beijo'], 'ela tem ciúme': ['ele', 'ciúme'] } },
  { id: 'nilo', c: ['#59351A', '#FFDDB0'], nome: 'Nilo', ap: 62, assunto: 'Está passando café', jan: [154, 600, 67, 31], f: { 'café': 'Acabei de passar um café.', querer: 'Você quer?', 'açúcar': 'Com açúcar ou sem?', 'pão': 'Tem pão quentinho também.', 'água': 'Aceita uma água antes?', obrigada: 'Você diz: obrigada!' },
    fr: { 'eu quero café': ['eu', 'querer', 'café'], 'você quer café?': ['você', 'querer', 'café'], 'eu quero água': ['eu', 'querer', 'água'], 'eu quero pão e café': ['eu', 'querer', 'pão', 'café'], 'açúcar não, obrigada': ['açúcar', 'não', 'obrigada'], 'eu gosto de café': ['eu', 'gostar', 'café'] } },
  { id: 'teca', c: ['#85480B', '#FFE88F'], nome: 'Teca', ap: 61, assunto: 'Está dando uma festa', jan: [52, 600, 92, 37], f: { festa: 'A festa é aqui, pode entrar!', 'música': 'Aumenta essa música!', 'dançar': 'Vem dançar, larga esse celular.', beber: 'O que você vai beber?', 'parabéns': 'Já cantaram parabéns?', feliz: 'Estou tão feliz que você veio.' },
    fr: { 'hoje tem festa': ['hoje', 'festa'], 'eu gosto de música': ['eu', 'gostar', 'música'], 'você quer dançar?': ['você', 'querer', 'dançar'], 'eu não bebo': ['eu', 'beber', 'não'], 'parabéns, amigo!': ['parabéns', 'amigo'], 'eu estou feliz': ['eu', 'feliz'] } },
  { id: 'rui', c: ['#7C2D14', '#FFEBDC'], nome: 'Rui', ap: 53, assunto: 'Te chamou para jantar', jan: [228, 655, 75, 32], f: { restaurante: 'Conhece aquele restaurante da esquina?', 'almoço': 'Chegou na hora do almoço.', comer: 'O que você vai comer?', gostoso: 'Nossa, que gostoso.', 'garçom': 'Chama o garçom, por favor.', conta: 'A conta é minha, nem discute.' },
    fr: { 'o restaurante é perto': ['restaurante', 'perto'], 'você quer comer?': ['você', 'querer', 'comer'], 'eu quero comer': ['eu', 'querer', 'comer'], 'o almoço está gostoso': ['almoço', 'gostoso'], 'eu espero o garçom': ['eu', 'esperar', 'garçom'], 'garçom, a conta': ['garçom', 'conta'] } },
  { id: 'bento', c: ['#14506B', '#ABE6F5'], nome: 'Bento', ap: 54, assunto: 'Se perdeu no caminho', jan: [308, 654, 84, 36], f: { onde: 'Onde você está?', 'metrô': 'Desci na estação errada do metrô.', 'táxi': 'Agora estou esperando um táxi.', longe: 'É muito longe daqui?', perto: 'Ah, então está perto!', esperar: 'Me espera, já estou chegando.' },
    fr: { 'onde você está?': ['você', 'onde'], 'onde é o metrô?': ['metrô', 'onde'], 'o metrô é longe': ['metrô', 'longe'], 'a casa é perto': ['casa', 'perto'], 'eu espero o táxi': ['eu', 'esperar', 'táxi'], 'eu espero você': ['eu', 'esperar', 'você'] } }
].map(v => { const s = Object.keys(v.f); const o = [];
  // ordem da lição: assim que as palavras de uma frase estão prontas, vem a frase
  Object.entries(v.fr || {}).forEach(([k, ps]) => { ps.forEach(p => o.includes(p) || o.push(p)); o.push(k); }); s.forEach(p => o.includes(p) || o.push(p));
  return { or: o, fr: {}, fx: {}, ...v, s, gr: [...s, ...Object.keys(v.fr || {})] }; });
const PT = { 'é verdade, ele namora': 'É verdade, ele está namorando.', 'não acredito nele': 'Eu não acredito nele, ele sempre mente.' }, DIC = ['ele sempre mente', 'eu não acredito', 'não acredito nele', 'prazer em conhecer você', 'eu espero você'], emPT = id => PT[id] || id[0].toUpperCase() + id.slice(1) + (/[?!]$/.test(id) ? '' : '.'), GLOSA = { mentira: 'mentir', trabalho: 'trabalhar', bonita: 'bonito', solteira: 'solteiro', obrigada: 'obrigado' }, fila = t => t.frase.map(id => id === 'ele' && /\bela\b|dela/.test(t.id) ? 'ela' : GLOSA[id] || id);
// o que a mãozinha sozinha não deixa claro
const TOQUE = { 'ciúme': 'A mão de baixo segura o cotovelo do outro braço.', 'parabéns': 'As duas mãos se apertam.', segredo: 'Uma mão toca o pulso da outra.', 'abraço': 'Os braços se cruzam no peito.', esperar: 'O braço se apoia na outra mão.' };
// expressão do rosto: o app lembra, mas não dá nota
const rosto = t => /\?$/.test(t.id) ? /onde/.test(t.id) ? 'No rosto: franza a testa, é pergunta.' : 'No rosto: levante as sobrancelhas, é pergunta.' : t.id === 'não' || t.frase?.includes('não') ? 'No rosto: balance a cabeça em não.' : '';
const soLetras = t => String(t || '').normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 12), DIAS = [1, 3, 7, 16, 35], DIA = 864e5;
const CORES = [['#FFC873', '#C8691F', '#6A2A0E'], ['#8CC3FF', '#2D60B8', '#10285F'], ['#FF7A6B', '#A82430', '#4A0D16'], ['#FFEBA8', '#A98838', '#4F3A12'], ['#C7DE85', '#3C7550', '#12372B'], ['#FFC0BE', '#B85C74', '#5A2036']];
const slug = id => id.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
const TODOS = [...VIZ.flatMap(v => v.s), ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(id => ({ id, letra: id.length === 1 && id !== 'e' && id === id.toUpperCase() })).concat(VIZ.flatMap(v => Object.entries(v.fr).map(([id, frase]) => ({ id, frase, letra: false }))));
const porSlug = Object.fromEntries(TODOS.map(t => [(t.letra ? 'letra-' : '') + slug(t.id), t]));
// cada vizinho tem a sua cor: [fundo, mão]. Numa frase, a cor da mão diz de quem veio a palavra
const tom = id => doViz(id)?.c || ['#17233C', '#FBF6EE'];
const chave = id => Object.keys(porSlug).find(k => porSlug[k].id === id);
const doViz = id => VIZ.find(v => v.gr.includes(id));
const cor = id => { const i = TODOS.findIndex(t => t.id === id), c = CORES[(i * 7 + (i / 3 | 0)) % 6]; return `--c1:${c[0]};--c2:${c[1]};--c3:${c[2]}`; };

// ---------- memória: fica no perfil (../perfil/perfil.js)
const S = { mod: {}, luz: {}, video: {}, viz: 'cida', canhota: false };
let idb;
// só o que é da pessoa: os modelos prontos vêm de sinais.js
const ls = { ler() { const d = Perfil.ler() || {}; for (const k of ['mod', 'luz', 'papo']) if (d[k] && typeof d[k] === 'object') S[k] = d[k]; for (const k of ['canhota', 'legenda', 'c1']) if (k in d) S[k] = !!d[k] || undefined; if (d.legenda === false) S.legenda = false; if (VIZ.some(v => v.id === d.viz)) S.viz = d.viz; S.nome = soLetras(d.nome);
    for (const k in S.luz) if (!porSlug[k] || !(S.luz[k]?.t > 0) || !(S.luz[k]?.n > 0)) delete S.luz[k]; for (const k in S.papo) if (!(S.papo[k] >= 0)) delete S.papo[k]; },
  por() { Perfil.por({ mod: Object.fromEntries(Object.entries(S.mod).filter(([, m]) => !m.pronto)), luz: S.luz, viz: S.viz, c1: 1, canhota: S.canhota, legenda: S.legenda, papo: S.papo, nome: S.nome }); } };
S.asset = {}; S.papo = {};
const abreIdb = () => idb ||= new Promise((ok, no) => { const r = indexedDB.open('libras', 1); r.onupgradeneeded = () => r.result.createObjectStore('v'); r.onsuccess = () => ok(r.result); r.onerror = no; });
const guarda = async (k, b) => { try { const d = await abreIdb(); d.transaction('v', 'readwrite').objectStore('v').put(b, k); } catch {} };
const pega = async k => { try { const d = await abreIdb(); return await new Promise(ok => { const r = d.transaction('v').objectStore('v').get(k); r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); }); } catch { return null; } };
const manda = (col, k, v) => { ls.por(); };
const temMod = id => { const t = porSlug[chave(id)]; return t.frase ? t.frase.every(temMod) : S.mod[chave(id)]; }, luz = id => S.luz[chave(id)];
const fraca = id => { const l = luz(id); return l && Date.now() - l.t > DIAS[Math.min(l.n, 5) - 1] * DIA; };
const acende = id => { const k = chave(id), l = S.luz[k]; S.luz[k] = { t: Date.now(), n: !l ? 1 : fraca(id) ? l.n + 1 : l.n }; manda('luzes', k, S.luz[k]); };
const vai = h => { location.hash === '#' + h ? desenha() : location.hash = h; };

// ---------- peças
const G = t => `--n:${Math.max(5, ...String(EN.t(String(t))).split(' ').map(p => p.length))}`, LARGO = matchMedia('(min-width:900px) and (min-height:600px) and (min-aspect-ratio:1/1), (min-width:640px) and (max-height:599px) and (min-aspect-ratio:3/2)');
const X = h => `<button class="x vidro" aria-label="Sair" data-vai="${h}"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14"/></svg></button>`;
const NAV = on => (on === 'predio' || LARGO.matches ? Perfil.botao('cod') : '') + `<nav class="vidro" aria-label="Partes do app">${[['predio', 'Prédio'], ['sinais', 'Sinais'], ['alfabeto', 'Alfabeto']].map(([h, t]) => `<a href="#${h}" ${h === on ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
const sombra = (c, h) => `<div class="sombra" style="height:${h};background:linear-gradient(${c}00,${c}E6 45%,${c} 78%)"></div>`;
let nG = 0;
function traco(pts, { w = 3, r = 4.5, cls = '', cxa = [100, 62], c = '#fff' } = {}) {
  if (!pts?.length) return '';
  const xs = pts.map(p => +p[0]), ys = pts.map(p => +p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), lx = Math.max(...xs) - x0, ly = Math.max(...ys) - y0;
  const e = Math.min((cxa[0] - 12) / Math.max(lx, .3), (cxa[1] - 12) / Math.max(ly, .3)), f = p => [((+p[0] - x0 - lx / 2) * e + cxa[0] / 2).toFixed(1), ((+p[1] - y0 - ly / 2) * e + cxa[1] / 2).toFixed(1)];
  const q = pts.map(f); while (q.length > 3 && Math.hypot(q.at(-2)[0] - q.at(-1)[0], q.at(-2)[1] - q.at(-1)[1]) < cxa[0] * .09) q.splice(-2, 1);
  const curva = q.map((p, i) => { if (!i) return `M${p}`; const N = j => q[Math.max(0, Math.min(q.length - 1, j))].map(Number), A = N(i - 2), B = N(i - 1), C = N(i), D = N(i + 1); return `C${[0, 1].map(j => (B[j] + (C[j] - A[j]) / 6).toFixed(1))} ${[0, 1].map(j => (C[j] - (D[j] - B[j]) / 6).toFixed(1))} ${p}`; }).join(''), a = q[0], b = q.at(-1), id = 'g' + ++nG, perto = Math.hypot(a[0] - b[0], a[1] - b[1]) < 6;
  return `<svg viewBox="0 0 ${cxa}" aria-hidden="true"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${perto ? a[0] - 20 : a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"><stop stop-color="${c}" stop-opacity=".25"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><path class="${cls}" pathLength="1" d="${curva}" fill="none" stroke="url(#${id})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${b[0]}" cy="${b[1]}" r="${r}" fill="${c}"/></svg>`;
}
const linha = k => S.mod[k]?.pronto ? PRONTO[k].traco.map(p => [-p[0], p[1]]) : S.mod[k]?.linha;
const nomeJ = id => porSlug[chave(id)].frase ? emPT(id).replace(/\.$/, '') : id;
// a janela acesa mostra a linha do movimento; numa frase, uma linha para cada sinal
const linhas = (id, op) => { const t = porSlug[chave(id)]; return t.frase ? `<span class="fio" aria-hidden="true">${t.frase.map(p => traco(linha(chave(p)), { cxa: [60, 62], w: 4, r: 6 })).join('')}</span>` : traco(linha(chave(id)), op); };
const janela = id => { const on = luz(id), k = chave(id), t = porSlug[k]; return `<button class="ja ${on ? 'on' : ''} ${fraca(id) ? 'fraca' : ''} ${t.letra ? 'let' : ''} ${t.frase ? 'fr' : ''}" style="${cor(id)}" data-vai="sinal-${k}" aria-label="${nomeJ(id)}, ${on ? fraca(id) ? 'luz fraca, hora de rever' : t.letra ? 'acesa' : 'já aceso' : 'ainda apagado'}">${t.letra && PRONTO[k] ? `<canvas data-re="${k}" aria-hidden="true"></canvas>` : on ? linhas(id) : ''}<span>${nomeJ(id)}</span></button>`; };
// um pedaço da fachada só com as luzes, para as telas de fim
const mural = ids => `<div class="mural ${ids.length > 6 ? 'm5' : ids.length === 4 ? 'm2' : ids.length < 4 ? 'm1' : ids.length === 5 ? 'm1 dc' : ''}" aria-hidden="true">${ids.map(id => `<i class="ja on ${porSlug[chave(id)].frase ? 'fr' : ''}" style="${cor(id)}">${linhas(id, ids.length > 6 ? { cxa: [60, 100] } : { cxa: [90, 90] })}</i>`).join('')}</div>`;
// o desenho ocupa o espaço que sobra em cima do texto, sem encostar nele
const cabe = () => { const e = $('.palco canvas') || $('.mural') || $('.tela>.papo'), pe = $('.pe'); if (!e || !pe) return; e.style.height = LARGO.matches ? '' : Math.max(96, pe.offsetTop - e.offsetTop - 24) + 'px'; };
// divide as janelas em andares: sinais de três em três (sem deixar um sozinho), frases de duas em duas
const andares = v => { const o = [], s = [...v.s], f = Object.keys(v.fr); while (s.length) o.push(s.splice(0, s.length === 4 || s.length === 2 ? 2 : 3)); while (f.length) o.push(f.splice(0, 2)); return o; };
const proximo = v => v.or.find(id => !luz(id)) || v.or.find(fraca);
// o que rever: primeiro as luzes fracas, depois o que faz mais tempo
const paraRever = () => TODOS.filter(t => !t.letra && luz(t.id) && temMod(t.id)).sort((a, b) => !!fraca(b.id) - !!fraca(a.id) || luz(a.id).t - luz(b.id).t).slice(0, 5);

const FILMA = '<svg style="flex:none" width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><rect x="1" y="1.5" width="13" height="13" rx="3.5"/><path d="M14 6.6l6.6-3.4v9.6L14 9.4"/></svg>';
const SETA = d => `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d < 0 ? 'M11 3L5 9l6 6' : 'M7 3l6 6-6 6'}"/></svg>`;
const FALA = (v, t) => { const z = VIZ.find(q => q.id === S.viz); if (z?.fx[t.id]) v = z; return v ? `<p style="font-size:24px;line-height:32px;letter-spacing:-.02em"><span class="sec">${v.nome}:</span> ${v.fx[t.id] || v.f[t.id]}</p>` : ''; };
let sobeAntes = 0, rolou = 0, veio = '';
// ---------- telas
let limpa = () => {};
const T = {
  predio(mov) {
    const v = VIZ.find(z => z.id === S.viz) || VIZ[0], [x, y, w, h] = v.jan, n = v.s.filter(luz).length, hr = new Date().getHours(), q = 1.0555;
    const po = (a, o) => `calc(var(--u)*${(a * q + o).toFixed(1)})`;
    app.innerHTML = `<section class="tela predio"><div class="fundo"><img class="foto" src="img/predio.jpg" alt="Prédio ao anoitecer, com algumas janelas acesas" width="475" height="844">${VIZ.map(z => { const [a, b, c, d] = z.jan; return `<button class="jan" data-viz="${z.id}" aria-pressed="${z === v}" aria-label="${z.nome}, do ${z.ap}" style="left:${po(a, -42)};top:${po(b, -72)};width:${po(c, 0)};height:${po(d, 0)}"><svg viewBox="0 0 90 50" preserveAspectRatio="none" fill="none" stroke="#fff" stroke-width="1.5" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M1 11V1H12M78 1H89V11M89 39V49H78M12 49H1V39"/></svg></button>`; }).join('')}</div>${sombra('#10141E', '45%')}<div id="veu" style="position:absolute;inset:0 0 auto;height:240px;pointer-events:none;opacity:0;transition:opacity .45s;background:linear-gradient(rgba(8,12,22,.82),rgba(8,12,22,.66) 55%,rgba(8,12,22,0))"></div>
<h1 style="position:absolute;left:24px;top:32px;font-size:clamp(32px,calc(var(--u)*40),48px);line-height:1.2">${hr < 5 || hr > 17 ? 'Boa noite.' : hr < 12 ? 'Bom dia.' : 'Boa tarde.'}<br><span style="color:#BBD0EE">Tem gente em casa.</span></h1>
<div class="lista">${VIZ.map(z => `<button data-lista="${z.id}" aria-pressed="${z === v}">${z.nome}<small>${z.assunto}</small></button>`).join('')}</div><div class="cartao vidro"><div style="display:flex;justify-content:space-between;padding:0 8px"><div><h2 style="font-size:24px;line-height:32px;font-weight:400">${v.nome}, do ${v.ap}</h2><p style="font-size:16px;font-weight:400;color:#D5DEEC">${v.assunto}</p></div>${proximo(v) && !temMod(proximo(v)) ? '<p style="font-size:16px;line-height:32px;color:#B4C1D6">Ainda sem vídeos</p>' : `<p style="font-size:24px;line-height:32px;text-align:right">${n}<span style="color:#B4C1D6">/${v.s.length} sinais</span>${Object.keys(v.fr).length ? `<br><span style="font-size:16px;line-height:24px;font-weight:400;color:#D5DEEC">${Object.keys(v.fr).filter(luz).length}/${Object.keys(v.fr).length} frases</span>` : ''}</p>`}</div>
<div style="display:flex;gap:8px"><button class="x li" style="width:56px;height:56px" data-passo="-1" aria-label="Vizinho anterior">${SETA(-1)}</button><button class="bt am" data-vai="conversa-${v.id}">Conversar</button><button class="x li" style="width:56px;height:56px" data-passo="1" aria-label="Próximo vizinho">${SETA(1)}</button></div><div style="display:flex;gap:8px"><button class="bt li mi" data-vai="chamada-${v.id}">${FILMA}Videochamada</button>${Object.keys(S.luz).length ? '' : '<button class="bt li mi" data-vai="teste">Testar câmera</button>'}</div></div>${NAV('predio')}</section>`;
const troca = (id, foco) => { S.viz = id; ls.por(); T.predio(true); $(foco)?.focus({ preventScroll: true }); };
    app.querySelectorAll('[data-viz]').forEach(b => b.onclick = () => troca(b.dataset.viz, `[data-viz=${b.dataset.viz}]`));
    app.querySelectorAll('[data-lista]').forEach(b => b.onclick = () => troca(b.dataset.lista, `[data-lista=${b.dataset.lista}]`));
    app.querySelectorAll('[data-passo]').forEach(b => b.onclick = () => troca(VIZ[(VIZ.indexOf(v) + +b.dataset.passo + VIZ.length) % VIZ.length].id, `[data-passo="${b.dataset.passo}"]`));
    // sobe a foto quando a janela do vizinho ficaria escondida atrás do cartão
    const fu = $('.fundo'), jn = $(`[data-viz=${v.id}]`), ft = $('.foto'), sobe = LARGO.matches ? Math.max(0, Math.min(jn.offsetTop - innerHeight * .55, ft.offsetTop + ft.offsetHeight - innerHeight)) : Math.max(0, jn.offsetTop + jn.offsetHeight + 24 - $('.cartao').offsetTop);
    if (mov) { fu.style.transform = `translateY(${-sobeAntes}px)`; fu.offsetHeight; }
    fu.style.transition = 'transform .45s ease-out'; fu.style.transform = `translateY(${-sobe}px)`; sobeAntes = sobe; $('#veu').style.opacity = Math.min(1, sobe / 90);
  },
  sinais() {
    const ids = VIZ.flatMap(v => v.s), n = ids.filter(luz).length, f = TODOS.filter(t => !t.letra && fraca(t.id)).map(t => t.id), rv = paraRever();
    app.innerHTML = `<section class="tela fach"><div class="rola"><div class="ceu"><header class="cab"><h1 aria-label="${n} ${n === 1 ? 'sinal seu' : 'sinais seus'}">${n}</h1><p>${n === 1 ? 'sinal que já' : 'sinais que já'}<br><span class="sec">${n === 1 ? 'é seu' : 'são seus'}</span></p></header><div class="laje"></div><div class="pred">
${VIZ.map(v => `<div id="v-${v.id}"><h2 class="viz">${v.nome}, do ${v.ap}<span>${v.s.filter(luz).length}/${v.s.length} sinais</span><span>${Object.keys(v.fr).filter(luz).length}/${Object.keys(v.fr).length} frases</span></h2>${[0, 1].map(g => `<div class="par">${andares(v).filter(a => !!porSlug[chave(a[0])].frase === !!g).map(a => `<div class="and ${a.length < 3 ? 'dois' : ''} ${porSlug[chave(a[0])].frase ? 'fz' : ''}" style="grid-template-columns:repeat(${a.length},minmax(0,1fr))">${a.map(janela).join('')}</div>`).join('')}</div>`).join('')}</div>`).join('')}
</div></div></div>${sombra('#0C111C', '170px')}${rv.length ? `<button class="barra vidro" data-vai="revisar"><span>${f.length === 1 ? 'Uma luz está fraca' : f.length ? f.length + ' luzes estão fracas' : 'Treinar de memória'}</span><b>Revisar</b></button>` : `<button class="barra vidro" data-vai="conversa-${S.viz}"><span>${VIZ.find(v => v.id === S.viz).nome} está em casa</span><b>Conversar</b></button>`}${NAV('sinais')}</section>`;
    // volta para onde a pessoa estava; vindo de um sinal novo, para a janela que acabou de acender
    const r = $('.rola'), b = veio && $(`[data-vai="sinal-${veio}"]`); if (b) { r.scrollTop = 0; r.scrollTop = b.getBoundingClientRect().top - innerHeight * .4; b.classList.add('surge'); } else r.scrollTop = rolou; veio = ''; rolou = r.scrollTop; r.onscroll = () => rolou = r.scrollTop;
  },
  alfabeto() {
    const L = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], n = L.filter(luz).length;
    app.innerHTML = `<section class="tela fach"><div class="rola"><div class="ceu"><header class="cab"><h1>${n}</h1><p>${n === 1 ? 'letra acesa,' : 'letras acesas,'}<br><span class="sec">de 26</span></p></header><div class="laje"></div><div class="pred" style="padding-top:16px">${(LARGO.matches ? [0, 9, 18] : [0, 5, 10, 15, 20, 25]).map(i => `<div class="and abc" style="grid-template-columns:repeat(5,minmax(0,1fr))">${L.slice(i, i + (LARGO.matches ? 9 : 5)).map(janela).join('')}${i + (LARGO.matches ? 9 : 5) > 26 ? '<i class="ja let vazia" aria-hidden="true"></i>'.repeat(LARGO.matches ? 1 : 4) : ''}</div>`).join('')}</div></div></div>${sombra('#0C111C', '170px')}<button class="barra vidro" data-vai="soletrar"><span>Soletrar meu nome</span><b>Treinar</b></button>${NAV('alfabeto')}</section>`;
    app.querySelectorAll('[data-re]').forEach(c => retrato(c, c.dataset.re, c.parentNode.classList.contains('on') ? '#FBF6EE' : '#8398BF', [.3, .07, .95, .84]));
  },
  sinal(k) {
    const t = porSlug[k]; if (!t) return vai('predio');
    if (temMod(t.id)) return palco(k, t);
    if (t.frase) {
      const f = [...new Set(t.frase.filter(i => !temMod(i)))];
      app.innerHTML = `<section class="tela dt so" style="background:#17233C;--f:#17233C"><div class="topo">${X('sinais')}</div><div class="pe pil"><h1 class="md">${emPT(t.id)}</h1><div class="lt pal" style="margin:16px 0">${fila(t).map((l, i) => `<i class="${temMod(t.frase[i]) ? 'ok' : 'vidro'}">${l}</i>`).join('')}</div><p class="sec" style="margin-bottom:16px;font-weight:400">${f.length === 1 ? 'Falta o vídeo de' : 'Faltam os vídeos de'} ${f.map(i => GLOSA[i] || i).join(', ')}.</p><button class="bt am" data-vai="sinais">Ver meus sinais</button></div></section>`; return;
    }
    const volta = t.letra ? 'alfabeto' : 'sinais', v = doViz(t.id);
    {
      app.innerHTML = `<section class="tela dt" style="background:#17233C;--f:#17233C"><div class="topo">${X(volta)}</div><div class="acesa" style="margin:96px 24px 0;background:#121C31"></div><div class="laje" style="margin-top:0"></div>
<div class="pe pil"><h1 class="g" style="${G(t.id)};--max:clamp(56px,7vw,104px);line-height:1.1">${t.id}</h1>${FALA(v, t)}<p class="aviso" style="margin-bottom:16px">Falta o vídeo ${t.letra ? 'desta letra' : 'deste sinal'}. Use o de alguém fluente: o app tira dele a forma da mão e o movimento.</p><button class="bt am" id="esc">Escolher um vídeo</button><button class="bt li" data-vai="gravar-${k}">Gravar com a câmera</button></div></section>`;
      $('#esc').onclick = () => escolher(k); return;
    }
  },
  conversa(id) {
    const v = VIZ.find(z => z.id === id) || VIZ[0]; S.viz = v.id; ls.por();
    const p = proximo(v), sab = v.s.filter(i => luz(i) && temMod(i));
    if (p && temMod(p)) return sab.length > 1 && !porSlug[chave(p)].frase && S.ultQuiz !== p ? (S.ultQuiz = p, entender(v, sab[Math.random() * sab.length | 0])) : vai('sinal-' + chave(p));
    if (p) return vai('sinal-' + chave(p));
    app.innerHTML = `<section class="tela dt so" style="background:#17233C;--f:#17233C"><div class="topo">${X('predio')}</div>${mural(v.s)}<div class="pe pil"><h1 class="g" style="--n:8">Conversa completa</h1><p class="sec" style="margin-bottom:16px">As janelas de ${v.nome} estão todas acesas. Elas enfraquecem com os dias, e a revisão acende de novo.</p><button class="bt am" data-vai="chamada-${v.id}">${FILMA}Ligar para ${v.nome}</button><button class="bt li" data-vai="revisar">Revisar de memória</button><button class="bt li" data-vai="predio">Falar com outro vizinho</button></div></section>`; cabe();
  },
  acendeu(k) {
    const t = porSlug[k], m = S.mod[k], v = doViz(t.id), n = TODOS.filter(x => x.letra === t.letra && !x.frase === !t.frase && luz(x.id)).length;
    app.innerHTML = `<section class="tela dt" style="background:#17233C;--f:#17233C"><h1 class="ac" style="position:absolute;left:24px;top:32px;font-size:clamp(56px,calc(var(--u)*72),88px);line-height:1.1;letter-spacing:-.05em">Acendeu.</h1><div class="caixa" style="position:absolute;top:clamp(120px,20dvh,180px);left:0;right:0"><div class="laje lj a" style="margin:0 0 24px;transform:scaleY(.6)"></div><div class="acesa surge" style="margin:0 24px;${cor(t.id)};background:radial-gradient(105% 140% at 74% 12%,var(--c1),var(--c2) 45%,var(--c3))">${t.frase || t.letra ? `<canvas id="mz" class="${t.letra ? 'tl' : 'tf'}" aria-hidden="true"></canvas>` : `<div style="position:absolute;inset:12% 12% 34% 24%">${traco(linha(k), { cls: 'anda', w: 2.4, r: 4 })}</div>`}<span class="nm ${t.frase ? 'fz' : ''}">${nomeJ(t.id)}</span></div><div class="laje lj" style="margin:0"></div></div>
<div class="pe pil"><p style="font-size:28px;line-height:36px;letter-spacing:-.03em;margin-bottom:16px">Sua ${n}ª ${t.letra ? 'letra' : t.frase ? 'frase inteira' : 'janela'}.</p><button class="bt am" data-vai="${v ? 'conversa-' + (VIZ.find(z => z.id === S.viz).or.includes(t.id) ? S.viz : v.id) : 'alfabeto'}">Continuar</button><button class="bt" data-vai="${t.letra ? 'alfabeto' : 'sinais'}">Ver ${t.letra ? 'o alfabeto' : 'meus sinais'}</button></div></section>`;
    if (!t.letra) veio = k; if (t.frase) limpa = mao($('#mz'), t.frase.map(chave), { perto: true }).para; if (t.letra) retrato($('#mz'), k, '#FBF6EE', [.06, .06, .94, .94]);
  },
  teste() { camera({ titulo: 'teste', volta: 'predio', livre: true, mod: TESTE, fim() { app.innerHTML = `<section class="tela larga" style="background:${VIZ[1].c[0]}"><div class="cheio palco"><canvas id="mz" aria-hidden="true"></canvas></div><div class="topo">${X('predio')}</div><div class="pe pil"><h1 class="g">A câmera te vê</h1><p class="sec" style="margin-bottom:16px;font-weight:400">Ela acompanhou sua mão pela linha inteira. Isso ainda não é um sinal. O primeiro é com a Cida.</p><button class="bt am" data-vai="conversa-cida">Conversar com a Cida</button><button class="bt li" data-vai="teste" id="dn">Fazer de novo</button></div></section>`; $('#dn').onclick = () => T.teste(); limpa = mao($('#mz'), [chave(proximo(VIZ[1]) || 'contar')]).para; cabe(); } }); },
  async praticar(k) {
    const t = porSlug[k]; if (!t || !temMod(t.id)) return vai('sinal-' + k);
    if (t.frase) return sequencia([t], { volta: 'sinal-' + k, fim() { acende(t.id); vai('acendeu-' + k); } });
    camera({ titulo: t.id, volta: 'sinal-' + k, mod: S.mod[k], pip: k, rosto: TOQUE[t.id] || rosto(t), fim() { acende(t.id); vai('acendeu-' + k); } });
  },
  revisar() {
    const L = paraRever(); if (!L.length) return vai('sinais');
    sequencia(L, { volta: 'sinais', memoria: true, fim(res) {
      const ok = res.filter(x => !x.ajuda), n = ok.length, aj = res.filter(x => x.ajuda);
      app.innerHTML = `<section class="tela dt so" style="background:#17233C;--f:#17233C"><div class="topo">${X('sinais')}</div>${mural(res.map(x => x.id))}<div class="pe pil"><h1 class="g" style="--n:9">${n === res.length ? 'Tudo de memória' : `${n} de ${res.length} de memória`}</h1><p class="sec" style="margin-bottom:16px;font-weight:400">${aj.length ? `Com ajuda: ${aj.map(x => nomeJ(x.id)).join(', ')}. ${aj.length === 1 ? 'Volta' : 'Voltam'} na próxima revisão.` : 'As luzes ficaram fortes de novo.'}</p><button class="bt am" data-vai="sinais">Ver meus sinais</button><button class="bt li" id="dn">Revisar de novo</button></div></section>`;
      $('#dn').onclick = () => T.revisar(); cabe();
    } });
  },
  soletrar() {
    if (!S.nome) {
      app.innerHTML = `<section class="tela dt so" style="background:#17233C;--f:#17233C"><div class="topo">${X('alfabeto')}</div><form class="pe pil" id="fn"><label for="nomi"><h1 class="md">Como você se chama?</h1></label><p class="sec" style="margin-top:8px;font-weight:400">Você vai soletrar com as mãos, letra por letra.</p><input class="nomi" id="nomi" autocomplete="given-name" maxlength="12" required><button class="bt am">Soletrar meu nome</button></form></section>`;
      $('#fn').onsubmit = e => { e.preventDefault(); const n = soLetras($('#nomi').value); if (!n) return $('#nomi').select(); S.nome = n; ls.por(); Perfil.recarrega(); }; return;
    }
    const L = [...S.nome], falta = L.find(l => !temMod(l));
    if (falta) {
      app.innerHTML = `<section class="tela dt so" style="background:#17233C;--f:#17233C"><div class="topo">${X('alfabeto')}</div><div class="pe pil"><h1 class="md" style="font-size:56px;line-height:1.05">Faltam letras do seu nome</h1><div class="lt" style="margin:16px 0">${L.map(l => `<i class="${temMod(l) ? 'ok' : 'vidro'}">${l}</i>`).join('')}</div><p class="sec" style="margin-bottom:16px;font-weight:400">Cada letra precisa de um vídeo curto com a mão parada na posição.</p><button class="bt am" data-vai="sinal-letra-${falta.toLowerCase()}">Pôr a letra ${falta}</button></div></section>`; return;
    }
    let i = 0; const abre = () => camera({ titulo: L[i], letras: L, li: i, pip: 'letra-' + L[i].toLowerCase(), volta: 'alfabeto', mod: S.mod['letra-' + L[i].toLowerCase()], async fim() { acende(L[i]); if (++i < L.length) { this.troca(S.mod['letra-' + L[i].toLowerCase()], L[i], i, { pip: 'letra-' + L[i].toLowerCase() }); return true; } vai('acendeu-letra-' + L.at(-1).toLowerCase()); } }); abre();
  },
  chamada(id, outro) {
    const v = VIZ.find(z => z.id === id) || VIZ[0]; S.viz = v.id; ls.por();
    const qual = ((S.papo[v.id] || 0) + (outro || 0)) % ROTEIRO[v.id].length, papo = ROTEIRO[v.id][qual]; S.papo[v.id] = qual; ls.por();
    const us = [...new Set(papo.c.flatMap(c => [c.v[0], ...(c.r || []).flatMap(o => [o[0], o[2]?.[0] || ''])]).join(' ').split(' ').filter(Boolean))], n = us.filter(luz).length;
    app.innerHTML = `<section class="tela larga liga" style="background:${v.c[0]}"><div class="cheio palco"><canvas id="mz" role="img" aria-label="${v.nome} acenando"></canvas></div><div class="topo">${X('predio')}</div>
<div class="pe pil"><h1 class="g" style="${G(v.nome)}">${v.nome}</h1><p style="font-size:24px;line-height:32px">está te ligando</p><p style="color:${v.c[1]};font-weight:400">Assunto: ${papo.nome}</p><p class="aviso" style="margin-bottom:16px">${n < us.length / 2 ? `A conversa usa ${us.length} sinais e ${n ? 'você já aprendeu ' + n : 'você ainda não aprendeu nenhum'}. Dá para atender: é só tocar numa resposta para ver como se faz.` : 'Responda em sinais. Se travar, toque na resposta para ver como se faz.'}</p><button class="bt am" id="at">${FILMA}Atender</button><button class="bt li mi" id="ou2">Outro assunto</button></div></section>`;
    limpa = mao($('#mz'), ['oi']).para; cabe();
    $('#at').onclick = () => emChamada(v, papo.c); $('#ou2').onclick = () => { limpa(); T.chamada(v.id, 1); $('#ou2').focus({ preventScroll: true }); };
  },
  gravar(k) { const t = porSlug[k]; if (!t) return vai('predio'); camera({ titulo: t.id, volta: 'sinal-' + k, gravar: k }); }
};
const TESTE = { v: 1, lados: ['D'], guia: 'D', parado: false, pontos: [[-.8, 1.7], [-.95, 1], [-.95, .3], [-.75, -.4]].map(p => ({ D: { p, s: [], k: .7 } })), linha: [] };

function entender(v, id) {
  const outras = VIZ.flatMap(z => z.s).filter(x => x !== id).sort(() => Math.random() - .5).slice(0, 2), op = [id, ...outras].sort(() => Math.random() - .5);
    app.innerHTML = `<section class="tela larga" style="background:${v.c[0]}"><div class="cheio palco"><canvas id="mz" role="img" aria-label="Mão fazendo um sinal"></canvas></div><div class="topo">${X('predio')}</div><div class="pe"><h1 class="md" id="q" role="status" style="font-size:44px;margin-bottom:24px"><span style="opacity:.75">O que ${v.nome}</span><br>disse?</h1><div class="pil">${op.map(o => `<button class="vidro op" style="min-height:56px;padding:0 24px;border-radius:16px">${o}</button>`).join('')}</div></div></section>`;
    limpa = mao($('#mz'), [chave(id)]).para; cabe();
    app.querySelectorAll('.op').forEach(b => b.onclick = () => { if (EN.t(id) === b.textContent.trim() ) { $('#q').textContent = 'Isso.'; $('.pil').innerHTML = `<button class="bt am" data-vai="sinal-${chave(proximo(v))}">Agora um novo</button>`; $('.pil button').focus(); } else { $('#q').textContent = 'Olhe mais uma vez.'; b.disabled = true; b.style.opacity = .4; } });
}

// ---------- palco: a mãozinha fazendo o sinal ou a frase
const chips = t => fila(t).map((l, i) => `<i class="vidro" style="color:${tom(t.frase[i])[1]}">${l}</i>`).join('');
function palco(k, t) {
  const vz = VIZ.find(q => q.id === S.viz), v = vz.fx[t.id] ? vz : doViz(t.id), ks = (t.frase || [t.id]).map(chave); let lento = false;
  app.innerHTML = `<section class="tela larga aberta" style="background:${tom(t.id)[0]}"><div class="cheio palco"><canvas id="mz" role="img" aria-label="Mão desenhada fazendo ${t.id}"></canvas></div>
<div class="topo">${X(t.letra ? 'alfabeto' : 'sinais')}<span style="flex:1"></span><button class="vidro" id="dev" aria-pressed="false">Devagar</button></div>
<div class="pe pil">${t.frase ? `<h1 class="md">${emPT(t.id)}</h1><p class="aviso org">${DIC.includes(t.id) ? 'Ordem do dicionário:' : 'Ordem montada a partir do dicionário:'}</p><div class="lt pal" id="lt" style="margin:0 0 16px">${chips(t)}</div>${rosto(t) ? `<p class="aviso" style="margin-bottom:16px;color:#fff">${rosto(t)}</p>` : ''}` : `<h1 class="g" style="${G(t.id)}">${t.id}</h1>${FALA(v, t)}<p class="aviso org" style="margin-bottom:16px">${v ? `Da conversa com ${v.nome}` : 'Do alfabeto'}${luz(t.id) ? fraca(t.id) ? ', com a luz fraca' : ', já aceso' : ', ainda apagado'}.</p>${TOQUE[t.id] || rosto(t) ? `<p class="aviso" style="color:#fff;margin-bottom:16px">${TOQUE[t.id] || rosto(t)}</p>` : ''}`}<button class="bt am" data-vai="praticar-${k}">${luz(t.id) ? 'Praticar de novo' : 'Fazer com a mão'}</button>${t.frase || S.mod[k].pronto ? '' : '<button class="bt li" id="esc">Trocar o vídeo</button>'}</div></section>`;
  if ($('#esc')) $('#esc').onclick = () => escolher(k);
  const an = mao($('#mz'), ks, { perto: !LARGO.matches && $('.pe').offsetTop < 320, troca: i => t.frase && [...$('#lt').children].forEach((e, j) => e.classList.toggle('at', i === j)) }); limpa = an.para; cabe();
  $('#dev').onclick = e => { lento = !lento; an.lento(lento); e.target.setAttribute('aria-pressed', lento); e.target.textContent = lento ? 'Normal' : 'Devagar'; };
}

// desenha uma mão a partir dos 21 pontos já em pixels
function maoEm(cx, q, PELE, LINHA = '#1A1F30') {
  cx.lineJoin = 'round';
  const mede = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const pal = Math.max(mede(q[0], q[9]), mede(q[5], q[17]) * 1.5), w = pal * .24; 
  const li = Math.max(1.4, pal * .045), cam = (ps, cor, l) => { cx.strokeStyle = cor; cx.lineWidth = l; cx.beginPath(); ps.forEach((p, n) => cx[n ? 'lineTo' : 'moveTo'](...p)); cx.stroke(); };
  // antebraço curto e palma com dois cantos no pulso, para não terminar em ponta
  const m = q[9], n0 = mede(q[0], m) || 1, ux = (q[0][0] - m[0]) / n0, uy = (q[0][1] - m[1]) / n0, vx = -uy, vy = ux, z = pal * .17;
  const s5 = Math.sign((q[5][0] - q[0][0]) * vx + (q[5][1] - q[0][1]) * vy) || 1, pu = l => [q[0][0] + vx * z * l * s5, q[0][1] + vy * z * l * s5], fora = [q[0][0] + ux * pal * .5, q[0][1] + uy * pal * .5];
  const P5 = [pu(-1), pu(1), q[1], q[5], q[9], q[13], q[17]], palma = (cor, l) => { cx.fillStyle = cx.strokeStyle = cor; cx.lineWidth = l; cx.beginPath(); P5.forEach((p, n) => cx[n ? 'lineTo' : 'moveTo'](...p)); cx.closePath(); cx.fill(); cx.stroke(); };
  cx.lineCap = 'butt'; const br = z * 2 + w * .7; cam([q[0], fora], LINHA, br + li * 2); cam([q[0], fora], PELE, br); cx.lineCap = 'round';
  palma(LINHA, w * .8 + li * 2); palma(PELE, w * .8);
  DEDO.forEach((d, n) => { const g = w * (n === 4 ? 1.02 : n === 0 ? .82 : .94), b = q[d[0]], a = [b[0] + (q[0][0] - b[0]) * .16, b[1] + (q[0][1] - b[1]) * .16], ps = d.map(j => q[j]); cam(ps, LINHA, g + li * 2); cam([a, ...ps], PELE, g); });
}
// retrato parado da letra, para as janelas do alfabeto
function retrato(cv, k, pele, [ax, ay, bx, by]) {
  const L = PRONTO[k].anima, h = L[L.length >> 1].E.map(p => [-p[0], p[1]]), r = Math.min(3, Math.max(2, devicePixelRatio || 1)), W = cv.clientWidth, H = cv.clientHeight, cx = cv.getContext('2d'); if (!W) return; cv.width = W * r; cv.height = H * r; cx.setTransform(r, 0, 0, r, 0, 0);
  const [x0, x1, y0, y1] = caixa([h]), e = Math.min(W * (bx - ax) / (x1 - x0), H * (by - ay) / (y1 - y0), W * .62);
  maoEm(cx, h.map(p => [W * (ax + bx) / 2 + (p[0] - (x0 + x1) / 2) * e, H * (ay + by) / 2 + (p[1] - (y0 + y1) / 2) * e]), pele, '#0E1729');
}
// limites das mãos já com a grossura do traço e o punho
function caixa(hs) {
  const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]); let o = [9, -9, 9, -9];
  hs.forEach(q => { const n = d(q[0], q[9]) || 1, pal = Math.max(n, d(q[5], q[17]) * 1.5), g = pal * .17, f = [0, 1].map(j => q[0][j] + (q[0][j] - q[9][j]) / n * pal * .5); [...q, f].forEach(([x, y], i) => { const z = i === 21 ? g * 1.6 : g; o = [Math.min(o[0], x - z), Math.max(o[1], x + z), Math.min(o[2], y - z), Math.max(o[3], y + z)]; }); });
  return o;
}

// Mãozinha: desenha os 21 pontos como uma mão de contorno, em espelho, com o rosto como referência de lugar
const DEDO = [[17, 18, 19, 20], [13, 14, 15, 16], [9, 10, 11, 12], [5, 6, 7, 8], [1, 2, 3, 4]];
function mao(cv, ks, { lento = false, troca, uma, perto = false } = {}) {
  const cx = cv.getContext('2d'), F = [], cores = ks.map(k => tom(porSlug[k].id)[1]);
  const quadros = k => S.mod[k].pronto ? PRONTO[k].anima : S.mod[k].pontos.flatMap((p, i, L) => { const h = m => Object.fromEntries(Object.entries(m).map(([l, a]) => [l, a.s.map(s => [a.p[0] + s[0] * a.k, a.p[1] + s[1] * a.k])])), b = L[i + 1]; return b ? [0, .25, .5, .75].map(t => mistura(h(p), h(b), t)) : [h(p)]; });
  const mistura = (a, b, t) => Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map(l => { const p = a[l] || b[l], q = b[l] || a[l], o = p.map((z, j) => [z[0] + (q[j][0] - z[0]) * t, z[1] + (q[j][1] - z[1]) * t]); o.o = (a[l] ? a[l].o ?? 1 : 0) * (1 - t) + (b[l] ? b[l].o ?? 1 : 0) * t; return [l, o]; }));
  const S0 = ks.map(quadros);
  S0.forEach((q, i) => { q.forEach(f => F.push([f, i])); const u = q.at(-1), n = S0[(i + 1) % S0.length][0]; for (let j = 0; j < (ks.length > 1 ? 3 : 7); j++) F.push([u, i]); for (let j = 1; j < 6; j++) { const t = j / 6; F.push([mistura(u, n, t * t * (3 - 2 * t)), j < 3 ? i : (i + 1) % S0.length]); } });
  const B = caixa(F.flatMap(([f]) => Object.values(f))), mx = Math.max(1.7, -B[0] + .06, B[1] + .06), my = Math.max(2.2, B[3] + .06);
  // enquadramento: o corpo inteiro ou, nos quadros pequenos, só o rosto e as mãos
  const q0 = perto ? [Math.min(-.75, B[0] - .1), Math.max(.75, B[1] + .1), Math.min(-.98, B[2] - .1), Math.max(1.1, B[3] + .1)] : [-mx, mx, -1.05, my];
  let t = 0, ant = 0, vivo = true, ja = -1, calado = false;
  const mede = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function desenho(agora) {
    if (!vivo || !cv.isConnected) return; requestAnimationFrame(desenho);
    const dt = Math.min(100, agora - (ant || agora)); ant = agora; t += dt / 1000 * 12 * (lento ? .4 : 1); if (uma && t >= F.length - 6) { const f = uma; uma = null; calado = true; setTimeout(f, 250); } t %= F.length;
    const r = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight; if (!W) return;
    if (cv.width !== (W * r | 0) || cv.height !== (H * r | 0)) { cv.width = W * r; cv.height = H * r; }
    const e = Math.min(W / (q0[1] - q0[0]), H / (q0[3] - q0[2])), fl = S.canhota ? 1 : -1, P = p => [W / 2 + fl * (p[0] - (q0[0] + q0[1]) / 2) * e, H / 2 + (p[1] - (q0[2] + q0[3]) / 2) * e];
    const i = t | 0, f = mistura(F[i][0], F[(i + 1) % F.length][0], t - i); if (F[i][1] !== ja) troca?.(ja = F[i][1]);
    cx.setTransform(r, 0, 0, r, 0, 0); cx.clearRect(0, 0, W, H); cx.lineCap = cx.lineJoin = 'round';
    const lw = Math.max(1.5, e * .035), c = P([0, -.12]);
    // rosto e ombros, só para dizer onde a mão fica
    cx.globalAlpha = .4; cx.strokeStyle = '#fff'; cx.lineWidth = lw * .8; cx.beginPath(); cx.ellipse(...c, .5 * e, .7 * e, 0, 0, 7); cx.stroke();
    const som = cx.createLinearGradient(0, P([0, .9])[1], 0, P([0, my])[1]); som.addColorStop(0, '#fff'); som.addColorStop(1, '#fff0'); cx.strokeStyle = som;
    [1, -1].forEach(l => { const p = (x, y) => P([x * l, y]); cx.beginPath(); cx.moveTo(...p(.25, .52)); cx.lineTo(...p(.26, .78)); cx.bezierCurveTo(...p(.3, 1.02), ...p(1.2, .95), ...p(1.3, 1.5)); cx.lineTo(...p(1.38, my)); cx.stroke(); });
    const PELE = cores[F[i][1]];
    if (!calado) Object.values(f).forEach(h => { cx.globalAlpha = h.o ?? 1; maoEm(cx, h.map(P), PELE);
    });
    cx.globalAlpha = 1;
  }
  requestAnimationFrame(desenho);
  return { para() { vivo = false; }, lento(l) { lento = !!l; } };
}
const LINHA = '#1A1F30';

// ---------- videochamada: você em tela cheia, o vizinho no canto, legenda embaixo
function ossosEm(cx, q, c, w, r) { cx.strokeStyle = cx.fillStyle = c; cx.lineWidth = w; cx.lineCap = cx.lineJoin = 'round'; cx.beginPath(); Motor.OSSOS.forEach(o => o.forEach((j, i) => cx[i ? 'lineTo' : 'moveTo'](...q[j]))); cx.stroke(); q.forEach(p => { cx.beginPath(); cx.arc(...p, r, 0, 7); cx.fill(); }); }
function emChamada(v, cenas) {
  limpa(); let vivo = true, fluxo, mz, passo = -1, vez = '', ajuda = -1, ini = 0, parado = 0, rel, legenda = S.legenda !== false, cadeias = [], ultimo = null;
  const falas = [], ajudadas = new Set(), feitos = new Set(), L = t => t.split(' ');
  app.innerHTML = `<section class="tela larga call ${S.canhota ? 'esq' : ''}"><video id="cv" class="cheio esp" muted playsinline></video><canvas id="ov" class="cheio esp"></canvas><div class="sombra2"></div>
<div class="cima"><span class="vidro quem">${v.nome}<time id="tp">0:00</time></span></div>
<button class="canto" id="ct" style="background:${v.c[0]}" aria-label="Ver de novo"><canvas id="mz" aria-hidden="true"></canvas><span id="cn">${v.nome}</span></button>
<div class="baixo"><p id="lg" role="status"></p><div id="op"></div><p id="dk" class="aviso"></p>
<div class="ctl"><button class="vidro" id="le" aria-pressed="${legenda}">Legenda</button><button class="vidro" id="re">Repetir</button><button class="fim" id="fi">Desligar</button></div></div></section>`;
  const cv = $('#cv'), ov = $('#ov'), cx = ov.getContext('2d');
  limpa = () => { vivo = false; mz?.para(); clearInterval(rel); fluxo?.getTracks().forEach(t => t.stop()); };
  const dica = t => { if ($('#dk') && $('#dk').textContent !== t) $('#dk').textContent = t; };
  const toca = (sinais, fim) => { mz?.para(); mz = mao($('#mz'), L(sinais).map(chave), { uma: fim, perto: true }); };
  const legendar = () => { const f = ultimo; $('#lg').innerHTML = !f ? '' : legenda ? `<span style="color:${v.c[1]}">${v.nome}:</span> ${f[1]}` : `<span style="color:${v.c[1]}">${v.nome}</span> <span style="opacity:.7">está sinalizando</span>`; };
  function diz(f, depois) { vez = 'ele'; ultimo = f; falas.push([v.nome, f[1]]); $('#op').innerHTML = ''; dica(''); $('#cn').textContent = v.nome; $('#ct').style.background = v.c[0]; legendar(); toca(f[0], () => vivo && depois()); }
  function segue() { passo++; const c = cenas[passo]; if (!c) return setTimeout(acaba, 900); diz(c.v, c.r ? minha : segue); }
  function minha() {
    vez = 'eu'; ajuda = -1; parado = performance.now();
    cadeias = cenas[passo].r.map(o => { const ks = L(o[0]).map(chave), mods = ks.map(k => S.canhota ? Motor.espelhar(S.mod[k]) : S.mod[k]); return { o, ks, mods, i: 0, seg: Motor.seguidor(mods[0]) }; });
    $('#op').innerHTML = cadeias.map((c, n) => `<button class="vidro" data-o="${n}" aria-label="Ver como se faz: ${c.o[1]}"><b>${c.o[1]}</b><span>${L(c.o[0]).map(w => `<i>${GLOSA[w] || w}</i>`).join('')}</span></button>`).join('');
    $('#op').querySelectorAll('button').forEach(b => b.onclick = () => ajudar(+b.dataset.o)); dica('Responda em sinais');
  }
  function ajudar(n) { if (vez !== 'eu') return; ajuda = n; const c = cadeias[n]; c.ks.forEach(k => ajudadas.add(k)); [...$('#op').children].forEach((b, i) => b.classList.toggle('at', i === n)); $('#cn').textContent = 'Você faz'; $('#ct').style.background = '#17233C'; mz?.para(); mz = mao($('#mz'), c.ks, { perto: true }); parado = performance.now(); }
  function respondi(c) { vez = ''; c.ks.forEach(k => feitos.add(k)); falas.push(['Você', c.o[1]]); [...$('#op').children].forEach((b, i) => b.classList.toggle('some', cadeias[i] !== c)); dica(''); setTimeout(() => { if (vivo) c.o[2] ? diz(c.o[2], segue) : segue(); }, 900); }
  function acaba() {
    if (!vivo) return; const seg = Math.round((Date.now() - ini) / 1000), minhas = falas.filter(f => f[0] === 'Você').length; limpa(); limpa = () => {};
    feitos.forEach(k => { const id = porSlug[k].id; if (luz(id) && !ajudadas.has(k)) acende(id); });
    const novos = [...feitos].filter(k => ajudadas.has(k)).map(k => GLOSA[porSlug[k].id] || porSlug[k].id);
    app.innerHTML = `<section class="tela dt so" style="background:${v.c[0]};--f:${v.c[0]}"><div class="topo">${X('predio')}</div>${minhas ? `<div class="papo" tabindex="0" aria-label="A conversa">${falas.map(([q, t]) => `<p class="${q === 'Você' ? 'eu' : ''}"><span style="color:${q === 'Você' ? 'var(--am)' : v.c[1]}">${q}</span>${t}</p>`).join('')}</div>` : ''}<div class="pe pil"><h1 class="md">${minhas ? `Vocês conversaram por ${seg < 60 ? seg + ' segundos' : Math.floor(seg / 60) + ' min ' + seg % 60 + ' s'}` : 'Chamada encerrada'}</h1><p class="aviso" style="margin:8px 0 16px">${novos.length ? `Você precisou de ajuda em: ${novos.join(', ')}.` : minhas ? 'Você respondeu tudo sem ajuda.' : `${v.nome} continua em casa. É só ligar de novo.`}</p><button class="bt am" data-vai="predio">Voltar ao prédio</button><button class="bt li mi" id="dn">${passo >= cenas.length ? 'Ligar sobre outro assunto' : 'Ligar de novo'}</button></div></section>`;
    if (passo >= cenas.length) { S.papo[v.id] = (S.papo[v.id] + 1) % ROTEIRO[v.id].length; ls.por(); }
    $('#dn').onclick = () => T.chamada(v.id); cabe(); const p = $('.papo'); if (p) { p.classList.toggle('mais', p.scrollHeight > p.clientHeight + 4); p.scrollTop = p.scrollHeight; }
  }
  $('#fi').onclick = () => ini ? acaba() : vai('predio');
  $('#le').onclick = e => { legenda = S.legenda = !legenda; ls.por(); e.currentTarget.setAttribute('aria-pressed', legenda); legendar(); };
  const repete = () => { if (vez !== 'eu' || !ultimo) return; ajuda = -1; [...$('#op').children].forEach(b => b.classList.remove('at')); $('#cn').textContent = v.nome; $('#ct').style.background = v.c[0]; toca(ultimo[0], () => {}); };
  $('#re').onclick = $('#ct').onclick = repete;
  function quadro(r) {
    const W = ov.width = cv.videoWidth, H = ov.height = cv.videoHeight, f = r.rosto, e = H / 480;
    if (vez !== 'eu') return;
    if (ajuda >= 0 && r.temRosto) { const c = cadeias[ajuda], m = c.mods[c.i], a = m.pontos[Math.min(c.seg.i, m.pontos.length - 1)], px = p => [(f.x * r.asp + p[0] * f.h) * H, (f.y + p[1] * f.h) * H];
      if (!m.parado) { cx.strokeStyle = '#FFC069'; cx.globalAlpha = .7; cx.lineWidth = 4 * e; cx.lineCap = 'round'; cx.beginPath(); m.linha.map(px).forEach((p, i) => cx[i ? 'lineTo' : 'moveTo'](...p)); cx.stroke(); cx.globalAlpha = 1; }
      Object.values(a).forEach(h => { const o = px(h.p), t = h.k * f.h * H; ossosEm(cx, h.s.map(s => [o[0] + s[0] * t, o[1] + s[1] * t]), '#FFC069', 2.4 * e, 3 * e); }); }
    r.maos.forEach(m => ossosEm(cx, m.p.map(p => [p[0] * W, p[1] * H]), '#fff', 1.6 * e, 3 * e));
    if (!r.temRosto) return dica('Mostre o rosto');
    const ag = performance.now(); let d = '';
    for (const [n, c] of cadeias.entries()) {
      const s = c.seg.passo(r.m, ag); if (n === ajuda) d = s.dica;
      if (s.fim) { [...$('#op').children[n].querySelectorAll('i')].forEach((b, i) => b.classList.toggle('ok', i <= c.i)); parado = ag; if (++c.i >= c.ks.length) return respondi(c); c.seg = Motor.seguidor(c.mods[c.i]); }
    }
    dica(d || (ag - parado > 9000 ? 'Travou? Toque numa resposta para ver como se faz.' : 'Responda em sinais'));
  }
  (async () => {
    dica('Conectando');
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(Error(), { name: 'NotAllowedError' });
      fluxo = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } } }); if (!vivo) return fluxo.getTracks().forEach(t => t.stop());
      cv.srcObject = fluxo; await cv.play(); await Motor.carregar(); if (!vivo) return;
      ini = Date.now(); rel = setInterval(() => { const s = Math.round((Date.now() - ini) / 1000); if ($('#tp')) $('#tp').textContent = `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`; }, 1000);
      let zera = true; const roda = async () => { if (!vivo) return; try { const r = await Motor.ver(cv, zera); zera = false; if (r && vivo) quadro(r); } catch { } if (vivo) requestAnimationFrame(roda); }; roda(); segue();
    } catch (e) { if (!vivo) return; $('#lg').textContent = 'A câmera não abriu.'; dica(e?.name === 'NotFoundError' ? 'Este aparelho não tem uma câmera disponível.' : 'Libere a câmera e ligue de novo. No celular, abra pelo Safari ou pelo Chrome.'); }
  })();
}

// uma sessão de câmera com vários sinais: frase inteira ou revisão
function sequencia(grupos, { volta, memoria = false, fim }) {
  const P = grupos.flatMap((t, g) => (t.frase || [t.id]).map((id, i) => ({ t, g, i, k: chave(id) }))), res = []; let n = 0;
  const dados = p => ({ pip: p.k, rosto: rosto(p.t), frase: !!p.t.frase, letras: p.t.frase ? fila(p.t) : null, rapido: !!p.t.frase && p.i < p.t.frase.length - 1 }), nome = p => p.t.frase ? emPT(p.t.id).replace(/\.$/, '') : p.t.id;
  const o = { ...dados(P[0]), frase: grupos.some(t => t.frase), letras: P[0].t.frase ? fila(P[0].t) : null, temLt: true, titulo: nome(P[0]), li: 0, volta, memoria, mod: S.mod[P[0].k], fim() {
    const p = P[n], q = P[++n], vira = !q || q.g !== p.g;
    if (vira) { res.push({ id: p.t.id, ajuda: !!o.ajudou }); if (memoria && !o.ajudou) acende(p.t.id); o.ajudou = false; }
    if (!q) { fim(res); return; }
    o.troca(S.mod[q.k], nome(q), q.i, { ...dados(q), novo: vira }); return true;
  } };
  camera(o);
}

// ---------- câmera
// antes de a câmera ligar: onde o rosto e os ombros devem ficar, com os mesmos cantos da janela do prédio
const LUGAR = '<svg viewBox="0 0 300 400" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><path opacity=".7" stroke-width="2" d="M20 48V20H48M252 20H280V48M280 352V380H252M48 380H20V352"/><g opacity=".35" stroke-width="2.4"><ellipse cx="150" cy="140" rx="42" ry="58"/><path d="M129 192v20c0 22-79 14-86 62l-8 88M171 192v20c0 22 79 14 86 62l8 88"/></g></svg>';
function camera(o) {
  let vivo = true, fluxo, seg, mod = o.mod, dicaAt = '', dicaDe = 0, dicaN = '', rec = null;
  const ajusta = m => S.canhota && !o.livre ? Motor.espelhar(m) : m;
  if (mod) seg = Motor.seguidor(mod = ajusta(mod), o);
  app.innerHTML = `<section class="tela larga cam viva ${S.canhota ? 'esq' : ''}" style="background:#120F0D"><video id="cv" class="cheio esp" muted playsinline></video><canvas id="ov" class="cheio esp"></canvas><div class="cheio lugar" aria-hidden="true">${LUGAR}</div><div class="sombra"></div>
<div class="topo">${X(o.volta)}<div class="prog" id="pg" role="img" aria-label="Progresso do movimento"></div>${o.pip ? `<canvas class="pip" id="pm" style="background:${tom(porSlug[o.pip].id)[0]}!important" ${o.memoria ? 'hidden' : ''} role="img" aria-label="Mão fazendo o sinal"></canvas>` : ''}</div>
<div class="pe"><p id="tt"></p><h1 class="g" id="dc" role="status">Sua câmera</h1><p class="aviso" id="av">${o.gravar ? 'Apoie o aparelho e apareça da cintura para cima.' : 'Apoie o aparelho e apareça da cintura para cima. A imagem não sai daqui.'}</p><div class="pil" id="ac"><button class="bt am" id="lig">Ligar a câmera</button></div>${o.letras || o.temLt ? `<div class="lt ${o.frase ? 'pal' : ''}" id="lt" hidden></div>` : ''}</div></section>`;
  const cv = $('#cv'), ov = $('#ov'), cx = ov.getContext('2d'), dc = $('#dc'); let mz, ajuda = false; const mini = () => { mz?.para(); if (o.pip && !$('#pm').hidden) { $('#pm').style.setProperty('background', tom(porSlug[o.pip].id)[0], 'important'); mz = mao($('#pm'), [o.pip], { perto: true }); } }; mini();
  const para = limpa = () => { vivo = false; mz?.para(); fluxo?.getTracks().forEach(t => t.stop()); if (rec?.state === 'recording') rec.stop(); };
  const cab = () => { if (!vivo) return; $('#tt').textContent = o.letras && !o.frase ? 'Letra ' + o.titulo : o.memoria && !ajuda ? 'De memória' : o.livre ? 'Leve a mão pela linha' : o.titulo; if ($('#lt')) $('#lt').hidden = !o.letras || (o.memoria && !ajuda); if (o.letras) { $('#lt').innerHTML = o.letras.map((l, i) => `<i class="${i < o.li ? 'ok' : 'vidro'} ${i === o.li ? 'at' : ''}">${l}</i>`).join(''); } if (!o.gravar) $('#av').textContent = o.memoria && !ajuda ? '' : o.rosto || ''; if (seg) $('#pg').innerHTML = '<i></i>'.repeat(seg.n); };
  o.troca = (m, t, i, e) => { if (e) { Object.assign(o, e); if (e.novo) { ajuda = false; if (o.memoria) $('#pm').hidden = true; botoes(); } } mod = ajusta(m); seg = Motor.seguidor(mod, o); o.titulo = t; o.li = i; cab(); mini(); };
  const erro = e => { dc.textContent = 'Sem câmera'; $('#av').textContent = e?.name === 'NotFoundError' ? 'Este aparelho não tem uma câmera disponível.' : e?.name === 'NotAllowedError' ? 'O acesso foi negado ou não existe aqui. No celular, abra esta página pelo Safari ou pelo Chrome. Se a página acabou de recarregar, toque de novo.' : 'Algo falhou ao abrir: ' + (e?.message || e); $('#ac').innerHTML = '<button class="bt am" id="lig">Tentar de novo</button>'; $('#lig').onclick = ligar; };
  const diz = (t, ja) => { const a = performance.now(); if (t !== dicaN) { dicaN = t; dicaDe = a; } if ((ja || a - dicaDe > 300) && t !== dicaAt) { dicaAt = t; dc.textContent = t; dc.style = G(t) + (t.length > 18 ? ';--max:44px;line-height:1.05;letter-spacing:-.04em' : ''); } };
  function botoes() { $('#ac').innerHTML = (o.memoria ? '<button class="bt am" id="aj">Me ajuda</button>' : '') + `<button class="bt li mi" id="inv" aria-pressed="${S.canhota}">${S.canhota ? 'Voltar à mão direita' : 'Uso a outra mão'}</button>`; if ($('#aj')) $('#aj').onclick = () => { ajuda = o.ajudou = true; $('#pm').hidden = false; $('#aj').remove(); cab(); mini(); }; $('#inv').onclick = e => { S.canhota = !S.canhota; ls.por(); $('.cam').classList.toggle('esq', S.canhota); mod = Motor.espelhar(mod); seg = Motor.seguidor(mod, o); cab(); mini(); e.target.textContent = S.canhota ? 'Voltar à mão direita' : 'Uso a outra mão'; e.target.setAttribute('aria-pressed', S.canhota); }; }
  async function ligar() {
    $('#lig').disabled = true; $('#lig').textContent = 'Abrindo';
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(Error(), { name: 'NotAllowedError' });
      fluxo = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 960 }, height: { ideal: 720 } } });
      if (!vivo) return limpa();
      cv.srcObject = fluxo; await cv.play(); $('.cam').classList.add('ligada');
      dc.textContent = 'Preparando'; $('#av').textContent = 'Na primeira vez, demora um pouco mais.'; $('#ac').innerHTML = '';
      await Motor.carregar(); if (!vivo) return;
      $('#av').textContent = ''; dc.textContent = 'Mostre a mão'; cab();
      if (o.gravar) botaoGravar();
      else if (!o.livre) botoes();
      let zera = true;
      const passo = async () => {
        if (!vivo) return;
        try { const r = await Motor.ver(cv, zera); zera = false; if (r && vivo) quadro(r); } catch (e) { if (vivo) { para(); vivo = true; erro(e); return; } }
        requestAnimationFrame(passo);
      }; passo();
    } catch (e) { if (vivo) { fluxo?.getTracks().forEach(t => t.stop()); erro(e); } }
  }
  $('#lig').onclick = ligar;
  // adianta o carregamento enquanto a pessoa se ajeita
  setTimeout(() => vivo && !fluxo && Motor.carregar().catch(() => {}), 700);
  // ---- a cada quadro
  let captura = null, acabou = false;
  function quadro(r) {
    const W = ov.width = cv.videoWidth, H = ov.height = cv.videoHeight, f = r.rosto, e = H / 480;
    const px = p => [(f.x * r.asp + p[0] * f.h) * H, (f.y + p[1] * f.h) * H];
    cx.lineCap = cx.lineJoin = 'round';
    if (seg && !acabou && r.temRosto && (!o.memoria || ajuda)) {
      const alvo = mod.pontos[Math.min(seg.i, mod.pontos.length - 1)], g = mod.guia, cam = (mod.linha.length ? mod.linha : mod.pontos.map(p => p[g].p)).map(px);
      if (!mod.parado) { cx.strokeStyle = '#FFC069'; cx.globalAlpha = .7; cx.lineWidth = 4 * e; cx.beginPath(); cam.forEach((p, i) => cx[i ? 'lineTo' : 'moveTo'](...p)); cx.stroke(); cx.globalAlpha = 1; }
      mod.lados.forEach(l => { const a = alvo[l]; if (!a) return; const c = px(a.p);
        if (a.s.length) { const t = a.k * f.h * H, q = a.s.map(s => [c[0] + s[0] * t, c[1] + s[1] * t]); cx.shadowColor = '#FFC069'; cx.shadowBlur = 12 * e; ossos(q, '#FFC069', 2.4 * e, 3 * e); cx.shadowBlur = 0; }
        else { cx.fillStyle = '#FFC069'; cx.beginPath(); cx.arc(...c, 12 * e, 0, 7); cx.fill(); } });
    }
    r.maos.forEach(m => ossos(m.p.map(p => [p[0] * W, p[1] * H]), '#fff', 1.6 * e, 3 * e));
    if (captura) captura.push({ t: performance.now(), m: r.m, tela: Object.fromEntries(Object.entries(r.m).map(([l, h]) => [l, [f.x + h.p[0] * f.h / r.asp, f.y + h.p[1] * f.h]])) });
    if (o.gravar) { if (!captura && !rec) diz(Object.keys(r.m).length ? 'Estou te vendo' : 'Mostre a mão'); return; }
    if (acabou) return;
    // de memória, a palavra pedida fica sempre grande; o aviso vai na linha de cima
    const cego = o.memoria && !ajuda, linhaDe = t => { if ($('#tt').textContent !== t) $('#tt').textContent = t; };
    if (!r.temRosto) { if (!cego) return diz('Mostre o rosto'); linhaDe('Mostre o rosto'); return diz(o.titulo, true); }
    const s = seg.passo(r.m, performance.now()); if (cego && !s.fim) linhaDe(['Mostre a mão', 'Use as duas mãos'].includes(s.dica) ? s.dica : 'De memória');
    diz(cego && !s.fim ? o.titulo : s.dica, s.fim || cego); dc.classList.toggle('sim', !!s.fim);
    [...$('#pg').children].forEach((b, i) => b.classList.toggle('ok', i < s.i));
    if (s.fim) { acabou = true; diz('Isso', true); setTimeout(async () => { if (!vivo) return; dc.classList.remove('sim'); if (await o.fim() === true) acabou = false; else para(); }, o.rapido ? 350 : 700); }
  }
  function ossos(q, c, w, r) { cx.strokeStyle = cx.fillStyle = c; cx.lineWidth = w; cx.beginPath(); Motor.OSSOS.forEach(o => o.forEach((j, i) => cx[i ? 'lineTo' : 'moveTo'](...q[j]))); cx.stroke(); q.forEach(p => { cx.beginPath(); cx.arc(...p, r, 0, 7); cx.fill(); }); }
  // ---- gravar um modelo
  function botaoGravar() {
    $('#av').textContent = 'São 3 segundos. Grave só se você tiver certeza do sinal, ou peça para alguém fluente fazer.';
    $('#ac').innerHTML = '<button class="bt am" id="gr">Gravar</button>';
    $('#gr').onclick = async () => {
      $('#ac').innerHTML = ''; $('#av').textContent = ''; rec = { state: '' };
      for (const n of [3, 2, 1]) { diz(String(n), true); await new Promise(r => setTimeout(r, 800)); if (!vivo) return; }
      const pedacos = []; try { const tp = ['video/mp4', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)); rec = new MediaRecorder(fluxo, { mimeType: tp, videoBitsPerSecond: 2e6 }); rec.ondataavailable = e => e.data.size && pedacos.push(e.data); rec.start(); } catch { rec = { state: '', stop() {} }; }
      captura = []; diz('Agora', true); await new Promise(r => setTimeout(r, 3000)); if (!vivo) return;
      const q = captura; captura = null; const t0 = q[0]?.t || 0; q.forEach(z => z.t = (z.t - t0) / 1000);
      const blob = await new Promise(ok => { if (!rec.start || rec.state !== 'recording') return ok(null); rec.onstop = () => ok(new Blob(pedacos, { type: rec.mimeType.split(';')[0] })); rec.stop(); });
      limpa(); ajustar(o.gravar, blob, q, 3);
    };
  }
}

// ---------- vídeo -> modelo
function escolher(k) { const a = $('#arq'); a.value = ''; a.onchange = () => a.files[0] && importar(k, a.files[0]); a.click(); }
async function importar(k, blob) {
  const t = porSlug[k]; let vivo = true; limpa = () => vivo = false;
  app.innerHTML = `<section class="tela larga" style="background:#120F0D"><video id="iv" class="cheio" muted playsinline preload="auto"></video><canvas id="io" class="cheio"></canvas>${sombra('#120F0D', '50%')}<div class="topo">${X('sinal-' + k)}</div><div class="pe"><h1 class="g" id="pc" role="status">Abrindo</h1><p class="aviso" id="pa" style="margin-top:16px">Procurando a mão em cada quadro de "${t.id}".</p></div></section>`;
  const v = $('#iv'), u = URL.createObjectURL(blob);
  try {
    await new Promise((ok, no) => { v.onloadeddata = ok; v.onerror = () => no(Error('Este vídeo não abriu. Tente um MP4.')); v.src = u; v.load(); });
    let dur = v.duration; if (!isFinite(dur)) { v.currentTime = 1e6; await new Promise(r => v.onseeked = r); dur = v.duration = v.currentTime; }
    if (dur > 20) throw Error('O vídeo tem mais de 20 segundos. Corte só o trecho do sinal.');
    await Motor.carregar();
    const q = [], n = Math.min(160, Math.max(6, Math.round(dur * 14)));
    for (let i = 0; i < n && vivo; i++) {
      const s = Math.min(dur - .02, dur * i / n);
      await new Promise(r => { const f = () => { clearTimeout(z); v.onseeked = null; r(); }, z = setTimeout(f, 1500); v.onseeked = f; v.currentTime = s; });
      const r = await Motor.ver(v, i === 0); if (!vivo) return;
      q.push({ t: s, m: r.m, tela: Object.fromEntries(Object.entries(r.m).map(([l, h]) => [l, [r.rosto.x + h.p[0] * r.rosto.h / r.asp, r.rosto.y + h.p[1] * r.rosto.h]])) });
      $('#pc').textContent = Math.round((i + 1) / n * 100) + '%';
    }
    if (vivo) ajustar(k, blob, q, dur);
  } catch (e) { if (vivo) { $('#pc').textContent = 'Não deu'; $('#pa').textContent = e.message || 'Algo falhou ao ler o vídeo.'; $('.pe').insertAdjacentHTML('beforeend', '<button class="bt am" id="ou" style="margin-top:16px">Escolher outro</button>'); $('#ou').onclick = () => escolher(k); } }
}
// sugere o corte: do primeiro ao último quadro com a mão erguida
function ajustar(k, blob, q, dur) {
  const t = porSlug[k], alta = q.filter(x => Object.values(x.m).some(h => h.p[1] < 2.6)), u = blob && URL.createObjectURL(blob);
  let ini = alta[0]?.t ?? 0, fim = alta.at(-1)?.t ?? dur, mod;
  app.innerHTML = `<section class="tela larga cam" style="background:#120F0D">${u ? `<video id="av2" class="cheio" src="${u}" autoplay loop muted playsinline></video>` : ''}${sombra('#120F0D', '70%')}<div class="topo">${X('sinal-' + k)}</div><div class="pe pil"><h1 class="md" id="rs" role="status"></h1><div id="lin" style="height:88px;width:142px"></div><p class="aviso">Deixe só o sinal, sem a mão subindo do repouso nem descendo.</p><label>Começo<input type="range" id="a" min="0" max="${dur}" step="0.05" value="${ini}"></label><label>Fim<input type="range" id="b" min="0" max="${dur}" step="0.05" value="${fim}"></label><button class="bt am" id="ok">Usar este modelo</button></div></section>`;
  const vd = $('#av2'); if (vd) vd.ontimeupdate = () => { if (vd.currentTime > fim + .1 || vd.currentTime < ini - .3) vd.currentTime = ini; };
  const calc = () => { ini = +$('#a').value; fim = Math.max(ini + .1, +$('#b').value); mod = Motor.criarModelo(q.filter(x => x.t >= ini && x.t <= fim)); $('#rs').textContent = !mod ? 'Não achei a mão' : mod.parado ? 'Mão parada' : mod.lados.length > 1 ? 'Duas mãos, em movimento' : 'Uma mão, em movimento'; $('#lin').innerHTML = mod && !mod.parado ? traco(mod.linha, { cls: 'anda', c: '#FFC069' }) : ''; $('#ok').disabled = !mod; $('#ok').style.opacity = mod ? 1 : .4; };
  $('#a').oninput = e => { calc(); if (vd) vd.currentTime = ini; }; $('#b').oninput = calc; calc();
  $('#ok').onclick = async () => {
    $('#ok').disabled = true; $('#ok').textContent = 'Guardando'; mod.ini = ini; mod.fim = fim; S.mod[k] = mod; delete S.asset[k]; if (S.video[k]) delete S.video[k];
    if (blob) { S.video[k] = u; await guarda(k, blob); }
    manda('modelos', k, { m: mod, a: S.asset[k] || null }); vai('sinal-' + k);
  };
}

// ---------- rotas
function desenha() {
  limpa(); limpa = () => {};
  const h = location.hash.slice(1) || 'predio', i = h.indexOf('-'), n = i < 0 ? h : h.slice(0, i), a = i < 0 ? '' : h.slice(i + 1);
  n === 'predio' || !Object.hasOwn(T, n) ? T.predio() : T[n](a);
}
app.addEventListener('click', e => { const b = e.target.closest('[data-vai]'); if (b) vai(b.dataset.vai); });
const calmo = matchMedia('(prefers-reduced-motion:reduce)');
addEventListener('hashchange', () => { const f = () => { desenha(); const h = $('#app h1'); if (h && !app.contains(document.activeElement)) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }; if (!document.startViewTransition || calmo.matches || document.hidden) return f(); const t = document.startViewTransition(f); t.ready.catch(() => {}); t.finished.catch(() => {}); }); addEventListener('keydown', e => { if (e.key === 'Escape') $('.topo .x')?.click(); });
// ao mudar de formato, redesenha só as telas que não usam câmera nem têm nada em andamento
const quieta = () => /^#?(predio|sinais|alfabeto|sinal-|acendeu-|$)/.test(location.hash) && !$('.cam') && !$('.call') && !$('#iv');
LARGO.addEventListener('change', () => quieta() && desenha()); addEventListener('resize', () => $('.predio') ? T.predio() : cabe()); addEventListener('pagehide', () => limpa());
Perfil.configura({
  resumo: d => { const n = Object.keys(d.luz || {}).length; return n ? `${n} ${n === 1 ? 'janela acesa' : 'janelas acesas'}.` : 'Nenhuma janela acesa ainda.'; },
  leva: d => ({ ...d, mod: undefined }),
  // junta dois aparelhos: em cada sinal, vale a prática mais recente
  junta: (a, b) => { const luz = { ...a.luz }; for (const [k, l] of Object.entries(b.luz || {})) if (!luz[k] || luz[k].t < l?.t) luz[k] = l; return { ...a, ...b, mod: a.mod, luz, nome: b.nome || a.nome }; },
  nota: 'O movimento das mãos vem dos vídeos do Dicionário da Língua Brasileira de Sinais, do INES.'
});
ls.ler();
const prontos = () => Object.keys(PRONTO).forEach(k => { if (!S.mod[k] || S.mod[k].pronto) S.mod[k] = PRONTO[k].mod; });
prontos(); if (!S.c1) S.viz = 'cida'; desenha(); { const a = Perfil.aviso; if (a) { const p = Object.assign(document.createElement('p'), { textContent: a, className: 'vidro' }); p.setAttribute('role', 'status'); p.style.cssText = 'position:fixed;left:16px;right:16px;top:16px;max-width:440px;margin:auto;padding:14px 20px;border-radius:16px;font-size:16px;font-weight:400;z-index:9;background:#171C28'; document.body.append(p); setTimeout(() => p.remove(), 6000); } }
}
