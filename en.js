/* Versão em inglês dos projetos, para visitantes: abra com ?lang=en.
   Cada projeto tem o seu en.js com um dicionário { 'texto em português': 'text in English' } e chama EN.liga(dicionário, padrões).
   O que não estiver no dicionário fica em português; nada quebra. */
(() => {
  const on = new URLSearchParams(location.search).get('lang') === 'en' || (() => { try { return new URLSearchParams(location.search).get('lang') !== 'pt' && sessionStorage.getItem('lang' + location.pathname) === 'en'; } catch { return false; } })();
  const EN = self.EN = { on, t: s => s, liga() {} };
  if (!on) return;
  try { sessionStorage.setItem('lang' + location.pathname, 'en'); } catch {}
  document.documentElement.lang = 'en';
  let dic = new Map(), pads = [];
  const limpa = s => s.replace(/\s+/g, ' ').trim();
  EN.t = s => {
    if (typeof s !== 'string') return s;
    const k = limpa(s); if (!k) return s;
    let r = dic.get(k);
    if (r === undefined) for (const [re, por] of pads) if (re.test(k)) { r = k.replace(re, por); break; }
    return r === undefined ? s : (s.match(/^\s*/)[0] && ' ') + r + (s.match(/\s*$/)[0] && ' ');
  };
  const ATR = ['aria-label', 'title', 'placeholder', 'alt', 'aria-valuetext', 'content'], FORA = 'SCRIPT,STYLE,TEXTAREA,[data-pt]';
  const no = n => {
    if (n.nodeType === 3) { if (n.parentElement?.closest(FORA)) return; const r = EN.t(n.data); if (r !== n.data) n.data = r; return; }
    if (n.nodeType !== 1 || n.matches('SCRIPT,STYLE')) return;
    for (const a of ATR) if (n.hasAttribute(a)) { const v = n.getAttribute(a), r = EN.t(v); if (r !== v) n.setAttribute(a, r); }
    for (const c of n.childNodes) no(c);
  };
  /* os textos do código de cada pessoa (perfil/perfil.js), iguais em todos os projetos */
  EN.perfil = [
    [/^Seu código: (.+)$/, 'Your code: $1'], [/^É novo\? Invente um.*$/, 'New here? Make one up, with at least 4 letters or numbers. It keeps your work apart from other people\'s, but it is not a password.'],
    [/^Dá para usar tudo, mas o que você fizer some ao fechar a página\..*$/, 'Everything works, but what you make disappears when you close the page. With a code, it stays saved.'],
    [/^(.*) Fica guardado neste navegador\.$/, (_, a) => EN.t(a) + ' It is saved in this browser.'], [/^Criar (.+)$/, 'Create $1']
  ];
  const BASE = {
    'Esse link não abriu. Copie de novo no outro aparelho, inteiro.': 'That link did not open. Copy the whole link again on the other device.', 'Este navegador não deixou guardar. Saia da janela anônima e abra o link de novo.': 'This browser did not allow saving. Leave private mode and open the link again.',
    'Pronto, seu progresso chegou neste aparelho.': 'Done, your progress is on this device.', 'Tenho um código': 'I have a code', 'Seu código': 'Your code', 'Código': 'Code', 'Fechar': 'Close', 'Copiar link para outro aparelho': 'Copy link for another device', 'Sair do código': 'Leave this code',
    'O link leva uma cópia de como está agora. Vale guardar um de vez em quando: se o navegador limpar os dados do site, é ele que traz tudo de volta.': 'The link carries a copy of how things are now. Keep one from time to time: if the browser clears the site data, it brings everything back.',
    'Link copiado. Abra no outro aparelho.': 'Link copied. Open it on the other device.', 'Copie este link:': 'Copy this link:', 'Você está como visitante': 'You are here as a guest', 'Entrar': 'Enter', 'Use pelo menos 4 letras ou números.': 'Use at least 4 letters or numbers.',
    'Esse código ainda não existe neste aparelho. Se você já usa em outro, traga pelo link de lá. Se é novo, é só criar.': 'That code is not on this device yet. If you use it elsewhere, bring it with the link from there. If it is new, just create it.', 'Este navegador não deixou guardar. Saia da janela anônima e tente de novo.': 'This browser did not allow saving. Leave private mode and try again.'
  };
  EN.liga = (d, p = []) => {
    dic = new Map(Object.entries({ ...BASE, ...d }).map(([k, v]) => [limpa(k), v])); pads = p;
    no(document.documentElement);
    new MutationObserver(l => { for (const m of l) { if (m.type === 'childList') m.addedNodes.forEach(no); else if (m.type === 'attributes') no1(m.target, m.attributeName); else no(m.target); } })
      .observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATR });
  };
  const no1 = (e, a) => { const v = e.getAttribute(a); if (v === null) return; const r = EN.t(v); if (r !== v) e.setAttribute(a, r); };
})();
