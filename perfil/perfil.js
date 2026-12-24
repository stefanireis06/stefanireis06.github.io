// Perfil: visitante por padrão; com um código, o progresso fica guardado neste navegador.
// Não há servidor: cada código é uma gaveta no localStorage, e o link "levar" carrega o progresso para outro aparelho.
// O mesmo código serve para todos os apps do site. Ele separa progressos, não é senha.
const Perfil = (() => {
  const APP = document.currentScript.dataset.app, QUEM = 'perfil:quem', gaveta = c => `perfil:${APP}:${c}`;
  const limpo = c => String(c || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 24);
  const le = (o, k) => { try { return o().getItem(k); } catch { return null; } }, L = () => localStorage, V = () => sessionStorage;
  const grava = (o, k, v) => { try { o().setItem(k, v); return true; } catch { return false; } };
  const objeto = t => { try { const o = JSON.parse(t || 'null'); return o && typeof o === 'object' && !Array.isArray(o) ? o : null; } catch { return null; } };
  const para64 = s => btoa(Array.from(new TextEncoder().encode(s), b => String.fromCharCode(b)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const de64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
  let codigo = limpo(le(L, QUEM)), trava = false, aviso = '';
  let op = { junta: (a, b) => b, leva: d => d, resumo: () => '', oque: 'progresso', nota: '', adota: null };
  const ler = () => objeto(codigo ? le(L, gaveta(codigo)) : le(V, gaveta('')));
  const por = d => { if (trava) return; const t = JSON.stringify(d); codigo ? grava(L, gaveta(codigo), t) : grava(V, gaveta(''), t); };
  const recarrega = () => { trava = true; location.reload(); };

  // chegou por um link de outro aparelho
  function chegada() {
    const m = /^#trazer=([\w-]+)$/.exec(location.hash); if (!m) return;
    history.replaceState(null, '', location.pathname + location.search);
    let p; try { p = objeto(de64(m[1])); } catch {}
    const c = limpo(p?.c), d = p?.d && typeof p.d === 'object' ? p.d : null;
    if (p?.a !== APP || c.length < 4 || !d) { aviso = 'Esse link não abriu. Copie de novo no outro aparelho, inteiro.'; return; }
    const aqui = objeto(le(L, gaveta(c))), fim = aqui ? op.junta(aqui, d) : d;
    if (!fim) return;
    if (!grava(L, gaveta(c), JSON.stringify(fim)) || !grava(L, QUEM, c)) { aviso = 'Este navegador não deixou guardar. Saia da janela anônima e abra o link de novo.'; return; }
    codigo = c; aviso = 'Pronto, seu progresso chegou neste aparelho.';
  }

  const css = `.pf{width:min(400px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;border:0;border-radius:var(--pf-r,20px);padding:24px;background:var(--pf-b,#171C28);color:#fff;font-family:inherit;font-size:16px;line-height:24px;box-shadow:0 0 0 1px rgba(255,255,255,.16),0 24px 64px rgba(0,0,0,.5)}
.pf::backdrop{background:rgba(6,8,14,.6)}.pf h2{margin:0 48px 8px 0;font-size:26px;line-height:32px;font-weight:400;letter-spacing:-.03em;overflow-wrap:anywhere}.pf p{margin:0;font-size:16px;line-height:24px;font-weight:400;color:#C9D0DA}
.pf form{display:grid;gap:12px;margin:20px 0 0}.pf label{font-size:16px}.pf input{width:100%;height:52px;margin-top:6px;padding:0 16px;font:inherit;font-size:20px;letter-spacing:.04em;text-transform:uppercase;color:#fff;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.4);border-radius:calc(var(--pf-r,20px)*.6)}
.pf button{font:inherit;color:inherit;border:0;background:none;cursor:pointer}.pf .pf1,.pf .pf2{width:100%;min-height:52px;padding:8px 16px;text-align:center;font-weight:500;border-radius:calc(var(--pf-r,20px)*1.4)}.pf .pf1{background:var(--pf-c,#fff);color:#14181A}.pf .pf2{box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)}
.pf .pfx{position:absolute;right:12px;top:12px;width:44px;height:44px;display:grid;place-items:center;border-radius:99px}.pf .pfm:empty{display:none}.pf .pfm{color:#fff}.pf .pfn{margin-top:16px;font-size:14px;line-height:20px}:where(.pfb){position:relative}.pfb{display:grid;place-items:center}.pfb i{position:absolute;width:6px;height:6px;border-radius:9px;background:var(--pf-c,#fff);right:10px;bottom:10px}`;
  const botao = (cls = '') => `<button type="button" class="pfb ${cls}" data-perfil aria-haspopup="dialog" aria-label="${codigo ? 'Seu código: ' + codigo : 'Tenho um código'}" title="${codigo ? 'Seu código' : 'Código'}"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6.5" cy="13.5" r="4"/><path d="M9.4 10.6L17 3M13.6 6.4l2.8 2.8"/></svg>${codigo ? '<i></i>' : ''}</button>`;

  document.head.append(Object.assign(document.createElement('style'), { textContent: css }));

  let dlg;
  function abre() {
    if (!dlg) { dlg = document.createElement('dialog'); dlg.className = 'pf'; dlg.setAttribute('aria-labelledby', 'pft'); document.body.append(dlg); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }); dlg.addEventListener('keydown', e => e.stopPropagation()); }
    const X = '<button type="button" class="pfx" aria-label="Fechar"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14"/></svg></button>';
    const nota = op.nota ? `<p class="pfn">${op.nota}</p>` : '', $ = s => dlg.querySelector(s);
    if (codigo) {
      const d = ler() || {}, leva = op.leva(d), link = location.origin + location.pathname + '#trazer=' + para64(JSON.stringify({ a: APP, c: codigo, d: leva }));
      dlg.innerHTML = `${X}<h2 id="pft">${codigo}</h2><p>${op.resumo(d)} Fica guardado neste navegador.</p><form><button class="pf1" type="submit">Copiar link para outro aparelho</button><button class="pf2" type="button" id="pfs">Sair do código</button><p class="pfm" role="status"></p></form><p class="pfn">O link leva uma cópia de como está agora. Vale guardar um de vez em quando: se o navegador limpar os dados do site, é ele que traz tudo de volta.</p>${nota}`;
      $('form').onsubmit = async e => { e.preventDefault(); const m = $('.pfm'); try { await navigator.clipboard.writeText(link); m.textContent = 'Link copiado. Abra no outro aparelho.'; } catch { m.textContent = 'Copie este link:'; const i = document.createElement('input'); i.readOnly = true; i.value = link; i.style.textTransform = 'none'; i.setAttribute('aria-label', 'Link'); m.append(i); i.select(); } };
      $('#pfs').onclick = () => { try { localStorage.removeItem(QUEM); sessionStorage.removeItem(gaveta('')); } catch {} recarrega(); };
    } else {
      dlg.innerHTML = `${X}<h2 id="pft">Você está como visitante</h2><p>Dá para usar tudo, mas o que você fizer some ao fechar a página. Com um código, seu ${op.oque} fica guardado.</p><form><label>Seu código<input id="pfc" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" required></label><p class="pfm" role="status"></p><button class="pf1" type="submit">Entrar</button></form><p class="pfn">É novo? Invente um, com 4 letras ou números no mínimo. Ele separa o seu ${op.oque} do de outras pessoas, mas não é uma senha.</p>${nota}`;
      let novo = ''; const i = $('#pfc'), b = $('.pf1'), m = $('.pfm'); i.oninput = () => { novo = ''; b.textContent = 'Entrar'; m.textContent = ''; };
      $('form').onsubmit = async e => {
        e.preventDefault(); const c = limpo(i.value); if (c.length < 4) return void (m.textContent = 'Use pelo menos 4 letras ou números.');
        const tem = objeto(le(L, gaveta(c)));
        if (!tem && novo !== c) { novo = c; b.textContent = 'Criar ' + c; m.textContent = 'Esse código ainda não existe neste aparelho. Se você já usa em outro, traga pelo link de lá. Se é novo, é só criar.'; return; }
        // quem cria um código leva junto o que já fez como visitante
        if ((!tem && !grava(L, gaveta(c), JSON.stringify(ler() || {}))) || !grava(L, QUEM, c)) return void (m.textContent = 'Este navegador não deixou guardar. Saia da janela anônima e tente de novo.');
        if (!tem && op.adota) { trava = true; b.disabled = true; try { await op.adota(c); } catch {} }
        try { sessionStorage.removeItem(gaveta('')); } catch {} navigator.storage?.persist?.().catch(() => {}); recarrega();
      };
    }
    $('.pfx').onclick = () => dlg.close(); dlg.showModal(); if (!codigo) $('#pfc').focus();
  }
  document.addEventListener('click', e => { if (e.target.closest('[data-perfil]')) abre(); });
  addEventListener('hashchange', e => { if (/^#trazer=/.test(location.hash)) { e.stopImmediatePropagation(); recarrega(); } });
  return { configura(o) { Object.assign(op, o); chegada(); }, ler, por, botao, recarrega, get codigo() { return codigo; }, get aviso() { const a = aviso; aviso = ''; return a; } };
})();
