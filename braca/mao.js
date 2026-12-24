// Mãos: liga a câmera e devolve até duas mãos por quadro, já espelhadas.
// Cada mão: c = centro da palma (0 a 1 na imagem), g = giro do pulso em graus.
const Mao = (() => {
  let hands, pronto, fluxo, ligada = false, ult = [];
  const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(Error(src)); document.head.append(s); });
  // o servidor só entrega tipos conhecidos, então modelos e dados vão com final .wasm
  const url = f => '../libras/m/' + f + (/\.(tflite|binarypb|data)$/.test(f) ? '.wasm' : '');
  const carregar = () => pronto ||= (async () => {
    await script('../libras/m/hands.js');
    hands = new Hands({ locateFile: url });
    hands.setOptions({ maxNumHands: 2, modelComplexity: matchMedia('(pointer:coarse)').matches ? 0 : 1, minDetectionConfidence: .5, minTrackingConfidence: .5 });
    hands.onResults(r => ult = r.multiHandLandmarks || []);
    const c = document.createElement('canvas'); c.width = c.height = 64; c.getContext('2d').fillRect(0, 0, 64, 64);
    await hands.send({ image: c });
  })().catch(e => { pronto = null; throw e; });
  function ler(pts, asp) {
    const q = pts.map(a => [1 - a.x, a.y]), m = i => q[i], c = [(m(0)[0] + m(5)[0] + m(17)[0]) / 3, (m(0)[1] + m(5)[1] + m(17)[1]) / 3];
    const t = Math.hypot((m(9)[0] - m(0)[0]) * asp, m(9)[1] - m(0)[1]); return { c, g: Math.atan2((m(9)[0] - m(0)[0]) * asp, m(0)[1] - m(9)[1]) * 180 / Math.PI, t,
      // p = quanto o polegar está longe do indicador, em tamanhos de palma; pc = o ponto da pinça
      p: Math.hypot((m(4)[0] - m(8)[0]) * asp, m(4)[1] - m(8)[1]) / (t || 1), pc: [(m(4)[0] + m(8)[0]) / 2, (m(4)[1] + m(8)[1]) / 2] };
  }
  async function ligar(video, aoVer) {
    if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(Error('sem câmera'), { name: 'NotAllowedError' });
    fluxo = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } } });
    ligada = true;
    try { video.srcObject = fluxo; await video.play(); await carregar(); } catch (e) { desligar(video); throw e; }
    (async () => {
      while (ligada) {
        if (video.readyState >= 2 && !document.hidden) {
          try { await hands.send({ image: video }); } catch (e) { console.error(e); }
          if (!ligada) break;
          let hs = ult.map(p => ler(p, video.videoWidth / video.videoHeight));
          // o leitor às vezes vê a mesma mão duas vezes: fica só uma
          if (hs.length === 2 && Math.hypot(hs[0].c[0] - hs[1].c[0], hs[0].c[1] - hs[1].c[1]) < hs[0].t * .35) hs = [hs[0]];
          aoVer(hs.sort((a, b) => a.c[0] - b.c[0]), performance.now());
        }
        await new Promise(r => setTimeout(r, 6));
      }
    })();
  }
  function desligar(video) { ligada = false; fluxo?.getTracks().forEach(t => t.stop()); fluxo = null; video.srcObject = null; }
  return { ligar, desligar, ler, get ligada() { return ligada; }, get fluxo() { return fluxo; } };
})();
