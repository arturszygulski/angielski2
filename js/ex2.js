/* Nowy design „Siatka 4×8” — ekran ćwiczenia (podgląd: tylko adres ?ui=new).
   Ten plik NIE zmienia logiki ćwiczenia. app.js rysuje ćwiczenie jak zawsze (te same elementy, te same id,
   ta sama obsługa kliknięć i klawiszy), a ExNew.layout() tylko układa je w siatce 8×4:
   - elementy wyświetlające (#timer, #combo, pasek, skala słowa, karta main.ex-card) są PRZENOSZONE do pól siatki,
   - przyciski działań dostają w polach siatki „zastępców”, którzy klikają oryginał (oryginał zostaje ukryty na swoim miejscu).
   Nie czyta i nie zapisuje danych użytkownika. */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const svg = (d, sz, sw) => '<svg viewBox="0 0 24 24" width="' + (sz || 20) + '" height="' + (sz || 20) + '" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  const I = {
    back: '<path d="M15 6l-6 6 6 6"/>',
    speaker: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>',
    hint: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5V14M12 17h.01"/>',
    idk: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
    known: '<path d="M2.5 12.5l4.5 4.5L16 7.5M11.5 16l1 1L21.5 7.5"/>', // upd463: Umiem to = podwójny ptaszek
    explain: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5V14M12 17h.01"/>',
    simp: '<path d="M4 7h16M7 12h10M10 17h4"/>',
    hard: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.8 2.5-5 .3 1.7 1 2.6 2 3 .4-3-.3-5.7.5-8z"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.2v5.6l4.8-2.8z"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M7 7l10 10M17 7L7 17"/>',
    chart: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    ai: '<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01"/>'
  };
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  function cellAt(g, b, c, r, w, h, bg, cls) {
    const e = el('section', 'hx-c ' + (cls || '')); e.dataset.b = b;
    e.style.gridColumn = c + '/span ' + w; e.style.gridRow = r + '/span ' + h; if (bg) e.style.background = bg;
    g.appendChild(e); return e;
  }
  /* zastępca: nowy przycisk w polu siatki, klika ukryty oryginał (ta sama funkcja, te same skróty) */
  function proxy(cell, orig, html, tip) {
    if (!orig) return null;
    const b = el('button', 'hx-px', html); b.type = 'button';
    if (tip) b.title = tip;
    { const kc = b.querySelector('.hx-kc'); if (kc) { const k = kc.textContent.trim(); if (k && (b.title || '').indexOf(k) < 0) b.title = (b.title || '') + ' (' + k + ')'; } } // upd433: skrót tylko w dymku
    const sync = () => { b.disabled = !!orig.disabled; b.classList.toggle('on', orig.classList.contains('pressed') || orig.getAttribute('aria-pressed') === 'true'); };
    sync();
    b.addEventListener('click', e => { e.preventDefault(); if (!orig.disabled) orig.click(); setTimeout(sync, 60); });
    orig.classList.add('hx-hid');
    cell.appendChild(b); cell.classList.add('hx-btn');
    return b;
  }
  const big = (ic, title, sub, key, icCls) => (key ? '<span class="hx-kc">' + key + '</span>' : '') +
    '<span class="hx-ic' + (icCls ? ' ' + icCls : '') + '">' + svg(ic) + '</span><span class="hx-bt"><b>' + title + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</span>';

  function layout(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap'), main = app.querySelector('main.ex-card');
    if (!wrap || !main) throw new Error('ExNew: brak planszy ćwiczenia');
    const $ = s => wrap.querySelector(s) || document.querySelector('.hx-g ' + s) || document.querySelector(s);
    const ph = ctx.phase, fb = ph === 'feedback';
    const g = el('div', 'hx-g'), root = el('div', 'xn');
    root.appendChild(g); wrap.parentNode.insertBefore(root, wrap); root.appendChild(el('div', 'hx-ver', 'v. ' + esc(ctx.ver)));

    /* rząd 1: Przerwij · tytuł · postęp · słowo · moduł ikon */
    const cq = cellAt(g, 'Q', 1, 1, 1, 1, '', 'hx-quit');
    proxy(cq, $('#quit'), '<span class="hx-kc">Esc</span><span class="hx-ic soft">' + svg(I.back, 22, 2) + '</span>', 'Przerwij (Esc)'); // upd430: bez napisu „Przerwij” (dymek zostaje)
    /* upd425: tytuł żółty 2×1, plakietka typu w osobnym module obok */
    const ct = cellAt(g, 'T', 2, 1, 1, 1, '#F9D56E', 'hx-title hx-ytl'); // upd428: tytuł 1×1
    const tb = $('.ex-title b'), tsub = $('.ex-title > span'), tg = main.querySelector('.ex-top .tag');
    const sub = (tsub ? tsub.textContent : '') + (ctx.guideStep ? ' · ' + ctx.guideStep : '');
    ct.innerHTML = '<h1>' + esc(tb ? tb.textContent : '') + '</h1>';
    const ctg = cellAt(g, 'TG', 3, 1, 2, 1, '', 'hx-tgc'); // upd428: podtytuł (Krok po kroku…) + typ ćwiczenia obok tytułu, 2 moduły
    { /* upd463: porządek — moduły „etykieta + wartość”, wyrównane do dołu; bez nazwy typu (jest w tytule) i bez trudności zdania */
      const parts = tg ? tg.textContent.split(' · ').map(x => x.trim()).filter(Boolean) : [];
      const lvl = parts.find(x => /^(PRE-)?[ABC][12]$/.test(x));
      const flags = parts.slice(1).filter(x => x !== lvl && !/^ZDANIE (ŁATWE|ŚREDNIE|TRUDNE)$/.test(x) && x !== 'ZDANIE Z POLSKIEGO' && !(ctx.stub && (/^(TWÓJ PROBLEM|UPARTY BŁĄD)$/.test(x) || parts.indexOf(x) === 2)));
      let l1 = '', v1 = '';
      const gm = /^krok (\d+ z \d+)$/.exec(ctx.guideStep || '');
      const sb = (tsub ? tsub.textContent : '').trim();
      if (gm) { l1 = 'Krok po kroku'; v1 = gm[1]; }
      else if (sb) { const i = sb.indexOf(' · '), m = /^(.*\S)\s+(\d+(\/\d+)?)$/.exec(sb); if (i > 0) { l1 = sb.slice(0, i); v1 = sb.slice(i + 3); } else if (m) { l1 = m[1]; v1 = m[2]; } else if (sb.indexOf(': ') > 0) { l1 = sb.slice(0, sb.indexOf(': ')); v1 = sb.slice(sb.indexOf(': ') + 2); } else l1 = sb; }
      const blk = (l, v) => '<div class="hx-kv"><div class="hx-lbl">' + esc(l) + '</div>' + (v ? '<div class="hx-kvv' + (v.length > 10 ? ' sm' : '') + '">' + esc(v) + '</div>' : '') + '</div>';
      ctg.innerHTML = (l1 ? blk(l1, v1) : '') + (lvl || flags.length ? blk('Poziom' + (flags.length ? ' · ' + flags.join(' · ').toLowerCase() : ''), lvl || '') : '');
      ctg.classList.add('hx-kvs'); }
    const cp = cellAt(g, 'P', 5, 1, 2, 1, '', 'hx-sep hx-prog');
    if (ctx.gDots) { cp.innerHTML = ctx.gDots; cp.classList.add('hx-gprog'); } else { // upd461: w planie kropki wszystkich słów zamiast czasu bloku
      cp.innerHTML = '<div class="hx-lbl">' + esc(ctx.timerLabel) + '</div>';
      const row = el('div', 'hx-prow'); cp.appendChild(row);
      const tm = $('#timer'); if (tm) row.appendChild(tm);
      const cb = $('#combo'); if (cb) row.appendChild(cb);
      const bb = $('#blockbar'); const bar = bb ? bb.parentElement : $('.boss-bar');
      if (bar) cp.appendChild(bar); }
    const cw = cellAt(g, 'W', 7, 1, 1, 1, '', 'hx-sep hx-word');
    const ws = main.querySelector('.wscale');
    if (ws) { cw.innerHTML = '<div class="hx-lbl">' + (ctx.stub ? 'Twój problem' : ctx.sen ? 'Zdanie' : 'Słowo') + '</div>'; cw.appendChild(ws); const sn = ws.querySelector('.small-note'); if (sn) { cw.title = sn.textContent.trim().replace(/^(\d+)\/(\d+)/, 'etap $1 z $2'); sn.classList.add('hx-hidn'); } // upd463: bez „1/5” — kropki wystarczą, liczba w dymku
      /* upd425: skala słowa wg projektu — 5 kropek + tydzień (2×) + miesiąc (3×) */
      const wd = ws.querySelector('.wdots'), bk = ws.querySelector('.bk-path');
      if (wd) { const st = bk ? [...bk.children].map(s => s.classList.contains('on') ? 'on' : s.classList.contains('cur') ? 'cur' : '') : [];
        const wk = el('i', 'hx-wk ' + (st[1] || '')), mo = el('i', 'hx-mo ' + (st[2] || '')); wd.appendChild(wk); wd.appendChild(mo);
        if (bk) { const kn = st[3] === 'on' || st[3] === 'cur'; const lab = kn ? 'znam' : st[2] === 'cur' ? 'miesiąc' : st[1] === 'cur' ? 'tydzień' : ''; cw.title = kn ? 'Znasz to słowo' : 'etap 5 z 5' + (lab ? ' · czeka: ' + lab : ''); bk.replaceWith(el('span', 'small-note hx-hidn', '<b class="hx-wn">' + (kn ? 'znam' : '5/5') + '</b><span>' + (kn ? '' : lab ? 'czeka: ' + lab : '') + '</span>')); if (kn) wd.classList.add('hx-known'); } } }
    const cs = cellAt(g, 'SS', 8, 1, 1, 1, '', 'hx-sep hx-ss');
    cs.innerHTML = '<button class="hx-rbtn" data-hx="stats" title="Statystyki">' + svg(I.chart, 22) + '</button><button class="hx-rbtn" data-hx="settings" title="Ustawienia">' + svg(I.gear, 22) + '</button>' +
      '<button class="hx-rbtn ai" data-hx="ai" title="Zapytaj AI (Alt+Q)">' + svg(I.ai, 22) + '</button><div class="hx-kon"><span id="syncChipBox">' + ctx.chips.sync + '</span><span id="aiChipBox">' + ctx.chips.ai + '</span><span id="gChipBox">' + ctx.chips.g + '</span><span id="pronChipBox">' + ctx.chips.pron + '</span></div>';
    cs.querySelectorAll('[data-hx]').forEach(b => { if (b.dataset.hx === 'ai') b.onclick = () => ctx.ai(); else { b.disabled = true; b.title += ' — po zakończeniu sesji'; } });

    /* rzędy 2–3: karta 6×2 */
    const cc = cellAt(g, 'C', 1, 2, 8, 2, '#FFFFFF', 'hx-card'); // upd425: biały panel na całą szerokość
    const top = main.querySelector(':scope > .ex-top'); if (top) top.classList.add('hx-hid');
    main.style.minHeight = '';
    cc.appendChild(main);
    if (fb) {
      cc.classList.add('res-' + ctx.res);
      cc.style.background = '#FFFFFF'; // upd425: panel zostaje biały — kolor wyniku tylko w linijce wyniku
      const pop = main.querySelector(':scope > .fb-pop');
      if (pop) { pop.classList.add('hx-pop'); main.insertBefore(pop, main.firstChild); }
      else { const fbl = main.querySelector(':scope > .fb'); if (fbl) main.insertBefore(fbl, main.firstChild); }
      const lab = main.querySelector('.answer-box > label'); if (lab) lab.textContent = 'Ty:';
      { const fo = main.querySelector('.fb-own'), ab = main.querySelector('.answer-box'); if (fo && ab) ab.insertAdjacentElement('afterend', fo); } // upd469: „Twoje: …” pod „Ty:”
      /* upd432: po odpowiedzi zdanie całe — luka wypełniona; przy dobrej odpowiedzi Twoje słowo w kolorze oceny */
      const fv = main.querySelector('.fb[class*="lv-"]'), lvc = fv ? (fv.className.match(/lv-(\w+)/) || [])[1] : '';
      main.querySelectorAll('.sentence .gap:not(.dots), .ex-s .gap:not(.dots)').forEach(gp => {
        if (!gp.textContent.replace(/[_\s]/g, '')) return;
        gp.classList.add('hx-fill'); if (lvc) gp.classList.add('lv-' + lvc);
        const a = (ctx.fbAns || '').trim();
        const nW = s => s.trim().split(/\s+/).filter(Boolean).length; // upd460: wpisane słowo wstawiamy tylko, gdy ma tyle słów co luka (np. phrasal verb: wpisana sama partykuła — zostaje pełne „requires of”)
        if (ctx.fbKind === 'ok' && a && nW(a) === nW(gp.textContent) && a.length < 40) gp.textContent = a;
      });
      if (ctx.fbKind === 'ok' && main.querySelector('.gap.hx-fill')) { const ab2 = main.querySelector('.answer-box'); if (ab2) ab2.classList.add('hx-hid'); } // „Ty:” = to samo słowo, które już jest w zdaniu
      /* upd427: bez powtórzeń — gdy w okienku oceny jest już „Ty:”, dolne pole z odpowiedzią znika; „Ty:” znika, gdy odpowiedź = poprawne zdanie; licznik „Twojego problemu” jest w module Słowo w rzędzie 1 */
      const pty = main.querySelector('.pop-ty'), pops = main.querySelector('.pop-s'), abx = main.querySelector('.answer-box');
      const norm = s => (s || '').toLowerCase().replace(/^ty:\s*/, '').replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
      if (pty && abx) abx.classList.add('hx-hid');
      /* upd428: ocena tłumaczenia — „Dobrze!” na górze, potem zdanie angielskie, na końcu polskie małym drugim fontem */
      const popE = main.querySelector('.hx-pop'), fbE = popE && popE.querySelector(':scope > .fb'), plE = main.querySelector('.pl-sent');
      if (popE && pops) { cc.classList.add('hx-trfb'); if (fbE) popE.insertBefore(fbE, popE.firstChild); if (plE) popE.appendChild(plE); }
      /* upd429: zdanie angielskie tylko raz — z opisu oceny znika powtórzone poprawne zdanie (zostaje samo wyjaśnienie) */
      if (fbE && pops) [...fbE.querySelectorAll('span > b')].slice(1).forEach(b => { if (norm(b.textContent) !== norm(pops.textContent)) return; const nx = b.nextSibling; if (nx && nx.nodeType === 3) { nx.nodeValue = nx.nodeValue.replace(/^\s*[—–-]\s*/, ''); if (nx.nodeValue) nx.nodeValue = nx.nodeValue.charAt(0).toUpperCase() + nx.nodeValue.slice(1); } b.remove(); });
      if (pty && pops && norm(pty.textContent) === norm(pops.textContent)) pty.classList.add('hx-hid');
      main.querySelectorAll('.ub-msg').forEach(m => { if (/: dobrze — \d+\/\d+ dni bez błędu\.$/.test(m.textContent.trim())) m.classList.add('hx-hid'); });
    }

    /* boki 2×2 i dolny rząd */
    const side = (b, c, r, bg, cls) => cellAt(g, b, c, r, 1, 1, bg, cls);
    /* upd425: ikony w prawym górnym rogu białego panelu (Filmy, Odsłuchaj) — bez opisu i skrótu, większe */
    const tri = el('div', 'hx-cic'); cc.appendChild(tri);
    const icb = (o, ic, tip) => { if (!o) return null; const w = el('div', 'hx-cicw'); tri.appendChild(w); return proxy(w, o, '<span class="hx-ic">' + svg(ic, 26) + '</span>', tip); };
    const ygA = $('#ygBtn'); icb(ygA, I.film, 'Filmy — słowo w filmach (' + (fb ? 'V' : 'Alt+V') + ')');
    const spA = $('#speak'); const spb = icb(spA, I.speaker, 'Odsłuchaj (' + (fb ? 'S' : 'Alt+S') + ')' + (ctx.voice ? ' · ' + ctx.voice() + ' · kliknij znowu — inny lektor' : ''));
    if (spA && spA.classList.contains('play-big')) spA.classList.remove('hx-hid'); // Dyktando: duży przycisk zostaje też w karcie
    if (spb && ctx.voice) spb.addEventListener('click', () => setTimeout(() => { spb.title = 'Odsłuchaj (Alt+S) · ' + ctx.voice() + ' · kliknij znowu — inny lektor'; }, 80));
    /* rząd 4: kafelki 1×1 dosunięte do prawej (puste pola bez kresek), główny przycisk w c8 */
    const place = (items) => { const its = items.filter(x => x.o); let c = 8 - its.length; its.forEach((x, i) => { const e = cellAt(g, x.b, c + i, 4, 1, 1, '', 'hx-act1' + (x.cls ? ' ' + x.cls : '') + (i || x.sep ? ' hx-sep' : '')); x.fn ? x.fn(e) : proxy(e, x.o, big(x.ic, x.lab, '', x.key), x.tip); }); return 8 - its.length; };
    if (!fb) {
      const un = $('#unsure'), sk = $('#skip'), h = $('#hint');
      const hn = [...main.querySelectorAll('.small-note')].find(n => /^Najpierw z pamięci/.test(n.textContent.trim())); // upd463: opis podpowiedzi tylko w dymku
      const hTip = hn ? 'Podpowiedź — ' + hn.textContent.trim().replace(/^Najpierw z pamięci · podpowiedź:\s*/, '') + ' (Alt+P)' : 'Podpowiedź (Alt+P)'; if (hn) hn.classList.add('hx-hidn');
      const zg = un ? { b: 'Z', o: un, cls: 'hx-un hx-un1', fn: e => proxy(e, un, '<span class="hx-kc">Alt+N</span><span class="hx-sw"><i></i></span><span class="hx-bt"><b>Zgaduję</b></span>', 'Zgaduję — nie jestem pewien, wróci szybciej (Alt+N)') }
        : { b: 'Z', o: sk, ic: '<path d="M5 6l7 6-7 6M13 6l7 6-7 6"/>', lab: 'Pomiń', key: 'Alt+K', tip: 'Pomiń — nie mogę teraz mówić (Alt+K)' };
      const c0 = place([zg,
        { b: 'S2', o: h, ic: I.hint, lab: esc(h ? (h.dataset.tip || h.getAttribute('aria-label') || 'Podpowiedź').replace(/ ·.*$/, '').replace(/\s*\(.*$/, '') : ''), key: 'Alt+P', tip: hTip },
        { b: 'S3', o: $('#idk'), ic: I.idk, lab: 'Nie wiem', key: 'Alt+W', tip: 'Nie wiem (Alt+W)' },
        { b: 'S4', o: $('#known'), ic: I.known, lab: 'Umiem to', key: 'Alt+↵', tip: 'Umiem to (Alt+Enter)' }].map((x, i) => Object.assign(x, { sep: true })));
      /* skróty po lewej */
      const k = cellAt(g, 'K', 1, 4, Math.max(1, c0 - 1), 1, '', 'hx-keys');
      const notes = [...main.querySelectorAll('.small-note')].filter(n => n.querySelector('.kbd') && !n.closest('.answer-box'));
      notes.forEach(n => { n.innerHTML = n.innerHTML.replace(/\s+·\s+/g, '<br>'); k.appendChild(n); }); // upd444: każda podpowiedź klawiszy od nowej linii
      const ch = cellAt(g, 'CH', 8, 4, 1, 1, '#E3EED3', 'hx-act1 hx-main1');
      const chk = $('#check');
      if (chk) proxy(ch, chk, big('<path d="M5 12.5l4.5 4.5L19 7"/>', 'Sprawdź', '', 'Enter'), 'Sprawdź (Enter)');
      else if (ctx.checking) ch.innerHTML = '<span class="hx-bt"><b>AI sprawdza…</b></span>';
      else if (ctx.choice) ch.innerHTML = '<span class="hx-bt dim"><b>Sprawdź</b><small>wybierz 1–4</small></span>';
      else ch.style.background = ''; // brak działania (np. Powiedz to przed nagraniem) — pole bez koloru
    } else {
      const hk = $('#hkBtn'), ex = $('#exBtn'), smp = $('#simpBtn');
      /* upd428: Zdanie złe? · Usuń z nauki · Wyjaśnij — same ikony w jednym kafelku 1×1 przed Dalej (skróty w dymkach) */
      const ico = [['repBtn', I.flag, 'Zdanie jest złe? (X)'], ['trashBtn', I.trash, 'Usuń z nauki (Del)'], ['exBtn', I.explain, (ex && ex.textContent.indexOf('Zwi') === 0 ? 'Zwiń wyjaśnienie' : ctx.ask ? 'Dopytaj AI' : 'Wyjaśnij — AI wyjaśni, możesz dopytać') + ' (E)']].filter(x => $('#' + x[0]));
      const nIc = ico.length ? 1 : 0;
      const c0 = place([
        { b: 'IC0', o: hk, fn: e => { hk.className = 'hx-px hk-btn'; hk.innerHTML = big(I.bulb, 'Haczyk', '', 'H'); hk.title = 'Haczyk — jak zapamiętać (H)'; e.appendChild(hk); e.classList.add('hx-btn'); } }, // haczyk: okienko przy przycisku — przenosimy oryginał
        { b: 'S2', o: smp, fn: e => { proxy(e, smp, big(I.simp, 'Uprość', '', 'Z') + (smp.querySelector('.rec-dot') ? '<i class="hx-rec" title="To zdanie nie wychodzi kilka razy — spróbuj prostszej wersji"></i>' : ''), 'Uprość — prostsza wersja zdania (Z)'); } },
        { b: 'S3', o: $('#hardBtn'), ic: I.hard, lab: 'Trudne', key: 'T', tip: 'Trudne — niech wraca częściej (T)' },
        { b: 'KN', o: $('#known'), ic: I.known, lab: 'Umiem to', key: 'Alt+↵', tip: 'Umiem to — słowo do znanych, nie będzie wracać (Alt+Enter)' },
        { b: 'ICS', o: nIc ? ico : null, sep: true, fn: e => { e.classList.add('hx-icos'); const w = el('div', 'hx-icg'); e.appendChild(w); ico.forEach(x => { const d = el('div', 'hx-icw2'); w.appendChild(d); proxy(d, $('#' + x[0]), '<span class="hx-ic">' + svg(x[1], 22) + '</span>', x[2]); }); } }]);
      const nx = cellAt(g, 'NX', 8, 4, 1, 1, '#E3EED3', 'hx-act1 hx-main1');
      proxy(nx, $('#next'), big('<path d="M5 12h14M13 6l6 6-6 6"/>', 'Dalej', '', 'Enter'), 'Dalej (Enter)');
      main.querySelectorAll('.ctl-sep').forEach(x => x.classList.add('hx-hid'));
    }
    /* rząd przycisków w karcie: zostaje tylko, gdy są w nim przyciski bez miejsca w siatce (np. Cofnij, Spróbuj ponownie) */
    main.querySelectorAll('.ctl-row, .row.center').forEach(r => {
      const vis = [...r.querySelectorAll('button')].filter(b => !b.classList.contains('hx-hid'));
      if (!vis.length && !r.querySelector('.small-note:not(.hx-hid)')) r.classList.add('hx-hid');
    });

    wrap.remove();
    /* skalowanie jak na stronie głównej */
    const v = root.querySelector('.hx-ver');
    const zoom = () => { if (!document.body.contains(g)) { removeEventListener('resize', zoom); return; } const z = Math.min(1, (innerWidth - 80) / 1360, (innerHeight - 70) / 680); g.style.zoom = z; v.style.zoom = z; };
    zoom(); addEventListener('resize', zoom);
    const h1 = ct.querySelector('h1'); if (h1) { let f = 30; const fs = () => h1.style.setProperty('font-size', f + 'px', 'important'); fs(); while ((h1.scrollWidth > h1.clientWidth || h1.scrollHeight > 76) && f > 16) { f--; fs(); } }
    main.scrollTop = 0;
    const inp = document.getElementById('ans'); if (inp && !inp.disabled && ph === 'answer') { try { inp.focus({ preventScroll: true }); } catch (e) { } }
    return root;
  }
  /* ---------- Podsumowanie sesji (upd374): te same elementy, siatka 8×4 wg makiety ---------- */
  function result(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap.rs');
    if (!wrap) throw new Error('ExNew: brak podsumowania');
    const q = s => wrap.querySelector(s);
    const g = el('div', 'hx-g'), root = el('div', 'xn xr');
    root.appendChild(g); root.appendChild(el('div', 'hx-ver', 'v. ' + esc(ctx.ver)));
    wrap.parentNode.insertBefore(root, wrap);
    /* rząd 1 */
    const h1 = q('header h1'), sub = q('header p');
    const ct = cellAt(g, 'T', 1, 1, 3, 1, '', 'hx-rtitle');
    const gl = q('.rs-goal'), gb = gl && gl.querySelector('.gbar > div');
    ct.innerHTML = '<h1>' + esc(h1 ? h1.textContent : '') + '</h1><p>' + esc(sub ? sub.textContent : '') + '</p>' +
      '<div class="hx-goal"><span>Cel ' + ctx.goal + ' min</span><span class="hx-gb"><i style="width:' + (gb ? gb.style.width : '0') + '"></i></span><span>' + esc(ctx.goalTxt) + '</span></div>';
    const ks = [...wrap.querySelectorAll('.rs-k')].map(k => [k.querySelector('b').textContent, k.querySelector('span').textContent]).filter(k => k[1] !== 'seria');
    const nrs = rows => '<div class="hx-nrs">' + rows.map(r => '<div class="hx-nr"><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>').join('') + '</div>';
    cellAt(g, 'K1', 4, 1, 2, 1, '', 'hx-sep hx-kp').innerHTML = nrs(ks.slice(0, 3));
    cellAt(g, 'K2', 6, 1, 2, 1, '', 'hx-sep hx-kp').innerHTML = nrs(ks.slice(3));
    const cs = cellAt(g, 'SS', 8, 1, 1, 1, '', 'hx-sep hx-ss');
    cs.innerHTML = '<button class="hx-rbtn" data-hx="stats" title="Statystyki (T)">' + svg(I.chart, 22) + '</button><button class="hx-rbtn" data-hx="settings" title="Ustawienia (O)">' + svg(I.gear, 22) + '</button>' +
      '<button class="hx-rbtn ai" data-hx="ai" title="Zapytaj AI (Alt+Q)">' + svg(I.ai, 22) + '</button><div class="hx-kon"><span id="syncChipBox">' + ctx.chips.sync + '</span><span id="aiChipBox">' + ctx.chips.ai + '</span><span id="gChipBox">' + ctx.chips.g + '</span><span id="pronChipBox">' + ctx.chips.pron + '</span></div>';
    cs.querySelectorAll('[data-hx]').forEach(b => b.onclick = () => ctx.nav(b.dataset.hx));
    /* rzędy 2–3: wydarzenia (tylko gdy są) · Z czym był kłopot · Dziś nowe */
    const ev = [...wrap.querySelectorAll(':scope > .fb')], badges = [...wrap.querySelectorAll(':scope > .rs-sec')].filter(x => x.querySelector('.badges'));
    const tr = q('.rs-trouble'), nw = q('#rsNew');
    let c0 = 1;
    if (ev.length || badges.length) {
      const ce = cellAt(g, 'EV', 1, 2, 2, 2, '#E3EED3', 'hx-ev'); c0 = 3;
      ev.forEach(e => { e.classList.add('hx-evi'); ce.appendChild(e); });
      badges.forEach(b => ce.appendChild(b));
    }
    const wT = c0 === 1 ? 4 : 3, wN = 8 - c0 + 1 - wT;
    const ctr = cellAt(g, 'TR', c0, 2, wT, 2, '#D9E6C6', 'hx-list');
    if (tr) ctr.appendChild(tr); else ctr.innerHTML = '<section class="rs-sec"><h2>Z czym był kłopot</h2><p class="hx-empty">Nic — wszystko poszło gładko.</p></section>';
    const cnw = cellAt(g, 'NW', c0 + wT, 2, wN, 2, '#E3EED3', 'hx-list');
    if (nw) cnw.appendChild(nw);
    /* rząd 4: zapis na Dysku 6×1 · Jeszcze jeden blok 1×1 · Zakończ 1×1 */
    const csy = cellAt(g, 'SY', 1, 4, 6, 1, '', 'hx-sync');
    const sl = q('#syncLine'); if (sl) csy.appendChild(sl);
    const more = q('#more'), end = q('#end');
    const lim = !!ctx.lim;
    const cm = cellAt(g, 'MO', 7, 4, 1, 1, '', 'hx-sep');
    const ce2 = cellAt(g, 'EN', 8, 4, 1, 1, '#E3EED3', 'hx-endc');
    const ic = '<path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4"/>';
    if (lim) {
      proxy(cm, end, big(I.back, 'Wróć', '', 'Esc'), 'Wróć (Esc)');
      proxy(ce2, more, '<span class="hx-kc">Enter</span><span class="hx-bt"><b>Kolejna runda</b></span>', 'Kolejna runda (Enter)');
    } else {
      proxy(cm, more, big(ic, 'Jeszcze jeden blok', ctx.blockTxt || '', 'B'), 'Jeszcze jeden blok (B)');
      proxy(ce2, end, '<span class="hx-kc">Enter</span><span class="hx-bt"><b>Zakończ na dziś</b></span>', 'Zakończ na dziś (Enter)');
    }
    wrap.classList.add('hx-hid'); root.appendChild(wrap); // oryginał zostaje (ukryty) — skróty klawiszowe klikają te same przyciski
    const v = root.querySelector('.hx-ver');
    const zoom = () => { if (!document.body.contains(g)) { removeEventListener('resize', zoom); return; } const z = Math.min(1, (innerWidth - 80) / 1360, (innerHeight - 70) / 680); g.style.zoom = z; v.style.zoom = z; };
    zoom(); addEventListener('resize', zoom);
    return root;
  }
  /* ---------- Statystyki (upd375): plansza działów + otwarty dział; treść działów z oryginału ---------- */
  const ST_T = { min: ['Minuty', '#F9D56E', '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'], sk: ['Umiejętności', '#D6CDEB', '<path d="M5 20V10M12 20V4M19 20v-7"/>'],
    pr: ['Wymowa', '#8E9E6B', '<path d="M12 4v16M8 8v8M16 8v8M4 11v2M20 11v2"/>', 1], vm: ['Mapa słownictwa', '#CFEDE6', '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>'],
    act: ['Aktywność i rekordy', '#C7D9A7', '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.8 2.5-5 .3 1.7 1 2.6 2 3 .4-3-.3-5.7.5-8z"/>'], mi: ['Kamienie milowe', '#FBE6A6', '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'],
    pl: ['Poziom gracza', '#F5C49B', '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'], rep: ['Raporty', '#FFFFFF', '<path d="M7 3h7l4 4v14H7z"/><path d="M10 17v-3M13 17v-6M16 17v-4"/>'],
    gm: ['Wyniki gier', '#DDE79A', '<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="15.5" cy="11.5" r=".6"/><circle cx="17.5" cy="13.5" r=".6"/>'],
    ps: ['Wyniki ścieżki', '#E3EED3', '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h5a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h5"/>'],
    bd: ['Odznaki', '#E3EED3', '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z"/>'] };
  const ST_POS = { min: [1, 2, 2], sk: [3, 2, 2], pr: [5, 2, 2], vm: [7, 2, 2], act: [1, 3, 2], mi: [3, 3, 1], ps: [4, 3, 1], pl: [5, 3, 1], gm: [6, 3, 1], rep: [7, 3, 1], bd: [8, 3, 1] }; // upd473: dział Gry
  /* upd395: szachownica jasnej zieleni zamiast kolorów działów (kolejne kafelki w rzędzie na przemian, rzędy przesunięte) */
  function stCol(k) { const ps = ST_POS[k], row = Object.keys(ST_POS).filter(x => ST_POS[x][1] === ps[1]), i = row.indexOf(k); return (i + ps[1]) % 2 ? '#D9E6C6' : '#E3EED3'; }
  function stats(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap.st3');
    if (!wrap) throw new Error('ExNew: brak statystyk');
    const q = s => wrap.querySelector(s);
    const g = el('div', 'hx-g'), root = el('div', 'xn xs' + (ctx.board ? ' xs-board' : ''));
    root.appendChild(g); root.appendChild(el('div', 'hx-ver', 'v. ' + esc(ctx.ver)));
    wrap.parentNode.insertBefore(root, wrap);
    const HOME = '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>';
    const cs = cellAt(g, 'SS', 8, 1, 1, 1, '', 'hx-sep hx-ss');
    cs.innerHTML = '<button class="hx-rbtn" data-hx="stats" title="Statystyki (T)" disabled>' + svg(I.chart, 22) + '</button><button class="hx-rbtn" data-hx="settings" title="Ustawienia (O)">' + svg(I.gear, 22) + '</button>' +
      '<button class="hx-rbtn ai" data-hx="ai" title="Zapytaj AI (Alt+Q)">' + svg(I.ai, 22) + '</button><div class="hx-kon"><span id="syncChipBox">' + ctx.chips.sync + '</span><span id="aiChipBox">' + ctx.chips.ai + '</span><span id="gChipBox">' + ctx.chips.g + '</span><span id="pronChipBox">' + ctx.chips.pron + '</span></div>';
    cs.querySelectorAll('[data-hx]').forEach(b => b.onclick = () => ctx.nav(b.dataset.hx));
    const range = (c, r) => {
      const cr = cellAt(g, 'RG', c, r, 1, 1, '', 'hx-range');
      [['week', 'Tydzień', '1'], ['month', 'Miesiąc', '2'], ['all', 'Od początku', '3']].forEach(m => {
        const b = el('button', 'hx-rg' + (ctx.mode === m[0] ? ' on' : ''), m[1]); b.type = 'button'; b.title = m[1] + ' (' + m[2] + ')';
        b.onclick = () => ctx.setMode(m[0]); cr.appendChild(b);
      });
    };
    const kpis = c0 => {
      const items = [...wrap.querySelectorAll('.st-kp .sk')];
      const ck = cellAt(g, 'KP', c0, 4, 9 - c0, 1, '', 'hx-sep hx-kpis');
      items.forEach(k => {
        const lbl = k.querySelector('span'), bb = k.querySelector('b'), em = bb && bb.querySelector('em'), sm = k.querySelector('small');
        const val = bb ? [...bb.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim() : '';
        const d = el('div', 'hx-kpi');
        d.innerHTML = '<div class="hx-lbl">' + esc(lbl ? lbl.textContent : '') + '</div><b>' + esc(val) + '</b>' +
          (em ? '<small class="' + esc(em.className) + '">' + esc(em.textContent) + (em.className === 'eq' ? '' : '') + '</small>' : sm ? '<small class="nt">' + esc(sm.textContent) + '</small>' : '');
        ck.appendChild(d);
      });
    };
    if (ctx.board) {
      const ch = cellAt(g, 'H', 1, 1, 1, 1, '', 'hx-home');
      const hb = el('button', 'hx-px hx-homeb', svg(HOME, 30, 1.8)); hb.type = 'button'; hb.title = 'Strona główna (Esc)'; hb.onclick = ctx.home; ch.appendChild(hb);
      cellAt(g, 'T', 2, 1, 1, 1, '#F9D56E', 'hx-title hx-ytl hx-stty').innerHTML = '<h1>Statystyki</h1>'; // upd464: nazwa na żółtym kafelku 1×1
      cellAt(g, 'TE', 3, 1, 5, 1, '', '');
      setTimeout(() => { const h1 = g.querySelector('.hx-stty h1'); if (!h1) return; let f = 30; const fs = () => h1.style.setProperty('font-size', f + 'px', 'important'); fs(); while (h1.scrollWidth > h1.clientWidth && f > 16) { f--; fs(); } }, 0);
      Object.keys(ST_POS).forEach(k => {
        const t = ST_T[k], ps = ST_POS[k];
        const c = cellAt(g, 'D' + k, ps[0], ps[1], ps[2], 1, '#FFFFFF', 'hx-btn hx-dep hx-depw' + (ps[0] > 1 ? ' hx-sep' : '') + (ps[1] > 2 ? ' hx-hsep' : '')); // upd464: środek biały, kafelki oddzielone kreskami
        const b = el('button', 'hx-px', '<span class="hx-ic">' + svg(t[2]) + '</span><span class="hx-bt"><b>' + t[0] + '</b></span>'); b.type = 'button'; b.title = t[0];
        b.onclick = () => ctx.setTab(k); c.appendChild(b);
      });
      range(1, 4); kpis(2);
    } else {
      const t = ST_T[ctx.tab] || ST_T.min;
      const cn = cellAt(g, 'N', 1, 1, 1, 1, '', 'hx-snav');
      const hb = el('button', 'hx-sn', svg(HOME, 28, 1.8)); hb.type = 'button'; hb.title = 'Strona główna'; hb.onclick = ctx.home;
      const bb = el('button', 'hx-sn', svg(I.back, 28, 2)); bb.type = 'button'; bb.title = 'Statystyki (Esc)'; bb.onclick = ctx.toBoard;
      cn.appendChild(hb); cn.appendChild(el('i', 'hx-snl')); cn.appendChild(bb);
      const cd = cellAt(g, 'DT', 2, 1, 1, 1, stCol(ctx.tab in ST_POS ? ctx.tab : 'min'), 'hx-dtile');
      const ar = el('div', 'hx-arr');
      const pv = el('button', '', svg(I.back, 24, 2)); pv.type = 'button'; pv.title = 'Poprzedni dział (←)'; pv.onclick = () => ctx.step(-1);
      const nx = el('button', '', svg('<path d="M9 6l6 6-6 6"/>', 24, 2)); nx.type = 'button'; nx.title = 'Następny dział (→)'; nx.onclick = () => ctx.step(1);
      ar.appendChild(pv); ar.appendChild(el('i')); ar.appendChild(nx); cd.appendChild(ar); cd.appendChild(el('b', 'hx-dn', esc(t[0])));
      setTimeout(() => { const dn = cd.querySelector('.hx-dn'); if (!dn) return; let f = 26; dn.style.whiteSpace = t[0].indexOf(' ') > 0 && t[0].length > 12 ? 'normal' : 'nowrap'; while ((dn.scrollWidth > cd.clientWidth - 40 || dn.offsetHeight > 64) && f > 15) { f--; dn.style.fontSize = f + 'px'; } }, 0);
      const sAr = ctx.tab === 'sk' ? q('#sArch') : null; // upd467: kafelek Archiwum testów
      if (sAr) { const ca = cellAt(g, 'AR', 3, 1, 1, 1, ctx.arch ? '#FFFFFF' : '', 'hx-act1'); const b = proxy(ca, sAr, big('<path d="M4 7h16v13H4zM3 4h18v3H3zM10 11h4"/>', 'Archiwum testów'), ctx.arch ? 'Wróć do umiejętności (Esc)' : 'Archiwum testów'); if (ctx.arch && b) b.classList.add('on'); cellAt(g, 'E', 4, 1, 4, 1, '', ''); }
      else cellAt(g, 'E', 3, 1, 5, 1, '', '');
      if (ctx.arch && q('.tst-arch')) { /* archiwum: lista 5 testów na białym · dół: opis, strony, Zrób test */
        const ta = q('.tst-arch'), ft = q('.ta-ft');
        cellAt(g, 'TA', 1, 2, 8, 2, '#FFFFFF', 'hx-mbody hx-tarch').appendChild(ta);
        const nt = ft && ft.querySelector('.ta-note'); if (nt) cellAt(g, 'TN', 1, 4, 5, 1, '', 'hx-mbody hx-tanote').appendChild(nt);
        const pg = ft && ft.querySelector('.ta-pg');
        const tl = (id, c, btn, ic, lab, sub, bg) => { if (!btn) return; const e = cellAt(g, id, c, 4, 1, 1, bg || '', 'hx-act1 hx-sep'); proxy(e, btn, big(ic, lab, sub), lab); };
        tl('AN', 6, q('#arNew'), '<path d="M15 5l-7 7 7 7"/>', 'Nowsze');
        tl('AO', 7, q('#arOld'), '<path d="M9 5l7 7-7 7"/>', 'Starsze', pg ? esc(pg.textContent) : '');
        const st = q('#sTest'); if (st) { const e = cellAt(g, 'ZT', 8, 4, 1, 1, '#E3EED3', 'hx-act1'); proxy(e, st, big('<path d="M9 5h6M9 3h6v4H9z"/><path d="M7 5H5v16h14V5h-2"/>', 'Zrób test'), 'Zrób test'); }
        if (pg) { const o = g.querySelector('[data-b=AO] small'); if (o) o.classList.add('hx-pgs'); }
        wrap.classList.add('hx-hid'); root.appendChild(wrap);
        const v2 = root.querySelector('.hx-ver');
        const zoom2 = () => { if (!document.body.contains(g)) { removeEventListener('resize', zoom2); return; } const z = Math.min(1, (innerWidth - 80) / 1360, (innerHeight - 70) / 680); g.style.zoom = z; v2.style.zoom = z; };
        zoom2(); addEventListener('resize', zoom2);
        return root;
      }
      if (ctx.min) { /* Minuty wg makiety: wykres 6×2 · liczby 2×1 · ostatnie 4 tygodnie 2×1 · dół: zakres, powtórki 2×1 */
        const m = ctx.min, page = q('.st-page');
        cellAt(g, 'CH', 1, 2, 6, 2, '', 'hx-stch').innerHTML = m.chart;
        cellAt(g, 'SD', 7, 2, 2, 1, '', 'hx-sep hx-stsd').innerHTML = m.side;
        cellAt(g, 'L4', 7, 3, 2, 1, '', 'hx-sep hx-stl4').innerHTML = m.last4;
        range(1, 4); cellAt(g, 'E4', 2, 4, 5, 1, '', 'hx-sep');
        cellAt(g, 'FC', 7, 4, 2, 1, '', 'hx-sep hx-stl4').innerHTML = m.forecast;
        if (page) page.classList.add('hx-hid');
        wrap.classList.add('hx-hid'); root.appendChild(wrap);
        const v0 = root.querySelector('.hx-ver');
        const zoom0 = () => { if (!document.body.contains(g)) { removeEventListener('resize', zoom0); return; } const z = Math.min(1, (innerWidth - 80) / 1360, (innerHeight - 70) / 680); g.style.zoom = z; v0.style.zoom = z; };
        zoom0(); addEventListener('resize', zoom0);
        return root;
      }
      if (ctx.tab === 'act' && q('#heatBox')) { /* Aktywność i rekordy (upd379): mapa roku 6×3 · rekordy 2×2 · seria i dni 2×1 */
        const ch2 = cellAt(g, 'AH', 1, 2, 6, 3, '', 'hx-stp hx-act'); ch2.appendChild(q('#heatHead')); ch2.appendChild(q('#heatBox'));
        const kv = [...q('.st-act .st-side').querySelectorAll('.st-kv')];
        const cr1 = cellAt(g, 'AR', 7, 2, 2, 2, '', 'hx-sep hx-stp hx-akv'), cr2 = cellAt(g, 'AS', 7, 4, 2, 1, '', 'hx-sep hx-stp hx-akv');
        cr1.innerHTML = '<div class="hx-lbl">Rekordy</div>';
        kv.forEach((k, i) => (i < kv.length - 2 ? cr1 : cr2).appendChild(k));
        wrap.classList.add('hx-hid'); root.appendChild(wrap);
        const v4 = root.querySelector('.hx-ver');
        const zoom4 = () => { if (!document.body.contains(g)) { removeEventListener('resize', zoom4); return; } const z = Math.min(1, (innerWidth - 80) / 1360, (innerHeight - 70) / 680); g.style.zoom = z; v4.style.zoom = z; };
        zoom4(); addEventListener('resize', zoom4);
        return root;
      }
      if (ctx.tab === 'vm' && q('.vm-view')) { /* Mapa słownictwa (upd378): liczba + etap + prognoza 2×3 · poziomy 6×3 */
        const vm = q('.vm-view'), COLv = { '#A2C0E2': '#F9D56E', '#5A84BC': '#9CCBB9', '#3F6597': '#4E8B6A', '#8CC79A': '#164A39' };
        vm.querySelectorAll('[style]').forEach(x => { let s2 = x.getAttribute('style'); Object.keys(COLv).forEach(k => { s2 = s2.split(k).join(COLv[k]).split(k.toLowerCase()).join(COLv[k]); }); x.setAttribute('style', s2); });
        const cl = cellAt(g, 'VL', 1, 2, 2, 3, '', 'hx-stp hx-vml'), cr = cellAt(g, 'VR', 3, 2, 6, 3, '', 'hx-sep hx-stp hx-vmr');
        const head = vm.querySelector('.vm-head'), foot = [...vm.querySelectorAll(':scope > .small-note')].pop(), lg = vm.querySelector('.legend'), rows = vm.querySelector('.vm-rows');
        if (head) cl.appendChild(head); if (foot) cl.appendChild(foot);
        const hd = el('div', 'hx-chh', '<div class="hx-lbl">Słowa według poziomu</div>'); if (lg) hd.appendChild(lg); cr.appendChild(hd); if (rows) cr.appendChild(rows);
        wrap.classList.add('hx-hid'); root.appendChild(wrap);
        const v3 = root.querySelector('.hx-ver');
        const zoom3 = () => { if (!document.body.contains(g)) { removeEventListener('resize', zoom3); return; } const z = Math.min(1, (innerWidth - 80) / 1360, (innerHeight - 70) / 680); g.style.zoom = z; v3.style.zoom = z; };
        zoom3(); addEventListener('resize', zoom3);
        return root;
      }
      if (ctx.tab === 'pr' && q('.prs')) { /* Wymowa (upd378) — treść faktycznie wyświetlana (ocena Azure): wynik 4×2 · dźwięki 4×2 · dół: jakość 3×1, minuty 2×1, trudne słowa 3×1 */
        const cards = [...q('.prs').querySelectorAll('.prs-card')], COLp = { '#5A84BC': '#164A39', '#9DB7DA': '#8E9E6B', '#2F4F7F': '#E3A21A', '#5a84bc': '#164A39', '#9db7da': '#8E9E6B', '#2f4f7f': '#E3A21A' };
        const rec = c => { c.querySelectorAll('svg *, i, b, span').forEach(x => { ['stroke', 'fill'].forEach(a2 => { const v = x.getAttribute(a2); if (v && COLp[v]) x.setAttribute(a2, COLp[v]); }); const st = x.getAttribute('style'); if (st) { let s2 = st; Object.keys(COLp).forEach(k => { s2 = s2.split(k).join(COLp[k]); }); if (s2 !== st) x.setAttribute('style', s2); } }); return c; };
        const pos = [[1, 2, 4, 2, 'hx-prm'], [5, 2, 4, 2, 'hx-sep hx-prsn'], [1, 4, 3, 1, 'hx-prq'], [4, 4, 2, 1, 'hx-sep hx-prq'], [6, 4, 3, 1, 'hx-sep hx-prw']];
        cards.forEach((c, i) => { const ps = pos[i]; if (!ps) return; cellAt(g, 'P' + i, ps[0], ps[1], ps[2], ps[3], '', 'hx-stp hx-prc ' + ps[4]).appendChild(rec(c)); });
        if (!cards.length) { const cc2 = cellAt(g, 'C', 1, 2, 8, 3, '', 'hx-stp'); cc2.appendChild(q('.st-page')); }
        wrap.classList.add('hx-hid'); root.appendChild(wrap);
        const v2 = root.querySelector('.hx-ver');
        const zoom2 = () => { if (!document.body.contains(g)) { removeEventListener('resize', zoom2); return; } const z = Math.min(1, (innerWidth - 80) / 1360, (innerHeight - 70) / 680); g.style.zoom = z; v2.style.zoom = z; };
        zoom2(); addEventListener('resize', zoom2);
        return root;
      }
      if (ctx.tab === 'sk' && q('.st-skl')) { /* Umiejętności wg makiety (upd377): trafność 4×2 · poziom w czasie 4×2 · dół: zakres, poziom zdań 3×1, test 4×1 */
        const sk = q('.st-skl'), sd = q('.st-t-sk .st-side');
        const cl = cellAt(g, 'SL', 1, 2, 4, 2, '', 'hx-stp hx-skl'); cl.appendChild(sk);
        const cr = cellAt(g, 'SR', 5, 2, 4, 2, '', 'hx-sep hx-stp hx-skr');
        const lg = q('.st-t-sk .legend'), svgEl = sd && sd.querySelector('svg');
        const COL = { '#C8607F': '#4A9A3B', '#5E7898': '#7B5CC4', '#C39046': '#E3A21A', '#789E66': '#2F6FA8' };
        cr.innerHTML = '<div class="hx-chh"><div class="hx-lbl">Poziom w czasie</div><div class="hx-lgs">' + [['#4A9A3B', 'Słownictwo'], ['#7B5CC4', 'Gramatyka'], ['#E3A21A', 'Słuchanie', 1], ['#2F6FA8', 'Mówienie']].map(x => '<span class="hx-lg"><i' + (x[2] ? ' class="d dot"' : '') + ' style="' + (x[2] ? 'border-color:' : 'background:') + x[0] + '"></i>' + x[1] + '</span>').join('') + '</div></div>';
        if (svgEl) { let h = svgEl.outerHTML; Object.keys(COL).forEach(k => { h = h.split(k).join(COL[k]).split(k.toLowerCase()).join(COL[k]); }); const w = el('div', 'hx-lvch', h); cr.appendChild(w);
          w.querySelectorAll('[stroke="#E3A21A"]').forEach(x => { if (x.tagName === 'polyline' || x.tagName === 'path' || x.tagName === 'line') { x.setAttribute('stroke-dasharray', '0.1 6'); x.setAttribute('stroke-linecap', 'round'); x.setAttribute('stroke-width', '3.5'); } }); }
        range(1, 4);
        const kvs = sd ? [...sd.querySelectorAll('.st-kv')] : [];
        const c2 = cellAt(g, 'K2', 2, 4, 3, 1, '', 'hx-sep hx-stkv'), c3 = cellAt(g, 'K3', 5, 4, 4, 1, '', 'hx-sep hx-stkv');
        kvs.forEach((k, i) => (i === 0 ? c2 : c3).appendChild(k));
        wrap.classList.add('hx-hid'); root.appendChild(wrap);
        const v1 = root.querySelector('.hx-ver');
        const zoom1 = () => { if (!document.body.contains(g)) { removeEventListener('resize', zoom1); return; } const z = Math.min(1, (innerWidth - 80) / 1360, (innerHeight - 70) / 680); g.style.zoom = z; v1.style.zoom = z; };
        zoom1(); addEventListener('resize', zoom1);
        return root;
      }
      if (ctx.tab === 'mi') { const hr = q('.mi-st > .row.between'), sn = hr && hr.querySelector('.small-note'); if (sn) { const lb = el('div', 'hx-lbl hx-mil', esc(sn.textContent)); hr.parentNode.insertBefore(lb, hr); } }
      const withRange = ctx.tab === 'min' || ctx.tab === 'sk';
      const cc = cellAt(g, 'C', 1, 2, 8, withRange ? 2 : 3, '', 'hx-stc');
      const page = q('.st-page'); if (page) cc.appendChild(page);
      if (withRange) { range(1, 4); kpis(2); }
    }
    wrap.classList.add('hx-hid'); root.appendChild(wrap);
    const v = root.querySelector('.hx-ver');
    const zoom = () => { if (!document.body.contains(g)) { removeEventListener('resize', zoom); return; } const z = Math.min(1, (innerWidth - 80) / 1360, (innerHeight - 70) / 680); g.style.zoom = z; v.style.zoom = z; };
    zoom(); addEventListener('resize', zoom);
    return root;
  }
  /* ---------- Ustawienia (upd380): oryginalne kontrolki przeniesione do pól siatki wg makiety ---------- */
  function settings(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap.sn-wrap');
    if (!wrap) throw new Error('ExNew: brak ustawień');
    const q = s => wrap.querySelector(s);
    const g = el('div', 'hx-g'), root = el('div', 'xn xt');
    root.appendChild(g); root.appendChild(el('div', 'hx-ver', 'v. ' + esc(ctx.ver)));
    wrap.parentNode.insertBefore(root, wrap);
    const rowOf = id => { const e = q('#' + id); return e ? e.closest('.s3-r') || e : null; };
    const sec = h => [...wrap.querySelectorAll('section')].find(s => (s.querySelector('h2') || {}).textContent === h);
    const tipOf = s => s ? [...s.querySelectorAll(':scope > .desc')].map(p => p.textContent.trim()).join(' ') : '';
    const head = (c, title, tip) => { const h = el('h3', 'hx-tt', esc(title)); c.appendChild(h); if (tip) c.title = tip; return h; };
    const HOME = '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>';
    /* rząd 1 */
    const ch = cellAt(g, 'H', 1, 1, 1, 1, '', 'hx-home');
    const bk = q('#back'); const hb = proxy(ch, bk, svg(HOME, 30, 1.8), 'Strona główna (Esc)'); if (hb) hb.classList.add('hx-homeb');
    const cy = cellAt(g, 'Y', 2, 1, 1, 1, '#F9D56E', 'hx-yname');
    const nm = q('#name'); cy.innerHTML = '<div class="hx-lbl">Imię</div>'; if (nm) cy.appendChild(nm); cy.appendChild(el('b', 'hx-ytt', 'Ustawienia'));
    const nauka = sec('Nauka');
    const cn = cellAt(g, 'N', 3, 1, 3, 1, '', 'hx-nums'); cn.title = tipOf(nauka);
    [['newPerDay', 'Nowe słowa dziennie', ''], ['newExtraPerDay', 'Nowe ćwiczenia dziennie', ''], ['goalMin', 'Cel dzienny', 'min'], ['blockMin', 'Blok', 'min'], ['slowSec', 'Długa odpowiedź po', 's']].forEach(x => {
      const inp = q('#' + x[0]); if (!inp) return;
      const r = el('div', 'hx-num'); r.innerHTML = '<span>' + x[1] + '</span>';
      const mi = el('button', 'hx-pm', '−'), pl = el('button', 'hx-pm', '+'); mi.type = pl.type = 'button';
      const spin = d => { const b = q('[data-spin="' + x[0] + ':' + d + '"]'); if (b) b.click(); else { inp.value = Math.max(+inp.min || 0, Math.min(+inp.max || 999, (+inp.value || 0) + d)); inp.dispatchEvent(new Event('change', { bubbles: true })); } };
      mi.onclick = () => spin(-1); pl.onclick = () => spin(1);
      r.appendChild(mi); r.appendChild(inp); r.appendChild(pl); r.appendChild(el('small', '', x[2]));
      cn.appendChild(r);
    });
    const cl = cellAt(g, 'LV', 6, 1, 2, 1, '', 'hx-sep hx-lv hx-lv2'); // upd385: poziom słownictwa 2×1
    head(cl, 'Poziom słownictwa');
    const lvr = q('[data-lv]'); if (lvr) cl.appendChild(lvr.closest('.lvl-pills'));
    const rt = q('#retest'); const ft = el('div', 'hx-rt'); if (rt) { ft.appendChild(rt); ft.title = 'Test poziomu ustawi od nowa poziomy wszystkich umiejętności'; } cl.appendChild(ft);
    /* rząd 2 */
    const lek = sec('Lektor i dźwięk'), ltip = tipOf(lek);
    const cv = cellAt(g, 'V', 1, 2, 2, 1, '', 'hx-tile2'); head(cv, 'Głos lektora', ltip);
    const bv = el('div', 'hx-bot'); cv.appendChild(bv);
    const vr = q('#voice'); if (vr) bv.appendChild(vr);
    const rr = rowOf('rate'); if (rr) { rr.classList.add('hx-inl', 'hx-rng2'); bv.appendChild(rr); } // upd419: suwak = kreska na dole, opis nad nią
    const cg2 = cellAt(g, 'GL', 3, 2, 2, 1, '', 'hx-sep hx-tile2'); head(cg2, 'Głośność', ltip);
    const bg2 = el('div', 'hx-bot'); cg2.appendChild(bg2);
    const ac = q('[data-acc]'); if (ac) { const ar = ac.closest('.s3-r'); ar.classList.add('hx-inl', 'hx-accr'); bg2.appendChild(ar); }
    const vo = rowOf('volume'); if (vo) { vo.classList.add('hx-inl', 'hx-rng2'); bg2.appendChild(vo); } // upd419: głośność na dole
    const cs2 = cellAt(g, 'SD', 5, 2, 2, 1, '', 'hx-sep hx-tile2'); head(cs2, 'Dźwięk i mówienie', ltip);
    const bs2 = el('div', 'hx-bot'); cs2.appendChild(bs2);
    const cbs = q('.sn-cbs'); if (cbs) bs2.appendChild(cbs);
    const lk = el('div', 'hx-lnks'); ['testVoice', 'testSound'].forEach(id => { const b = q('#' + id); if (b) lk.appendChild(b); }); bs2.appendChild(lk);
    const ce = cellAt(g, 'EX', 7, 2, 2, 1, '', 'hx-sep hx-tile2'); const cw = sec('Ćwiczenia w sesjach'); head(ce, 'Ćwiczenia w sesjach', tipOf(cw));
    const gm = q('.s3-games'); if (gm) { const b2 = el('div', 'hx-bot'); b2.appendChild(gm); ce.appendChild(b2); }
    /* rząd 3: Kopia · Claude · Google · Azure */
    const kop = sec('Kopie zapasowe'), ck = cellAt(g, 'KO', 1, 3, 2, 2, '', 'hx-tile2 hx-kop hx-topl'); head(ck, 'Kopia', tipOf(kop)); // upd382: 2×2
    const sd0 = q('#syncDot'); if (sd0) { sd0.classList.add('hx-stbar'); ck.appendChild(sd0); }
    const kb = el('div', 'hx-bot hx-kcols'); ck.appendChild(kb);
    wrap.querySelectorAll('.sn-blk').forEach(b => kb.appendChild(b));
    const apis = [...wrap.querySelectorAll('.sn-api')], klu = sec('Klucze i usługi'), ktip = tipOf(klu);
    { // upd491: klucze i usługi w zakładkach — jedna usługa naraz (Claude · Google · ElevenLabs · Azure)
      const c = cellAt(g, 'API', 3, 3, 5, 2, '', 'hx-sep hx-tile2 hx-api hx-topl hx-apitabs'); c.title = ktip;
      const bar = el('div', 'hx-tabs'), body = el('div', 'hx-tabb'); c.appendChild(bar); c.appendChild(body);
      const names = apis.map(a2 => { const nmb = a2.querySelector('.sn-nm b'); return nmb ? nmb.textContent : ''; });
      const S = Store.data.settings; let cur = Math.max(0, names.indexOf(S.keyTab || 'Claude'));
      const show = i => { cur = i; S.keyTab = names[i]; [...bar.children].forEach((t, k) => t.classList.toggle('on', k === i)); [...body.children].forEach((p, k) => p.classList.toggle('hx-hid', k !== i)); };
      apis.forEach((a2, i) => {
        const st = a2.querySelector('.sn-api-h .sn-st'), us = a2.querySelector('.sn-nm small'), cls = st ? (st.className.match(/\b(ok|bad|off)\b/) || [])[1] || 'off' : 'off';
        const t = el('button', 'hx-tab'); t.type = 'button'; t.innerHTML = '<i class="d-' + cls + '"></i><b>' + esc(names[i]) + '</b><small>' + esc(us ? us.textContent : '') + '</small>'; if (st) t.title = st.textContent;
        t.onclick = () => show(i); bar.appendChild(t);
        const hh = a2.querySelector('.sn-api-h'); if (hh) hh.classList.add('hx-hid');
        const p = el('div', 'hx-tabp'); if (st) { const s2 = el('div', 'hx-tabst'); s2.innerHTML = '<i class="d-' + cls + '"></i>' + esc(st.textContent); p.appendChild(s2); } p.appendChild(a2); body.appendChild(p);
      });
      show(cur);
    }
    /* rząd 4: Dane */
    const cd = cellAt(g, 'DA', 8, 3, 1, 2, '', 'hx-sep hx-dane hx-dane2 hx-dane1 hx-topl'); // upd417: Dane 1×2, Google/Azure 3×1 head(cd, 'Dane'); // upd384: Dane 2×2 w miejscu Azure
    const sts = q('.sn-stats'), dr = el('div', 'hx-drow'); cd.appendChild(dr);
    if (sts) { dr.appendChild(sts); sts.querySelectorAll('small br').forEach(b => b.replaceWith(' ')); } // upd417: podpis w jednej linii
    const wy = q('[data-ui]'); if (wy) { const cw2 = cellAt(g, 'WY', 8, 1, 1, 1, '', 'hx-sep hx-wyc'); head(cw2, 'Wygląd'); const wr = wy.closest('.s3-r'); wr.classList.add('hx-wy'); cw2.appendChild(wr); } // upd385: Wygląd 1×1 obok poziomu
    hlinesAt(g, [2]); // upd418: linia pod 1. rzędem
    const dft = q('#wipe') && q('#wipe').closest('.s3-foot'); if (dft) { dft.classList.add('hx-dlinks'); dr.appendChild(dft); }
    { const r2 = el('div', 'hx-drow2'); [...dr.querySelectorAll(':scope>.hx-wy,:scope>.hx-dlinks')].forEach(x => r2.appendChild(x)); dr.appendChild(r2); }
    const ta = q('#testAll'); if (ta) ta.classList.add('hx-hid'); // „Sprawdź wszystkie” — odrzucone w makiecie
    wrap.classList.add('hx-hid'); root.appendChild(wrap);
    const v = root.querySelector('.hx-ver');
    const zoom = () => { if (!document.body.contains(g)) { removeEventListener('resize', zoom); return; } const z = Math.min(1, (innerWidth - 80) / 1360, (innerHeight - 70) / 680); g.style.zoom = z; v.style.zoom = z; };
    zoom(); addEventListener('resize', zoom);
    return root;
  }
  /* ---------- Wspólny układ modułu (upd381): domek · żółty tytuł · główna akcja · [info] · moduł ikon; zakładki w pionie z lewej; treść ---------- */
  /* upd418: ciągłe linie pod rzędami, z pominięciem kolorowych kafelków */
  function hlinesAt(g, rows) {
      const span = s => { const m = /(\d+)\s*\/\s*span\s*(\d+)/.exec(s || ''); return m ? [+m[1], +m[2]] : [0, 0]; };
      const col = [...g.children].filter(e => e.style.background).map(e => { const c = span(e.style.gridColumn), r = span(e.style.gridRow); return { c0: c[0], c1: c[0] + c[1] - 1, r0: r[0], r1: r[0] + r[1] - 1 }; });
      rows.forEach(r => { let s = 0;
        for (let c = 1; c <= 9; c++) { const hit = c <= 8 && col.some(k => c >= k.c0 && c <= k.c1 && (k.r1 === r - 1 || k.r0 === r));
          if (c <= 8 && !hit) { if (!s) s = c; } else if (s) { cellAt(g, 'HL' + r + '_' + s, s, r, c - s, 1, '', 'hx-hl'); s = 0; } } });
  }
  function module(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector(ctx.wrap || '.wrap');
    if (!wrap) throw new Error('ExNew: brak ekranu ' + (ctx.title || ''));
    const q = s => wrap.querySelector(s);
    const g = el('div', 'hx-g'), root = el('div', 'xn xm ' + (ctx.cls || ''));
    root.appendChild(g); root.appendChild(el('div', 'hx-ver', 'v. ' + esc(ctx.ver)));
    wrap.parentNode.insertBefore(root, wrap);
    const HOME = '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>';
    if (ctx.home2) { /* upd405: domek (strona główna) + strzałka (wstecz, Esc) jak w Statystykach */
      const cn = cellAt(g, 'H', 1, 1, 1, 1, '', 'hx-snav');
      const hb = el('button', 'hx-sn', svg(HOME, 28, 1.8)); hb.type = 'button'; hb.title = 'Strona główna'; hb.onclick = () => ctx.nav('home');
      const ob = q(ctx.back || '#back'), bb = el('button', 'hx-sn', svg(I.back, 28, 2)); bb.type = 'button'; bb.title = (ctx.backTip || 'Wstecz') + ' (Esc)'; bb.onclick = () => ob && ob.click(); if (ob) ob.classList.add('hx-hid');
      cn.appendChild(hb); cn.appendChild(el('i', 'hx-snl')); cn.appendChild(bb);
    } else { const ch = cellAt(g, 'H', 1, 1, 1, 1, '', 'hx-home'); const hb = proxy(ch, q(ctx.back || '#back'), ctx.backIcon ? svg(I.back, 30, 2) : svg(HOME, 30, 1.8), ctx.backIcon ? (ctx.backTip || 'Wstecz') + ' (Esc)' : 'Strona główna (Esc)'); if (hb) hb.classList.add('hx-homeb'); }
    const ct = cellAt(g, 'Y', 2, 1, ctx.titleW || 1, 1, '#F9D56E', 'hx-ytitle'); ct.innerHTML = '<b>' + esc(ctx.title) + '</b>' + (ctx.sub ? '<small class="hx-ysub">' + esc(ctx.sub) + '</small>' : ''); if (ctx.tip) ct.title = ctx.tip;
    let c0 = 2 + (ctx.titleW || 1);
    /* upd386: zakładki poziomo w rzędzie 1 (Moje słówka) — przenoszone oryginalne przyciski */
    if (ctx.htabs) {
      let tabs = [...wrap.querySelectorAll(ctx.htabs)];
      const lab = b => b.textContent.trim().replace(/\s*\([\d\s\u00a0]+\)\s*$/, '');
      if (ctx.tabOrder) tabs.sort((a, b) => ctx.tabOrder.indexOf(lab(a)) - ctx.tabOrder.indexOf(lab(b)));
      tabs.forEach(b => {
        const m = /\(([\d\s\u00a0]+)\)\s*$/.exec(b.textContent.trim()), nm = lab(b), on = b.classList.contains('on') || b.getAttribute('aria-selected') === 'true';
        const c = cellAt(g, 'T' + c0, c0, 1, 1, 1, '', (c0 > 3 ? 'hx-sep ' : '') + 'hx-htc'); c0++;
        b.innerHTML = '<b>' + esc(nm) + '</b>' + (m && (ctx.tabCount || []).indexOf(nm) >= 0 ? '<small>' + esc(m[1].trim()) + '</small>' : '');
        b.className = 'hx-ht' + (on ? ' on' : ''); c.appendChild(b);
      });
    }
    let na = 0;
    (ctx.actions || []).forEach(a2 => { const o = q(a2[0]); if (!o) return; const c = cellAt(g, 'A' + c0, c0, 1, 1, 1, '', 'hx-act1' + (ctx.sepActs && na++ ? ' hx-sep' : '')); proxy(c, o, big(a2[2] || '<path d="M8 5.5v13l10-6.5z"/>', a2[1], '', a2[3] || ''), a2[1]); c0++; });
    const ci = ctx.noInfo ? el('div') : cellAt(g, 'I', c0, 1, 8 - c0, 1, '', 'hx-minfo' + (ctx.htabs || (ctx.sepActs && na) ? ' hx-sep' : ''));
    /* upd391: ciągłe poziome linie nad wskazanymi rzędami (np. [2, 4] = pod 1. i pod 3. rzędem) */

    (ctx.info || []).forEach(s2 => { const e = q(s2); if (e) ci.appendChild(e); });
    const cs = cellAt(g, 'SS', 8, 1, 1, 1, '', 'hx-sep hx-ss');
    cs.innerHTML = '<button class="hx-rbtn" data-hx="stats" title="Statystyki (T)">' + svg(I.chart, 22) + '</button><button class="hx-rbtn" data-hx="settings" title="Ustawienia (O)">' + svg(I.gear, 22) + '</button>' +
      '<button class="hx-rbtn ai" data-hx="ai" title="Zapytaj AI (Alt+Q)">' + svg(I.ai, 22) + '</button><div class="hx-kon"><span id="syncChipBox">' + ctx.chips.sync + '</span><span id="aiChipBox">' + ctx.chips.ai + '</span><span id="gChipBox">' + ctx.chips.g + '</span><span id="pronChipBox">' + ctx.chips.pron + '</span></div>';
    cs.querySelectorAll('[data-hx]').forEach(b => b.onclick = () => ctx.nav(b.dataset.hx));
    let cc0 = 1;
    if (ctx.tabs) {
      const tabs = [...wrap.querySelectorAll(ctx.tabs)];
      if (tabs.length) {
        const cl = cellAt(g, 'TB', 1, 2, 1, 3, '', 'hx-vtabs'); cc0 = 2;
        tabs.forEach(b => { const m = /^(.*?)\s*\((\d+)\)\s*$/.exec(b.textContent.trim()); b.innerHTML = m ? '<b>' + esc(m[1]) + '</b><small>' + m[2] + '</small>' : '<b>' + esc(b.textContent.trim()) + '</b>'; b.className = 'hx-vt' + (b.classList.contains('on') || b.getAttribute('aria-selected') === 'true' ? ' on' : ''); cl.appendChild(b); });
      }
    }
    /* upd386: własny układ pól — [selektor | '§tytuł sekcji', kolumna, rząd, szer., wys., klasy] */
    const pick = s => s[0] === '§' ? [...wrap.querySelectorAll('section')].find(x => { const h = x.querySelector('h2'); return h && h.textContent.trim().indexOf(s.slice(1)) === 0; }) : q(s);
    if (ctx.cells) { ctx.cells.forEach(a => { const e = pick(a[0]); if (!e) return; const c = cellAt(g, 'P' + a[1] + a[2], a[1], a[2], a[3], a[4], '', 'hx-mbody ' + (a[5] || '')); c.appendChild(e); }); if (ctx.after) ctx.after(root, g); }
    const cc = ctx.cells ? null : cellAt(g, 'C', cc0, 2, 9 - cc0, 3, '', 'hx-mbody' + (cc0 > 1 ? ' hx-sep' : ''));
    if (cc) (ctx.body || []).forEach(s2 => wrap.querySelectorAll(s2).forEach(e => cc.appendChild(e)));
    if (cc && ctx.bodyRest) [...wrap.children].forEach(e => { if (e.tagName !== 'HEADER' && !e.classList.contains('hx-keep')) cc.appendChild(e); });
    /* upd391/396: ciągłe poziome linie nad wskazanymi rzędami — z przerwami tam, gdzie dotykają kolorowego kafelka */
    /* upd435: ZASADA — miejsce zadania na białym tle (kolorowe pole: bez kresek) */
    if (ctx.white) ctx.white.forEach(s => g.querySelectorAll(s).forEach(c => { c.style.background = '#FFFFFF'; c.classList.add('hx-white'); }));
    if (ctx.hlines) hlinesAt(g, ctx.hlines);
    wrap.classList.add('hx-hid'); root.appendChild(wrap);
    const v = root.querySelector('.hx-ver');
    const zoom = () => { if (!document.body.contains(g)) { removeEventListener('resize', zoom); return; } const z = Math.min(1, (innerWidth - 80) / 1360, (innerHeight - 70) / 680); g.style.zoom = z; v.style.zoom = z; };
    zoom(); addEventListener('resize', zoom);
    return root;
  }
  /* upd386: strony listy bez przewijania — n wierszy na stronę, ‹ strona X z Y › (tylko widok) */
  function pageList(box, rowSel, n) {
    if (!box) return; const rows = [...box.querySelectorAll(rowSel)]; if (rows.length <= n) return;
    const pages = Math.ceil(rows.length / n); let p = 0;
    const pg = el('div', 'hx-lpg'); box.parentNode.insertBefore(pg, box);
    const show = () => { rows.forEach((r, i) => r.classList.toggle('hx-off', Math.floor(i / n) !== p));
      pg.innerHTML = '<button type="button" class="hx-pgb" data-d="-1"' + (p ? '' : ' disabled') + ' aria-label="Poprzednia strona">' + svg('<path d="M15 6l-6 6 6 6"/>', 18, 2.2) + '</button><span>strona ' + (p + 1) + ' z ' + pages + '</span><button type="button" class="hx-pgb" data-d="1"' + (p < pages - 1 ? '' : ' disabled') + ' aria-label="Następna strona">' + svg('<path d="M9 6l6 6-6 6"/>', 18, 2.2) + '</button>';
      pg.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { p = Math.max(0, Math.min(pages - 1, p + +b.dataset.d)); show(); }); };
    show();
  }
  /* upd390: Wymowa — start (hub), ćwiczenie 3 min, test; ten sam renderPronLab, elementy w siatce */
  const IC_P = { play: '<path d="M8 5.5v13l10-6.5z"/>', test: '<path d="M9 5h6M9 3h6v4H9z"/><path d="M7 5H5v16h14V5h-2"/><path d="M8 13l3 3 5-6"/>', pairs: '<path d="M7 8h10M7 16h10"/><path d="M14 5l3 3-3 3M10 13l-3 3 3 3"/>', gear: I.gear, again: '<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/>', ear: '<path d="M11 5l-5 4H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>', next: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>', skip: '<path d="M6 5l8 7-8 7z"/><path d="M18 5v14"/>', how: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7"/><path d="M12 17h.01"/>', chain: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>' };
  const PICON = { plDrill: 'play', plStart: 'test', plPairs: 'pairs', plSet: 'gear', ptListen: 'ear', pdHow: 'how', pdChain: 'chain', pdAgain: 'again', ptAgain: 'again', pdNext: 'next', ptNext: 'next', ptStop: 'stop', ptSkip: 'skip', pdSkip: 'skip', pdEnd: 'next' };
  const btnLab = o => [...o.childNodes].filter(n => !(n.classList && (n.classList.contains('kbd') || n.tagName === 'svg'))).map(n => n.textContent).join('').trim();
  const btnKey = o => { const k = o.querySelector('.kbd'); return k ? k.textContent.trim() : ''; };
  function pron(ctx) {
    const mode = ctx.mode, app = document.getElementById('app'), wrap = app.querySelector('.wrap.pl-wrap');
    const q = s => wrap.querySelector(s);
    const o = Object.assign({}, ctx, { title: 'Wymowa', wrap: '.wrap.pl-wrap', cls: 'xpl xpl-' + mode, sepActs: true, hlines: [2, 4] });
    if (mode === 'hub') {
      o.actions = ['#plDrill', '#plStart', '#plPairs', '#plSet'].map(s => { const b = q(s); return b ? [s, btnLab(b), IC_P[PICON[s.slice(1)]], btnKey(b)] : null; }).filter(Boolean);
      o.info = ['.pl-tag', '.pl-done'];
      o.cells = q('.pl-intro') ? [['.pl-intro', 1, 2, 8, 3, 'hx-plintro']]
        : [['.pm14', 5, 2, 4, 1, 'hx-plmini hx-sep'], ['.pl-res3', 1, 2, 4, 1, 'hx-plres'], ['.pl-snd', 1, 3, 4, 1, 'hx-plsnd hx-topl'], ['.pl-info', 5, 3, 4, 1, 'hx-plinfo hx-sep hx-topl'], ['.pl-info', 5, 4, 4, 1, 'hx-plbad hx-sep']];
      o.after = (root, g) => {
        const inf = root.querySelector('.hx-plinfo .pl-info'), sub = root.querySelector('.hx-plres .pl-sub');
        const c4 = cellAt(g, 'PW', 1, 4, 4, 1, '', 'hx-mbody hx-plweak');
        if (inf && inf.innerHTML.indexOf('<br>') > 0) { const [a, b] = inf.innerHTML.split('<br>'); inf.innerHTML = a.replace(/ · /g, '<br>'); c4.appendChild(el('div', 'pl-weak', b)); }
        else if (inf) inf.innerHTML = inf.innerHTML.replace(/ · /g, '<br>');
        if (sub && sub.innerHTML.indexOf('<br>') > 0) { const [a, b] = sub.innerHTML.split('<br>'); sub.innerHTML = a; c4.appendChild(el('div', 'pl-fix', b)); }
        if (!root.querySelector('.hx-plbad')) cellAt(g, 'PB', 5, 4, 4, 1, '', 'hx-mbody hx-sep');
        root.querySelectorAll('.hx-plsnd .pl-gr b').forEach(b => { const v = parseFloat(b.style.width) || 0; b.style.setProperty('background', v >= 80 ? '#164A39' : v >= 60 ? '#F9D56E' : '#B5523B', 'important'); }); // pasek ≥80 / ≥60 / <60
      };
    } else {
      o.info = ['.pl-top', '.pl-parts', '.pl-prog'];
      o.cells = [['.pl-mid', 1, 2, 8, 2, 'hx-plmid']];
      o.after = (root, g) => {
        const mid = root.querySelector('.hx-plmid .pl-mid'), ch = q('.pd-chain');
        if (ch && mid) mid.insertBefore(ch, mid.firstChild);
        const cst = cellAt(g, 'PS', 1, 4, 3, 1, '', 'hx-mbody hx-plst');
        /* test: każda część z własnym paskiem (zamiast jednej kreski pod nazwami) */
        const pp = root.querySelector('.hx-minfo .pl-parts'), cnt = root.querySelector('.hx-minfo .pl-cnt');
        if (pp) { const m = cnt && /(\d+) z (\d+)/.exec(cnt.textContent), f = m ? (+m[1] - 1) / +m[2] : 0;
          pp.querySelectorAll('span').forEach(s => { const v = s.classList.contains('done') ? 1 : s.classList.contains('cur') ? f : 0; s.insertAdjacentHTML('beforeend', '<u class="hx-pbar"><i style="width:' + Math.round(v * 100) + '%"></i></u>'); });
          pp.querySelectorAll('em').forEach(e => e.remove()); }
        if (mid) [...mid.children].forEach(e => { if (!/pl-sent|pl-word|pl-ipa|pd-chain|pd-how/.test(e.className)) cst.appendChild(e); });
        const sb = q('#ptStop'); if (sb) sb.classList.add('primary');
        /* upd425: biały panel; Wolno/Odsłuchaj jako ikona w prawym górnym rogu panelu */
        const pm = root.querySelector('.hx-plmid'); if (pm) { pm.style.background = '#FFFFFF'; pm.classList.add('hx-card'); }
        const lb = q('#ptListen');
        if (lb && pm) { const tri = el('div', 'hx-cic'); pm.appendChild(tri); const w = el('div', 'hx-cicw'); tri.appendChild(w); proxy(w, lb, '<span class="hx-ic">' + svg(IC_P[PICON.ptListen] || I.speaker, 26) + '</span>', 'Odsłuchaj wolno (S)'); }
        btnRow(g, [...q('.pl-ctl').querySelectorAll('button')].filter(b => b !== lb), 4);
        
      };
    }
    return module(o);
  }
  /* upd398: przyciski pod planszą w r4 od prawej (główny jasnozielony w c8), kreski tylko między przyciskami */
  function btnRow(g, btns, minC) {
    const bs = btns.slice().reverse(), nb = Math.min(bs.length, 9 - minC); let c = 8;
    bs.forEach((b, k) => { if (c < minC) return; const prim = b.classList.contains('primary');
      const cell = cellAt(g, 'PB' + c, c, 4, 1, 1, '', 'hx-act1 hx-plb' + (prim ? ' hx-plprim' : k < nb - 1 ? ' hx-sep' : ''));
      const lb = BLAB[b.id]; proxy(cell, b, big(IC_P[PICON[b.id]] || IC_P.play, lb ? lb[0] : btnLab(b), lb ? lb[1] : '', btnKey(b)), btnLab(b)); c--; });
  }
  /* krótsze nazwy kafelków (max 2 wiersze); reszta oryginalnej nazwy jako dopisek po najechaniu */
  const BLAB = { trHead: ['Tłumaczę w głowie', 'pokaż tłumaczenie'], trReadAll: ['Przeczytaj z lektorem', 'całość'], trRetell: ['Streszczenie', 'po angielsku'], trRetBack: ['Wróć', 'do podsumowania'], trNextPart: ['Następna część', ''] };
  Object.assign(PICON, { prSlow: 'again', prIdk: 'how', prHow: 'how', prBoth: 'ear', prNext: 'next', prMic2: 'again', prAgain: 'again', prHome: 'next' });
  /* Pary dźwięków (gra): ucho — 2 słowa jako duże pola; usta — słowo + mikrofon; koniec rundy */
  function pairs(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap.pr-wrap'), q = s => wrap.querySelector(s);
    const ear = !!q('.pr-opt'), done = !!q('.pr-sum');
    const o = Object.assign({}, ctx, { title: 'Pary dźwięków', wrap: '.wrap.pr-wrap', white: ['.hx-prq', '.hx-prhow', '.hx-prmouth'], cls: 'xpl xpr' + (ear ? ' xpr-ear' : done ? ' xpr-done' : ' xpr-mouth'), hlines: [2, 4], info: ['.pr-top'] });
    o.cells = done ? [['.pr-sum', 1, 2, 8, 2, 'hx-prsum']]
      : ear ? [['.pr-q', 1, 2, 4, 2, 'hx-prq']] : [['.pr-card', 1, 2, 8, 2, 'hx-prmouth']];
    o.after = (root, g) => {
      if (ear) { const cq = root.querySelector('.hx-prq'); const sp = q('#prPlay'); if (sp && cq) cq.appendChild(sp);
        [...q('.pr-pair').querySelectorAll('.pr-opt')].forEach((b, k) => { const c = cellAt(g, 'PO' + k, 5 + k * 2, 2, 2, 2, b.classList.contains('ok') ? '#CFEDE6' : (k ? '#D9E6C6' : '#E3EED3'), 'hx-propt'); c.appendChild(b); }); }
      const qq = s => root.querySelector(s) || q(s);
      const cf = cellAt(g, 'PF', 1, 4, 3, 1, '', 'hx-mbody hx-prfb'), fb = qq('.pr-fb'); if (fb) cf.appendChild(fb);
      const how = qq('.pr-how');
      if (how && ear) { const cq = root.querySelector('.hx-prq'); if (cq) cq.appendChild(how); }
      else if (how) { const cm = root.querySelector('.hx-prmouth'); if (cm) cm.style.gridColumn = '1/span 4'; cellAt(g, 'PH', 5, 2, 4, 2, '', 'hx-mbody hx-prhow hx-sep').appendChild(how); }
      const bt = [...root.querySelectorAll('.pr-btns button'), ...wrap.querySelectorAll('.pr-btns button')]; btnRow(g, bt, 4);
    };
    return module(o);
  }
  /* upd402: Moje teksty — lista 9 tekstów (1–9) po lewej, otwarty tekst albo tryb dodawania po prawej */
  const IC_T = { plus: '<path d="M12 5v14M5 12h14"/>', file: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/><path d="M12 11v6M9 14l3 3 3-3"/>', save: '<path d="M5 12l4 4 10-10"/>', tr: '<path d="M4 6h8M8 4v2M5 14c3-2 5-5 6-8M6 10c1 2 3 4 6 5"/><path d="M13 20l4-9 4 9M14.5 17h5"/>', read: '<path d="M3 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3z"/><path d="M21 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>', back: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>', words: '<path d="M4 6h16M4 12h10M4 18h7"/>', pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', bin: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>' };
  function texts(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap'), q = s => wrap.querySelector(s);
    const o = Object.assign({}, ctx, { title: 'Moje teksty', cls: 'xtx' + (ctx.add ? ' xtx-add' : ''), noInfo: true, cells: [], hlines: [2] });
    o.after = (root, g) => {
      const tg = q('#tAddToggle');
      const cn = cellAt(g, 'NT', 4, 1, 1, 1, '', 'hx-act1 hx-sep' + (ctx.add ? ' hx-on' : ''));
      if (tg && tg.tagName === 'BUTTON') proxy(cn, tg, big(IC_T.plus, 'Nowy tekst', '', ctx.has ? 'N' : ''), 'Nowy tekst (N)');
      else { const b = el('button', 'hx-px', big(IC_T.plus, 'Nowy tekst', '', '')); b.type = 'button'; b.tabIndex = -1; b.setAttribute('aria-disabled', 'true'); cn.appendChild(b); cn.classList.add('hx-btn'); }
      if (ctx.add) {
        const fl = q('label[for=tFile]'), cf = cellAt(g, 'NF', 5, 1, 1, 1, '', 'hx-act1 hx-sep');
        if (fl) { const b = el('button', 'hx-px', big(IC_T.file, 'Wczytaj plik…', '.txt · .srt · .vtt', '')); b.type = 'button'; b.onclick = () => { const f = q('#tFile'); if (f) f.click(); }; cf.appendChild(b); cf.classList.add('hx-btn'); fl.classList.add('hx-hid'); }
        const cs = cellAt(g, 'NS', 6, 1, 1, 1, '#E3EED3', 'hx-act1'); proxy(cs, q('#tAdd'), big(IC_T.save, 'Zapisz tekst', '', ''), 'Zapisz tekst');
      }
      /* lista */
      const cl = cellAt(g, 'TL', 1, 2, 3, 3, '', 'hx-mbody hx-tlist');
      cl.appendChild(el('div', 'hx-tlh', 'Twoje teksty · ' + ctx.list.length));
      const per = 9, pages = Math.max(1, Math.ceil(ctx.list.length / per)); let pg = Math.min(ctx.page || 0, pages - 1);
      const box = el('div', 'hx-tl'); cl.appendChild(box);
      const draw = () => { box.innerHTML = '';
        ctx.list.slice(pg * per, pg * per + per).forEach((x, i) => {
          const b = el('button', 'hx-trow' + (x.open ? ' on' : ''), '<span class="hx-kc">' + (i + 1) + '</span><b>' + esc(x.title) + '</b><small>' + esc(x.meta) + '</small><u><i style="width:' + x.pct + '%"></i></u>');
          b.type = 'button'; b.title = x.title; b.onclick = () => ctx.openText(x.id); box.appendChild(b); });
        if (pages > 1) { const pp = el('div', 'hx-lpg hx-tpg', '<button type="button" class="hx-pgb" data-d="-1"' + (pg ? '' : ' disabled') + '>‹</button><span>strona ' + (pg + 1) + ' z ' + pages + '</span><button type="button" class="hx-pgb" data-d="1"' + (pg < pages - 1 ? '' : ' disabled') + '>›</button>');
          pp.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { pg = Math.max(0, Math.min(pages - 1, pg + +b.dataset.d)); ctx.setPage(pg); draw(); }); box.appendChild(pp); } };
      draw();
      if (ctx.add) {
        const ca = cellAt(g, 'TA', 4, 2, 5, 3, '', 'hx-mbody hx-tadd hx-sep');
        const d = q('.tadd .desc'); if (d) ca.title = d.textContent.trim();
        ca.appendChild(el('div', 'hx-tlh', 'Nowy tekst'));
        ['#tBody', '#tPunct', '#tMsg'].forEach(s => { const e = q(s); if (e) ca.appendChild(e); });
        const inf = q('#tInfo'); if (inf) { inf.classList.add('hx-tcnt'); ca.appendChild(inf); }
        return;
      }
      const O = ctx.open; if (!O) { cellAt(g, 'TE', 4, 2, 5, 3, '', 'hx-mbody hx-sep hx-tempty').appendChild(el('div', '', 'Wybierz tekst z listy (1–9) albo dodaj nowy (N).')); return; }
      const ct = cellAt(g, 'TT', 4, 2, 5, 1, '', 'hx-mbody hx-ttl hx-sep');
      const ed = q('#tEdit');
      if (ed) { ct.appendChild(ed); const ok = q('#tEditOk'); if (ok) ct.appendChild(ok); }
      else { ct.appendChild(el('h2', '', esc(O.title)));
        const pen = q('[data-tedit]'), bin = q('[data-tdel]'), ib = el('div', 'hx-tic');
        [[pen, IC_T.pen, 'Zmień tytuł'], [bin, IC_T.bin, 'Usuń tekst']].forEach(a => { if (!a[0]) return; const b = el('button', 'hx-tib', svg(a[1], 20)); b.type = 'button'; b.title = a[2]; b.onclick = () => a[0].click(); ib.appendChild(b); });
        ct.appendChild(ib); }
      ct.appendChild(el('u', 'hx-tbar', '<i style="width:' + O.pct + '%"></i>'));
      const cs = cellAt(g, 'TS', 4, 3, 5, 1, '', 'hx-mbody hx-tnums hx-sep');
      O.nums.forEach(n => cs.appendChild(el('div', 'hx-tn', '<b>' + n[0] + '</b><small>' + esc(n[1]) + '</small>')));
      let c = 4, pg2 = true; const add = (sel, w, ic, lab, sub, key, green) => { const b = q(sel); if (!b) return; const cc = cellAt(g, 'TB' + c, c, 4, w, 1, green ? '#E3EED3' : '', 'hx-act1' + (green || pg2 ? '' : ' hx-sep')); proxy(cc, b, big(ic, lab, sub, key), lab); c += w; pg2 = !!green; };
      add('[data-ttr]', 2, IC_T.tr, 'Tłumacz z AI', O.trSub, 'T', true);
      add('[data-tread]', 1, IC_T.read, 'Czytaj', '', 'C');
      add('[data-tback]', 1, IC_T.back, 'Tłumaczenie wsteczne', O.backSub, '');
      add('[data-twl]', 1, IC_T.words, 'Słowa z tekstu', O.wordsSub, '');
    };
    return module(o);
  }
  /* upd405: Czytnik — tekst c1–5 r2–4 (przewijany), panel c6–8 r2–4 (ten sam #rpanel, odświeżany przez program) */
  function reader(ctx) {
    const o = Object.assign({}, ctx, { wrap: '.wrap.reader-wrap', cls: 'xrd', white: ['.hx-rdtext'], // upd436: czytnik — tekst na białym
      titleW: 2, home2: true, backTip: 'Teksty', hlines: [2], cells: [['.rtext', 1, 2, 5, 3, 'hx-rdtext'], ['.rpanel', 6, 2, 3, 3, 'hx-rdpanel hx-sep']],
      actions: [['#rPlay', 'Czytaj na głos', '<path d="M11 5l-5 4H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a9 9 0 0 1 0 12"/>', 'Spacja']], sepActs: false, info: ['.reader-legend'] });
    const r = module(o);
    const hl = r.querySelector('.reader-legend .hint-line'); if (hl) { const c = hl.closest('.hx-minfo'); if (c) c.title = hl.textContent.trim(); hl.remove(); }
    return r;
  }
  /* upd406: Tłumacz z AI — wspólny układ 6 widoków: r1 domek+strzałka · żółty tytuł · „zdanie N z M” + pasek zdań · Słowa z tekstu; r2–3 treść; r4 przyciski od prawej */
  Object.assign(PICON, { trCheck: 'next', trNext: 'next', trDupNext: 'next', trHead: 'how', trReadAll: 'ear', trRetell: 'chain', trRetBack: 'skip', trRetCheck: 'next', trBNext: 'next', trBSkip: 'skip', trBCheck: 'next', trNextPart: 'next', trFinish: 'next', trRetry: 'again', trAskBtn: 'how' });
  function trx(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap.tr-wrap'), q = s => wrap.querySelector(s);
    const sub = q('.ex-title span'), right = q('.tr-right'), rb = right ? [...right.querySelectorAll('button')] : [];
    const o = Object.assign({}, ctx, { wrap: '.wrap.tr-wrap', cls: 'xtr', title: 'Tłumacz z AI', home2: true, backTip: 'Teksty', hlines: [2, 4], noInfo: true, cells: [] });
    o.after = (root, g) => {
      const ci = cellAt(g, 'I', 3, 1, rb.length ? 4 : 5, 1, '', 'hx-minfo hx-trinfo');
      if (sub) ci.appendChild(el('div', 'hx-trsub', sub.innerHTML));
      const pr = q('.tr-prog'); if (pr) ci.appendChild(pr);
      rb.slice(0, 1).forEach(b => { const c = cellAt(g, 'RW', 7, 1, 1, 1, '', 'hx-act1 hx-sep'); const lb = btnLab(b), mm = /\s*\(?(\d+)\)?\s*$/.exec(lb); proxy(c, b, big(IC_T.words, 'Słowa z tekstu', mm ? mm[1] : '', btnKey(b)), lb); });
      const cc = cellAt(g, 'C', 1, 2, 8, 2, '', 'hx-mbody hx-trcard');
      [...wrap.children].forEach(e => { if (e.tagName === 'HEADER' || e.matches('.tr-prog,.tr-under,.tr-modes,.tr-h2')) return; cc.appendChild(e); });
      const md = [...wrap.querySelectorAll('.tr-modes [data-trmode]')];
      if (md.length) { const h2 = q('.tr-h2'); if (h2) { const ch = cellAt(g, 'MH', 1, 4, 4, 1, '', 'hx-mbody hx-trmh'); ch.appendChild(h2); }
        md.forEach((b, k) => { const hard = b.dataset.trmode === 'hard', c = cellAt(g, 'M' + k, hard ? 5 : 7, 4, 2, 1, hard ? '#E3EED3' : '', 'hx-act1');
          const bb = b.querySelector('b'), sp = b.querySelector('span:not(.kbd)'); proxy(c, b, big(hard ? IC_P.play : IC_T.read, bb ? bb.textContent : btnLab(b), sp ? sp.textContent : '', btnKey(b)), bb ? bb.textContent : ''); }); }
      const bt = [...wrap.querySelectorAll('.tr-under button')]; if (bt.length) btnRow(g, bt, 4);
    };
    o.white = ['.hx-trcard']; return module(o);
  }
  /* upd407: Czasy — lista (3 kolumny wg poziomów), lekcja, porównanie */
  function tenses(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap.tz-wrap'), q = s => wrap.querySelector(s);
    const o = Object.assign({}, ctx, { wrap: '.wrap.tz-wrap', cls: 'xtz', title: 'Czasy', hlines: [2], info: ['.tz-list .legend'], cells: [] });
    o.after = (root, g) => {
      const grp = q('.tz-grp'); const cols = []; let cur = null;
      if (grp) [...grp.children].forEach(e => { if (e.tagName === 'H3') { cur = cellAt(g, 'G' + cols.length, [1, 4, 6][cols.length] || 7, 2, [3, 2, 3][cols.length] || 2, 2, '#FFFFFF', 'hx-mbody hx-tzcol' + (cols.length ? ' hx-sep' : '')); cols.push(cur); } if (cur) cur.appendChild(e); });
      const lv = q('#tLevel'), mx = q('#tMix');
      const tx = b => { const f = b && b.closest('.tz-fr'); return f ? [f.querySelector('b') ? f.querySelector('b').textContent : '', f.querySelector('small') ? f.querySelector('small').textContent : ''] : ['', '']; };
      if (lv) { const c = cellAt(g, 'TL', 7, 4, 1, 1, '', 'hx-act1 hx-sep'); const t2 = tx(lv); proxy(c, lv, big(IC_P.play, 'Mój poziom', (t2[1].match(/do \S+/) || ['czasy z poziomu'])[0].replace(/^do/, 'czasy do'), ''), t2[0]); }
      if (mx) { const c = cellAt(g, 'TM', 8, 4, 1, 1, '#E3EED3', 'hx-act1'); const t2 = tx(mx), n = (t2[1].match(/\((\d+)\)/) || [])[1]; proxy(c, mx, big(IC_P.play, 'Otwarte', n ? 'mieszanka · ' + n + ' czasów' : 'otwórz lekcję', mx.disabled ? '' : 'Enter'), t2[0]); }
    };
    return module(o);
  }
  function tense(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap.tz-lesson'), q = s => wrap.querySelector(s);
    const pair = !!q('.pz-top');
    const go = q('#tGo'), gl = pair ? 'Ćwicz oba czasy' : 'Ćwicz ten czas';
    const o = Object.assign({}, ctx, { wrap: '.wrap.tz-lesson', cls: 'xtz xtzl' + (pair ? ' xtzp' : ''), titleW: 2, home2: true, backTip: ctx.backTip, hlines: [2], cells: [], noInfo: true });
    o.after = (root, g) => {
      if (go) { const c = cellAt(g, 'GO', 4, 1, 1, 1, '', 'hx-act1'); proxy(c, go, big(IC_P.play, gl, '', 'Enter'), gl); }
      const C = (b, c, r, w, h, cls, nodes) => { const e = cellAt(g, b, c, r, w, h, cls && cls.bg || '', 'hx-mbody ' + (cls && cls.c || '')); nodes.filter(Boolean).forEach(n => e.appendChild(n)); return e; };
      if (pair) {
        const bs = [...wrap.querySelectorAll('.pz-top .pz-b')], pl = [...wrap.querySelectorAll('.pz-low > .panel')];
        C('A', 1, 2, 4, 1, { c: 'hx-tzhow' }, [bs[0]]); C('B', 5, 2, 4, 1, { c: 'hx-sep hx-tzpair' }, [bs[1]]);
        C('P1', 1, 3, 4, 2, { c: 'hx-tzcmp' }, [pl[0]]); C('P2', 5, 3, 4, 2, { c: 'hx-sep hx-tzcmp' }, [pl[1]]);
        return;
      }
      const pn = q('.lower .panel.grow'), side = q('.tz-scol .panel.side');
      const hs = pn ? [...pn.querySelectorAll('h3')] : [], sec = txt => hs.find(h => h.textContent.trim().indexOf(txt) === 0);
      const nx = h => h ? h.nextElementSibling : null;
      const osH = sec('Oś czasu'), svgE = pn && pn.querySelector('svg'), note = svgE && svgE.nextElementSibling && svgE.nextElementSibling.tagName === 'P' ? svgE.nextElementSibling : null;
      const kH = sec('Kiedy'), kB = nx(kH), bH = sec('Budowa'), bB = nx(bH), sH = sec('Słowa'), sB = nx(sH), tip = pn && pn.querySelector('.note.tip');
      C('OS', 1, 2, 5, 1, { c: 'hx-tzos' }, [osH, svgE, note]);
      C('KI', 1, 3, 3, 1, { c: 'hx-tzk' }, [kH, kB]); C('BU', 4, 3, 2, 1, { c: 'hx-sep hx-tzb' }, [bH, bB]);
      C('SY', 1, 4, 3, 1, { c: 'hx-tzs' }, [sH, sB]); C('UW', 4, 4, 2, 1, { bg: '#E3EED3', c: 'hx-tzu' }, [tip]);
      const cmp = side && side.querySelector('.tz-cmp');
      C('PR', 6, 2, 3, cmp ? 2 : 3, { c: 'hx-sep hx-tzex' }, side ? [...side.children].filter(e => e !== cmp && e.id !== 'tGo') : []);
      if (cmp) C('CM', 6, 4, 3, 1, { c: 'hx-sep hx-tzcm' }, [cmp]);
    };
    return module(o);
  }
  /* upd408: Rozmowa — wybór scenki, czat, podsumowanie */
  Object.assign(PICON, { tkSend: 'next', tkSlow: 'again', tkTr: 'how', tkHint: 'how', tkEnd: 'next', tkMic: 'ear', tkNew: 'play', tkAgain: 'again', tkHome: 'next', tkTopic: 'skip', tkAddAll: 'save' });
  IC_P.mic = '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'; IC_P.save = '<path d="M5 12l4 4 10-10"/>';
  Object.assign(BLAB, { tkSlow: ['Powtórz wolniej', ''], tkTr: ['Co powiedział?', 'tłumaczenie ostatniej wypowiedzi'], tkHint: ['Podpowiedź', 'propozycje do wstawienia'] });
  function talk(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap'), q = s => wrap.querySelector(s), m = ctx.mode;
    const tile = (g, b, c, r, w, h, btn, ic, lab, sub, key, bg, cls) => { if (!btn) return null; const e = cellAt(g, b, c, r, w, h, bg || '', 'hx-act1 ' + (cls || '')); proxy(e, btn, big(ic, lab, sub, key), lab); return e; };
    const box = (g, b, c, r, w, h, nodes, cls) => { const e = cellAt(g, b, c, r, w, h, '', 'hx-mbody ' + (cls || '')); nodes.filter(Boolean).forEach(n => e.appendChild(n)); return e; };
    let o;
    if (m === 'pick') {
      o = Object.assign({}, ctx, { cls: 'xtk xtk-pick', title: 'Rozmowa', hlines: [2], cells: [], noInfo: true });
      o.after = (root, g) => {
        const lv = q('.lvl-pills'); if (lv) { const ci = box(g, 'LV', 3, 1, 5, 1, [el('div', 'hx-tklh', 'Poziom rozmówcy'), lv], 'hx-tklv'); }
        const sc = [...wrap.querySelectorAll('[data-scene]')].filter(b => +b.dataset.scene < 8);
        sc.forEach((b, i) => { const bb = b.querySelector('b'), sm = b.querySelector('small'); const c = cellAt(g, 'S' + i, 1 + (i % 4), 2 + Math.floor(i / 4), 1, 1, '', 'hx-act1 hx-tksc' + (i % 4 ? ' hx-sep' : ''));
          proxy(c, b, '<span class="hx-kc">' + (i + 1) + '</span><span class="hx-bt"><b>' + esc(bb ? bb.textContent : '') + '</b><small>' + esc(sm ? sm.textContent : '') + '</small></span>', (bb ? bb.textContent : '') + (sm ? ' — ' + sm.textContent : '')); });
        const f = q('.field'), ck = q('label.check'), nt = [...wrap.querySelectorAll('section.note, .status.bad')];
        box(g, 'FR', 1, 4, 4, 1, [f, ck, ...nt], 'hx-tkfree');
        const rc = [...wrap.querySelectorAll('section.set-card')][1];
        box(g, 'RC', 5, 2, 4, 3, rc ? [rc] : [el('div', 'hx-tkempty', 'Tu pojawią się Twoje ostatnie rozmowy.')], 'hx-sep hx-tkrec');
      };
    } else if (m === 'chat') {
      const tt = q('.ex-title');
      o = Object.assign({}, ctx, { cls: 'xtk xtk-chat', title: tt ? tt.querySelector('b').textContent : 'Rozmowa', sub: tt ? tt.querySelector('span').textContent : '', titleW: 2, back: '#tkEnd', hlines: [2, 4], cells: [], noInfo: true });
      o.after = (root, g) => {
        const gp = q('.goal-pill'); box(g, 'GL', 4, 1, 4, 1, [gp], 'hx-sep hx-tkgoal');
        const ch = q('#tkChat'); box(g, 'CH', 1, 2, 6, 2, [ch, q('.fb.bad')], 'hx-tkchat');
        const hs = q('section.hints'); if (hs) box(g, 'HI', 7, 2, 2, 2, [hs], 'hx-sep hx-tkhints'); else tile(g, 'HI', 7, 2, 2, 2, q('#tkHint'), IC_P.how, 'Podpowiedź', 'propozycje do wstawienia', 'Alt+P', '', 'hx-sep');
        tile(g, 'MI', 1, 4, 1, 1, q('#tkMic'), IC_P.mic, q('#tkMic.on') ? 'Zatrzymaj' : 'Mów', '', 'Spacja');
        box(g, 'IN', 2, 4, 3, 1, [q('.tk-in')], 'hx-sep hx-tkin');
        tile(g, 'SE', 5, 4, 1, 1, q('#tkSend'), IC_P.next, 'Wyślij', '', 'Enter', '#E3EED3');
        tile(g, 'SL', 6, 4, 1, 1, q('#tkSlow'), IC_P.again, 'Powtórz wolniej', '', 'Alt+S');
        tile(g, 'TR', 7, 4, 1, 1, q('#tkTr'), IC_P.how, 'Co powiedział?', '', 'Alt+T', '', 'hx-sep');
        tile(g, 'EN', 8, 4, 1, 1, q('#tkEnd'), IC_P.next, 'Zakończ', '', 'Esc', '#E3EED3');
        const c2 = root.querySelector('#tkChat'); if (c2) c2.scrollTop = c2.scrollHeight;
      };
    } else {
      const hd = q('header'), h1 = hd && hd.querySelector('h1'), pp = hd && hd.querySelector('p');
      o = Object.assign({}, ctx, { cls: 'xtk xtk-sum', title: h1 ? h1.textContent : 'Rozmowa zakończona', titleW: 2, back: '#tkHome', hlines: [2], cells: [], noInfo: true });
      o.after = (root, g) => {
        const ct = root.querySelector('.hx-ytitle'); if (ct && pp) ct.appendChild(el('small', 'hx-ysub', pp.innerHTML));
        let c = 4; [['#tkNew', IC_P.play, 'Nowa rozmowa', 'Enter'], ['#tkAgain', IC_P.again, 'Ta sama scenka', 'R'], ['#tkTopic', IC_T.back, 'Wróć do tematu', 'T']].forEach(a => { const b = q(a[0]); if (b) { tile(g, 'A' + c, c, 1, 1, 1, b, a[1], a[2], '', a[3], '', c > 4 ? 'hx-sep' : ''); c++; } });
        [...wrap.querySelectorAll('.talk-kpis .kpi')].forEach((k, i) => box(g, 'K' + i, 1 + i * 2, 2, 2, 1, [k], i ? 'hx-sep hx-tkkpi' : 'hx-tkkpi'));
        const sc = [...wrap.querySelectorAll('section.set-card, section.note')];
        const find = t2 => sc.find(s => { const h = s.querySelector('h2,b'); return h && h.textContent.trim().indexOf(t2) === 0; });
        box(g, 'OC', 1, 3, 4, 1, [find('Ocena') || find('Nie udało')], 'hx-tksec'); box(g, 'PO', 5, 3, 4, 1, [find('Poprawki')], 'hx-sep hx-tksec');
        box(g, 'ZW', 1, 4, 4, 1, [find('Zwroty')], 'hx-tksec'); box(g, 'ZR', 5, 4, 3, 1, [q('details.transcript')], 'hx-sep hx-tksec');
        tile(g, 'EN', 8, 4, 1, 1, q('#tkHome'), IC_P.next, 'Zakończ', '', 'Esc', '#E3EED3');
      };
    }
    o.white = ['.hx-tkchat', '.hx-tkhints']; return module(o);
  }
  /* upd409: Audycja — wybór, słuchanie, pytanie, wynik */
  function listen(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap'), q = s => wrap.querySelector(s), m = ctx.mode;
    const tile = (g, b, c, r, w, h, btn, ic, lab, sub, key, bg, cls) => { if (!btn) return null; const e = cellAt(g, b, c, r, w, h, bg || '', 'hx-act1 ' + (cls || '')); proxy(e, btn, big(ic, lab, sub, key), lab); return e; };
    const box = (g, b, c, r, w, h, nodes, cls) => { const e = cellAt(g, b, c, r, w, h, '', 'hx-mbody ' + (cls || '')); nodes.filter(Boolean).forEach(n => e.appendChild(n)); return e; };
    let o;
    if (m === 'pick') {
      o = Object.assign({}, ctx, { cls: 'xls xls-pick', title: 'Audycja', hlines: [2], cells: [], noInfo: true });
      o.after = (root, g) => {
        const card = q('section.set-card'); const lv = card && card.querySelector('.lvl-pills'), ds = card && card.querySelector('p.small-note');
        box(g, 'LV', 3, 1, 5, 1, [el('div', 'hx-tklh', 'Poziom'), lv, ds], 'hx-tklv');
        [...wrap.querySelectorAll('[data-topic]')].forEach((b, i) => { const bb = b.querySelector('b'); const c = cellAt(g, 'T' + i, 1 + (i % 3), 2 + Math.floor(i / 3), 1, 1, '', 'hx-act1 hx-tksc' + (i % 3 ? ' hx-sep' : ''));
          proxy(c, b, '<span class="hx-kc">' + (i + 1) + '</span><span class="hx-bt"><b>' + esc(bb ? bb.textContent : '') + '</b></span>', bb ? bb.textContent : ''); });
        box(g, 'FR', 1, 4, 3, 1, [card && card.querySelector('.field'), card && card.querySelector('.status.bad'), q('section.note')], 'hx-tkfree');
        const rc = [...wrap.querySelectorAll('section.set-card')][1];
        box(g, 'RC', 4, 2, 5, 3, rc ? [rc] : [el('div', 'hx-tkempty', 'Tu pojawią się Twoje ostatnie audycje.')], 'hx-sep hx-tkrec hx-lsrec');
      };
    } else if (m === 'main') {
      const quiz = !!q('.qtext'), tt = q('.ex-title span');
      o = Object.assign({}, ctx, { cls: 'xls xls-' + (quiz ? 'quiz' : 'listen'), title: 'Audycja', sub: tt ? tt.textContent : '', titleW: 2, home2: true, backTip: 'Przerwij', hlines: [2, 4], cells: [], noInfo: true });
      o.after = (root, g) => {
        const lb = q('.prompt-lbl'), dots = q('.qdots'); box(g, 'IN', 4, 1, 4, 1, [lb, dots], 'hx-lsinfo');
        if (!quiz) {
          const pv = q('.qprev'); const mid = box(g, 'MID', 1, 2, pv ? 5 : 8, 2, [q('#lPlay'), q('#ldots'), q('.row.center .small-note')], 'hx-lsmid');
          if (pv) box(g, 'PV', 6, 2, 3, 2, [el('div', 'hx-tklh', 'Pytania'), pv], 'hx-sep hx-lsprev');
          tile(g, 'SL', 5, 4, 1, 1, q('#lSlow'), IC_P.again, 'Wolniej', '', 'W', '', 'hx-tg' + (q('#lSlow.pressed') ? ' hx-on' : ''));
          tile(g, 'PR', 6, 4, 1, 1, q('#lPrev'), IC_P.how, 'Pokaż pytania', '', 'P', '', 'hx-sep hx-tg' + (q('#lPrev.pressed') ? ' hx-on' : ''));
          tile(g, 'QZ', 8, 4, 1, 1, q('#lQuiz'), IC_P.next, 'Przejdź do pytań', '', 'Enter', '#E3EED3');
        } else {
          /* upd410: pytanie i pod nim 4 wiersze odpowiedzi (bez kafelków) */
          box(g, 'Q', 1, 2, 8, 2, [q('.qtext'), q('.lopts')], 'hx-lsq');
          const fb = q('.fb'); box(g, 'FB', 1, 4, 5, 1, [fb], 'hx-lsfb');
          const pl = q('#lPlay'), idk = q('#lIdk'), nx = q('#lNext');
          tile(g, 'PL', 6, 4, 1, 1, pl, IC_P.ear, pl && /Zatrzymaj/.test(pl.textContent) ? 'Zatrzymaj' : 'Odsłuchaj jeszcze raz', '', 'Alt+S');
          tile(g, 'ID', 7, 4, 1, 1, idk, IC_P.how, 'Nie wiem', '', 'Alt+W', '', 'hx-sep');
          if (nx) tile(g, 'NX', 8, 4, 1, 1, nx, IC_P.next, /Wynik/.test(nx.textContent) ? 'Wynik' : 'Następne pytanie', '', 'Enter', '#E3EED3');
        }
      };
    } else {
      const hd = q('header'), h1 = hd && hd.querySelector('h1'), pp = hd && hd.querySelector('p');
      o = Object.assign({}, ctx, { cls: 'xls xls-done', title: h1 ? h1.textContent : 'Audycja zakończona', titleW: 2, back: '#lHome', hlines: [2], cells: [], noInfo: true });
      o.after = (root, g) => {
        const ct = root.querySelector('.hx-ytitle'); if (ct && pp) { const pts = pp.innerHTML.split(/<br\s*\/?>/i); ct.appendChild(el('small', 'hx-ysub', pts[0])); if (pts[1]) ct.title = pts[1].replace(/<[^>]+>/g, ''); }
        const qq = s => root.querySelector(s) || q(s);
        tile(g, 'NW', 4, 1, 1, 1, q('#lNew'), IC_P.play, 'Nowa audycja', '', 'Enter');
        const sc = [...wrap.querySelectorAll('section.set-card')];
        box(g, 'TX', 1, 2, 5, 2, [q('section.note'), sc[0]], 'hx-lstext');
        box(g, 'QS', 6, 2, 3, 2, [sc[1]], 'hx-sep hx-lsqs');
        tile(g, 'AG', 1, 4, 1, 1, qq('#lAgain'), IC_P.ear, 'Odsłuchaj z tekstem', '', 'S');
        const lt = qq('#lText'); tile(g, 'TT', 2, 4, 1, 1, lt, IC_T.read, lt && /Otwórz/.test(lt.textContent) ? 'Otwórz w tekstach' : 'Do Moich tekstów', '', 'T', '', 'hx-sep');
        tile(g, 'EN', 8, 4, 1, 1, q('#lHome'), IC_P.next, 'Zakończ', '', 'Esc', '#E3EED3');
      };
    }
    o.white = ['.hx-lsmid', '.hx-lsprev', '.hx-lsq']; return module(o);
  }
  /* upd411: Graj — 10 gier 2×5, opis rundy, Przegląd A1, limity rundy w r4 */
  function play(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap'), q = s => wrap.querySelector(s);
    const o = Object.assign({}, ctx, { cls: 'xpm', title: 'Graj', hlines: [], white: ['.hx-pmg', '.hx-pmdesc', '.hx-pmsw'], cells: [], noInfo: true }); // upd450: środek biały
    o.after = (root, g) => {
      [...wrap.querySelectorAll('.games [data-game-go]')].forEach((b, i) => { const c = cellAt(g, 'G' + i, 1 + (i % 6), 2 + Math.floor(i / 6), 1, 1, '', 'hx-pmg' + (i % 6 ? ' hx-sep' : '')); c.appendChild(b); }); // upd470: 6 gier w rzędzie
      const sub = q('.ex-title span'), lim = q('.limits'), nt = lim && lim.querySelector(':scope > .small-note'), hint = [...wrap.querySelectorAll(':scope > p.small-note')][0];
      const cd = cellAt(g, 'DS', 7, 2, 2, 1, '', 'hx-mbody hx-sep hx-pmdesc'); // upd471: 12 gier → opis rundy 2×1, Przegląd pod nim
      cd.appendChild(el('div', 'hx-tklh', 'Runda')); if (sub) cd.appendChild(el('p', '', esc(sub.textContent))); if (nt) cd.appendChild(nt); if (hint) cd.title = hint.textContent.trim();
      const sw = q('#sweepGo'), swn = sw && sw.closest('.note');
      if (sw) { const c = cellAt(g, 'SW', 7, 3, 1, 1, '', 'hx-act1 hx-sep hx-pmsw'); const sp = swn && swn.querySelector('.tx span'); proxy(c, sw, big(IC_P.play, 'Przegląd A1', sp ? sp.textContent : '', 'P'), 'Przegląd A1'); }
      else cellAt(g, 'SW', 7, 3, 1, 1, '', 'hx-sep hx-pmsw');
      const cl = cellAt(g, 'LL', 1, 4, 2, 1, '', 'hx-mbody hx-pmll'); cl.appendChild(el('div', 'hx-pmlt', 'Limit rundy')); cl.appendChild(el('div', 'hx-pmls', 'kończy się to, co nastąpi pierwsze · <span class="hx-kc">L</span> wł./wył.'));
      if (lim) { const rows = [...lim.querySelectorAll('.row > .row')];
        rows.forEach((r, k) => { const lb = r.querySelector('.small-note'); const c = cellAt(g, 'L' + k, 3 + k * 2, 4, 2, 1, '', 'hx-mbody hx-sep hx-pmlim'); c.appendChild(el('div', 'hx-tklh', lb ? lb.textContent.replace(':', '') : '')); const pw = el('div', 'hx-pmpills'); [...r.querySelectorAll('.btn')].forEach(b => pw.appendChild(b)); c.appendChild(pw); }); }
    };
    return module(o);
  }
  /* upd412: Raport tygodnia */
  function report(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap'), q = s => wrap.querySelector(s);
    const sub = q('.ex-title span'), bk = q('#back');
    const o = Object.assign({}, ctx, { cls: 'xrp', title: 'Raport tygodnia', sub: sub ? sub.textContent : '', titleW: 2, home2: true, backTip: bk && /Dalej/.test(bk.textContent) ? 'Dalej' : 'Wróć', hlines: [2], cells: [], noInfo: true });
    o.after = (root, g) => {
      const ct = root.querySelector('.hx-ytitle');
      if (ct) { const ar = el('div', 'hx-arr hx-rparr'); [['#rPrev', I.back, 'Poprzedni tydzień (←)'], ['#rNext', '<path d="M9 6l6 6-6 6"/>', 'Następny tydzień (→)']].forEach((a, k) => { const ob = q(a[0]); const b = el('button', '', svg(a[1], 24, 2)); b.type = 'button'; b.title = a[2]; b.disabled = !ob || ob.disabled; b.onclick = () => ob && ob.click(); ar.appendChild(b); if (!k) ar.appendChild(el('i')); }); ct.insertBefore(ar, ct.firstChild); }
      const tx = q('section.note .tx'); const ci = cellAt(g, 'IN', 4, 1, 4, 1, '', 'hx-mbody hx-rpins'); if (tx) ci.appendChild(el('p', '', tx.innerHTML));
      [...wrap.querySelectorAll('.kpis .kpi')].forEach((k, i) => { const c = cellAt(g, 'K' + i, 1 + i * 2, 2, 2, 1, '', 'hx-mbody hx-rpkpi' + (i ? ' hx-sep' : '')); c.appendChild(k); });
      const pg = [...wrap.querySelectorAll('section.lower .panel')];
      const put = (b, c, r, w, h, pnl, cls) => { const e = cellAt(g, b, c, r, w, h, '', 'hx-mbody ' + (cls || '')); if (pnl) e.appendChild(pnl); return e; };
      put('CH', 1, 3, 4, 2, pg[0], 'hx-rpch hx-topl'); put('SK', 5, 3, 4, 1, pg[1], 'hx-sep hx-rpsk hx-topl');
      put('HI', 5, 4, 2, 1, pg[2], 'hx-sep hx-rphi'); put('HD', 7, 4, 2, 1, pg[3], 'hx-sep hx-rphd');
    };
    return module(o);
  }
  /* upd413: Test miesiąca / poziomu — pytanie i wynik miesięczny */
  function test(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap'), q = s => wrap.querySelector(s);
    const tile = (g, b, c, r, w, h, btn, ic, lab, sub, key, bg, cls) => { if (!btn) return null; const e = cellAt(g, b, c, r, w, h, bg || '', 'hx-act1 ' + (cls || '')); proxy(e, btn, big(ic, lab, sub, key), lab); return e; };
    let o;
    if (ctx.mode === 'q') {
      const tt = q('.ex-title b'), ts = q('.ex-title span'), parts = tt ? tt.textContent.split(' · ') : ['Test'];
      o = Object.assign({}, ctx, { cls: 'xte', title: parts[0], sub: (parts[1] || '') + (ts ? ' · ' + ts.textContent.split(' · ')[0] : ''), titleW: 2, back: '#quit', backIcon: true, backTip: 'Przerwij', hlines: [2, 4], cells: [], noInfo: true });
      o.after = (root, g) => {
        const ci = cellAt(g, 'IN', 4, 1, 4, 1, '', 'hx-mbody hx-teinfo'); if (ts) ci.appendChild(el('div', 'hx-tklh', esc(ts.textContent.split(' · ')[1] || ''))); const st = q('.steps'); if (st) ci.appendChild(st);
        const card = q('main.ex-card'); const tag = card && card.querySelector('.tag'); if (tag) tag.remove();
        const ok = q('#ok'), idk = q('#idk');
        const cc = cellAt(g, 'C', 1, 2, 8, 2, '#FFFFFF', 'hx-mbody hx-tecard'); if (card) cc.appendChild(card); // upd425: biały panel
        const rule = [...wrap.querySelectorAll(':scope > p.small-note')][0]; const cr = cellAt(g, 'RU', 1, 4, 5, 1, '', 'hx-mbody hx-terule'); if (rule) cr.appendChild(rule);
        tile(g, 'ID', 7, 4, 1, 1, idk, IC_P.how, 'Nie wiem', '', 'Alt+W');
        if (ok) tile(g, 'OK', 8, 4, 1, 1, ok, IC_P.next, 'Dalej', '', 'Enter', '#E3EED3');
      };
    } else {
      const h1 = q('header h1'), ps = q('header').querySelectorAll('p');
      o = Object.assign({}, ctx, { cls: 'xte xte-res', title: h1 ? h1.textContent : 'Test miesiąca', titleW: 2, back: '#go', hlines: [2], cells: [], noInfo: true });
      o.after = (root, g) => {
        const ct = root.querySelector('.hx-ytitle'); const dt = [...ps].find(p => p.classList.contains('small-note')); if (ct && dt) ct.appendChild(el('small', 'hx-ysub', esc(dt.textContent)));
        const mg = [...ps].find(p => p.classList.contains('muted')); const ci = cellAt(g, 'IN', 4, 1, 4, 1, '', 'hx-mbody hx-teinfo'); if (mg) ci.appendChild(el('p', 'hx-temsg', mg.innerHTML));
        const rp = q('section.mt-rep');
        if (rp) { /* upd465: sprawozdanie — po lewej wynik części, po prawej odpowiedzi (biały środek); dół: do nauki · poziom w czasie · gotowe */
          const cl = cellAt(g, 'SK', 1, 2, 3, 2, '#FFFFFF', 'hx-mbody hx-tesks'); cl.appendChild(el('div', 'hx-lbl', 'Wynik części'));
          [...wrap.querySelectorAll('section.set-card .list-item')].forEach(it => cl.appendChild(it));
          const cr = cellAt(g, 'RP', 4, 2, 5, 2, '#FFFFFF', 'hx-mbody hx-terep'); cr.appendChild(rp);
          const pn = q('section.panel:not(.mt-rep)'); if (pn) { pn.classList.add('hx-hid'); cr.appendChild(pn); }
          const nt = q('section.set-card > p.small-note'); const cn = cellAt(g, 'NT', 1, 4, 5, 1, '', 'hx-mbody hx-tent hx-tent4'); if (nt) cn.appendChild(nt);
          const ar = rp.querySelector('.mt-addrow'), ad = rp.querySelector('#mtAdd');
          if (ad) { const t = cellAt(g, 'AD', 6, 4, 1, 1, '', 'hx-act1 hx-sep'); const b = proxy(t, ad, big(IC_T.plus, 'Dodaj do nauki'), 'Dodaj zaznaczone słowa do nauki');
            if (ar) { const hn = ar.querySelector('.small-note'); if (hn) { hn.classList.add('mt-hint'); rp.insertBefore(hn, rp.querySelector('.mt-tabs').nextSibling); } ar.classList.add('hx-hid'); }
            const up = n => { if (!document.body.contains(b)) return document.removeEventListener('mtsel', h); b.disabled = !n; const bt = b.querySelector('.hx-bt b'); if (bt) bt.textContent = n ? 'Dodaj do nauki (' + n + ')' : 'Dodaj do nauki'; };
            const h = e => up(e.detail); document.addEventListener('mtsel', h); up(0); }
          const ch = cellAt(g, 'LC', 7, 4, 1, 1, '', 'hx-act1 hx-sep'); const cb = el('button', 'hx-px', big('<path d="M5 20V10M12 20V4M19 20v-7"/>', 'Poziom w czasie')); cb.type = 'button'; cb.title = 'Pokaż / schowaj wykres poziomu';
          cb.onclick = () => { if (!pn) return; const on = pn.classList.toggle('hx-hid'); rp.classList.toggle('hx-hid', !on); cb.classList.toggle('on', !on); }; ch.appendChild(cb); ch.classList.add('hx-btn');
          tile(g, 'GO', 8, 4, 1, 1, q('#go'), IC_P.next, 'Gotowe', '', 'Enter', '#E3EED3');
          return;
        }
        [...wrap.querySelectorAll('section.set-card .list-item')].forEach((it, i) => { const c = cellAt(g, 'S' + i, 1 + i * 2, 2, 2, 1, '', 'hx-mbody hx-tesk' + (i ? ' hx-sep' : '')); c.appendChild(it); });
        const nt = q('section.set-card > p.small-note'); const cn = cellAt(g, 'NT', 7, 2, 2, 1, '', 'hx-mbody hx-sep hx-tent'); if (nt) cn.appendChild(nt);
        const pn = q('section.panel'); const cp = cellAt(g, 'CH', 1, 3, 7, 2, '', 'hx-mbody hx-tech'); if (pn) cp.appendChild(pn);
        tile(g, 'GO', 8, 4, 1, 1, q('#go'), IC_P.next, 'Gotowe', '', 'Enter', '#E3EED3');
      };
    }
    return module(o);
  }
  /* upd414: wynik Testu poziomu */
  function placement(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap'), q = s => wrap.querySelector(s);
    const h1 = q('header h1'), msg = q('header p.muted');
    return module(Object.assign({}, ctx, { cls: 'xte xpl', title: h1 ? h1.textContent : 'Twój poziom', titleW: 2, back: '#go', hlines: [2, 4], cells: [], noInfo: true,
      after: (root, g) => {
        const ci = cellAt(g, 'IN', 4, 1, 4, 1, '', 'hx-mbody hx-teinfo'); if (msg) ci.appendChild(el('p', '', msg.innerHTML));
        [...wrap.querySelectorAll('.skills .skill')].forEach((s, i) => {
          const nm = s.querySelector('.name'), v = s.querySelector('.val b'), f = s.querySelector('.fill');
          const c = cellAt(g, 'S' + i, 1 + i * 2, 2, 2, 2, '', 'hx-plsk' + (i ? ' hx-sep' : ''));
          c.innerHTML = '<div class="n">' + esc(nm ? nm.textContent : '') + '</div><div class="v">' + esc(v ? v.textContent : '') + '</div><div class="tr"><i style="width:' + (f ? parseFloat(f.style.height) / 70 * 100 : 0) + '%"></i></div>';
        });
        const nt = q(':scope > p.small-note'); const cn = cellAt(g, 'NT', 7, 2, 2, 2, '', 'hx-mbody hx-plnote hx-sep'); if (nt) cn.appendChild(nt);
        const go = q('#go'); if (go) { const e = cellAt(g, 'GO', 7, 4, 2, 1, '#E3EED3', 'hx-act1'); proxy(e, go, big(IC_P.next, 'Zacznij naukę', '', 'Enter'), 'Zacznij naukę'); }
      } }));
  }
  /* upd415: ekran powitalny */
  function welcome(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.welcome'), q = s => wrap.querySelector(s);
    const desc = q('p.muted'), fd = q('#fromDrive');
    return module(Object.assign({}, ctx, { wrap: '.welcome', cls: 'xte xwl', title: 'Angielski codziennie', titleW: 2, back: '#hxNone', hlines: [2, 4], cells: [], noInfo: true,
      after: (root, g) => {
        const rb = root.querySelector('[data-hx]'); if (rb) { const cs = rb.closest('.hx-c'); if (cs) cs.style.visibility = 'hidden'; }
        const hc = root.querySelector('.hx-home'); if (hc) hc.innerHTML = '<div class="hx-wlogo">' + (ctx.spark || '') + '</div>';
        const ci = cellAt(g, 'IN', 4, 1, 4, 1, '', 'hx-mbody hx-teinfo'); if (desc) ci.appendChild(el('p', '', desc.innerHTML));
        const cn = cellAt(g, 'NM', 1, 2, 4, 1, '', 'hx-mbody hx-wlname'); const ab = q('.answer-box'); if (ab) cn.appendChild(ab);
        const warn = [...wrap.querySelectorAll('p.small-note')].find(p => !p.closest('#pick')); if (warn) cellAt(g, 'WR', 5, 2, 4, 1, '', 'hx-mbody hx-sep hx-wlwarn').appendChild(warn);
        const pk = q('#pick'); const cp = cellAt(g, 'PK', 1, 3, 8, 1, '', 'hx-mbody hx-wlpick'); if (pk) cp.appendChild(pk);
        const pills = pk ? [...pk.querySelectorAll('[data-l]')] : [];
        pills.forEach(b => b.addEventListener('click', () => pills.forEach(x => x.classList.toggle('pressed', x === b))));
        const sk = q('#skip'); if (sk) sk.addEventListener('click', () => { cp.classList.add('on'); setTimeout(() => { const f = pk.querySelector('[data-l]'); if (f) f.focus(); }, 30); });
        const tl = (id, c, w, btn, ic, lab, key, bg, sep) => { if (!btn) return; const e = cellAt(g, id, c, 4, w, 1, bg || '', 'hx-act1' + (sep ? ' hx-sep' : '')); proxy(e, btn, big(ic, lab, '', key), lab); };
        if (fd) tl('FD', 3, 2, fd, ctx.cloud || IC_P.next, 'Wczytaj z Dysku Google', '', '', false);
        tl('SK', 5, 2, sk, IC_P.how, 'Pomiń test — wybiorę poziom sam', '', '', !!fd);
        tl('ST', 7, 2, q('#startTest'), IC_P.next, 'Zrób test poziomu', 'Enter', '#E3EED3');
      } }));
  }
  /* upd424: Wyścig z czasem (Na start / Graj) */
  function race(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap'), q = s => wrap.querySelector(s);
    const tt = q('.ex-title span'), lbl = q('.lcd .lbl'), cmb = q('.combo');
    const o = Object.assign({}, ctx, { cls: 'xte xrc', title: 'Wyścig z czasem', sub: tt ? tt.textContent.split(' · ')[0] : '', titleW: 2, back: '#quit', backIcon: true, backTip: ctx.play ? 'Zakończ' : 'Pomiń', cells: [], noInfo: true, hlines: [] });
    o.after = (root, g) => {
      const ci = cellAt(g, 'IN', 4, 1, 1, 1, '', 'hx-mbody hx-rcinfo'); ci.innerHTML = '<span class="hx-tklh">Trafienia</span><b>' + esc(cmb ? cmb.textContent.replace(/\D+/g, '') : '0') + '</b>';
      const ck = cellAt(g, 'CK', 5, 1, 2, 1, '', 'hx-mbody hx-sep hx-rcclk'); ck.appendChild(el('span', 'hx-tklh', 'Do końca')); const rc = q('#rclock'); if (rc) ck.appendChild(rc); if (lbl) ck.appendChild(el('small', '', esc(lbl.textContent)));
      const card = q('main.ex-card'), cw = cellAt(g, 'W', 1, 2, 8, 2, '#fff', 'hx-mbody hx-rcw');
      const ws = card.querySelector('.wscale'); if (ws) { ws.classList.add('hx-rcws'); cw.appendChild(ws); }
      ['.prompt-word', '.race-ex', '.fb', '.answer-box'].forEach(s => { const e = card.querySelector(s); if (e) cw.appendChild(e); });
      const note = [...card.querySelectorAll(':scope > .small-note')].pop(); const cn = cellAt(g, 'NT', 1, 4, 5, 1, '', 'hx-mbody hx-terule'); if (note) cn.appendChild(note);
      const kn = q('#rKnown'), nx = q('#rNext');
      const tl = (id, c, btn, ic, lab, key, bg) => { const e = cellAt(g, id, c, 4, 1, 1, bg, 'hx-act1'); proxy(e, btn, big(ic, lab, '', key), lab); };
      if (kn) tl('KN', 8, kn, IC_T.save, 'Umiem to', 'Alt+U', '#D9E6C6');
      if (nx) tl('NX', 8, nx, IC_P.next, 'Dalej', 'Enter', '#E3EED3');
    };
    return module(o);
  }
  /* upd484: Przegląd A1/A2 (szybki przegląd łatwych słów) — w siatce, jak Wyścig */
  function sweep(ctx) {
    const app = document.getElementById('app'), wrap = app.querySelector('.wrap'), q = s => wrap.querySelector(s);
    const tb = q('.ex-title b'), ts = q('.ex-title span'), cmb = q('.combo'), parts = ts ? ts.textContent.split(' · ') : [];
    const o = Object.assign({}, ctx, { cls: 'xte xrc xsw', title: tb ? tb.textContent : 'Przegląd', sub: '', titleW: 2, back: '#swEnd', backIcon: true, backTip: 'Zakończ', cells: [], noInfo: true, hlines: [] });
    o.after = (root, g) => {
      const kv = (b, c, w, lab, val, sep) => { const e = cellAt(g, b, c, 1, w, 1, '', 'hx-mbody hx-rcinfo' + (sep ? ' hx-sep' : '')); e.innerHTML = '<span class="hx-tklh">' + lab + '</span><b>' + esc(val) + '</b>'; };
      kv('KN', 4, 1, 'Znam', cmb ? cmb.textContent.replace(/\D+/g, '') || '0' : '0');
      if (parts[0]) kv('SE', 5, 2, 'Przejrzane', parts[0].replace(/^przejrzane\s*/, ''), true);
      if (parts[1]) kv('PC', 7, 2, 'Ta porcja', parts[1].replace(/^ta porcja\s*/, ''), true);
      const card = q('main.ex-card'), cw = cellAt(g, 'W', 1, 2, 8, 2, '#fff', 'hx-mbody hx-rcw hx-swc');
      if (card) [...card.children].forEach(ch => { if (ch.matches('.row, .small-note')) return; cw.appendChild(ch); });
      const note = card && [...card.querySelectorAll(':scope > .small-note')].pop(); const cn = cellAt(g, 'NT', 1, 4, 3, 1, '', 'hx-mbody hx-terule'); if (note) cn.appendChild(note);
      const T = [['swIdk', I.idk, 'Nie wiem', 'Alt+W'], ['swOk', I.ok, 'Sprawdź', 'Enter', 1], ['swChal', I.hint, 'Challenge', 'C'], ['swNext', IC_P.next, 'Dalej', 'Enter', 1],
        ['swLearn', IC_P.again, 'Jeszcze poćwiczę', 'N'], ['swKnow', I.known, 'Umiem', 'Enter', 1], ['swBack', I.back, 'Wróć', 'Esc'], ['swMore', IC_P.next, 'Kolejna porcja', 'Enter', 1]]
        .map(t => [q('#' + t[0])].concat(t)).filter(t => t[0]);
      T.forEach((t, i) => { const c = 9 - T.length + i, e = cellAt(g, t[1], c, 4, 1, 1, t[5] ? '#E3EED3' : '', 'hx-act1' + (t[5] ? '' : ' hx-sep')); proxy(e, t[0], big(t[2], t[3], '', t[4]), t[3]); });
    };
    return module(o);
  }
  /* upd425: ZASADA — krótkie słowa (a, i, o, u, w, z, do, na, od, po, za, ze, we, ku, że) nie zostają na końcu linii: twarda spacja po nich */
  const ORPH = /(^|[\s(„"])(a|i|o|u|w|z|A|I|O|U|W|Z|do|na|od|po|za|ze|we|ku|że|Do|Na|Od|Po|Za|Ze|We|Ku|Że) /g;
  function orph(root) {
    if (!root) return; const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement && n.parentElement.closest('script,style,textarea,input,[lang="en"],.sentence,.ex-s,.race-ex,.pl-sent,[contenteditable]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const ns = []; while (tw.nextNode()) ns.push(tw.currentNode);
    ns.forEach(n => { const v = n.nodeValue; if (v.indexOf(' ') < 0) return; const w = v.replace(ORPH, (m, a, b) => a + b + '\u00A0').replace(ORPH, (m, a, b) => a + b + '\u00A0'); if (w !== v) n.nodeValue = w; });
  }
  window.ExNew = { layout, result, stats, settings, module, pageList, pron, pairs, texts, reader, trx, tenses, tense, talk, listen, play, report, test, placement, welcome, race, sweep };
  /* upd442–443: ZASADA — otwarty dział / wybrana zakładka: treść (rzędy 2–4) na białym, kafelek z nazwą bez zmian; kreska nad białym polem znika, kreski działowe w środku zostają */
  function whiteOpen(g) { if (!g) return; [...g.children].forEach(c => { const row = parseInt(c.style.gridRow) || 0; if (c.classList.contains('hx-hl')) { if (row === 2) c.remove(); return; } if (row >= 2 && !c.style.background) { c.style.background = '#FFFFFF'; c.classList.add('hx-white'); } }); }
  { const st0 = window.ExNew.stats; window.ExNew.stats = function (ctx) { const r = st0.apply(this, arguments);
      if (!ctx.board) { const g = document.querySelector('#app .xs .hx-g'); whiteOpen(g);
        /* „Zrób test” — kafelek 1×1 w prawym dolnym rogu */
        const tb = document.getElementById('sTest'), host = tb && tb.closest('.hx-c');
        if (g && tb && host && !g.querySelector('.hx-stest')) { const m = /(\d+)\s*\/\s*span\s*(\d+)/.exec(host.style.gridColumn || ''), mr = /(\d+)/.exec(host.style.gridRow || '');
          if (m && +m[1] + +m[2] - 1 === 8 && +m[2] > 1) { host.style.gridColumn = m[1] + ' / span ' + (+m[2] - 1); const e = cellAt(g, 'STEST', 8, mr ? +mr[1] : 4, 1, 1, '#E3EED3', 'hx-act1 hx-stest'); proxy(e, tb, big(IC_P.test, 'Zrób test', '', 'P'), 'Test miesiąca — zrób test'); } } }
      return r; }; }
  { const md0 = window.ExNew.module; window.ExNew.module = function (ctx) { const r = md0.apply(this, arguments); if (ctx && (ctx.htabs || ctx.tabs)) whiteOpen(document.querySelector('#app .hx-g')); return r; }; }
  Object.keys(window.ExNew).forEach(k => { const f = window.ExNew[k]; window.ExNew[k] = function () { const r = f.apply(this, arguments); try { orph(document.getElementById('app')); } catch (e) { } return r; }; });
  window.ExNew.orph = orph;
})();
