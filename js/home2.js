/* Nowy design „Siatka 4×8” — strona główna (podgląd: ?ui=new).
   Ten plik TYLKO układa HTML z gotowych danych podanych przez app.js (homeNewCtx).
   Nie czyta i nie zapisuje danych użytkownika. Zasady: PROJEKT.md → „Nowy design Siatka 4×8”. */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const svg = (d, sz, sw) => '<svg viewBox="0 0 24 24" width="' + (sz || 20) + '" height="' + (sz || 20) + '" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  const I = {
    speaker: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    chart: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    ai: '<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    texts: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
    words: '<path d="M6 4h10a2 2 0 0 1 2 2v14H8a2 2 0 0 1-2-2z"/><path d="M10 8h4"/>',
    tenses: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    path: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h5a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h5"/>',
    mistakes: '<path d="M9 7h10M9 12h10M9 17h10M5 7h.01M5 12h.01M5 17h.01"/>',
    talk: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    pron: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4"/>',
    listen: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="2"/><rect x="17" y="14" width="4" height="6" rx="2"/>',
    play: '<rect x="3" y="7" width="18" height="10" rx="5"/><path d="M8 10v4M6 12h4M16 11h.01M18 13h.01"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 20h6"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    test: '<path d="M5 20V10M12 20V4M19 20v-7"/>'
  };
  const K = k => '<span class="hn-kc">' + k + '</span>';
  const NAV = [ // kolejność, kolumna, rząd, kolor (PROJEKT.md: kolory modułów)
    ['texts', 'K', 5, 2, '#C7D9A7'], ['words', 'M', 6, 2, '#CFEDE6'], ['path', 'Z', 7, 2, '#F5C49B'], ['mistakes', 'D', 8, 2, '#FBE6A6'],
    ['talk', 'R', 5, 3, '#FFFFFF'], ['pron', 'U', 6, 3, '#8E9E6B', 1], ['listen', 'A', 7, 3, '#F9D56E'], ['play', 'G', 8, 3, '#E3EED3']
  ];
  const cell = (b, c, r, w, h, bg, cls, inner, attrs) =>
    '<' + (attrs && attrs.tag || 'section') + ' class="hn-c ' + (cls || '') + '" data-b="' + b + '" style="grid-column:' + c + '/span ' + w + ';grid-row:' + r + '/span ' + h + ';background:' + bg + '"' + (attrs && attrs.a || '') + '>' + inner + '</' + (attrs && attrs.tag || 'section') + '>';
  const nrs = rows => '<div class="hn-nrs">' + rows.map(r => '<div class="hn-nr"><b>' + r[0] + (r[2] || '') + '</b><span>' + r[1] + '</span></div>').join('') + '</div>';
  const fmM = m => m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : ''); // upd518
  const cmpM = d => d > 0 ? '<small class="up">▲ ' + fmM(d) + '</small>' : d < 0 ? '<small>▼ ' + fmM(-d) + '</small>' : '<small class="eq">=</small>';
  const cmp = d => d > 0 ? '<small class="up">▲ ' + d + '</small>' : d < 0 ? '<small>▼ ' + (-d) + '</small>' : '<small class="eq">=</small>';

  function goalRing(c) {
    const sec = c.goal.sec || 0, gm = c.goal.min || 15, p = Math.max(0, Math.min(1, sec / 3600)), early = sec < c.goal.daySec, gi = gm >= 60 ? 0 : gm; // upd520: tarcza = 60 minut jak zegar; trójkąt celu zamiast kreski
    const R = 88, C = 2 * Math.PI * R, col = early ? '#B5523B' : '#164A39';
    let t = '';
    for (let i = 0; i < 60; i++) {
      if (i === gi) continue;
      const a = i * Math.PI / 30, big = i % 5 === 0, r1 = 97, r2 = big ? 104 : 100.5;
      t += '<line x1="' + (100 + r1 * Math.sin(a)).toFixed(2) + '" y1="' + (100 - r1 * Math.cos(a)).toFixed(2) + '" x2="' + (100 + r2 * Math.sin(a)).toFixed(2) + '" y2="' + (100 - r2 * Math.cos(a)).toFixed(2) + '" stroke="#164A39" stroke-opacity="' + (big ? .5 : .25) + '" stroke-width="' + (big ? 1.6 : 1) + '" stroke-linecap="round"/>';
    }
    t += '<circle cx="100" cy="100" r="' + R + '" fill="none" stroke="rgba(22,74,57,.15)" stroke-width="10"/>';
    if (p >= 1) t += '<circle cx="100" cy="100" r="' + R + '" fill="none" stroke="' + col + '" stroke-width="10"/>';
    else if (p > 0) t += '<circle cx="100" cy="100" r="' + R + '" fill="none" stroke="' + col + '" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + Math.max(0.5, C * p).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 100 100)"/>';
    { const ag = gi * Math.PI / 30, ux = Math.sin(ag), uy = -Math.cos(ag), px = -uy, py = ux, P = (r, s) => (100 + r * ux + s * px).toFixed(1) + ',' + (100 + r * uy + s * py).toFixed(1);
      t += '<path d="M' + P(R + 7, 0) + ' L' + P(R + 18, 7) + ' L' + P(R + 18, -7) + ' Z" fill="#164A39" stroke="#F9D56E" stroke-width="1.2" stroke-linejoin="round"><title>Cel dnia: ' + gm + ' min</title></path>'; }
    const f = c.goal.daySec / 3600;
    if (f < 1) { const a = f * 2 * Math.PI; t += '<circle cx="' + (100 + R * Math.sin(a)).toFixed(1) + '" cy="' + (100 - R * Math.cos(a)).toFixed(1) + '" r="6" fill="#F7F3E3" stroke="#164A39" stroke-width="2.5"/>'; }
    return '<div class="hn-rb" title="' + esc(c.goal.tip) + '"><svg viewBox="0 0 200 200" width="100%" height="100%" style="overflow:visible" aria-hidden="true">' + t + '</svg>' +
      '<div class="hn-in"><span class="hn-clk" id="kClock">' + esc(c.goal.clock) + '</span><span class="hn-tm" id="kDay">' + esc(c.goal.day) + '</span>' +
      (tm => '<b style="color:' + col + '"' + (tm >= 60 ? ' class="hn-bh"' : '') + '>' + (tm < 60 ? tm : Math.floor(tm / 60) + '<span class="hn-hu">h</span>' + (tm % 60 ? tm % 60 : '')) + '</b><small>' + (tm < 60 ? 'z ' + gm + ' minut' : (tm % 60 ? 'min · ' : '') + 'cel ' + gm + ' min') + '</small>')(Math.floor(sec / 60)) + '</div></div>';
  }

  function idleRing(n, dark) {
    const C = 2 * Math.PI * 20, k = dark ? '#F7F3E3' : '#164A39';
    if (n == null) return '<svg class="hn-ring" viewBox="-25 -25 50 50" aria-hidden="true"><circle r="20" fill="none" stroke="' + k + '" stroke-opacity=".2" stroke-width="4"/></svg>';
    return '<svg class="hn-ring" viewBox="-25 -25 50 50" aria-hidden="true"><circle r="20" fill="none" stroke="' + k + '" stroke-opacity=".2" stroke-width="4"/>' +
      (n ? '<circle r="20" fill="none" stroke="' + k + '" stroke-width="4.8" stroke-linecap="round" stroke-dasharray="' + (C * n / 12).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90)"/>' : '') + '</svg>';
  }

  const SHIELD = f => '<svg viewBox="0 0 24 28" width="14" height="16" aria-hidden="true"><path d="M12 2 3 5.5v7.2c0 6 4 10 9 13 5-3 9-7 9-13V5.5z" fill="' + (f ? '#164A39' : 'none') + '" stroke="#164A39" stroke-width="2.2" stroke-linejoin="round"/></svg>';

  function html(c) {
    let o = '';
    /* Słowo dnia 4×1 */
    const w = c.wod;
    o += cell('W', 1, 1, 4, 1, '#F7F3E3', 'hn-word', !w ? '' :
      '<div class="hn-sayc">' + (w.why ? '<span class="hn-why" title="' + esc(w.whyTip) + '">' + esc(w.why) + '</span>' : '') +
      '<button class="hn-say" id="wodSay" title="Odsłuchaj zdanie" aria-label="Odsłuchaj zdanie">' + svg(I.speaker) + '</button></div>' +
      '<div class="hn-wtx"><p class="hn-ex" lang="en">' + esc(w.a) + '<b>' + esc(w.word) + '</b>' + esc(w.b) + '</p><h1 lang="en">' + esc(w.word) + '</h1><div class="hn-pl"><mark>' + esc(w.pl) + '</mark></div></div>' +
      '<div class="hn-act"><button class="hn-pill soft" id="wodGo" title="Krótka runda z tym słowem: zdanie, dyktando, mówienie, tłumaczenie (W)">Ćwicz <span class="hn-k">W</span></button>' +
      '<button class="hn-pill" id="wodKnown" title="Znam to słowo — trafi do znanych, a słowo dnia zmieni się na inne">Umiem</button>' +
      (w.hook ? '<button class="hn-hook" id="wodHook" title="Haczyk — jak zapamiętać">' + svg(I.bulb, 16) + 'Skojarzenie</button>' : '') + '</div>');
    /* Plan · Tydzień · Od początku */
    o += cell('P', 5, 1, 1, 1, '#F7F3E3', 'hn-sep', '<div class="hn-lbl">Plan na dziś</div>' + nrs([[c.plan.due, 'powtórki'], [c.plan.newW, 'nowych słów'], [c.plan.newX, 'ćwiczeń']]));
    const a = c.week.a, b = c.week.b;
    o += cell('WK', 6, 1, 1, 1, '#F7F3E3', 'hn-sep hn-wk', '<div class="hn-lbl" title="Ostatnie 7 dni w porównaniu z 7 dniami wcześniej">Tydzień</div>' +
      nrs([[a.min < 60 ? a.min : Math.floor(a.min / 60) + ' h' + (a.min % 60 ? ' ' + a.min % 60 : ''), a.min < 60 ? 'minut' : a.min % 60 ? 'min nauki' : 'nauki', cmpM(a.min - b.min)], [a.nw, 'nowych słów', cmp(a.nw - b.nw)], [a.closed, 'poprawione', cmp(a.closed - b.closed)]]));
    const al = c.all, h = Math.floor(al.sec / 3600);
    o += cell('A', 7, 1, 1, 1, '#F7F3E3', 'hn-sep hn-al', '<div class="hn-lbl" title="Od pierwszego dnia nauki">Od początku</div>' +
      nrs([[al.known, 'umiem słów'], [h ? h + ' h' : Math.round(al.sec / 60) + ' min', 'czas nauki'], [al.closed, 'pokonane błędy']]));
    /* moduł ikon */
    o += cell('SS', 8, 1, 1, 1, '#F7F3E3', 'hn-sep hn-ss',
      '<button class="hn-rbtn" data-nav="stats" title="Statystyki (T)" aria-label="Statystyki (T)">' + svg(I.chart, 22) + '</button>' +
      '<button class="hn-rbtn" id="settings" title="Ustawienia (O)" aria-label="Ustawienia (O)">' + svg(I.gear, 22) + '</button>' +
      '<button class="hn-rbtn ai" id="hnAi" title="Zapytaj AI (Alt+Q)" aria-label="Zapytaj AI (Alt+Q)">' + svg(I.ai, 22) + '</button>' +
      '<div class="hn-kon" aria-label="Stan usług"><span id="syncChipBox">' + c.chips.sync + '</span><span id="aiChipBox">' + c.chips.ai + '</span><span id="gChipBox">' + c.chips.g + '</span><span id="pronChipBox">' + c.chips.pron + '</span></div>');
    /* Cel na dziś 2×2 */
    o += cell('G', 1, 2, 2, 2, '#F9D56E', 'hn-goal', goalRing(c));
    /* Krok po kroku 2×2 */
    o += cell('K', 3, 2, 2, 2, '#FFFFFF', 'hn-kpk' + ((c.goal && c.goal.sec) ? '' : ' hn-pulse'), /* upd439: pulsuje przed dzisiejszą nauką */ /* upd438: biały zamiast fioletu */ '<div class="hn-badge"><svg viewBox="0 0 236 236" aria-hidden="true"><defs><path id="hnCirc" d="M118,118 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0"/></defs><text font-family="HnMon, sans-serif" font-weight="700" font-size="15" fill="#164A39"><textPath href="#hnCirc" textLength="574" lengthAdjust="spacing">KROK PO KROKU · KROK PO KROKU · KROK PO KROKU ·</textPath></text></svg>' +
      '<div class="hn-dot"><span>Start</span>' + svg(I.arrow, 16, 2.4) + '</div></div>' + K('L') +
      '<button class="hn-pill hn-quick" id="quick" title="Krótka sesja na szybko (S)">Szybka sesja · ' + c.blockMin + ' min <span class="hn-k">S</span></button>',
      { a: ' id="guide" role="button" tabindex="0" title="' + esc(c.guideTip) + '"' });
    /* 8 modułów */
    NAV.forEach(n => {
      /* upd388: 8 kafelków jasnozielonych, co drugi delikatnie ciemniejszy (szachownica), cienkie kreski */
      const t = c.nav[n[0]], dark = false, bg = (n[2] + n[3]) % 2 ? '#E3EED3' : '#D9E6C6';
      o += cell('T' + n[0], n[2], n[3], 1, 1, bg, 'hn-tile hn-gl', K(n[1]) +
        '<span class="hn-ti">' + idleRing(t.idle, dark) + '<span class="hn-tic">' + svg(I[n[0]]) + '</span></span>' +
        (t.count ? '<span class="hn-cnt">' + t.count + ' do nauki</span>' : '') + '<b>' + esc(t.title) + '</b>',
        { tag: 'button', a: ' data-nav="' + n[0] + '" title="' + esc(t.tip) + ' (' + n[1] + ')"' }); // upd433: skrót w dymku
    });
    /* Poziomy 4×1 */
    o += cell('L', 1, 4, 4, 1, '#F7F3E3', 'hn-lvbox', '<div class="hn-lvs">' + c.skills.map(s => {
      let rows = '';
      for (let i = c.L.length - 1; i >= 0; i--) {
        const v = s.dim ? 0 : (s.per[i] || 0);
        rows += '<div class="hn-lr' + (i === s.lv ? ' cur' : '') + '"><i>' + c.L[i] + '</i><span><em style="width:' + v + '%"></em></span><u>' + (v ? v + '%' : '') + '</u></div>';
      }
      return '<div class="hn-lv' + (s.dim ? ' dim' : '') + '" title="' + esc(s.tip) + '"><small>' + esc(s.name) + '</small><div class="hn-lrs">' + rows + '</div><span class="hn-sub">' + esc(s.small) + '</span></div>';
    }).join('') + '</div>');
    /* Kalendarz 3×1 */
    const k = c.cal, si = c.streak;
    let cg = ['PN', 'WT', 'ŚR', 'CZ', 'PT', 'SO', 'ND'].map((x, i) => '<span class="hn-h' + (i > 4 ? ' hn-we' : '') + '">' + x + '</span>').join('');
    for (let i = 0; i < k.offset; i++) cg += '<i class="hn-pd"></i>';
    k.days.forEach(d => {
      const we = (k.offset + d.d - 1) % 7 > 4;
      if (d.prot && !d.today) cg += '<i class="hn-pr" title="dzień chroniony — ochrona uratowała serię"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 2.5l7.5 3.2v5.3c0 4.8-3.2 8.6-7.5 10.6-4.3-2-7.5-5.8-7.5-10.6V5.7z" fill="#164A39"/></svg><b>' + d.d + '</b></i>';
      else cg += '<i class="' + (d.done ? 'hn-dn' : '') + (d.today ? ' hn-td' : '') + (we ? ' hn-we' : '') + '">' + d.d + '</i>';
    });
    o += cell('CA', 5, 4, 3, 1, '#F7F3E3', 'hn-sep hn-cal', '<div><h3>' + esc(k.month) + '</h3>' +
      '<div class="hn-sr" title="' + esc(si.tip) + '"><b>' + si.cur + (si.rec ? '<sup title="rekord — Twoja najdłuższa seria">★</sup>' : '') + '</b><span>dni z rzędu<br><small>rekord ' + si.best + '</small></span></div>' +
      '<div class="hn-shs" title="Ochrona dnia: ' + si.shields + ' z ' + si.max + ' — chroni serię, gdy opuścisz dzień">' + Array.from({ length: si.max }, (_, i) => SHIELD(i < si.shields)).join('') + '</div></div>' +
      '<div class="hn-cg">' + cg + '</div>');
    /* Boss / Test miesiąca 1×1 */
    const bs = c.boss;
    if (bs.test) o += cell('BO', 8, 4, 1, 1, '#F7F3E3', 'hn-sep hn-boss', '<span class="hn-bi">' + svg(I.test) + '</span><div><b>Test miesiąca</b><small>ok. 10 minut</small></div>' + K('P') + (bs.state === 'ready' ? '<span id="bossGo" hidden></span>' : ''),
      { tag: 'button', a: ' id="mTest" title="Sprawdzisz, ile urosłeś — wynik trafi na wykres poziomu w Statystykach. (P)"' });
    else if (bs.state === 'ready') o += cell('BO', 8, 4, 1, 1, '#F7F3E3', 'hn-sep hn-boss', '<span class="hn-bi">' + svg(I.trophy) + '</span><div><b>Boss tygodnia</b><small>' + bs.n + ' trudnych · ×2 XP' + (bs.last ? ' · ostatnio ' + bs.last : '') + '</small></div>' + K('B'),
      { tag: 'button', a: ' id="bossGo" title="Najtrudniejsze elementy z ostatnich tygodni · podwójne XP"' });
    else if (bs.state === 'won') o += cell('BO', 8, 4, 1, 1, '#F7F3E3', 'hn-sep hn-boss off', '<span class="hn-bi">' + svg(I.trophy) + '</span><div><b>Boss pokonany' + (bs.clean ? ' — bez błędu!' : '') + '</b><small>kolejny w poniedziałek</small></div>');
    else o += cell('BO', 8, 4, 1, 1, '#F7F3E3', 'hn-sep hn-boss off', '<span class="hn-bi lock">' + svg(I.lock) + '</span><div><b>Boss tygodnia</b><small>trudnych: ' + bs.n + ' z 6</small></div>',
      { a: ' title="Pojawi się, gdy uzbiera się co najmniej 6 trudnych elementów z ostatnich tygodni."' });

    return '<div class="hn"><div class="hn-g">' + o + '</div><div class="hn-ver">v. ' + esc(c.ver) + '</div></div>';
  }

  /* po wstawieniu: dopasowanie długiego słowa, skalowanie siatki, podpowiedzi */
  function after(root) {
    const fit = () => { const h = root.querySelector('.hn-word h1'); if (!h) return; let f = 56; h.style.fontSize = f + 'px'; while (h.scrollWidth > h.clientWidth && f > 28) { f--; h.style.fontSize = f + 'px'; } };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); fit();
    const g = root.querySelector('.hn-g'), v = root.querySelector('.hn-ver');
    const zoom = () => { if (!document.body.contains(g)) { removeEventListener('resize', zoom); return; } const z = innerWidth >= 1100 ? Math.min(1, (innerWidth - 80) / 1360) : 1; g.style.zoom = z; v.style.zoom = z; };
    zoom(); addEventListener('resize', zoom);
    let tm, box;
    const hide = () => { clearTimeout(tm); if (box) { box.remove(); box = null; } };
    root.addEventListener('mouseover', e => {
      const el = e.target.closest('[title],[data-tip],[data-hntip]'); if (!el || !root.contains(el)) return;
      if (el.title) { el.dataset.hntip = el.title; el.removeAttribute('title'); }
      const tx = el.dataset.hntip || el.dataset.tip; if (!tx || el === root._tipEl) return;
      hide(); root._tipEl = el;
      tm = setTimeout(() => {
        box = document.createElement('div'); box.className = 'hn-tipbox'; box.textContent = tx; document.body.appendChild(box);
        const r = el.getBoundingClientRect();
        box.style.left = Math.max(8, Math.min(innerWidth - box.offsetWidth - 8, r.left + r.width / 2 - box.offsetWidth / 2)) + 'px';
        box.style.top = (r.bottom + 8 + box.offsetHeight > innerHeight ? r.top - box.offsetHeight - 8 : r.bottom + 8) + 'px';
      }, 400);
    });
    root.addEventListener('mouseout', e => { const el = root._tipEl; if (el && !el.contains(e.relatedTarget)) { root._tipEl = null; hide(); } });
    root.addEventListener('click', hide, true);
    const ob = new MutationObserver(() => { if (!document.body.contains(root)) { hide(); ob.disconnect(); } });
    ob.observe(document.body, { childList: true, subtree: true });
  }

  window.HomeNew = { html, after };
})();
