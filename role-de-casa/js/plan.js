// Versão para visitantes: sem calendário de treinos. Ficam as zonas de velocidade e a montagem dos trechos.
export const ZONES = {
  run: [
    ['walk', 'Caminhada', 5.5],
    ['easy', 'Leve', 7.0],
    ['long', 'Longão', 6.8],
    ['race', 'Ritmo de prova', 7.6],
    ['tempo', 'Tempo', 8.5],
    ['fast', 'Tiro', 9.5],
  ],
  bike: [
    ['spin', 'Giro leve', 14],
    ['z2', 'Zona 2', 17],
    ['race', 'Ritmo de prova', 19],
    ['firm', 'Firme', 20],
    ['hard', 'Forte', 22],
  ],
};

export function defaultSpeeds(mode) {
  return Object.fromEntries(ZONES[mode].map(([k, , v]) => [k, v]));
}

const dayKey = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

// Nenhum treino marcado: o app esconde o cartão do plano quando a lista vem vazia
export const planned = () => [];
export const nextPlanned = () => null;
export function isToday(p, now = new Date()) {
  return dayKey(p.date) === dayKey(now);
}

// ---------- Montagem dos trechos ----------
const minFor = (km, kmh) => Math.max(0.5, Math.round((km / kmh) * 60 * 2) / 2);
const r1 = (v) => Math.round(v * 2) / 2;
const seg = (min, kmh, label) => ({ min: Math.round(min * 10) / 10, kmh: Math.round(kmh * 10) / 10, label });

// Devolve { segments, goalKm, steps } com um resumo em texto de cada parte
export function buildWorkout(p, mode, S) {
  if (mode === 'bike') return buildBike(p, S);
  const { type, km } = p;
  const E = S.easy, Lg = S.long, T = S.tempo, F = S.fast, W = S.walk, R = S.race;
  const warm = () => seg(8, r1(E - 0.5), 'Aquecimento');
  const cool = () => seg(5, r1(E - 0.5), 'Desaquecimento');
  const reps = (n, km1, fast, recMin, recKmh, label) => {
    const out = [];
    for (let i = 0; i < n; i++) {
      out.push(seg(minFor(km1, fast), fast, `${label} ${i + 1} de ${n}`));
      if (i < n - 1) out.push(seg(recMin, recKmh, 'Recuperação'));
    }
    return out;
  };
  let s = [];
  switch (type) {
    case 'easy':
      s = [warm(), seg(minFor(km - (8 / 60) * r1(E - 0.5), E), E, 'Leve, dá pra conversar')];
      break;
    case 'long':
      s = [warm(), seg(minFor(km - (8 / 60) * r1(E - 0.5), Lg), Lg, 'Longão tranquilo')];
      break;
    case 'progressive':
    case 'progLong': {
      const base = type === 'progLong' ? Lg : E;
      const third = km / 3;
      s = [seg(minFor(third, base - 0.3), r1(base - 0.3), 'Começo solto'), seg(minFor(third, base), base, 'Meio confortável'), seg(minFor(third, base + 0.8), r1(base + 0.8), 'Final mais firme')];
      break;
    }
    case 'hillyLong':
    case 'hillyProgLong': {
      // sem subida de verdade: blocos com inclinação na esteira
      const blockKm = (6 / 60) * Lg + (2 / 60) * (Lg - 0.5);
      const hills = Math.max(3, Math.round((km - (8 / 60) * r1(E - 0.5)) / blockKm));
      s = [warm()];
      for (let i = 0; i < hills; i++) {
        const sp = type === 'hillyProgLong' ? r1(Lg + (i / hills) * 0.8) : Lg;
        s.push(seg(2, r1(sp - 0.5), 'Subida: inclinação 3 a 4%'), seg(6, sp, 'Plano'));
      }
      break;
    }
    case 'hotspotLong': {
      const blocks = km >= 12 ? 4 : 3;
      const fastKm = blocks * (4 / 60) * R;
      const easyMin = Math.max(5, Math.round((((km - (8 / 60) * r1(E - 0.5) - fastKm) / Lg) * 60) / (blocks + 1)));
      s = [warm()];
      for (let i = 0; i < blocks; i++) s.push(seg(easyMin, Lg, 'Longão'), seg(4, R, `Bloco forte ${i + 1} de ${blocks}`));
      s.push(seg(easyMin, Lg, 'Longão'));
      break;
    }
    case 'rolling400':
      s = [warm(), ...reps(km > 4.6 ? 6 : 5, 0.4, F, minFor(0.4, E), E, 'Tiro de 400 m'), cool()];
      break;
    case 'rep400':
      s = [warm(), ...reps(8, 0.4, F, 1.5, W, 'Tiro de 400 m'), cool()];
      break;
    case 'rep1k':
      s = [warm(), ...reps(4, 1, T + 0.5, 2, W, 'Tiro de 1 km'), cool()];
      break;
    case 'repMile':
      s = [warm(), ...reps(3, 1.6, T, 3, W, 'Tiro de 1,6 km'), cool()];
      break;
    case 'tempo2k':
      s = [seg(15, E, 'Aquecimento'), seg(minFor(2, T), T, 'Tempo, 2 km'), seg(3, E, 'Recuperação'), seg(minFor(2, T), T, 'Tempo, 2 km'), cool()];
      break;
    case 'onOffKs':
      s = [];
      for (let i = 0; i < 5; i++) s.push(seg(minFor(1, i % 2 ? E : T), i % 2 ? E : T, i % 2 ? 'Km leve' : 'Km forte'));
      break;
    case 'hillRepeats':
      s = [warm(), ...reps(8, 0.25, r1(E + 0.5), 2, W, 'Subida: inclinação 6%'), cool()];
      break;
    case 'raceKs':
      s = [warm(), ...reps(3, 1, R, 2, E, 'Km no ritmo de prova'), cool()];
      break;
    case 'racePractice':
      s = [seg(15, Lg, 'Começo tranquilo'), seg(minFor(km - (15 / 60) * Lg, R), R, 'Ritmo de prova')];
      break;
    case 'race':
      s = [seg(minFor(km, R), R, 'Ritmo de prova')];
      break;
  }
  // meta = o que os trechos somam (prova fica nos 21,1 km)
  const total = s.reduce((a, x) => a + (x.min / 60) * x.kmh, 0);
  // a distância do plano manda; se os trechos somam menos, ela segue no ritmo do último até completar
  return { segments: s, goalKm: type === 'race' ? km : Math.max(km, Math.round(total * 10) / 10) };
}

function buildBike(p, S) {
  const { type, min } = p;
  let s;
  if (type === 'aerobica') s = [seg(10, S.spin, 'Giro leve'), seg(min - 20, S.z2, 'Zona 2, respiração tranquila'), seg(10, S.spin, 'Giro leve')];
  else if (type === 'leve') {
    const w = min <= 30 ? 5 : 10;
    s = [seg(w, S.spin, 'Giro leve'), seg(min - 2 * w, S.z2, 'Zona 2'), seg(w, S.spin, 'Giro leve')];
  } else s = [seg(5, S.spin, 'Giro leve'), seg(min - 10, S.z2, 'Zona 2'), seg(5, S.spin, 'Giro leve')];
  const km = s.reduce((a, x) => a + (x.min / 60) * x.kmh, 0);
  return { segments: s, goalKm: Math.round(km * 10) / 10 };
}
