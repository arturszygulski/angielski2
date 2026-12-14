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
    known: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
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
    proxy(cq, $('#quit'), '<span class="hx-kc">Esc</span><span class="hx-ic soft">' + svg(I.back, 22, 2) + '</span><b class="hx-qt">Przerwij</b>', 'Przerwij (Esc)');
    const ct = cellAt(g, 'T', 2, 1, 3, 1, '', 'hx-sep hx-title');
    const tb = $('.ex-title b'), tsub = $('.ex-title > span'), tg = main.querySelector('.ex-top .tag');
    const sub = (tsub ? tsub.textContent : '') + (ctx.guideStep ? ' · ' + ctx.guideStep : '');
    ct.innerHTML = (sub ? '<div class="hx-lbl">' + esc(sub) + '</div>' : '') + '<h1>' + esc(tb ? tb.textContent : '') + '</h1>' + (tg ? '<span class="hx-tag">' + tg.innerHTML + '</span>' : '');
    const cp = cellAt(g, 'P', 5, 1, 2, 1, '', 'hx-sep hx-prog');
    cp.innerHTML = '<div class="hx-lbl">' + esc(ctx.timerLabel) + '</div>';
    const row = el('div', 'hx-prow'); cp.appendChild(row);
    const tm = $('#timer'); if (tm) row.appendChild(tm);
    const cb = $('#combo'); if (cb) row.appendChild(cb);
    const bb = $('#blockbar'); const bar = bb ? bb.parentElement : $('.boss-bar');
    if (bar) cp.appendChild(bar);
    const cw = cellAt(g, 'W', 7, 1, 1, 1, '', 'hx-sep hx-word');
    const ws = main.querySelector('.wscale');
    if (ws) { cw.innerHTML = '<div class="hx-lbl">' + (ctx.stub ? 'Twój problem' : ctx.sen ? 'Zdanie' : 'Słowo') + '</div>'; cw.appendChild(ws); const sn = ws.querySelector('.small-note'); if (sn) { const m = /^(\d+\/\d+)(.*)$/.exec(sn.textContent.trim()); if (m) sn.innerHTML = '<b class="hx-wn">' + esc(m[1]) + '</b><span>' + esc(m[2].replace(/^\s*·\s*/, '')) + '</span>'; } }
    const cs = cellAt(g, 'SS', 8, 1, 1, 1, '', 'hx-sep hx-ss');
    cs.innerHTML = '<button class="hx-rbtn" data-hx="stats" title="Statystyki">' + svg(I.chart, 22) + '</button><button class="hx-rbtn" data-hx="settings" title="Ustawienia">' + svg(I.gear, 22) + '</button>' +
      '<button class="hx-rbtn ai" data-hx="ai" title="Zapytaj AI (Alt+Q)">' + svg(I.ai, 22) + '</button><div class="hx-kon"><span id="syncChipBox">' + ctx.chips.sync + '</span><span id="aiChipBox">' + ctx.chips.ai + '</span><span id="gChipBox">' + ctx.chips.g + '</span><span id="pronChipBox">' + ctx.chips.pron + '</span></div>';
    cs.querySelectorAll('[data-hx]').forEach(b => { if (b.dataset.hx === 'ai') b.onclick = () => ctx.ai(); else { b.disabled = true; b.title += ' — po zakończeniu sesji'; } });

    /* rzędy 2–3: karta 6×2 */
    const cc = cellAt(g, 'C', 1, 2, 6, 2, '#FFFFFF', 'hx-card');
    const top = main.querySelector(':scope > .ex-top'); if (top) top.classList.add('hx-hid');
    main.style.minHeight = '';
    cc.appendChild(main);
    if (fb) {
      cc.classList.add('res-' + ctx.res);
      cc.style.background = ctx.res === 'ok' ? '#CFEDE6' : ctx.res === 'uns' ? '#FBE6A6' : '#FFFFFF';
      const pop = main.querySelector(':scope > .fb-pop');
      if (pop) { pop.classList.add('hx-pop'); main.insertBefore(pop, main.firstChild); }
      else { const fbl = main.querySelector(':scope > .fb'); if (fbl) main.insertBefore(fbl, main.firstChild); }
      const lab = main.querySelector('.answer-box > label'); if (lab) lab.textContent = 'Ty:';
    }

    /* boki 2×2 i dolny rząd */
    const side = (b, c, r, bg, cls) => cellAt(g, b, c, r, 1, 1, bg, cls);
    if (!fb) {
      const s1 = side('S1', 7, 2, '#CFEDE6'), s2 = side('S2', 8, 2, ''), s3 = side('S3', 7, 3, ''), s4 = side('S4', 8, 3, '#FBE6A6'); // upd371: kolor z Podpowiedzi na Umiem to (kolory na przekątnej)
      const sp = $('#speak');
      const spb = proxy(s1, sp, big(I.speaker, 'Odsłuchaj', esc(ctx.voice ? ctx.voice() + ' · kliknij znowu — inny lektor' : 'zdanie'), 'Alt+S'), 'Odsłuchaj (Alt+S)');
      if (!sp) s1.style.background = '';
      if (sp && sp.classList.contains('play-big')) sp.classList.remove('hx-hid'); // Dyktando: duży przycisk zostaje też w karcie
      if (spb && ctx.voice) spb.addEventListener('click', () => setTimeout(() => { const s = spb.querySelector('small'); if (s) s.textContent = ctx.voice() + ' · kliknij znowu — inny lektor'; }, 80));
      const h = $('#hint'); proxy(s2, h, big(I.hint, esc(h ? (h.dataset.tip || h.getAttribute('aria-label') || 'Podpowiedź').replace(/ ·.*$/, '').replace(/\s*\(.*$/, '') : ''), '', 'Alt+P'), 'Podpowiedź (Alt+P)');
      proxy(s3, $('#idk'), big(I.idk, 'Nie wiem', '', 'Alt+W'), 'Nie wiem (Alt+W)');
      proxy(s4, $('#known'), big(I.known, 'Umiem to', '', 'Alt+↵'), 'Umiem to (Alt+Enter)');
      const z = cellAt(g, 'Z', 1, 4, 2, 1, '', 'hx-un');
      const un = $('#unsure'), sk = $('#skip');
      if (un) proxy(z, un, '<span class="hx-kc">Alt+N</span><span class="hx-sw"><i></i></span><span class="hx-bt"><b>Zgaduję</b><small>nie jestem pewien — wróci szybciej</small></span>', 'Zgaduję (Alt+N)');
      else if (sk) proxy(z, sk, big('<path d="M5 6l7 6-7 6M13 6l7 6-7 6"/>', 'Pomiń', 'nie mogę teraz mówić', 'Alt+K'), 'Pomiń (Alt+K)');
      const k = cellAt(g, 'K', 3, 4, 4, 1, '', 'hx-sep hx-keys');
      const notes = [...main.querySelectorAll('.small-note')].filter(n => n.querySelector('.kbd') && !n.closest('.answer-box'));
      notes.forEach(n => k.appendChild(n));
      const ch = cellAt(g, 'CH', 7, 4, 2, 1, '#E3EED3', 'hx-main');
      const chk = $('#check');
      if (chk) proxy(ch, chk, '<span class="hx-kc">Enter</span><b class="hx-mt">Sprawdź</b>', 'Sprawdź (Enter)');
      else if (ctx.checking) ch.innerHTML = '<b class="hx-mt sm">AI sprawdza…</b>';
      else if (ctx.choice) ch.innerHTML = '<b class="hx-mt dim">Sprawdź</b><small class="hx-ms">wybierz 1–4</small>';
      else ch.style.background = ''; // brak działania (np. Powiedz to przed nagraniem) — pole bez koloru
    } else {
      const s1 = side('S1', 7, 2, '#D6CDEB'), s2 = side('S2', 8, 2, ''), s3 = side('S3', 7, 3, ''), s4 = side('S4', 8, 3, '#FFFFFF'); // upd373: kolory na przekątnej (Uprość bez koloru)
      const ex = $('#exBtn');
      proxy(s1, ex, big(I.explain, ex && ex.textContent.indexOf('Zwi') === 0 ? 'Zwiń' : ctx.ask ? 'Dopytaj' : 'Wyjaśnij', 'AI wyjaśni, możesz dopytać', 'E'), 'Wyjaśnij (E)');
      if (!ex) s1.style.background = '';
      const smp = $('#simpBtn');
      proxy(s2, smp, big(I.simp, 'Uprość', 'prostsza wersja zdania', 'Z') + (smp && smp.querySelector('.rec-dot') ? '<i class="hx-rec" title="To zdanie nie wychodzi kilka razy — spróbuj prostszej wersji"></i>' : ''), 'Uprość (Z)');
      proxy(s3, $('#hardBtn'), big(I.hard, 'Trudne', 'niech wraca częściej', 'T'), 'Trudne (T)');
      const yg = $('#ygBtn');
      proxy(s4, yg, big(I.film, 'Filmy', 'słowo w filmach', 'V'), 'Filmy (V)');
      if (!yg) s4.style.background = '';
      const ic = cellAt(g, 'IC', 1, 4, 3, 1, '', 'hx-icons');
      [['speak', I.speaker, 'S', 'Odsłuchaj zdanie'], ['hkBtn', I.bulb, 'H', 'Haczyk — jak zapamiętać'], ['repBtn', I.flag, 'X', 'Zdanie jest złe?'], ['trashBtn', I.trash, 'Del', 'Usuń z nauki']].forEach(x => {
        const o = $('#' + x[0]); if (!o) return;
        const w = el('div', 'hx-icw'); ic.appendChild(w);
        if (x[0] === 'hkBtn') { o.className = 'hx-px hk-btn'; o.innerHTML = '<span class="hx-ic soft">' + svg(x[1]) + '</span><small>' + x[2] + '</small>'; w.appendChild(o); w.classList.add('hx-btn'); return; } // haczyk: okienko ustawia się przy przycisku — przenosimy oryginał
        proxy(w, o, '<span class="hx-ic soft">' + svg(x[1]) + '</span><small>' + x[2] + '</small>', x[3] + ' (' + x[2] + ')');
      });
      const kn = cellAt(g, 'KN', 4, 4, 3, 1, '', 'hx-sep hx-kn');
      proxy(kn, $('#known'), big(I.known, 'Umiem to', 'słowo do znanych — nie będzie wracać', 'Alt+↵'), 'Umiem to (Alt+Enter)');
      const nx = cellAt(g, 'NX', 7, 4, 2, 1, '#E3EED3', 'hx-main');
      proxy(nx, $('#next'), '<span class="hx-kc">Enter</span><b class="hx-mt">Dalej</b>', 'Dalej (Enter)');
      main.querySelectorAll('.ctl-sep').forEach(x => x.classList.add('hx-hid'));
    }
    /* rząd przycisków w karcie: zostaje tylko, gdy są w nim przyciski bez miejsca w siatce (np. Cofnij, Spróbuj ponownie) */
    main.querySelectorAll('.ctl-row, .row.center').forEach(r => {
      const vis = [...r.querySelectorAll('button')].filter(b => !b.classList.contains('hx-hid'));
      if (!vis.length && !r.querySelector('.small-note:not(.hx-hid)')) r.classList.add('hx-hid');
    });
    const yg2 = $('#ygBtn'); if (yg2 && !fb) yg2.classList.add('hx-hid');

    wrap.remove();
    /* skalowanie jak na stronie głównej */
    const v = root.querySelector('.hx-ver');
    const zoom = () => { if (!document.body.contains(g)) { removeEventListener('resize', zoom); return; } const z = Math.min(1, (innerWidth - 80) / 1360, (innerHeight - 70) / 680); g.style.zoom = z; v.style.zoom = z; };
    zoom(); addEventListener('resize', zoom);
    const h1 = ct.querySelector('h1'); if (h1) { let f = 44; while (h1.scrollWidth > h1.clientWidth && f > 26) { f--; h1.style.fontSize = f + 'px'; } }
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
      const ce = cellAt(g, 'EV', 1, 2, 2, 2, '#F9D56E', 'hx-ev'); c0 = 3;
      ev.forEach(e => { e.classList.add('hx-evi'); ce.appendChild(e); });
      badges.forEach(b => ce.appendChild(b));
    }
    const wT = c0 === 1 ? 4 : 3, wN = 8 - c0 + 1 - wT;
    const ctr = cellAt(g, 'TR', c0, 2, wT, 2, '#FFFFFF', 'hx-list');
    if (tr) ctr.appendChild(tr); else ctr.innerHTML = '<section class="rs-sec"><h2>Z czym był kłopot</h2><p class="hx-empty">Nic — wszystko poszło gładko.</p></section>';
    const cnw = cellAt(g, 'NW', c0 + wT, 2, wN, 2, '#CFEDE6', 'hx-list');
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
  window.ExNew = { layout, result };
})();
