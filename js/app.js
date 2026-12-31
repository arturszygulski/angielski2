/* Angielski codziennie — ekrany i logika sesji (etap 2). */
(function () {
  'use strict';
  const app = document.getElementById('app');
  /* opisy (.desc) schowane pod ikonką „i” w prawym górnym rogu modułu */
  function infoize() {
    app.querySelectorAll('.desc:not([data-i])').forEach(p => {
      p.dataset.i = '1';
      const box = p.closest('.set-card, .panel, .list-card'); if (!box) return;
      p.hidden = true;
      if (box.querySelector(':scope > .info-btn')) return;
      box.classList.add('has-info');
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'info-btn'; btn.title = 'Opis'; btn.setAttribute('aria-label', 'Pokaż opis'); btn.textContent = 'i';
      btn.onclick = () => { const ds = box.querySelectorAll('.desc'), show = ds.length && ds[0].hidden; ds.forEach(x => { x.hidden = !show; }); btn.classList.toggle('on', !!show); };
      box.appendChild(btn);
    });
  }
  new MutationObserver(infoize).observe(app, { childList: true, subtree: true });
  const esc = U.esc;
  const L = WORDS.LEVELS;
  const D = () => Store.data;
  const $ = s => app.querySelector(s);
  const $$ = s => Array.from(app.querySelectorAll(s));

  const sv = (p, size, extra) => '<svg aria-hidden="true" width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '>' + p + '</svg>';
  const IC = {
    spark: sv('<path d="M12 3c.6 3.4 2.6 5.4 6 6-3.4.6-5.4 2.6-6 6-.6-3.4-2.6-5.4-6-6 3.4-.6 5.4-2.6 6-6z"></path><path d="M19 16c.3 1.4 1 2.1 2.4 2.4-1.4.3-2.1 1-2.4 2.4-.3-1.4-1-2.1-2.4-2.4 1.4-.3 2.1-1 2.4-2.4z"></path>', 28, ' style="color:var(--pink)"'),
    play: sv('<path d="M7 4l12 8-12 8z"></path>', 20),
    gear: sv('<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"></path>', 22),
    back: sv('<path d="M15 18l-6-6 6-6"></path>', 18),
    speaker: sv('<path d="M11 5L6 9H2v6h4l5 4z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M19 5a10 10 0 0 1 0 14"></path>', 18),
    speakerBig: sv('<path d="M11 5L6 9H2v6h4l5 4z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M19 5a10 10 0 0 1 0 14"></path>', 40),
    mic: sv('<rect x="9" y="3" width="6" height="11" rx="3"></rect><path d="M5 11a7 7 0 0 0 14 0"></path><path d="M12 18v3"></path>', 44),
    check: sv('<path d="M5 12l5 5 9-10"></path>', 24, ' stroke-width="2.4"'),
    alert: sv('<path d="M12 8v5"></path><path d="M12 16.5v.5"></path><circle cx="12" cy="12" r="9"></circle>', 24, ' stroke-width="2.2"'),
    question: sv('<circle cx="12" cy="12" r="9"></circle><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.4"></path><path d="M12 17v.5"></path>', 24, ' stroke-width="2.2"'),
    star: sv('<path d="M12 2l2.5 5 5.5.8-4 3.9.9 5.5L12 14.6 7.1 17.2l.9-5.5-4-3.9 5.5-.8z"></path>', 26, ' stroke-width="1.8"'),
    flame: sv('<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.5 1 2.5 2.5 3-.5-3 0-5.5 0-8z"></path>', 22, ' style="color:#E08A1E"'),
    lock: sv('<rect x="5" y="11" width="14" height="9" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path>', 24, ' stroke-width="1.8"'),
    save: sv('<path d="M12 4v11"></path><path d="M7 10l5 5 5-5"></path><path d="M5 20h14"></path>', 24, ' stroke-width="1.8"'),
    sparkle: sv('<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"></path><path d="M18.5 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"></path>', 22),
    cloud: sv('<path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18z"></path>', 18),
    film: sv('<rect x="3" y="5" width="18" height="14" rx="3"></rect><path d="M10 9l5 3-5 3z"></path>', 18),
    trophy: sv('<path d="M8 4h8v5a4 4 0 0 1-8 0z"></path><path d="M16 6h3a3 3 0 0 1-3 4"></path><path d="M8 6H5a3 3 0 0 0 3 4"></path><path d="M12 13v4"></path><path d="M8 20h8"></path>', 24, ' stroke-width="1.8"'),
    chart: sv('<path d="M4 20V10"></path><path d="M10 20V4"></path><path d="M16 20v-7"></path><path d="M21 20H3"></path>', 24, ' stroke-width="1.8"'),
    book: sv('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"></path><path d="M4 21V5"></path><path d="M9 7h6"></path>', 24, ' stroke-width="1.8"'),
    gamepad: sv('<rect x="2" y="7" width="20" height="11" rx="5"></rect><path d="M7 11v3"></path><path d="M5.5 12.5h3"></path><circle cx="16" cy="11.5" r="1"></circle><circle cx="18" cy="13.5" r="1"></circle>', 24, ' stroke-width="1.8"'),
    list: sv('<path d="M9 6h11"></path><path d="M9 12h11"></path><path d="M9 18h11"></path><path d="M4 6h.01"></path><path d="M4 12h.01"></path><path d="M4 18h.01"></path>', 24, ' stroke-width="2.2"'),
    doc: sv('<path d="M6 3h9l4 4v14H6z"></path><path d="M14 3v5h5"></path><path d="M9 12h7"></path><path d="M9 16h7"></path>', 24, ' stroke-width="1.8"'),
    micSm: sv('<rect x="9" y="3" width="6" height="11" rx="3"></rect><path d="M5 11a7 7 0 0 0 14 0"></path><path d="M12 18v3"></path>', 18),
    headphones: sv('<path d="M4 15v-3a8 8 0 0 1 16 0v3"></path><rect x="3" y="14" width="5" height="7" rx="2"></rect><rect x="16" y="14" width="5" height="7" rx="2"></rect>', 24, ' stroke-width="1.8"'),
    pause: sv('<rect x="7" y="5" width="3.5" height="14" rx="1"></rect><rect x="13.5" y="5" width="3.5" height="14" rx="1"></rect>', 40),
    clock: sv('<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>', 24, ' stroke-width="1.8"'),
    chat: sv('<path d="M4 5h16v11H9l-5 4z"></path><path d="M8 9h8"></path><path d="M8 12h5"></path>', 24, ' stroke-width="1.8"'),
    eye: sv('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"></path><circle cx="12" cy="12" r="3"></circle>', 18)
  };

  /* ---------- Rodzaje ćwiczeń ---------- */
  const TYPES = {
    cloze: { title: 'Słowo do zdania', skill: 'vocab', tag: 'SŁOWNICTWO' },
    order: { title: 'Ułóż zdanie', skill: 'grammar', tag: 'SZYK ZDANIA' },
    error: { title: 'Znajdź błąd', skill: 'grammar', tag: 'GRAMATYKA' },
    dictation: { title: 'Dyktando', skill: 'listening', tag: 'SŁUCHANIE' },
    speak: { title: 'Powiedz to', skill: 'speaking', tag: 'MÓWIENIE' },
    translate: { title: 'Przetłumacz', skill: 'grammar', tag: 'TŁUMACZENIE' },
    particle: { title: 'Dobierz partykułę', skill: 'vocab', tag: 'PHRASAL VERBS' },
    choice: { title: 'Wybierz słowo', skill: 'vocab', tag: 'SŁOWNICTWO' },
    pvwrite: { title: 'Phrasal verb z pamięci', skill: 'vocab', tag: 'PHRASAL VERBS' },
    tense_c: { title: 'Wybierz czas', skill: 'grammar', tag: 'CZASY' },
    tense_w: { title: 'Odmień czasownik', skill: 'grammar', tag: 'CZASY' },
    tense_t: { title: 'Przetłumacz — czasy', skill: 'grammar', tag: 'CZASY' }
  };
  const SKILL_NAME = { vocab: 'Słownictwo', grammar: 'Gramatyka', listening: 'Słuchanie', speaking: 'Mówienie' };
  const PREFIX = { ord: 'order', dic: 'dictation', say: 'speak', err: 'error', tord: 'order', tdic: 'dictation', tr: 'translate', ttr: 'translate', pv: 'particle', tnc: 'tense_c', tnw: 'tense_w', tnt: 'tense_t' };
  const PREFIX_OF = { order: 'ord:', dictation: 'dic:', speak: 'say:', translate: 'tr:', particle: 'pv:' };
  /* błędne wersje, które w praktyce też bywają poprawne — nie używamy ich w „Znajdź błąd” */
  const ERR_EXCLUDE = {
    'It is essential that he _ on time.': ['is'],
    'She asked me where I _.': ['live'],
    'You _ have told me earlier!': ['must'],
    'You _ wear a seatbelt in a car.': ["mustn't", "can't"]
  };
  const PROPER = new Set(['Tom', 'Wrocław', 'Mum', 'Dad', 'Japan', 'China', 'Warsaw', 'Kraków', 'Gdańsk']);

  function itemFor(id) {
    const i = id.indexOf(':');
    if (i < 0) { const w = WORDS.byId[id]; return w ? { type: 'cloze', id, w, lvl: w.lvl } : null; }
    const type = PREFIX[id.slice(0, i)], rest = id.slice(i + 1);
    if (id.slice(0, i) === 'simp') return simpleItem(rest);
    if (id.slice(0, i) === 'tp') return topicItem(rest);
    if (id.slice(0, i) === 'stb') return stubItem(rest);
    if (!type) return null;
    if (type === 'error') {
      const [gi, wi] = rest.split('-').map(Number), g = GRAMMAR[gi];
      if (!g || !(wi >= 1) || !g.options[wi]) return null;
      return { type, id, g, wrong: g.options[wi], lvl: g.lvl };
    }
    const pre = id.slice(0, i);
    if (pre === 'tnc' || pre === 'tnw' || pre === 'tnt') { const ts = tenseItems().byId[rest]; return ts ? { type, id, ts, lvl: ts.lvl, pl: ts.pl } : null; }
    if (pre === 'tord' || pre === 'tdic' || pre === 'ttr') {
      const j = rest.lastIndexOf(':'), T = (D().texts || {})[rest.slice(0, j)], sn = T && T.sents[+rest.slice(j + 1)];
      if (!sn) return null;
      return { type, id, w: { answers: [''], pl: '', s: '_' + sn.t }, lvl: levels().vocab, fromText: T.title, textId: T.id, pl: type === 'translate' ? (D().plCache || {})[id] : null };
    }
    const w = WORDS.byId[rest];
    if (type === 'particle' && w && !isPV(w)) return null;
    return w ? { type, id, w, lvl: w.lvl, pl: type === 'translate' ? (D().plCache || {})[id] : null } : null;
  }
  const PV_RE = /^[a-z]+( (up|down|out|off|on|in|over|back|away|around|round|into|with|for|after|through|along|across|by|forward|apart|ahead|to|of|about|together|aside))+$/;
  function isPV(w) { return !!w && PV_RE.test(w.answers[0]); }
  function pvSplit(w) { const a = w.answers[0], i = a.indexOf(' '); return { verb: a.slice(0, i), part: a.slice(i + 1) }; }
  function makePvOpts(w) {
    const { verb, part } = pvSplit(w), n = part.split(' ').length;
    const same = U.shuffle(WORDS.list.filter(x => isPV(x) && pvSplit(x).verb === verb).map(x => pvSplit(x).part).filter(x => x.split(' ').length === n));
    const pool = n > 1 ? ['up with', 'out of', 'on with', 'down on', 'up to', 'forward to', 'out for', 'in on', 'away with', 'down to', 'up on', 'in with', 'out on', 'off with']
      : ['up', 'down', 'out', 'off', 'on', 'in', 'over', 'back', 'away', 'around', 'into', 'for', 'after', 'through', 'with', 'about'];
    const opts = [part], okAlt = altOkList(w);
    same.concat(U.shuffle(pool)).forEach(x => { if (opts.length < 4 && opts.indexOf(x) < 0 && okAlt.indexOf((verb + ' ' + x).toLowerCase()) < 0) opts.push(x); });
    return U.shuffle(opts);
  }
  function fullSentence(it) { const r = it.ts ? it.ts.full : it.type === 'error' ? it.g.s.replace('_', it.g.correct) : it.w.s.replace('_', it.w.answers[0]); return r.charAt(0).toUpperCase() + r.slice(1); }
  /* „Nie mogę teraz mówić” — przez 10 min bez ćwiczeń z mówieniem (upd304) */
  let NOSPEAK_UNTIL = 0;
  function speakMuted() { return Date.now() < NOSPEAK_UNTIL; }
  function typeEnabled(type) {
    if (type === 'cloze') return true;
    if (type === 'speak' && speakMuted()) return false;
    const g = D().settings.games || {};
    if (g[type] === false) return false;
    if (type === 'speak' && !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) return false;
    if (type === 'speak' && !Pron.on()) return false; // upd361: „Powiedz to” ocenia tylko Azure — bez klucza ćwiczenie wypada z sesji
    if (type === 'translate' && !AI.enabled()) return false;
    if (/^tense_/.test(type) && g.tenses === false) return false;
    if (type === 'tense_t' && !AI.enabled()) return false;
    return true;
  }
  /* ================= SKALA ZNAJOMOŚCI SŁOWA 0–5 ================= */
  /* D().wsc[wid] = { lv, day }: punkt tylko za pierwszą odpowiedź dnia; 5/5 = opanowane, sprawdzian co 2–3 miesiące */
  function scaleWid(it) {
    if (!it || it.simple || it.fromText || it.ts || it.type === 'error' || !it.w) return null;
    return WORDS.byId[it.w.id] ? it.w.id : null;
  }
  /* klucz skali: słowo (id), zdanie „Znajdź błąd” (g:nr), zdanie z Czasów (ts:id) */
  function scaleKey(it) {
    if (!it || it.simple) return null;
    if (it.sen) return null; // zdanie ma własne kroki — nie zmienia kropek słowa (upd282)
    if (it.ts) return 'ts:' + it.ts.id;
    if (it.type === 'error' && it.g) return 'g:' + it.id.split(':')[1].split('-')[0];
    if (it.fromText && it.textId) return 'tx:' + it.id.slice(it.id.indexOf(':') + 1);
    return scaleWid(it);
  }
  function scaleFamily(key) {
    if (key.startsWith('ts:')) return ['tnc:', 'tnw:', 'tnt:'].map(p => p + key.slice(3));
    if (key.startsWith('g:')) return [1, 2, 3].map(k => 'err:' + key.slice(2) + '-' + k);
    if (key.startsWith('tx:')) return ['tord:', 'tdic:', 'ttr:'].map(p => p + key.slice(3));
    return WORD_PREFIXES.map(p => p + key);
  }
  function scaleName(key) {
    if (key.startsWith('ts:')) { const t = tenseItems().byId[key.slice(3)]; return t ? 'zdanie „' + t.full + '”' : 'to zdanie'; }
    if (key.startsWith('g:')) { const g = GRAMMAR[+key.slice(2)]; return g ? 'zdanie „' + g.s.replace('_', g.correct) + '”' : 'to zdanie'; }
    if (key.startsWith('tx:')) { const it = itemFor('tord:' + key.slice(3)); return it ? 'zdanie „' + fullSentence(it) + '”' : 'to zdanie'; }
    return '„' + (WORDS.byId[key] ? WORDS.byId[key].answers[0] : key) + '”';
  }
  function wordLv(wid) { const r = (D().wsc || {})[wid]; return r ? r.lv : 0; }
  function dotsHtml(lv, change, small) {
    let h = '<span class="wdots' + (small ? ' sm' : '') + '" title="Znajomość słowa: ' + lv + '/5" aria-label="Znajomość słowa: ' + lv + ' z 5">';
    for (let i = 1; i <= 5; i++) h += '<i class="' + (i <= lv ? 'on' : '') + (change > 0 && i === lv ? ' pop' : '') + (change < 0 && i === lv + 1 ? ' drop' : '') + '"></i>';
    return h + '</span>';
  }
  function wordDots(wid, small) { return wid ? dotsHtml(wordLv(wid), 0, small) : ''; }
  function scheduleCheck(key) {
    const days = 60 + Math.floor(Math.random() * 31), due = U.addDays(U.startOfDay(), days);
    scaleFamily(key).forEach(id => { const k = D().cards[id]; if (k && k.state !== 'known') { k.due = due; k.ivl = days; k.state = 'review'; } });
  }
  /* wywoływane w applyOutcome po zapisaniu karty; zwraca {lv, d} albo null */
  function scaleUpdate(it, kind, correct) {
    const wid = scaleKey(it); if (!wid) return null;
    const ws = D().wsc = D().wsc || {}, r = ws[wid] = ws[wid] || { lv: 0, day: '' }, today = U.dayKey();
    if (r.day === today) return { lv: r.lv, d: 0, same: true, b: r.b || 0 };
    const clean = correct && kind === 'ok' && !S.hint && !S.unsure;
    /* tłumaczenie jako obowiązkowy etap słowa (upd259): sprawdzenia koszyków i ostatnia kropka tylko za tłumaczenie z polskiego */
    if (trGate(wid) && it.type !== 'translate') {
      if (r.b >= 1) return { lv: r.lv, d: 0, b: r.b };
      if (clean && r.lv === 4) {
        const tid = 'tr:' + wid, inQ = S && S.queue && S.queue.slice(S.pos + 1).some(q => q.id === tid);
        if (S && S.queue && !inQ && !S.finishing && itemFor(tid)) S.queue.splice(Math.min(S.queue.length, S.pos + 3), 0, { id: tid, isNew: !D().cards[tid], newKind: 'extra' });
        return { lv: 4, d: 0, b: 0, bm: 'Ostatnią kropkę dostaniesz za <b>tłumaczenie zdania z polskiego</b> z tym słowem — ' + (S && S.queue && itemFor(tid) ? 'za chwilę w tej sesji.' : 'pojawi się w sesji.') };
      }
    }
    r.day = today;
    /* koszyki 1–3 (tydzień, miesiąc, znam): jedno sprawdzenie w terminie; dobrze = dalej, źle = koszyk niżej (z tygodnia do nauki na 3/5) (upd239) */
    if (r.b >= 1) {
      let bm = '';
      if (clean) { r.b = Math.min(3, r.b + 1); basketSchedule(wid, r); bm = r.b === 2 ? 'Tydzień zaliczony — koszyk „miesiąc”: wróci za 30 dni.' : 'Miesiąc zaliczony — <b>znasz to</b> ✓ Kontrola za pół roku.'; return { lv: r.lv, d: 1, b: r.b, bm }; }
      if (!correct) {
        if (r.b === 1) { r.b = 0; r.lv = 3; delete r.bd; bm = 'Z koszyka „tydzień” wraca do nauki na 3/5 — 2 dobre dni i znów idzie dalej.'; }
        else { r.b--; basketSchedule(wid, r); bm = 'Wraca do koszyka „' + BASKET_NAME[r.b] + '” — sprawdzenie za ' + (r.b === 1 ? '7' : '30') + ' dni.'; }
        return { lv: r.lv, d: -1, b: r.b, bm };
      }
      r.bd = U.addDays(U.startOfDay(), 3); basketSchedule(wid, r, true); // niepewnie / z podpowiedzią — bez zmiany koszyka, sprawdzenie za 3 dni
      return { lv: r.lv, d: 0, b: r.b, bm: 'Niepewnie — koszyk bez zmian, sprawdzenie za 3 dni.' };
    }
    let d = 0;
    if (clean) { if (r.lv < 5) { r.lv++; d = 1; } }
    else if (!correct && r.lv >= 2) { r.lv--; d = -1; }
    if (d > 0 && r.lv === 5) { r.at5 = Date.now(); r.b = 1; basketSchedule(wid, r); setTimeout(() => celebrate(wid), 350); setTimeout(() => { try { Sound.play('level'); } catch (e) { } }, 380); /* upd458: awans słowa */ return { lv: 5, d, b: 1, bm: '5/5 — przechodzi do koszyka „tydzień”: wróci za 7 dni na jedno sprawdzenie.' }; }
    return { lv: r.lv, d, b: 0 };
  }
  const BASKET_NAME = ['nauka', 'tydzień', 'miesiąc', 'znam'], BASKET_DAYS = [0, 7, 30, 180];
  function basketSchedule(key, r, keepBd) {
    if (!keepBd) r.bd = U.addDays(U.startOfDay(), BASKET_DAYS[r.b]);
    const tg = trGate(key);
    scaleFamily(key).forEach(id => { const k = D().cards[id]; if (k && k.state !== 'known') { const due = tg && id.indexOf('tr:') !== 0 ? U.addDays(r.bd, 7) : r.bd; k.due = due; k.ivl = Math.max(1, Math.round((due - U.startOfDay()) / U.DAY)); k.state = 'review'; } });
  }
  /* po tłumaczeniu słowa: licznik nowych, następny wariant zdania; zapas nowych zdań od AI (upd259) */
  const TRV_BUSY = {};
  function trAfter(it, c) {
    const wid = it.w.id, t = Store.today();
    if (c.isNew) t.newTr = (t.newTr || 0) + 1;
    const tv = (D().trVar = D().trVar || {})[wid] || (D().trVar[wid] = { list: [], i: 0 });
    if (it.vIdx != null && tv.i === it.vIdx) tv.i++;
    if (tv.list.length - tv.i < 1 && AI.enabled() && !TRV_BUSY[wid]) {
      TRV_BUSY[wid] = 1; const w = WORDS.byId[wid];
      AI.trVariants(w.answers[0], w.pl, L[w.lvl] || 'A2', tv.list.map(x => x.en).concat([w.s.replace('_', w.answers[0])]).slice(-8))
        .then(items => { if (items.length) { tv.list = tv.list.slice(tv.i).concat(items); tv.i = 0; Store.save(); } })
        .catch(() => { }).then(() => { delete TRV_BUSY[wid]; });
    }
  }
  /* słowo, dla którego tłumaczenie jest bramką (słowo z bazy, tłumaczenia włączone i AI dostępne) */
  function trGate(key) { return false; } // upd282: słowo i zdanie oceniane osobno — bez bramki tłumaczenia
  /* tłumaczenia do sesji: sprawdzenia koszyków na dziś, słowa czekające na 5. kropkę, nowe tłumaczenia słów po 2 dobrych odpowiedziach (upd259) */
  const TR_NEW_DAY = 4;
  function trQueue(max) {
    if (!typeEnabled('translate')) return [];
    const c = D().cards, ws = D().wsc || {}, end = endOfToday(), today = U.dayKey(), out = [], seen = {};
    const add = (wid, isNew) => { const id = 'tr:' + wid; if (seen[id] || !itemFor(id)) return; const k = c[id]; if (k && k.state === 'known') return; seen[id] = 1; out.push({ id, isNew, newKind: isNew ? 'extra' : undefined }); };
    let nNew = Math.max(0, TR_NEW_DAY - (Store.today().newTr || 0));
    WORDS.list.forEach(w => { if (nNew <= 0) return; const x = c[w.id]; if (x && x.state !== 'known' && (x.reps || 0) >= 2 && !c['tr:' + w.id] && !seen['tr:' + w.id]) { add(w.id, true); nNew--; } });
    return out.slice(0, max || 8);
  }
  const basketOf = key => { const r = key && (D().wsc || {})[key]; return r && r.b ? r.b : 0; };
  /* ścieżka koszyków przy kropkach: 1 · tydzień · miesiąc · znam */
  function basketHtml(b) { return '<span class="bk-path">' + ['1', 'tydzień', 'miesiąc', 'znam'].map((n, i) => '<span class="' + (i < b ? 'on' : i === b ? 'cur' : '') + '">' + n + '</span>').join('') + '</span>'; }
  /* jednorazowo: słowa/zdania z 5/5 do koszyka „tydzień” albo „miesiąc” (gdy 5/5 dawniej niż tydzień temu) */
  function basketMigrate() {
    if (D().bkV1) return;
    const ws = D().wsc = D().wsc || {}, now = Date.now();
    Object.keys(ws).forEach(k => { const r = ws[k]; if (r.lv !== 5 || r.b) return;
      const at = r.at5 || now - 8 * U.DAY;
      if (now - at > 7 * U.DAY) { r.b = 2; r.bd = Math.max(U.addDays(U.startOfDay(), 1), U.addDays(U.startOfDay(at), 37)); } else { r.b = 1; r.bd = U.addDays(U.startOfDay(at), 7); }
      basketSchedule(k, r, true); });
    D().bkV1 = 1; Store.save();
  }
  function celebrate(key) {
    Sound.play('combo');
    if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
      const cols = ['#C8607F', '#D3A35C', '#5E9670', '#7E98BE', '#E8708F'];
      for (let i = 0; i < 46; i++) { const p = document.createElement('i'); p.style.left = (Math.random() * 100) + '%'; p.style.background = cols[i % cols.length]; p.style.animationDelay = (Math.random() * 0.35) + 's'; p.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); p.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg'); box.appendChild(p); }
      document.body.appendChild(box); setTimeout(() => box.remove(), 2200);
    }
    toast('Brawo! ' + scaleName(key) + ' — 5/5. Koszyk „tydzień”: sprawdzenie za 7 dni.');
  }
  /* jednorazowo: skala dla słów ćwiczonych wcześniej, wg dotychczasowych wyników (bez 5/5) */
  function scaleMigrate() {
    if (D().wscV1) return;
    const ws = D().wsc = D().wsc || {}, c = D().cards;
    WORDS.list.forEach(w => {
      const k = c[w.id]; if (!k || k.state === 'known' || ws[w.id]) return;
      const sv = k.s || 0, lv = sv >= 30 ? 4 : sv >= 10 ? 3 : sv >= 4 ? 2 : (k.reps || 0) >= 1 ? 1 : 0;
      if (lv) ws[w.id] = { lv, day: '' };
    });
    D().wscV1 = 1; Store.save();
  }
  function scaleMigrate2() {
    if (D().wscV3) return;
    const ws = D().wsc = D().wsc || {}, c = D().cards, keys = {};
    Object.keys(c).forEach(id => {
      let key = null;
      if (/^tn[cwt]:/.test(id)) key = 'ts:' + id.slice(4);
      else if (/^err:\d+-\d$/.test(id)) key = 'g:' + id.slice(4).split('-')[0];
      else if (/^(tord|tdic|ttr):/.test(id)) key = 'tx:' + id.slice(id.indexOf(':') + 1);
      if (!key || c[id].state === 'known') return;
      keys[key] = Math.max(keys[key] || 0, c[id].s || 0, (c[id].reps || 0) >= 1 ? 0.5 : 0);
    });
    Object.keys(keys).forEach(k => { if (ws[k]) return; const sv = keys[k], lv = sv >= 30 ? 4 : sv >= 10 ? 3 : sv >= 4 ? 2 : sv > 0 ? 1 : 0; if (lv) ws[k] = { lv, day: '' }; });
    D().wscV2 = 1; D().wscV3 = 1; Store.save();
  }
  function itemLabel(id) {
    const it = itemFor(id); if (!it) return esc(id);
    if (it.type === 'cloze') return '<span class="w">' + esc(it.w.answers[0]) + '</span><span class="p"> — ' + esc(it.w.pl) + '</span> ' + wordDots(scaleWid(it), true) + exSentHtml(it.w);
    const s = fullSentence(it);
    return '<span class="p" style="font-size:14px;font-weight:700">' + TYPES[it.type].title + ':</span> <span class="w" style="font-size:17px;font-weight:400">' + esc(s.length > 70 ? s.slice(0, 68) + '…' : s) + '</span>';
  }
  /* przykładowe zdanie pod słowem — słowo pogrubione; gap=true zamiast słowa luka ___ */
  function exSentHtml(w, gap, cls) {
    if (!w || !w.s || w.s.indexOf('_') < 0) return '';
    const i = w.s.indexOf('_'), a = w.s.slice(0, i), b = w.s.slice(i + 1);
    const mid = gap ? '<span class="ex-gap">___</span>' : '<b>' + esc(w.answers[0]) + '</b>';
    const t = (a + '\u0000' + b).replace(/^\s*\S/, m => m.toUpperCase()).split('\u0000');
    return '<div class="' + (cls || 'ex-s') + '" lang="en">' + esc(t[0]) + mid + esc(t[1]) + '</div>';
  }
  function itemShort(id) { const it = itemFor(id); if (!it) return id; return it.type === 'cloze' ? '„' + it.w.answers[0] + '”' : TYPES[it.type].title + ' — to zdanie'; }

  /* ---------- Pomocnicze ---------- */
  const WEEKDAYS = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];
  const MONTHS = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'];

  function levels() {
    const p = D().profile;
    if (!p.levels) p.levels = { vocab: 1, grammar: 1, listening: 1 };
    if (p.levels.speaking == null) p.levels.speaking = p.levels.listening;
    if (D().gramPath) { try { const S = ptStages(), lvn = S[ptCurIdx()].lv, i = L.indexOf(lvn); if (i >= 0) p.levels.grammar = i; } catch (e) { } } // upd500: gramatyka = Ścieżka zdań
    return p.levels;
  }
  function overallLevel() { const l = levels(); return Math.round((l.vocab + l.grammar + l.listening + l.speaking) / 4); }
  function hist() { const p = D().profile; if (!p.hist) p.hist = {}; return p.hist; }
  function pushHist(skill, ok, meta) {
    const h = hist(); (h[skill] = h[skill] || []).push(ok ? 1 : 0); if (h[skill].length > 50) h[skill].splice(0, h[skill].length - 50);
    // szczegóły do panelu „Skąd ten poziom?” — czy odpowiedź była łatwa / powtórką / z podpowiedzią
    const lg = D().skLog = D().skLog || {}, a = lg[skill] = lg[skill] || [];
    const m = meta || {};
    a.push({ at: Date.now(), ok: ok ? 1 : 0, e: m.e ? 1 : 0, r: m.r ? 1 : 0, h: m.h ? 1 : 0, l: m.l != null ? m.l : null });
    if (m.l != null && !m.e && !m.h) { const sl = skLv(skill); const c = sl[m.l] || (sl[m.l] = [0, 0]); c[0]++; if (ok) c[1]++; } // trwałe liczniki per poziom
    if (a.length > 200) a.splice(0, a.length - 200);
  }
  /* upd500: od przejścia na Ścieżkę zdań ćwiczenia ze zdaniami (Przetłumacz, Ułóż zdanie, Znajdź błąd, Czasy) liczą się jako słownictwo w zdaniach */
  const skStat = t => { const k = TYPES[t] ? TYPES[t].skill : 'vocab'; return k === 'grammar' && D().gramPath ? 'vocab' : k; };
  function ptGramInfo() { const S = ptStages(), ci = ptCurIdx(), st = S[ci], inLv = S.filter(x => x.lv === st.lv), done = inLv.filter(x => S.indexOf(x) < ci || ptStageInfo(x).passed).length; return { lv: st.lv, k: inLv.indexOf(st) + 1, of: inLv.length, p: Math.round(done / inLv.length * 100) }; }
  const EASY_TYPES = { choice: 1, particle: 1, tense_c: 1 };
  /* awans: 40 „uczciwych” odpowiedzi (bez łatwych wersji i podpowiedzi, zadania z poziomu lub wyżej) od ostatniej zmiany poziomu,
     ≥85% dobrze, z co najmniej 5 różnych dni, i nie częściej niż co 14 dni */
  const PROMO_N = 40, PROMO_ACC = 0.85, PROMO_DAYS = 5, PROMO_GAP = 14;
  function lastLevelChange(sk) {
    const h = D().levelHist || []; let prev = null, at = 0;
    h.forEach(e => { const v = e.levels ? e.levels[sk] : null; if (v == null) return; if (v !== prev) at = e.at; prev = v; });
    return at;
  }
  function fairLog(sk) {
    const lv = levels()[sk], since = lastLevelChange(sk);
    return ((D().skLog || {})[sk] || []).filter(x => x.at > since && !x.e && !x.h && (x.l == null || x.l >= lv));
  }
  /* odpowiedzi per umiejętność i poziom: [liczba, dobrych] — na start policzone z historii skLog */
  function skLv(sk) {
    const d = D();
    if (!d.skLvInit) {
      const out = {};
      Object.keys(d.skLog || {}).forEach(k => { const o = out[k] = {}; d.skLog[k].forEach(x => { if (x.l == null || x.e || x.h) return; const c = o[x.l] || (o[x.l] = [0, 0]); c[0]++; if (x.ok) c[1]++; }); });
      d.skLv = out; d.skLvInit = 1;
    }
    const all = d.skLv = d.skLv || {};
    return all[sk] || (all[sk] = {});
  }
  const LV_N = 40;
  /* upd512: gramatyka ze Ścieżki — pasek poziomu = część zaliczonych etapów tego poziomu (+ egzamin), nie stare odpowiedzi z ćwiczeń */
  function ptLvPct(i) { try { const S = ptStages(), lvn = L[i], ss = S.filter(s => s.lv === lvn); if (!ss.length) return 0; const pd = ptD(), ci = ptCurIdx(), d = ss.filter(s => pd.pass[s.id] || S.indexOf(s) < ci).length; return Math.round(d / ss.length * 100); } catch (e) { return 0; } }
  function skLvPct(sk, i) { if (sk === 'grammar' && D().gramPath) return ptLvPct(i); const c = skLv(sk)[i]; if (!c || !c[0]) return 0; return Math.round(Math.min(1, c[0] / LV_N) * Math.min(1, (c[1] / c[0]) / PROMO_ACC) * 100); }
  function promoteStatus(sk) {
    const f = fairLog(sk).slice(-PROMO_N), ok = f.filter(x => x.ok).length;
    const days = new Set(f.map(x => U.dayKey(x.at))).size;
    const wait = Math.max(0, Math.ceil((lastLevelChange(sk) + PROMO_GAP * U.DAY - Date.now()) / U.DAY));
    return { n: f.length, acc: f.length ? ok / f.length : null, days, wait };
  }
  function promoteReady(sk) {
    if (sk === 'grammar' && D().gramPath) return false;
    if (levels()[sk] >= 4) return false;
    const s = promoteStatus(sk);
    return s.n >= PROMO_N && s.acc >= PROMO_ACC && s.days >= PROMO_DAYS && s.wait === 0;
  }
  function histMeta(it, c) {
    const lvl = it.w && typeof it.w.lvl === 'number' ? it.w.lvl : typeof it.lvl === 'number' ? it.lvl : null;
    return { e: !!(EASY_TYPES[it.type] || /ŁATWIEJ|PODPOWIEDZ|PRZECZYTAJ|KAFELK/.test(it.stepLabel || '')), r: !c.isNew, h: !!(S.hint || S.unsure), l: lvl };
  }
  function accuracy(skill) { const h = hist()[skill] || []; if (h.length < 5) return null; const r = h.slice(-30); return Math.round(r.reduce((a, b) => a + b, 0) / r.length * 100); }
  const DAY_MIN_SEC = 300; // minimum nauki, żeby dzień liczył się do serii
  function isStudyDay(day) { return !!day && (day.sec >= DAY_MIN_SEC || (day.quick && !day.v5)); } // upd349: od 8.12.2026 dzień = co najmniej 5 min nauki (Szybka sesja krótsza niż 5 min nie wystarcza)
  /* seria z dniami ochrony (upd250): co 10 dni bez przerwy +1 dzień ochrony, co 30 dni +1 dodatkowo, max 5;
     dzień bez nauki zużywa ochronę (seria trwa, ale się nie zwiększa); bez ochrony seria od zera. Liczone na nowo z historii dni. */
  const SHIELD_MAX = 5;
  function streakInfo() {
    const days = D().days, ks = Object.keys(days).filter(k => isStudyDay(days[k])).sort();
    const out = { cur: 0, best: 0, shields: 0, prot: {} };
    if (!ks.length) return out;
    const today = U.startOfDay();
    let run = 0, sh = 0, prot = {};
    for (let t = new Date(ks[0] + 'T00:00:00').getTime(); t <= today; t = U.addDays(t, 1)) {
      const k = U.dayKey(t);
      if (isStudyDay(days[k])) { run++; if (run % 10 === 0) sh = Math.min(SHIELD_MAX, sh + 1); if (run % 30 === 0) sh = Math.min(SHIELD_MAX, sh + 1); }
      else if (t === today) { /* dziś jeszcze można się uczyć */ }
      else if (run > 0 && sh > 0) { sh--; prot[k] = 1; }
      else { run = 0; sh = 0; prot = {}; }
      out.best = Math.max(out.best, run);
    }
    out.cur = run; out.shields = sh; out.prot = prot;
    return out;
  }
  function streak() { return streakInfo().cur; }
  function endOfToday() { return U.addDays(U.startOfDay(), 1); }
  function dueIds() {
    const end = endOfToday(), c = D().cards;
    return Object.keys(c).filter(id => {
      if (c[id].state !== 'review' || c[id].due >= end) return false;
      if (id.indexOf('ord:') === 0) return false; // upd282: „Ułóż zdanie” słowa jest teraz krokiem karty zdania (tr:)
      const it = itemFor(id); return it && typeEnabled(it.type);
    }).sort((a, b) => c[a].due - c[b].due);
  }
  function reviewCap() { return Math.max(0, D().settings.maxReviewsPerDay - Store.today().reviews); }
  function newPool() {
    const lv = levels().vocab, c = D().cards;
    const byLvl = l => WORDS.list.filter(w => w.lvl === l && (!w.custom || w.ai) && !c[w.id]).map(w => w.id);
    const pr = (D().prioNew || []).filter(id => WORDS.byId[id] && !c[id]); // upd465: słowa wybrane do nauki po teście miesiąca — najpierw
    const out = pr.concat(WORDS.list.filter(w => w.custom && !w.ai && !c[w.id] && pr.indexOf(w.id) < 0).sort((a, b) => (a.added || 0) - (b.added || 0)).map(w => w.id));
    // niższe poziomy (np. A1) przeplatane po jednym z bieżącym — znane słowa wystarczy oznaczyć „Umiem to”
    let lower = []; for (let i = 0; i < lv; i++) lower = lower.concat(byLvl(i));
    roundRobin([byLvl(lv), lower]).forEach(id => { if (pr.indexOf(id) < 0) out.push(id); });
    for (let i = lv + 1; i < L.length; i++) byLvl(i).forEach(id => { if (pr.indexOf(id) < 0) out.push(id); });
    return out;
  }
  function roundRobin(lists) {
    const out = [], ls = lists.map(l => l.slice());
    while (ls.some(l => l.length)) ls.forEach(l => { if (l.length) out.push(l.shift()); });
    return out;
  }
  /* nowe ćwiczenia (inne niż słówka): zdania ze słów poznanych co najmniej dwa razy + „Znajdź błąd” z poziomu gramatyki */
  /* ---------- Statystyki użycia ćwiczeń i modułów (dla urozmaicenia sesji) ---------- */
  const USE_KEY = { tense_c: 'tense', tense_w: 'tense', tense_t: 'tense', choice: 'cloze', pvwrite: 'particle' };
  const useKey = tp => USE_KEY[tp] || tp;
  function bumpUse(key) { const t = Store.today(); t.ty = t.ty || {}; t.ty[key] = (t.ty[key] || 0) + 1; }
  function usage(key, days) {
    let n = 0; const d = D().days;
    for (let i = 0; i < (days || 14); i++) { const x = d[U.dayKey(U.addDays(U.startOfDay(), -i))]; if (x && x.ty && x.ty[key]) n += x.ty[key]; }
    return n;
  }
  function daysSinceUse(key) {
    const d = D().days;
    for (let i = 0; i < 60; i++) { const x = d[U.dayKey(U.addDays(U.startOfDay(), -i))]; if (x && x.ty && x.ty[key]) return i; }
    return null;
  }
  /* listy ćwiczeń: najrzadziej używane pierwsze; dwie najrzadsze dostają po 2 miejsca na rundę */
  function byUsage(named) {
    const arr = named.filter(x => x.list.length).sort((a, b) => usage(a.key) - usage(b.key) || Math.random() - 0.5);
    const out = [], idx = arr.map(() => 0);
    let left = true;
    while (left) {
      left = false;
      arr.forEach((x, k) => { const take = k < 2 ? 2 : 1; for (let j = 0; j < take && idx[k] < x.list.length; j++) { out.push(x.list[idx[k]++]); left = true; } });
    }
    return out;
  }
  const USE_NAME = { cloze: 'Słowo do zdania', order: 'Ułóż zdanie', dictation: 'Dyktando', speak: 'Powiedz to', error: 'Znajdź błąd', translate: 'Przetłumacz', particle: 'Dobierz partykułę', tense: 'Czasy', race: 'Wyścig z czasem', listen: 'Audycja', talk: 'Rozmowa', texts: 'Moje teksty', yg: 'Co on powiedział?' };
  /* co dawno nie było — do paska na stronie głównej i znaczków „polecane” w Graj */
  function staleList(minDays, withRace) {
    const c = [];
    if (withRace && (D().settings.games || {}).race !== false && learnedWords().length >= 8) c.push('race');
    ['order', 'dictation', 'speak', 'error', 'translate', 'particle'].forEach(k => { if (typeEnabled(k) && !gameNote(k)) c.push(k); });
    if (Object.keys(D().tenseOpen || {}).length) c.push('tense');
    if (AI.enabled()) c.push('listen', 'talk');
    if (Object.keys(D().texts || {}).length) c.push('texts');
    const md = minDays == null ? 4 : minDays;
    return c.map(k => ({ k, d: daysSinceUse(k) })).filter(x => x.d == null || x.d >= md).sort((a, b) => (b.d == null ? 99 : b.d) - (a.d == null ? 99 : a.d) || usage(a.k) - usage(b.k));
  }
  function goStale(k) { if (k === 'tense') go('tenses'); else if (k === 'listen' || k === 'talk' || k === 'texts') go(k); else startPlay(k); }
  /* „Co dalej?” po sesji: 3 rzeczy, których najdawniej nie robiłeś */
  const NEXT_DESC = { race: 'jak najwięcej słów na czas', order: 'gra: kafelki w dobrej kolejności', dictation: 'gra: posłuchaj i zapisz', speak: 'gra: mów do mikrofonu', error: 'gra: wskaż i popraw błąd', translate: 'gra: z polskiego na angielski', particle: 'gra: phrasal verbs', tense: 'lekcje i ćwiczenia czasów', listen: 'minuta słuchania i 4 pytania', talk: 'scenka z AI — mów i dogadaj się', texts: 'czytaj i ucz się z tekstów' };
  function nextIdeasLine() {
    const l = staleList(0, true).slice(0, 3);
    if (!l.length) return '';
    return '<div class="rs-more">Albo spróbuj: ' + l.map((x, i) => '<button class="lnk" data-next="' + x.k + '" title="' + esc(NEXT_DESC[x.k] || '') + ' (' + (i + 1) + ')">' + esc(USE_NAME[x.k]) + '</button>').join(' · ') + ' <span class="small-note">— dawno nie było</span></div>';
  }
  function nextIdeasHtml() {
    const l = staleList(0, true).slice(0, 3);
    if (!l.length) return '';
    const ago = x => x.d == null ? 'dawno albo wcale' : x.d === 0 ? 'dziś już było' : x.d === 1 ? 'ostatnio wczoraj' : 'ostatnio ' + fmtDays(x.d) + ' temu';
    return '<section class="next-ideas"><h2>Co dalej? <span class="small-note">— to, czego najdawniej nie robiłeś</span></h2><div class="games">' +
      l.map((x, i) => '<button class="btn game raised" data-next="' + x.k + '"><span class="num-key">' + (i + 1) + '</span><b>' + esc(USE_NAME[x.k]) + '</b><small>' + esc(NEXT_DESC[x.k] || '') + '</small><small class="pink">' + ago(x) + '</small></button>').join('') + '</div></section>';
  }
  function newExtraPool() {
    const c = D().cards, lists = { order: [], dictation: [], speak: [], error: [], translate: [], particle: [], tense: [] };
    const learned = WORDS.list.filter(w => c[w.id] && c[w.id].state !== 'known' && (c[w.id].reps || 0) >= 2 && wordLv(w.id) < 5);
    ['dictation', 'speak', 'particle'].filter(typeEnabled).forEach(tp => { // zdania (ord:/tr:) — jedna karta zdania przez trQueue (upd282)
      learned.forEach(w => { if (tp === 'particle' && !isPV(w)) return; const id = PREFIX_OF[tp] + w.id; if (!c[id]) lists[tp].push(id); });
    });
    if (typeEnabled('error')) {
      const gl = levels().grammar;
      [gl, gl - 1, gl + 1].filter(l => l >= 0 && l <= 4).forEach(l => {
        for (let wi = 1; wi <= 3; wi++) GRAMMAR.forEach((g, gi) => {
          if (g.lvl !== l || !g.options[wi] || (ERR_EXCLUDE[g.s] || []).includes(g.options[wi])) return;
          const id = 'err:' + gi + '-' + wi;
          if (!c[id]) lists.error.push(id);
        });
      });
    }
    if (typeEnabled('tense_c')) lists.tense = tensePool(Object.keys(D().tenseOpen || {}).filter(t => TS_BY[t])).filter(id => typeEnabled(itemFor(id).type));
    lists.error = lists.error.filter(id => wordLv('g:' + id.slice(4).split('-')[0]) < 5);
    lists.tense = lists.tense.filter(id => wordLv('ts:' + id.slice(4)) < 5);
    Object.keys(lists).forEach(k => { lists[k] = sortByDiff(lists[k], true); });
    return byUsage(['order', 'tense', 'translate', 'particle', 'error', 'dictation', 'speak'].map(k => ({ key: k, list: lists[k] })));
  }
  function newLeftToday() { return Math.max(0, D().settings.newPerDay - Store.today().newCount); }
  function newExtraLeftToday() { return Math.max(0, (D().settings.newExtraPerDay == null ? 6 : D().settings.newExtraPerDay) - (Store.today().newExtra || 0)); }
  function mastery(lvl) {
    const items = WORDS.list.filter(w => w.lvl === lvl), c = D().cards;
    const m = items.filter(w => c[w.id] && (c[w.id].state === 'known' || (c[w.id].s || 0) >= 10)).length;
    return items.length ? m / items.length : 0;
  }
  function splitSentence(s) { const i = s.indexOf('_'); return [s.slice(0, i), s.slice(i + 1)]; }
  function shake(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); if (el.focus) el.focus(); }
  function progress() {
    try { playerLevelDates(); } catch (e) { } D().progressAt = Date.now(); }

  /* upd516: zła forma słowa (-s, -es, -ies, -ed, -d, -ing) — słowo znane, pomylona końcówka → zawsze PRAWIE z opisem, co źle */
  function formStems(w) { const o = [[w, '']]; let m;
    if ((m = /^(.+[^aeiou])ies$/.exec(w))) o.push([m[1] + 'y', 's']); if ((m = /^(.+(?:s|x|z|ch|sh|o))es$/.exec(w))) o.push([m[1], 's']); if ((m = /^(.+?)s$/.exec(w)) && !/ss$/.test(w)) o.push([m[1], 's']);
    if ((m = /^(.+[^aeiou])ied$/.exec(w))) o.push([m[1] + 'y', 'ed']); if ((m = /^(.+?)([bdgklmnprt])\2ed$/.exec(w))) o.push([m[1] + m[2], 'ed']); if ((m = /^(.+?)ed$/.exec(w))) { o.push([m[1], 'ed']); o.push([m[1] + 'e', 'ed']); }
    if ((m = /^(.+?)([bdgklmnprt])\2ing$/.exec(w))) o.push([m[1] + m[2], 'ing']); if ((m = /^(.+?)ing$/.exec(w))) { o.push([m[1], 'ing']); o.push([m[1] + 'e', 'ing']); } if ((m = /^(.+)ying$/.exec(w))) o.push([m[1] + 'ie', 'ing']);
    return o; }
  const FORM_NM = { s: '-s', ed: '-ed', ing: '-ing' };
  function formDiff(answers, ans) {
    const a = U.norm(ans); if (!a || /\s/.test(a)) return null;
    for (const x0 of answers) { const x = U.norm(x0); if (!x || /\s/.test(x) || x === a || x.length < 2) continue;
      const A = formStems(a), X = formStems(x);
      for (const [sa, ea] of A) for (const [sx, ex] of X) if (sa === sx && ea !== ex) {
        const what = ea && ex ? 'końcówka ' + FORM_NM[ea] + ' zamiast ' + FORM_NM[ex] : ea ? 'dodana końcówka ' + FORM_NM[ea] : 'brakuje końcówki ' + FORM_NM[ex];
        const need = { '': 'forma podstawowa', s: ex === 's' && /s$/.test(x) ? 'forma z -s (liczba mnoga albo he/she/it)' : 'forma z -s', ed: 'forma przeszła z -ed', ing: 'forma z -ing' }[ex];
        return { ans: a, x, what, msg: 'Zła forma: ' + a + ' → ' + x + ' — ' + what + '; w tym zdaniu potrzebna ' + need + '.' }; } }
    return null; }
  function matchAnswer(answers, ans) {
    const a = U.norm(ans), acc = answers.map(U.norm);
    if (acc.includes(a)) return 'exact';
    if (formDiff(answers, ans)) return 'typo';
    for (const x of acc) if (isTypoOf(a, x)) return 'typo';
    return 'wrong';
  }
  /* słownik słów z bazy — gdy wpisane słowo jest INNYM prawdziwym słowem (was/had, lose/loose), to błąd, nie literówka */
  let VOCAB = null;
  function vocabSet() {
    if (VOCAB) return VOCAB;
    VOCAB = new Set();
    const addTxt = t => String(t || '').toLowerCase().replace(/[’']/g, "'").split(/[^a-z']+/).forEach(x => { if (x) VOCAB.add(x); });
    WORDS.list.forEach(w => { w.answers.forEach(addTxt); addTxt(w.s); });
    (window.GRAMMAR || []).forEach(g => { addTxt(g.s); g.options.forEach(addTxt); });
    (tenseItems().list || []).forEach(t => { addTxt(t.full); t.opts.forEach(addTxt); });
    return VOCAB;
  }
  /* literówka = te same słowa, a w 1–2 z nich drobny błąd pisowni; zamiana całego słowa na inne słowo to błąd */
  function isTypoOf(a, x) {
    if (a === x) return false;
    const A = a.split(' '), X = x.split(' ');
    if (A.length !== X.length) return a.replace(/ /g, '') === x.replace(/ /g, '');
    let diff = 0;
    for (let i = 0; i < X.length; i++) {
      if (A[i] === X[i]) continue;
      diff++;
      const xw = X[i], aw = A[i], d = U.lev(aw, xw);
      if (xw.length < 4 || d > (xw.length >= 6 ? 2 : 1)) return false; // od 6 liter dwie pomyłki to jeszcze literówka (trought → through)
      if (vocabSet().has(aw)) return false;
    }
    return diff >= 1 && diff <= 2;
  }
  const wordsOf = s => U.norm(s).replace(/'/g, '').split(' ').filter(Boolean);
  const wordEq = (x, y) => x === y || (x.length >= 4 && U.lev(x, y) <= 1);
  function listenScore(expected, got) {
    const a = wordsOf(expected), b = wordsOf(got);
    if (!a.length || !b.length) return 0;
    const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      dp[i][j] = wordEq(a[i - 1], b[j - 1]) ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    return dp[a.length][b.length] / Math.max(a.length, b.length);
  }
  /* porównanie słowo po słowie do podświetlenia w dyktandzie */
  function wordDiff(expected, got) {
    const A = expected.trim().split(/\s+/), B = got.trim().split(/\s+/).filter(Boolean);
    const nA = A.map(w => U.norm(w).replace(/'/g, '')), nB = B.map(w => U.norm(w).replace(/'/g, ''));
    const dp = Array.from({ length: A.length + 1 }, () => new Array(B.length + 1).fill(0));
    for (let i = 1; i <= A.length; i++) for (let j = 1; j <= B.length; j++)
      dp[i][j] = wordEq(nA[i - 1], nB[j - 1]) ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    const aOk = new Array(A.length).fill(false), bOk = new Array(B.length).fill(false);
    const aNear = new Array(A.length).fill(false), bNear = new Array(B.length).fill(false); // literówka w słowie
    let i = A.length, j = B.length;
    while (i > 0 && j > 0) {
      if (wordEq(nA[i - 1], nB[j - 1])) { aOk[i - 1] = bOk[j - 1] = true; if (nA[i - 1] !== nB[j - 1]) aNear[i - 1] = bNear[j - 1] = true; i--; j--; }
      else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--;
    }
    return { A, B, aOk, bOk, aNear, bNear };
  }
  function containsTarget(text, answers) {
    const words = wordsOf(text);
    return answers.some(a => {
      const t = wordsOf(a);
      for (let i = 0; i + t.length <= words.length; i++) if (t.every((x, k) => x === words[i + k] || (x.length >= 5 && U.lev(x, words[i + k]) <= 1))) return true;
      return false;
    });
  }

  /* ---------- Klawiatura, komunikaty, okna ---------- */
  let keyHandler = null;
  const K = s => '<span class="kbd">' + s + '</span>';
  /* Lewy Alt + litera (AltGr = Ctrl+Alt zostaje do polskich znaków). e.code nie zależy od układu klawiatury. */
  const altKey = (e, code) => e.altKey && !e.ctrlKey && !e.metaKey && e.code === code;
  const typingInField = () => { const a = document.activeElement; return !!a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName); };
  const plainKey = (e, code) => !e.altKey && !e.ctrlKey && !e.metaKey && e.code === code && !typingInField();
  const onButton = () => !!document.activeElement && document.activeElement.tagName === 'BUTTON';
  document.addEventListener('keydown', e => {
    const ov = document.querySelector('.overlay');
    if (ov) {
      if (e.key === 'Escape') { const c = ov.querySelector('[data-esc]'); if (c) { e.preventDefault(); c.click(); } return; }
      if (e.key === 'Enter' && !onButton()) { const b = ov.querySelector('.btn.primary'); if (b) { e.preventDefault(); b.click(); } }
      return;
    }
    if (e.ctrlKey && !e.altKey && e.code === 'KeyZ') {
      const tb = document.querySelector('.toast button'), a = document.activeElement;
      if (tb && !(a && a.tagName === 'INPUT' && a.value)) { e.preventDefault(); tb.click(); return; }
    }
    if (keyHandler) keyHandler(e);
  });

  let toastTimer = null;
  function toast(msg, action) {
    const ms = typeof action === 'number' ? action : 0; if (ms) action = null;
    const old = document.querySelector('.toast'); if (old) old.remove();
    clearTimeout(toastTimer);
    const el = document.createElement('div');
    el.className = 'toast raised';
    el.innerHTML = '<span>' + esc(msg) + '</span>' + (action ? '<button class="btn small">' + esc(action.label) + ' ' + K('Ctrl+Z') + '</button>' : '');
    document.body.appendChild(el);
    if (action) el.querySelector('button').onclick = () => { el.remove(); action.fn(); };
    toastTimer = setTimeout(() => el.remove(), ms || (action ? 7000 : 3200));
  }
  /* upd399: okienko w nowym designie — górny panel (tytuł + treść), dolny: dopiski po lewej, przyciski jako pola od prawej (główny jasnozielony w rogu) */
  function modalNew(ov) {
    try {
      const m = ov.querySelector('.modal'); if (!m) return;
      if (m.children.length === 1 && m.children[0].tagName === 'DIV' && m.children[0].querySelector('.btn')) { const w = m.children[0]; w.classList.forEach(c => m.classList.add(c)); while (w.firstChild) m.insertBefore(w.firstChild, w); w.remove(); } // upd468: okno z jednym opakowaniem (np. ochrona serii) też w nowym wyglądzie
      const kids = [...m.children], last = kids.slice().reverse().find(e => e.querySelector && (e.matches('.btn') || e.querySelector('.btn')) && !/^H[1-3]$/.test(e.tagName));
      if (!last || last === kids[0]) return;
      ov.classList.add('xmod');
      const top = document.createElement('div'), bot = document.createElement('div'); top.className = 'xm-top'; bot.className = 'xm-bot';
      const btns = last.matches('.btn') ? [last] : [...last.querySelectorAll('.btn')].filter(b => !b.closest('.list-item'));
      kids.forEach(e => { if (e !== last) top.appendChild(e); });
      const notes = document.createElement('div'); notes.className = 'xm-notes';
      if (!last.matches('.btn')) [...last.childNodes].forEach(n => { if (!(n.nodeType === 1 && n.matches('.btn'))) { if (n.nodeType === 1 && n.style && n.style.flex) return; notes.appendChild(n); } });
      const wide = !!top.querySelector('.st-why'), C = wide ? 6 : 4; // upd401: dużo treści (Skąd ten poziom?) — okno 6 modułów
      if (wide) ov.classList.add('xm-w6');
      const n = Math.min(btns.length, C); bot.style.gridTemplateColumns = 'repeat(' + C + ',1fr)';
      bot.appendChild(notes); notes.style.gridColumn = '1 / span ' + Math.max(1, C - n);
      const ord = btns.slice().sort((a, b) => (a.classList.contains('primary') ? 1 : 0) - (b.classList.contains('primary') ? 1 : 0));
      ord.forEach((b, i) => { b.style.gridColumn = String(C - n + 1 + i); bot.appendChild(b); });
      if (last.parentNode) last.remove();
      m.innerHTML = ''; m.appendChild(top); m.appendChild(bot);
    } catch (e) { }
  }
  function modal(html, bind) {
    const ov = document.createElement('div');
    ov.className = 'overlay';
    ov.innerHTML = '<div class="modal raised" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(ov);
    if (document.documentElement.dataset.ui === 'new' || (!document.documentElement.dataset.ui && uiNewOn())) modalNew(ov); // upd399: okno = wycinek siatki (nowy design)
    const close = () => ov.remove();
    bind(ov, close);
    const f = ov.querySelector('.btn.primary'); if (f) f.focus();
    return close;
  }

  /* ---------- Nawigacja i licznik czasu ---------- */
  let screen = '';
  let S = null;   // bieżąca sesja
  let T = null;   // bieżący test
  let lastInput = Date.now(), ticks = 0;
  ['keydown', 'pointerdown', 'mousemove'].forEach(ev => document.addEventListener(ev, () => { lastInput = Date.now(); }, { passive: true }));
  /* czas nauki: liczy się tylko, gdy okno programu jest aktywne (inny program kliknięty = stop od razu)
     i był ruch myszą / klawiatura w ostatnich 15 s — chyba że mówi lektor, słucha mikrofon albo czekasz na AI */
  const IDLE_SEC = 15, IDLE_SEC_VIDEO = 60;
  const TIME_MOD = { pronlab: 'pron', pron: 'ex', talk: 'talk', listen: 'listen', reader: 'texts', trx: 'texts', tense: 'tenses', test: 'test', sweep: 'ex', topic: 'ex' };
  const audioOn = () => { try { return !!(window.speechSynthesis && speechSynthesis.speaking); } catch (e) { return false; } };
  const winActive = () => !document.hidden && (typeof document.hasFocus !== 'function' || document.hasFocus());
  const recentInput = lim => Date.now() - lastInput <= lim * 1000;
  function addSec(mod) { const t = Store.today(); t.sec++; t.secBy = t.secBy || {}; t.secBy[mod] = (t.secBy[mod] || 0) + 1; if (++ticks % 10 === 0) Store.save(); }
  setInterval(() => {
    if (!winActive()) { const el = document.getElementById('rclock'); if (el) el.classList.add('paused'); return; }
    if (TIME_MOD[screen]) {
      if (screen === 'listen' && !(LS && (LS.phase === 'listen' || LS.phase === 'quiz'))) return;
      if (screen === 'talk' && !(TK && TK.phase === 'chat')) return;
      if (screen === 'pronlab' && !(PT && (PT.mode === 'test' || PT.mode === 'drill'))) return; // upd348: czas Wymowy liczy się do dnia
      if (screen === 'pronlab' && PT && /prep|rec|busy/.test(PT.phase || '')) { addSec('pron'); return; }
      if (recentInput(IDLE_SEC) || audioOn() || (LS && LS.playing) || (TK && (TK.listening || TK.busy))) addSec(TIME_MOD[screen]);
      return;
    }
    if (screen === 'pathx') { if (PTS && recentInput(IDLE_SEC)) addSec('path'); return; } // upd494: Ścieżka zdań — zwykła nauka
    if (screen === 'flight') { if (FL && FL.running() && recentInput(IDLE_SEC)) { const t = Store.today(); if (((t.secBy || {}).flight || 0) < 600) addSec('flight'); } return; } // upd471: Flight — do nauki najwyżej 10 min dziennie
    if (screen === 'pairs') { if (PRG && PRG.t0 && !PRG.end && recentInput(IDLE_SEC)) { const t = Store.today(); if (((t.secBy || {}).pairs || 0) < 600) addSec('pairs'); } return; } // upd470: Pary — do nauki najwyżej 10 min dziennie
    if ((screen !== 'exercise' && screen !== 'race' && screen !== 'yg') || !S || S.paused) return;
    const busy = S.listening || S.phase === 'checking' || audioOn() || S.simpBusy;
    if (recentInput(screen === 'yg' ? IDLE_SEC_VIDEO : IDLE_SEC) || busy) { S.activeSec++; addSec('ex'); }
    if (screen === 'race' && S.race) {
      const paused = typingNow() || S.race.phase === 'show' || S.race.phase === 'checking';
      if (!paused) { S.race.left--; try { if (S.race.left > 0 && S.race.left <= 5) Sound.tick(S.race.left <= 2); else if (S.race.left === 0) Sound.play('raceEnd'); } catch (e) { } } // upd458: ostatnie 5 s tyka, koniec — sygnał
      const el = document.getElementById('rclock'); if (el) { el.textContent = U.mmss(Math.max(0, S.race.left)); el.classList.toggle('paused', paused); }
      if (S.race.left <= 0) endRace();
    } else updateClock();
  }, 1000);
  window.addEventListener('beforeunload', () => Store.save());
  /* „czas myślenia”: przerwy krótsze niż 2 s między klawiszami w polu odpowiedzi to pisanie — nie liczymy ich */
  const TYPE_GAP = 2000;
  document.addEventListener('keydown', e => {
    if (!S) return;
    const a = document.activeElement;
    if (!a || a.tagName !== 'INPUT' || !(e.key.length === 1 || e.key === 'Backspace' || e.key === 'Delete')) return;
    const now = Date.now();
    if (S.lastKeyAt && now - S.lastKeyAt < TYPE_GAP) S.typeMs = (S.typeMs || 0) + (now - S.lastKeyAt);
    S.lastKeyAt = now;
  }, true);
  function thinkElapsed() { return Math.max(0, (Date.now() - S.cardStart - (S.typeMs || 0)) / 1000); }
  function typingNow() { const a = document.activeElement; return !!(S && S.lastKeyAt && Date.now() - S.lastKeyAt < TYPE_GAP && a && a.tagName === 'INPUT' && a.value); }
  function raceSec() { const v = D().settings.raceSec; return [60, 90, 120].indexOf(v) >= 0 ? v : 60; }
  function raceBestFor(sec) { return sec === 60 ? (D().raceBest || 0) : ((D().raceBestBy || {})[sec] || 0); }

  function go(name, arg) {
    if (name === 'home') TZ_FROM = ''; // upd495
    if (Store.data && D().profile && !D().typoFix) { // upd514: jednorazowo — odpowiedzi wyglądające na literówki, a policzone jako „inne słowo”: Artur sam zaznacza, które to literówki
      const cand = (D().mistakes || []).filter(m => { if (m.cat !== 'Słownictwo — inne słowo niż trzeba') return false; const x = /^(.+?) → (.+?) \(/.exec(m.d || ''); return x && isTypoOf(U.norm(x[1]), U.norm(x[2])); });
      D().typoFix = { at: Date.now(), n: 0 }; Store.save();
      if (cand.length) setTimeout(() => modal('<h2>Literówki policzone jako błąd</h2><div class="pt-scr">Te odpowiedzi różnią się od słowa jedną–dwiema literami, a były liczone jako „inne słowo”. Zaznacz te, które były zwykłą literówką — przejdą do kategorii „Pisownia”. Zostaw odznaczone prawdziwe pomyłki słów (np. loose / lose).</div><div class="tf-l">' +
        cand.map((m, k) => '<label class="tf-r"><input type="checkbox" data-tf="' + k + '" checked> <span>' + esc(m.d) + '</span></label>').join('') + '</div><div class="row"><button class="btn primary" id="tfOk">Zapisz</button> <button class="btn" data-esc>Zostaw jak jest</button></div>', (ov, close) => {
          ov.querySelector('[data-esc]').onclick = close;
          ov.querySelector('#tfOk').onclick = () => { let n = 0; ov.querySelectorAll('[data-tf]').forEach(c => { if (!c.checked) return; const m = cand[+c.dataset.tf], x = /^(.+?) → (.+?) \(/.exec(m.d); m.cat = 'Pisownia'; m.d = x[2]; m.fixed = 1; n++; }); D().typoFix.n = n; Store.save(); close(); toast('Przeniesione do „Pisowni”: ' + n + '.'); };
        }), 900);
    }
    if (!D().gramPath && Store.data && D().profile) { D().gramPath = U.dayKey(); hist().grammar = []; recordLevels('path'); Store.save(); } // upd500: jednorazowo — gramatyka od dziś ze Ścieżki zdań (reset do A1, historia dni bez zmian)
    keyHandler = null;
    hookClose();
    const tst = document.querySelector('.toast'); if (tst) tst.remove();
    if (screen === 'yg' && name !== 'yg') ygTeardown();
    if (FL) { try { FL.stop(); } catch (e) { } FL = null; } // upd471: Flight — zatrzymaj grę (dźwięk, pętla, klawisze)
    if (screen === 'reader' && name !== 'reader') stopReading();
    if (screen === 'listen' && name !== 'listen') stopListen();
    if (screen === 'talk' && name !== 'talk') stopTalkAudio();
    if (screen === 'trx' && name !== 'trx' && TR && TR.mic) { Recog.stop(); TR.mic = null; }
    registerCustom();
    if (name === 'stats' && screen !== 'stats') { const fromArch = screen === 'testResult' && ST_ARCH; ST_BOARD = !fromArch; ST_ARCH = fromArch; } // upd467: z wyniku testu wracamy do archiwum // nowy design: wejście do Statystyk = plansza działów
    screen = name; document.documentElement.dataset.scr = name;
    window.scrollTo(0, 0);
    ({ welcome: renderWelcome, home: renderHome, exercise: renderExercise, race: renderRace, result: renderResult, settings: renderSettings,
       play: renderPlayMenu, pairs: renderPairs, flight: renderFlight, path: renderPath, pathx: renderPathEx, yg: renderYG, words: renderWords, trx: renderTrx, mistakes: renderMistakes, stats: renderStats, texts: renderTexts, reader: renderReader, listen: renderListen, report: renderReport, tenses: renderTenses, tense: renderTenseLesson, talk: renderTalk, guide: renderGuide, pron: renderPron, pronlab: renderPronLab, sweep: renderSweep, topic: renderTopic })[name](arg);
    qaFabSync();
  }

  /* ================= EKRAN POWITALNY ================= */
  function renderWelcome() {
    screen = 'welcome';
    app.innerHTML =
      '<div class="welcome"><div class="modal raised">' +
      '<div class="logo raised">' + IC.spark + '</div>' +
      '<h1 style="font-size:36px">Angielski codziennie</h1>' +
      '<p class="muted" style="margin:0;font-size:18px;line-height:1.5">Na początek krótki test (ok. 10 minut): słownictwo, gramatyka i słuchanie. Program dopasuje ćwiczenia do Twojego poziomu.</p>' +
      '<div class="answer-box"><label for="name">Jak masz na imię?</label><input id="name" class="txt" style="height:56px;font-size:18px" value="' + esc(D().profile.name) + '" autocomplete="given-name"></div>' +
      '<button class="btn big primary" id="startTest">' + IC.play + ' Zrób test poziomu</button>' +
      '<button class="btn" id="skip">Pomiń test — wybiorę poziom sam</button>' +
      '<div id="pick" hidden class="col" style="align-items:center">' +
      '<div class="lvl-pills">' + L.map((l, i) => '<button class="btn pill" data-l="' + i + '">' + l + '</button>').join('') + '</div>' +
      '<span class="small-note">A1 — podstawy · B1 — dogadujesz się w codziennych sprawach · C1 — swobodnie</span></div>' +
      (Sync.supported ? '<button class="btn small" id="fromDrive">' + IC.cloud + ' Masz już postępy na Dysku Google? Wczytaj je</button>' : '') +
      (Store.ok ? '' : '<p class="small-note" style="color:var(--bad-ink)">Przeglądarka blokuje zapis danych — postępy nie będą zapamiętane. Otwórz program w Chrome lub Edge.</p>') +
      '</div></div>';
    const saveName = () => { D().profile.name = $('#name').value.trim(); Store.save(); };
    $('#startTest').onclick = () => { saveName(); startTest(); };
    $('#skip').onclick = () => { $('#pick').hidden = false; };
    $$('#pick [data-l]').forEach(b => b.onclick = () => {
      saveName();
      const l = +b.dataset.l;
      D().profile.levels = { vocab: l, grammar: l, listening: l, speaking: l };
      D().profile.placementDone = true;
      (D().levelHist = D().levelHist || []).push({ at: Date.now(), kind: 'start', levels: Object.assign({}, D().profile.levels) });
      Store.save(); go('home');
    });
    if ($('#fromDrive')) $('#fromDrive').onclick = () => pickSyncFolder(true);
    if (uiNewOn()) keyHandler = e => { if (e.key === 'Enter' && document.activeElement && document.activeElement.id === 'name') { e.preventDefault(); $('#startTest').click(); } };
    nmod({ fn: 'welcome', spark: IC.spark, cloud: IC.cloud }, () => renderWelcome()); // upd415
  }

  /* ================= TEST POZIOMU ================= */
  function startTest(monthly) {
    T = {
      monthly: !!monthly, section: 0, q: 0, lvl: monthly ? levels().vocab : 2, used: new Set(),
      sections: [{ key: 'vocab', name: 'Słownictwo', n: 10 }, { key: 'grammar', name: 'Gramatyka', n: 8 }, { key: 'listening', name: 'Słuchanie', n: 6 }],
      log: { vocab: [], grammar: [], listening: [] }, current: null
    };
    nextTestQ();
  }
  function pickTestItem(key, lvl) {
    if (T.retake) return T.retake.items[key][T.q];
    if (key === 'grammar') {
      let pool = GRAMMAR.filter(g => g.lvl === lvl && !T.used.has(g.s));
      if (!pool.length) pool = GRAMMAR.filter(g => !T.used.has(g.s));
      const g = pool[Math.floor(Math.random() * pool.length)];
      T.used.add(g.s);
      return { g, options: U.shuffle(g.options) };
    }
    let pool = WORDS.list.filter(w => w.lvl === lvl && !T.used.has(w.id) && !(T.monthly && D().cards[w.id]));
    if (!pool.length) pool = WORDS.list.filter(w => w.lvl === lvl && !T.used.has(w.id));
    if (!pool.length) pool = WORDS.list.filter(w => !T.used.has(w.id));
    const w = pool[Math.floor(Math.random() * pool.length)];
    T.used.add(w.id);
    return { w };
  }
  function nextTestQ() {
    if (T.q >= T.sections[T.section].n) {
      T.section++; T.q = 0;
      if (T.section >= T.sections.length) return finishTest();
      T.lvl = T.monthly ? levels()[T.sections[T.section].key] : 2;
    }
    T.current = pickTestItem(T.sections[T.section].key, T.lvl);
    renderTest();
  }
  function answerTest(correct, det) {
    const sec = T.sections[T.section], cw = T.current.w, cg = T.current.g;
    /* upd465: szczegóły odpowiedzi do sprawozdania po teście miesiąca */
    const rp = { k: sec.key, y: det && det.y || '', c: correct ? (det && det.m === 'typo' ? 0.5 : 1) : 0 };
    if (cg) Object.assign(rp, { s: cg.s, a: cg.correct, pl: cg.expl || '' }); else if (cw) Object.assign(rp, { s: cw.s, a: cw.answers[0], pl: cw.pl || '', id: cw.id });
    T.log[sec.key].push({ lvl: T.lvl, correct, id: cw ? cw.id : null, r: rp });
    T.lvl = correct ? Math.min(4, T.lvl + 1) : Math.max(0, T.lvl - 1);
    T.q++;
    nextTestQ();
  }
  function estimate(log) {
    let best = 0;
    for (let l = 0; l < 5; l++) {
      const a = log.filter(x => x.lvl === l), c = a.filter(x => x.correct).length;
      if (c >= 2 && c / a.length >= 0.6) best = l;
    }
    return best;
  }
  function renderTest() {
    screen = 'test'; keyHandler = null;
    const sec = T.sections[T.section], cur = T.current;
    const steps = Array.from({ length: sec.n }, (_, i) => '<div class="' + (i < T.q ? 'done' : i === T.q ? 'now' : '') + '"></div>').join('');
    let body = '';
    if (sec.key === 'vocab') {
      const [a, b] = splitSentence(cur.w.s);
      body =
        '<div class="prompt-lbl hx">Uzupełnij zdanie słowem: <b>' + esc(plNoLeak(cur.w.pl, cur.w.answers)) + '</b></div>' +
        '<div class="sentence"><span>' + esc(a) + '</span><span class="gap inset deep">______</span><span>' + esc(b) + '</span></div>' +
        '<div class="answer-box"><label for="ans">Twoja odpowiedź po angielsku</label><input id="ans" class="answer" autocomplete="off" spellcheck="false" autocapitalize="off"></div>' +
        '<div class="row center"><button class="btn" id="idk">Nie wiem ' + K('Alt+W') + '</button><button class="btn primary" id="ok">Dalej ' + K('Enter') + '</button></div>';
    } else if (sec.key === 'grammar') {
      const [a, b] = splitSentence(cur.g.s);
      body =
        '<div class="prompt-lbl">Wybierz poprawną odpowiedź:</div>' +
        '<div class="sentence"><span>' + esc(a) + '</span><span class="gap inset deep">______</span><span>' + esc(b) + '</span></div>' +
        '<div class="options">' + cur.options.map((o, i) => '<button class="btn" data-i="' + i + '"><span class="k">' + (i + 1) + '</span>' + esc(o) + '</button>').join('') + '</div>' +
        '<button class="btn" id="idk">Nie wiem ' + K('Alt+W') + '</button>';
    } else {
      body =
        '<div class="prompt-lbl">Posłuchaj i wpisz zdanie, które usłyszysz:</div>' +
        '<button class="btn play-big primary" id="play" aria-label="Odtwórz nagranie (Alt+S)">' + IC.speakerBig + '</button>' +
        '<div class="hint" style="margin-top:-12px">' + K('Alt+S') + ' odtwórz ponownie</div>' +
        '<div class="answer-box" style="max-width:720px"><label for="ans">Co usłyszałeś?</label><input id="ans" class="answer" style="font-size:22px" autocomplete="off" spellcheck="false" autocapitalize="off"></div>' +
        '<div class="row center"><button class="btn" id="idk">Nie wiem ' + K('Alt+W') + '</button><button class="btn primary" id="ok">Dalej ' + K('Enter') + '</button></div>' +
        (Speech.supported ? '' : '<p class="hint">Ta przeglądarka nie odtwarza mowy — użyj Chrome lub Edge.</p>');
    }
    app.innerHTML =
      '<div class="wrap narrow">' +
      '<div class="ex-head"><button class="btn" id="quit">' + IC.back + ' Przerwij ' + K('Esc') + '</button>' +
      '<div class="ex-title"><b>' + (T.retake ? 'Powtórka testu' : T.monthly ? 'Test miesiąca' : 'Test poziomu') + ' · ' + sec.name + '</b><span>Część ' + (T.section + 1) + ' z 3 · pytanie ' + (T.q + 1) + ' z ' + sec.n + '</span></div>' +
      '<div style="width:130px"></div></div>' +
      '<div class="steps inset" style="grid-template-columns:repeat(' + sec.n + ',minmax(0,1fr))">' + steps + '</div>' +
      '<main class="ex-card raised"><div class="tag inset">' + esc(sec.name.toUpperCase()) + '</div>' + body + '</main>' +
      '<p class="small-note" style="text-align:center">W teście nie ma podpowiedzi ani ocen po każdym pytaniu. Jeśli nie wiesz — kliknij „Nie wiem” zamiast zgadywać.</p>' +
      '</div>';
    $('#quit').onclick = () => { T = null; if (D().profile.placementDone) go('home'); else renderWelcome(); };
    $('#idk').onclick = () => answerTest(false, { y: '' });
    const btns = $$('[data-i]');
    keyHandler = e => {
      if (e.repeat) return;
      if (e.key === 'Escape') { e.preventDefault(); $('#quit').click(); return; }
      if (altKey(e, 'KeyW')) { e.preventDefault(); answerTest(false, { y: '' }); return; }
      if (sec.key === 'listening' && altKey(e, 'KeyS')) { e.preventDefault(); $('#play').click(); return; }
      if (sec.key === 'grammar' && !e.altKey && !e.ctrlKey && !e.metaKey) { const n = +e.key; if (n >= 1 && n <= btns.length) btns[n - 1].click(); }
    };
    nmod({ fn: 'test', mode: 'q' }, () => renderTest()); // upd413
    if (sec.key === 'grammar') {
      btns.forEach(b => b.onclick = () => answerTest(cur.options[+b.dataset.i] === cur.g.correct, { y: cur.options[+b.dataset.i] }));
      return;
    }
    const inp = $('#ans');
    let submitT;
    if (sec.key === 'vocab') {
      submitT = () => { if (!inp.value.trim()) return shake(inp); const m = matchAnswer(cur.w.answers, inp.value); answerTest(m !== 'wrong', { y: inp.value.trim(), m }); };
    } else {
      const full = cur.w.s.replace('_', cur.w.answers[0]);
      const play = () => { Speech.speak(full, (D().settings.rate || 0.95) * 0.95); inp.focus(); };
      $('#play').onclick = play;
      setTimeout(play, 350);
      submitT = () => { if (!inp.value.trim()) return shake(inp); answerTest(listenScore(full, inp.value) >= 0.85, { y: inp.value.trim() }); };
    }
    $('#ok').onclick = submitT;
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); submitT(); } }; // stop: ten sam Enter nie może zamknąć ekranu wyniku
    inp.focus();
  }
  function finishTest() {
    if (T.monthly) return finishMonthly();
    const lv = { vocab: estimate(T.log.vocab), grammar: estimate(T.log.grammar), listening: estimate(T.log.listening) };
    lv.speaking = lv.listening;
    const p = D().profile;
    p.levels = lv; p.placementDone = true; p.hist = {};
    (D().levelHist = D().levelHist || []).push({ at: Date.now(), kind: 'placement', levels: Object.assign({}, lv), test: Object.assign({}, lv) });
    T.log.vocab.filter(x => x.correct && x.id && !D().cards[x.id]).forEach(x => {
      D().cards[x.id] = Object.assign(FSRS.review(null, 3), { added: Date.now() });
    });
    progress(); Store.save();
    T = null;
    screen = 'testResult';
    const tile = (name, l, c) =>
      '<div class="skill raised" style="height:220px"><div class="name">' + name + '</div>' +
      '<div class="fill" style="height:' + Math.round((l + 1) / 5 * 70) + '%;background:' + c + '"></div>' +
      '<div class="val"><b>' + L[l] + '</b></div></div>';
    app.innerHTML =
      '<div class="wrap narrow">' +
      '<header style="text-align:center"><h1 style="font-size:40px">Twój poziom</h1>' +
      '<p class="muted" style="font-size:18px;margin:8px 0 0">Słówka zaczniemy od poziomu ' + L[lv.vocab] + '. Program będzie się dalej dopasowywał do Ciebie.</p></header>' +
      '<div class="skills">' + tile('Słownictwo', lv.vocab, '#CFCAC1') + tile('Gramatyka', lv.grammar, '#D6CDCD') + tile('Słuchanie', lv.listening, '#CAD1C8') + '</div>' +
      '<p class="small-note" style="text-align:center">Gry na gramatykę, słuchanie i mówienie odblokowują się, gdy poznasz pierwsze słówka. Poziomy rosną same, gdy dobrze Ci idzie.</p>' +
      '<div class="row center"><button class="btn big primary" id="go">' + IC.play + ' Zacznij naukę ' + K('Enter') + '</button></div>' +
      '</div>';
    $('#go').onclick = () => go('home');
    $('#go').focus();
    keyHandler = e => { if (e.key === 'Enter' && !onButton()) { e.preventDefault(); go('home'); } };
    const html0 = app.innerHTML;
    nmod({ fn: 'placement' }, () => { app.innerHTML = html0; $('#go').onclick = () => go('home'); $('#go').focus(); }); // upd414
  }

  /* ================= EKRAN GŁÓWNY ================= */
  /* ---------- Kamienie milowe: trzy ścieżki z uzasadnieniem (upd184) ---------- */
  const MILES = {
    w: { name: 'Słowa', sub: 'ile rozumiesz', tag: 'SŁOWA', unit: n => n === 1 ? 'słowo' : 'słów', steps: [100, 500, 1000, 2000, 3000], cls: 'w',
      title: n => 'Znasz już ' + fmtNum(n) + ' słów!',
      why: {
        100: '100 najczęstszych słów angielskich (the, and, have, it…) to ok. połowa każdego tekstu. Masz już fundament, na którym stoi prawie każde zdanie.',
        500: '500 najczęstszych słów to szkielet prostych rozmów — przedstawisz się, zapytasz o drogę, zamówisz w kawiarni. Pokrywają one ok. 70% słów w zwykłej codziennej rozmowie.',
        1000: '1000 najczęstszych słów to ok. 80–85% słów w zwykłej codziennej rozmowie. Większość tego, co słyszysz na co dzień, składa się już ze słów, które znasz — resztę coraz częściej odgadniesz z kontekstu.',
        2000: '2000 najczęstszych słów to ok. 90% słów w codziennej rozmowie. Nieznane słowo trafia się średnio co kilka zdań i zwykle da się je odgadnąć z kontekstu.',
        3000: '3000 słów to ok. 95% słów w rozmowie — próg, od którego badacze uznają, że rozmowę rozumie się swobodnie, z nielicznymi lukami.'
      },
      src: () => 'Źródło: badania częstości słów (P. Nation, Victoria University of Wellington) — przybliżenie: badania liczą rodziny słów, program liczy słowa i zwroty.',
      next: { 100: 'ok. połowa każdego tekstu', 500: 'ok. 70% codziennej rozmowy', 1000: 'ok. 80–85% codziennej rozmowy', 2000: 'ok. 90% codziennej rozmowy', 3000: 'ok. 95% — swobodne rozumienie rozmowy' } },
    h: { name: 'Godziny', sub: 'droga do poziomu', tag: 'GODZINY NAUKI', unit: () => 'godzin', steps: [50, 100, 200, 400, 600], cls: 'h', suf: ' h',
      title: n => fmtNum(n) + ' godzin nauki',
      why: {
        50: 'Cambridge szacuje, że na poziom A2 potrzeba łącznie ok. 180–200 godzin nauki. 50 godzin to już ćwierć tej drogi.',
        100: 'Cambridge szacuje, że na poziom A2 potrzeba łącznie ok. 180–200 godzin nauki, a na B1 ok. 350–400. Masz za sobą ponad połowę drogi do A2.',
        200: 'Tyle według Cambridge wystarcza na poziom A2 (ok. 180–200 godzin). Na B1 potrzeba łącznie ok. 350–400 godzin — jesteś w połowie drogi.',
        400: 'Tyle według Cambridge potrzeba na poziom B1 (ok. 350–400 godzin). Na B2 — poziom swobodnej rozmowy na większość tematów — ok. 500–600 godzin.',
        600: 'Tyle według Cambridge potrzeba na poziom B2 (ok. 500–600 godzin) — swobodna rozmowa na większość tematów. Na C1: ok. 700–800 godzin.'
      },
      src: () => 'Źródło: Cambridge English — orientacyjny łączny czas nauki („guided learning hours”) dla poziomów CEFR; to punkt odniesienia, nie norma.',
      next: { 50: 'ćwierć drogi do A2 według Cambridge', 100: 'ponad połowa drogi do A2 według Cambridge', 200: 'poziom A2 według Cambridge', 400: 'poziom B1 według Cambridge', 600: 'poziom B2 według Cambridge' } },
    d: { name: 'Dni nauki', sub: 'nawyk', tag: 'DNI NAUKI', unit: () => 'dni', steps: [7, 30, 66, 100, 365], cls: 'd',
      title: n => n === 365 ? 'Rok z angielskim!' : n + ' dni z angielskim',
      why: {
        7: 'Pierwszy tydzień nauki za Tobą. Na początku nauka wymaga jeszcze wysiłku woli — każdy kolejny dzień wzmacnia nawyk.',
        30: 'Miesiąc nauki. Średni czas utrwalenia nawyku to według badań 66 dni — masz za sobą prawie połowę tej drogi.',
        66: 'Według badań to średni czas, po którym codzienna czynność staje się nawykiem — robisz ją już bez wysiłku woli. Nauka przestaje być postanowieniem, a staje się częścią dnia.',
        100: 'Nauka jest już nawykiem, a powtórki w rosnących odstępach pracują na pamięć długotrwałą — słowa sprzed miesięcy wracają coraz rzadziej, bo je pamiętasz.',
        365: 'Regularność daje więcej niż długie, rzadkie sesje — to jedna z najlepiej potwierdzonych zasad nauki (efekt rozłożenia nauki w czasie). Rok takiej pracy to solidny fundament.'
      },
      src: n => n === 365 ? 'Źródło: efekt rozłożenia nauki w czasie (spacing effect), m.in. Cepeda i in., 2006.' : 'Źródło: Lally i in., University College London, 2010 (średnio 66 dni, rozrzut 18–254).',
      next: { 7: 'pierwszy tydzień', 30: 'miesiąc — prawie połowa drogi do nawyku', 66: 'średni czas, po którym nauka staje się nawykiem', 100: 'nauka jako trwały nawyk', 365: 'rok z angielskim' } }
  };
  function milesNow() {
    const days = D().days, ks = Object.keys(days);
    return { w: bkWords().length, h: Math.floor(ks.reduce((a, k) => a + (days[k].sec || 0), 0) / 3600), d: ks.filter(k => isStudyDay(days[k])).length };
  }
  /* daty zdobycia odtworzone z historii (przy pierwszym uruchomieniu) */
  function milesBackfill() {
    const out = { w: {}, h: {}, d: {} }, days = D().days, ks = Object.keys(days).sort();
    let sec = 0, nd = 0;
    ks.forEach(k => {
      const t = new Date(k + 'T12:00:00').getTime(), x = days[k];
      sec += x.sec || 0; if (isStudyDay(x)) nd++;
      MILES.h.steps.forEach(s => { if (!out.h[s] && sec >= s * 3600) out.h[s] = t; });
      MILES.d.steps.forEach(s => { if (!out.d[s] && nd >= s) out.d[s] = t; });
    });
    const c = D().cards, ts = bkWords().map(w => { const x = c[w.id]; return x.added || x.knownAt || x.last || Date.now(); }).sort((a, b) => a - b);
    MILES.w.steps.forEach(s => { if (ts.length >= s) out.w[s] = ts[s - 1]; });
    return out;
  }
  /* sprawdza nowe kamienie; zwraca listę do pokazania */
  function milesTick() {
    const d = D();
    if (!d.miles) { d.miles = milesBackfill(); Store.save(); return []; }
    const now = milesNow(), fresh = [];
    ['w', 'h', 'd'].forEach(k => { const got = d.miles[k] = d.miles[k] || {}; MILES[k].steps.forEach(s => { if (now[k] >= s && !got[s]) { got[s] = Date.now(); fresh.push({ k, s }); } }); });
    if (fresh.length) Store.save();
    return fresh;
  }
  /* cel dzienny zaliczony: raz dziennie, przy pierwszym wejściu na stronę główną po przekroczeniu celu — zielone okienko + fanfara (upd234) */
  /* po wejściu: informacja o zużytych dniach ochrony (raz dla każdego chronionego dnia) (upd251) */
  function shieldShow() {
    const d = D(), SI = streakInfo(), seen = d.shSeen = d.shSeen || {}, fresh = Object.keys(SI.prot).filter(k => !seen[k]).sort();
    if (!fresh.length || document.querySelector('.mi-ov, .gd-ov, .overlay')) return false;
    fresh.forEach(k => { seen[k] = 1; }); Store.save();
    const fd = k => new Date(k + 'T12:00:00').toLocaleDateString('pl-PL', { weekday: 'short', day: 'numeric', month: 'numeric' });
    const SH = '<svg viewBox="0 0 24 24" width="58" height="58" fill="#E8A33D" stroke="none"><path d="M12 2.5l7.5 3.2v5.3c0 4.8-3.2 8.6-7.5 10.6-4.3-2-7.5-5.8-7.5-10.6V5.7z"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>';
    modal('<div class="sh-mod">' + SH + '<h2>Ochrona uratowała Twoją serię</h2><p>' + (fresh.length === 1 ? 'Zużyty 1 dzień ochrony' : 'Zużyte ' + fresh.length + ' dni ochrony') + ': ' + fresh.map(fd).join(', ') + '.</p>' +
      '<p class="small-note">Seria trwa: <b>' + SI.cur + ' ' + (SI.cur === 1 ? 'dzień' : 'dni') + '</b> · zostało ' + SI.shields + ' ' + (SI.shields === 1 ? 'dzień' : 'dni') + ' ochrony.</p>' +
      '<div class="row" style="justify-content:center;margin-top:14px"><button class="btn primary" id="shOk" data-esc>Dalej ' + K('Enter') + '</button></div></div>', (ov, close) => { ov.querySelector('#shOk').onclick = close; });
    return true;
  }
  function goalShow() {
    const d = D(), t = Store.today(), dk = U.dayKey(Date.now()), goal = d.settings.goalMin;
    if (d.goalShown === dk || (t.sec || 0) < goal * 60 || document.querySelector('.mi-ov, .gd-ov, .overlay')) return;
    d.goalShown = dk; Store.save(); try { Sound.play('goal'); } catch (e) { } // upd458
    const gd = goalDays(), ks = Object.keys(d.days).sort().reverse(); let run = 0;
    for (let i = 0; i < 400; i++) { const x = d.days[U.dayKey(U.addDays(U.startOfDay(), -i))]; if (x && (x.sec || 0) >= goal * 60) run++; else if (i > 0) break; else break; }
    if (uiNew()) { // upd487: nowy design — okno jak inne (wycinek siatki)
      try { Sound.play('fanfare'); } catch (e) { }
      modal('<div class="gl-mod"><div class="gl-ic"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#164A39" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><span class="gl-lab">Cel dzienny · ' + goal + ' min</span><h2>Zaliczony</h2>' +
        '<p>Dziś ' + fmtHM(Math.floor(t.sec / 60)) + ' nauki' + (run >= 2 ? ' · ' + run + ' dni z rzędu z celem' : '') + '.</p>' +
        '<div class="row"><button class="btn primary" id="glOk" data-esc>Dalej ' + K('Enter') + '</button></div></div>', (ov, close) => { ov.querySelector('#glOk').onclick = close; ov.onclick = e => { if (e.target === ov) close(); }; });
      return;
    }
    const ov = document.createElement('div'); ov.className = 'gd-ov';
    ov.innerHTML = '<div class="gd-card"><div class="gdo-ic"><svg viewBox="0 0 24 24" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h2>Cel dzienny zaliczony</h2>' +
      '<p>Dziś ' + fmtHM(Math.floor(t.sec / 60)) + ' nauki' + (run >= 2 ? ' · ' + run + ' dni z rzędu z celem' : '') + '</p><div class="gd-hint">' + K('Enter') + ' lub ' + K('Esc') + ' · albo kliknij</div></div>';
    document.body.appendChild(ov);
    try { Sound.play('fanfare'); } catch (e) { }
    const close = () => { document.removeEventListener('keydown', kh, true); ov.remove(); };
    const kh = e => { if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); close(); } else e.stopPropagation(); };
    document.addEventListener('keydown', kh, true);
    ov.onclick = close;
  }
  function milesShow(list) {
    if (!list || !list.length || document.querySelector('.mi-ov, .ml-mod')) return;
    const { k, s } = list[0], M = MILES[k], now = milesNow()[k];
    const nx = M.steps.find(x => x > s), pct = nx ? Math.max(2, Math.min(100, Math.round((now - s) / (nx - s) * 100))) : 100;
    if (uiNew()) { // upd488: kamień milowy — okno nowego designu
      try { Sound.play('combo'); } catch (e) { }
      const next = () => { if (list.length > 1) setTimeout(() => milesShow(list.slice(1)), 250); else if (screen === 'home') setTimeout(() => { if (!shieldShow()) goalShow(); }, 250); };
      modal('<div class="ml-mod"><div class="ml-head"><div class="ml-medal ml-' + M.cls + '"><b>' + fmtNum(s) + '</b><small>' + (k === 'h' ? 'godzin' : M.unit(s)) + '</small></div><div><span class="gl-lab">Kamień milowy · ' + esc(M.tag) + '</span><h2>' + esc(M.title(s)) + '</h2></div></div>' +
        '<p>' + esc(M.why[s]) + '</p><div class="small-note">' + esc(M.src(s)) + '</div>' +
        (nx ? '<div class="ml-nx"><span>' + fmtNum(s) + (M.suf || '') + '</span><div class="ml-bar"><div style="width:' + pct + '%"></div></div><span>następny: ' + fmtNum(nx) + (M.suf || ' ' + M.unit(nx)) + '</span></div>' : '<div class="small-note">To ostatni kamień na tej ścieżce — gratulacje!</div>') +
        '<div class="row">' + (list.length > 1 ? (n => '<span class="small-note">jeszcze ' + n + ' ' + (n === 1 ? 'kamień milowy' : n < 5 ? 'kamienie milowe' : 'kamieni milowych') + '</span>')(list.length - 1) : '') + '<button class="btn primary" id="miOk" data-esc>Dalej ' + K('Enter') + '</button></div></div>',
        (ov, close) => { const cl = () => { close(); next(); }; ov.querySelector('#miOk').onclick = cl; ov.onclick = e => { if (e.target === ov) cl(); }; });
      return;
    }
    const ov = document.createElement('div'); ov.className = 'mi-ov';
    ov.innerHTML = '<div class="mi-box"><section class="mi-card mi-' + M.cls + '"><div class="mi-medal">' + fmtNum(s) + '<small>' + (k === 'h' ? 'godzin' : M.unit(s)) + '</small></div>' +
      '<div class="mi-tx"><div class="mi-tag">KAMIEŃ MILOWY · ' + M.tag + '</div><h1>' + esc(M.title(s)) + '</h1><p>' + esc(M.why[s]) + '</p><div class="mi-src">' + esc(M.src(s)) + '</div>' +
      (nx ? '<div class="mi-nx"><span>' + fmtNum(s) + (M.suf || '') + '</span><div class="mi-bar"><div style="width:' + pct + '%"></div></div><span>następny: ' + fmtNum(nx) + (M.suf || ' ' + M.unit(nx)) + '</span></div>' : '<div class="mi-nx"><span>To ostatni kamień na tej ścieżce — gratulacje!</span></div>') + '</div></section>' +
      '<div class="mi-btns"><button class="btn primary" id="miOk">' + (list.length > 1 ? 'Dalej (' + (list.length - 1) + ' więcej) ' : 'Dalej ') + K('Enter') + '</button></div></div>';
    document.body.appendChild(ov);
    try { Sound.play('combo'); } catch (e) { }
    const close = () => { document.removeEventListener('keydown', kh, true); ov.remove(); if (list.length > 1) setTimeout(() => milesShow(list.slice(1)), 250); else if (screen === 'home') setTimeout(() => { if (!shieldShow()) goalShow(); }, 250); };
    const kh = e => { if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); close(); } else e.stopPropagation(); };
    document.addEventListener('keydown', kh, true);
    ov.querySelector('#miOk').onclick = close;
    ov.querySelector('#miOk').focus();
  }
  function milesHtml() {
    const d = D(); if (!d.miles) milesTick();
    const got = d.miles || { w: {}, h: {}, d: {} }, now = milesNow();
    const fd = t => new Date(t).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' }).replace('.', '');
    let total = 0, have = 0;
    const per14 = k => { let a = 0; for (let i = 0; i < 14; i++) { const x = d.days[U.dayKey(U.addDays(U.startOfDay(), -i))]; if (x) a += k === 'h' ? (x.sec || 0) / 3600 : (x.newCount || 0); } return a / 14; };
    const rows = ['w', 'h', 'd'].map(k => {
      const M = MILES[k], g = got[k] || {}, nx = M.steps.find(s => !g[s]);
      const chain = M.steps.map((s, i) => {
        total++; if (g[s]) have++;
        const cls = g[s] ? 'on' : s === nx ? 'nxt' : 'off';
        const lbl = s + (M.suf || '');
        const sm = g[s] ? fd(g[s]) : s === nx ? Math.min(now[k], s) + ' / ' + s : '';
        return (i ? '<span class="mi-ln' + (g[s] ? ' on' : '') + '"></span>' : '') + '<span class="mi-m mi-' + M.cls + ' ' + cls + '" title="' + esc(M.next[s]) + '">' + lbl + (sm ? '<small>' + sm + '</small>' : '') + '</span>';
      }).join('');
      let eta = '';
      if (nx && k !== 'd') { const p = per14(k); if (p > 0.05) { const t = U.addDays(U.startOfDay(), Math.ceil((nx - now[k]) / p)); eta = ' · przy obecnym tempie ok. ' + new Date(t).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' }); } }
      const note = nx ? 'Następny: ' + fmtNum(nx) + (M.suf || ' ' + M.unit(nx)) + ' — ' + M.next[nx] + eta : 'Wszystkie kamienie na tej ścieżce zdobyte 🏆';
      return '<div class="mi-trk"><div class="mi-t"><b class="mi-c-' + M.cls + '">' + M.name + '</b><span>' + M.sub + '</span></div><div><div class="mi-chain">' + chain + '</div><div class="small-note mi-next">' + esc(note) + '</div></div></div>';
    }).join('');
    return '<div class="row between"><h2>Kamienie milowe</h2><span class="small-note">zdobyte ' + have + ' z ' + total + '</span></div>' + rows;
  }
  function renderHome() {
    guideLoad(); document.documentElement.dataset.scr = 'home';
    if (maybeWeeklyReport()) return;
    const d = D(), t = Store.today(), st = d.settings;
    { const nm = milesTick(); if (nm.length) setTimeout(() => milesShow(nm), 300); else if (!shieldShow()) goalShow(); }
    Store.save();
    const goalSec = st.goalMin * 60;
    const pct = Math.min(100, Math.round(t.sec / goalSec * 100));
    const now = new Date();
    const due = Math.min(dueIds().length, reviewCap());
    const freshW = Math.min(newLeftToday(), newPool().length);
    const freshX = Math.min(newExtraLeftToday(), newExtraPool().length);
    const lv = levels();
    const name = d.profile.name;
    const nothing = due + freshW + freshX === 0;

    const vm = Math.round(mastery(lv.vocab) * 100);
    /* kolumny: pasy A1–C1, wypełnione do poziomu + postęp w bieżącym pasie (słownictwo: część słów poziomu; reszta: postęp do awansu) */
    const promoPct = sk => {
      if (sk === 'grammar' && D().gramPath) return ptGramInfo().p;
      if (lv[sk] >= L.length - 1) return 100;
      if (promoteReady(sk)) return 100;
      const s = promoteStatus(sk), PD = PROMO_GAP;
      const parts = [Math.min(1, s.n / PROMO_N), s.acc == null ? 0 : Math.min(1, s.acc / PROMO_ACC), Math.min(1, s.days / PROMO_DAYS), Math.min(1, (PD - s.wait) / PD)];
      return Math.round(Math.min.apply(null, parts) * 100); // najsłabszy warunek decyduje (uczciwiej niż średnia)
    };
    const promoTip = sk => { if (sk === 'grammar' && D().gramPath) { const gi = ptGramInfo(), a = accuracy('grammar'); return 'Gramatyka liczona ze Ścieżki zdań: ' + gi.lv + ' · etap ' + gi.k + ' z ' + gi.of + '. Postęp: ukończone etapy poziomu ' + gi.lv + '.' + (a != null ? '\nZaliczone pierwsze odpowiedzi dnia: ' + a + '%' : ''); } const s = promoteStatus(sk), a = accuracy(sk); return 'Do awansu: odpowiedzi ' + Math.min(s.n, PROMO_N) + '/' + PROMO_N + ' · trafność ' + (s.acc == null ? '—' : Math.round(s.acc * 100) + '%') + ' (min. ' + Math.round(PROMO_ACC * 100) + '%) · dni nauki ' + Math.min(s.days, PROMO_DAYS) + '/' + PROMO_DAYS + (s.wait ? ' · jeszcze ' + s.wait + ' dni od ostatniej zmiany' : '') + (a != null ? '\nTrafność ostatnio: ' + a + '%' : ''); };
    const top = lv => lv >= L.length - 1;
    const skTile = (sk, nm, c, dim) => {
      const p = dim ? 0 : promoPct(sk);
      return { sk, name: nm, lv: lv[sk], p, c, dim, small: dim ? 'wyłączone' : top(lv[sk]) ? 'najwyższy poziom' : 'do ' + L[lv[sk] + 1] + ': ' + p + '%', tip: dim ? '' : promoTip(sk), per: L.map((x, i) => skLvPct(sk, i)) };
    };
    const skData = [
      { sk: 'vocab', name: 'Słownictwo', lv: lv.vocab, p: vm, c: SK_COLORS.vocab, small: vm + '% słów ' + L[lv.vocab], tip: 'Znasz ' + vm + '% słów poziomu ' + L[lv.vocab] + ' z bazy programu.',
        per: (function () { const rows = vocabMap().rows; return rows.map(r => r.total ? Math.round((r.mast + r.known) / r.total * 100) : 0); })() },
      skTile('grammar', 'Gramatyka', SK_COLORS.grammar, !D().gramPath && !typeEnabled('order') && !typeEnabled('error')),
      skTile('listening', 'Słuchanie', SK_COLORS.listening, !typeEnabled('dictation')),
      skTile('speaking', 'Mówienie', SK_COLORS.speaking, !typeEnabled('speak'))
    ];
    const tiles = skData.map(s => {
      let bands = '';
      for (let i = L.length - 1; i >= 0; i--) {
        const h = s.dim ? 0 : s.per[i] || 0; // każdy poziom osobno: etykieta · cienki pasek · procent (upd229)
        bands += '<div class="sk-r' + (i === s.lv ? ' cur' : '') + '"><b>' + L[i] + '</b><span class="sk-trk"><i style="width:' + h + '%;background:' + s.c + '"></i></span><span>' + (h ? h + '%' : '') + '</span></div>';
      }
      const tip = s.tip + (s.sk === 'vocab' ? '\nPasy: część słów każdego poziomu, które znasz.' : '\nPasy: na każdym poziomie pełny = ' + LV_N + ' odpowiedzi z trafnością min. ' + Math.round(PROMO_ACC * 100) + '%.');
      return '<div class="skill inset v2' + (s.dim ? ' dim' : '') + '" title="' + esc(tip) + '"><div class="hd"><div class="name">' + s.name + '</div><b>' + L[s.lv] + '</b><small>' + s.small + '</small></div><div class="sk-rows">' + bands + '</div></div>';
    }).join('');

    const SI = streakInfo();
    { const dd = D(); if (dd.shLast != null && SI.shields > dd.shLast) { try { Sound.play('shield'); } catch (e) { } try { toast('Zdobyta tarcza ochrony serii — masz ' + SI.shields + '.'); } catch (e) { } } if (dd.shLast !== SI.shields) { dd.shLast = SI.shields; Store.save(); } } // upd458
    const y = now.getFullYear(), m = now.getMonth();
    const first = new Date(y, m, 1), daysIn = new Date(y, m + 1, 0).getDate();
    const offset = (first.getDay() + 6) % 7;
    let cal = '';
    for (let i = 0; i < offset; i++) cal += '<div class="cal-day"></div>';
    for (let dd = 1; dd <= daysIn; dd++) {
      const k = U.dayKey(new Date(y, m, dd));
      const cls = (isStudyDay(d.days[k]) ? ' done' : '') + (SI.prot[k] ? ' prot' : '') + (dd === now.getDate() ? ' is-today' : '');
      cal += SI.prot[k] && dd !== now.getDate() ? '<div class="cal-day prot" title="dzień chroniony — ochrona uratowała serię"><svg viewBox="0 0 24 24" width="32" height="32" fill="#E8A33D" stroke="none"><path d="M12 2.5l7.5 3.2v5.3c0 4.8-3.2 8.6-7.5 10.6-4.3-2-7.5-5.8-7.5-10.6V5.7z"/></svg><span>' + dd + '</span></div>' : '<div class="cal-day' + cls + '">' + dd + '</div>';
    }
    const str = streak();
    const hasSync = !!st.syncFolder;
    const needBackup = !hasSync && Object.keys(d.cards).length >= 20 && Date.now() - (d.lastBackup || 0) > 7 * U.DAY;

    /* nowy design „Siatka 4×8” — podgląd ?ui=new; błąd → klasyczny widok (plan bezpieczeństwa, PROJEKT.md) */
    let hn = null;
    if (uiNew()) {
      HN = true;
      try { hn = HomeNew.html(homeNewCtx({ due, freshW, freshX, skData, SI, now, t, st })); }
      catch (er) { hn = null; uiNewFail(er); }
    }
    HN = !!hn; document.documentElement.dataset.ui = hn ? 'new' : '';
    app.innerHTML = hn ||
      '<div class="wrap">' +
      '<header class="top">' + wodHtml() +
      '<div class="row top-r" style="gap:18px"><div class="st-grid" aria-label="Stan usług">' +
      '<span id="syncChipBox">' + syncChipHtml() + '</span>' +
      '<span id="aiChipBox">' + aiChipHtml() + '</span>' +
      '<span id="gChipBox">' + gChipHtml() + '</span>' +
      '<span id="pronChipBox">' + pronChipHtml() + '</span></div>' +
      '<div class="top-btns"><button class="btn round" id="settings" aria-label="Ustawienia (O)" title="Ustawienia (O)">' + IC.gear + '</button>' +
      '<button class="btn round st-stats" data-nav="stats" aria-label="Statystyki (T)" data-tip="Statystyki · T">' + IC.chart + '</button></div></div></header>' +

      '<section class="today2 t3">' +
      weekHtml() + allTimeHtml() +
      '<div class="t2-plan"><h4>Plan na dziś</h4><div><span>Powtórki</span><b>' + due + '</b></div><div><span>Nowe słowa</span><b>' + freshW + '</b></div><div><span>Nowe ćwiczenia</span><b>' + freshX + '</b></div></div>' +
      '<div class="t2-right"><div class="t2-act">' +
      guideHomeBtn(pct, st.goalMin, t.sec) +
      '<div class="t2-main">' + guideBtnHtml() +
      '<button class="btn raised t2-quick" id="quick" title="Krótka sesja na szybko"><span><b>Szybka sesja</b><small>' + st.blockMin + ' min</small></span>' + K('S') + '</button>' +
      '</div></div></div>' +
      '</section>' +
      '<nav class="nav-tiles nt4" aria-label="Więcej">' + // upd342: 4×2 — u góry materiał, na dole mówienie/słuchanie/gra
      navTile('texts', IC.doc, 'Moje teksty', 'czytaj i tłumacz z AI', 'K') +
      navTile('words', IC.book, 'Moje słówka', 'dodaj własne słowa', 'M') +
      navTile('tenses', IC.clock, 'Czasy', 'oś czasu i ćwiczenia w zdaniach', 'C') +
      navTile('mistakes', IC.list, 'Moje błędy' + (function () { const S0 = stubs(), n = Object.keys(S0).filter(q => S0[q].state === 'active').length; return n ? '<em class="nt-n">' + n + ' do nauki</em>' : ''; })(), 'Twoje błędy jako lekcje do nauki', 'D') +
      navTile('talk', IC.chat, 'Rozmowa', 'scenki z AI — mów i dogadaj się', 'R') +
      navTile('pron', IC.mic, 'Wymowa', 'test i ocena wymowy', 'U') +
      navTile('listen', IC.headphones, 'Audycja', 'minuta słuchania i 4 pytania', 'A') +
      navTile('play', IC.gamepad, 'Graj', 'wybierz grę, bez limitu', 'G') +
      '</nav>' +

      '<section class="lower"><div class="skills">' + tiles + '</div>' +
      '<div class="cal cal-flat">' + (function () {
        const rec = SI.cur > 0 && SI.cur >= SI.best, SHI = f => '<svg viewBox="0 0 24 24" width="' + (f ? 21 : 19) + '" height="' + (f ? 21 : 19) + '" fill="' + (f ? '#E8A33D' : 'none') + '" stroke="' + (f ? 'none' : '#B5AFA7') + '" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/></svg>';
        return '<div class="row between cal-hd"><b style="font-family:var(--head);font-size:20px">' + MONTHS[m] + '</b>' +
          '<div class="srC" title="Seria: ' + SI.cur + ' · rekord: ' + SI.best + ' · ' + SI.shields + ' ' + (SI.shields === 1 ? 'dzień' : 'dni') + ' ochrony. Co 10 dni nauki bez przerwy +1 dzień ochrony, co miesiąc +1 dodatkowo (max ' + SHIELD_MAX + '). Dzień bez nauki zużywa ochronę i seria trwa dalej.">' +
          '<div class="srCn"><b' + (SI.cur > 99 ? ' class="d3"' : '') + '>' + SI.cur + (rec ? '<i title="rekord — Twoja najdłuższa seria">★</i>' : '') + '</b><span>dni<br>serii</span></div>' +
          '<div class="srCs">' + Array.from({ length: SHIELD_MAX }, (_, i) => SHI(i < SI.shields)).join('') + '</div></div></div>';
      })() +
      '<div class="cal-dow"><div>Pn</div><div>Wt</div><div>Śr</div><div>Cz</div><div>Pt</div><div>So</div><div>Nd</div></div>' +
      '<div class="cal-grid">' + cal + '</div></div></section>' +

      '<div class="notes-row">' +
      monthTestNoteHtml() +
      bossNoteHtml() +
      '</div><footer class="app-ver">v. ' + APP_VER + '</footer></div>';

    $('#settings').onclick = () => go('settings');
    if (hn) { try { homeNewBind(); } catch (er) { uiNewFail(er); } }
    setTimeout(fixTextSentences, 1500);
    const bindAi = () => { };
    bindAi();
    window.onAiHealth = () => { const bx = document.getElementById('aiChipBox'); if (bx) { bx.innerHTML = aiChipHtml(); bindAi(); } };
    bindSyncChip();
    if ($('#toSync')) $('#toSync').onclick = () => go('settings', 'sync');
    if ($('#cont')) $('#cont').onclick = () => { if ($('#cont').dataset.race) startRacePlay(); else { const T = contText(); if (T) startTrx(T.id); } };
    if ($('#quick')) $('#quick').onclick = () => startSession(true);
    if ($('#guide')) $('#guide').onclick = () => (GUIDE && GUIDE.i < GUIDE.steps.length ? go('guide') : startGuide());
    if ($('#guide')) $('#guide').blur();
    $$('[data-nav]').forEach(b => b.onclick = () => b.dataset.nav === 'pron' ? openPronHub() : go(b.dataset.nav));
    if ($('#bossGo')) $('#bossGo').onclick = startBoss;
    if ($('#mTest')) $('#mTest').onclick = () => startTest(true);
    $$('[data-stale]').forEach(b => b.onclick = () => goStale(b.dataset.stale));
    if ($('#wodGo')) $('#wodGo').onclick = wodPractice;
    if ($('#wodKnown')) $('#wodKnown').onclick = wodKnown;
    if ($('#wodHook')) $('#wodHook').onclick = e => { e.stopPropagation(); const w = wodWord(); if (w) hookToggle($('#wodHook'), w.id); };
    if ($('#wodSay')) $('#wodSay').onclick = () => { const w = wodWord(); if (w) Speech.speak(fullSentence({ w }), D().settings.rate || 0.95); };
    if ($('#vmHome')) $('#vmHome').onclick = () => go('stats');
    keyHandler = e => {
      if (e.repeat) return;
      if (plainKey(e, 'KeyN') && $('[data-stale]')) { e.preventDefault(); $('[data-stale]').click(); return; }
      if (plainKey(e, 'KeyW') && $('#wodGo')) { e.preventDefault(); wodPractice(); return; }
      if (e.key === 'Enter' && document.activeElement === document.body) { const b = $('#guide'); if (b) { e.preventDefault(); b.click(); } return; }
      if (plainKey(e, 'KeyF') && $('#cont')) { e.preventDefault(); $('#cont').click(); return; }
      if (plainKey(e, 'KeyS') && $('#quick')) { e.preventDefault(); $('#quick').click(); return; }
      if (plainKey(e, 'KeyL')) { e.preventDefault(); if ($('#guide')) $('#guide').click(); return; }
      if (plainKey(e, 'KeyO')) { e.preventDefault(); go('settings'); return; }
      const nav = { KeyG: 'play', KeyT: 'stats', KeyD: 'mistakes', KeyM: 'words', KeyK: 'texts', KeyA: 'listen', KeyC: 'tenses', KeyZ: 'path', KeyR: 'talk' };
      if (plainKey(e, 'KeyP') && $('#mTest')) { e.preventDefault(); startTest(true); return; }
      if (plainKey(e, 'KeyU')) { e.preventDefault(); openPronHub(); return; }
      for (const k in nav) if (plainKey(e, k)) { e.preventDefault(); go(nav[k]); return; }
      if (plainKey(e, 'KeyB') && $('#bossGo')) { e.preventDefault(); startBoss(); }
    };
    maybeTopUp(false);
  }

  /* ---------- Słowo dnia: słowo, które sprawia trudność (otwarte błędy, trudne), stałe przez cały dzień ---------- */
  const baseWordId = id => { const it = itemFor(id); if (!it || !it.w || it.fromText) return null; const wid = id.indexOf(':') >= 0 ? id.slice(id.indexOf(':') + 1) : id; return WORDS.byId[wid] ? wid : null; };
  /* ================= NOWY DESIGN „Siatka 4×8” (podgląd ?ui=new) ================= */
  /* wygląd: ?ui=new / ?ui=old w adresie wygrywa; inaczej ustawienie „Wygląd” (st.ui), domyślnie nowy (upd416) */
  /* upd416: nowy wygląd domyślny — jednorazowo przełącza na „nowy”; potem decyduje ustawienie (powrót: Ustawienia → Wygląd: klasyczny) */
  const uiNew = () => {
    if (/[?&]ui=new\b/.test(location.search)) return true;
    if (/[?&]ui=old\b/.test(location.search)) return false;
    const s = D().settings; if (!s.uiDef) { s.ui = 'new'; s.uiDef = 1; Store.save(); }
    return s.ui !== 'classic';
  };
  let HN = false, EXN_OFF = false, ST_BOARD = true, ST_ARCH = false, ST_ARCH_PG = 0;
  function uiNewFail(er) {
    HN = false; console.error('Nowy wygląd:', er);
    try { localStorage.setItem('angielski-ui-err', JSON.stringify({ at: Date.now(), ver: APP_VER, msg: String(er && er.stack || er).slice(0, 2000) })); } catch (e) { }
    setTimeout(() => toast('Nowy wygląd chwilowo wyłączony — pokazuję klasyczny.', 6000), 400);
  }
  /* dane dla js/home2.js — te same liczby co klasyczna strona główna */
  function homeNewCtx(x) {
    const d = D(), st = x.st, sec = x.t.sec || 0;
    const p = wodPick(), w = p && WORDS.byId[p.id];
    let wod = null;
    if (w) { const ab = splitSentence(w.s); wod = { word: w.answers[0], pl: w.pl, a: ab[0], b: ab[1], hook: !!((hookGet(w.id) && hookGet(w.id).t) || AI.enabled()),
      why: p.src === 'hard' ? 'trudne' : p.src === 'weak' ? 'do utrwalenia' : '', whyTip: p.src === 'hard' ? 'Słowo dnia — sprawia Ci trudność' : p.src === 'weak' ? 'Słowo dnia — warto utrwalić' : '' }; }
    const end = U.addDays(U.startOfDay(), 1), mid = U.addDays(end, -7);
    let known = 0; bkWords().forEach(z => { if (bkStat(z.id) !== 'learn') known++; });
    let tsec = 0; Object.values(d.days).forEach(z => { tsec += (z && z.sec) || 0; });
    const ok = d.okAt || {}, cl = {};
    (d.mistakes || []).forEach(m => { const a = ok[m.id]; if (a && a > m.at && U.dayKey(a) !== U.dayKey(m.at)) cl[m.id] = 1; });
    const S0 = stubs(), nMist = Object.keys(S0).filter(q => S0[q].state === 'active').length;
    const NT = { texts: ['Moje teksty', 'czytaj i tłumacz z AI'], words: ['Moje słówka', 'dodaj własne słowa'], tenses: ['Czasy', 'oś czasu i ćwiczenia w zdaniach'], path: ['Ścieżka zdań', 'gramatyka krok po kroku: tłumacz zdania, etap po etapie'], mistakes: ['Moje błędy', 'Twoje błędy jako lekcje do nauki'],
      talk: ['Rozmowa', 'scenki z AI — mów i dogadaj się'], pron: ['Wymowa', 'test i ocena wymowy'], listen: ['Audycja', 'minuta słuchania i 4 pytania'], play: ['Graj', 'wybierz grę, bez limitu'] };
    const nav = {};
    const NI2 = Object.assign({}, NAV_IDLE, { pron: ['pron', 'pronlab'], mistakes: 'mistakes' });
    Object.keys(NT).forEach(k => { const ik = NI2[k], n = ik ? idleDays(ik) : null; nav[k] = { title: NT[k][0], tip: NT[k][1] + (ik ? ' · ' + idleTxt(n) : ''), idle: n, count: k === 'mistakes' ? nMist : k === 'path' ? ptTodayCount() : 0 }; });
    const y = x.now.getFullYear(), mo = x.now.getMonth(), days = [];
    for (let dd = 1, n = new Date(y, mo + 1, 0).getDate(); dd <= n; dd++) { const k = U.dayKey(new Date(y, mo, dd)); days.push({ d: dd, done: isStudyDay(d.days[k]), prot: !!x.SI.prot[k], today: dd === x.now.getDate() }); }
    const bw = (d.boss || {})[weekKey()], pool = bw && bw.won ? [] : bossPool();
    const g = GUIDE, gn = g ? g.steps.length : 0;
    return {
      ver: APP_VER, L, wod, blockMin: st.blockMin,
      plan: { due: x.due, newW: x.freshW, newX: x.freshX },
      week: { a: weekStats(mid, end), b: weekStats(U.addDays(end, -14), mid) },
      all: { known, sec: tsec, closed: Object.keys(cl).length },
      chips: { sync: syncChipHtml(), ai: aiChipHtml(), g: gChipHtml(), pron: pronChipHtml() },
      goal: { sec, min: st.goalMin, daySec: DAY_MIN_SEC, clock: kClock(), day: kDay(),
        tip: 'Dziś ' + fmtHM(Math.floor(sec / 60)) + ' z ' + fmtHM(st.goalMin) + ' · ' + (sec >= DAY_MIN_SEC ? 'dzień zaliczony ✓' : 'do zaliczenia dnia: ' + Math.ceil((DAY_MIN_SEC - sec) / 60) + ' min') },
      guideTip: g && g.i < gn ? 'Wróć do planu — krok ' + (g.i + 1) + ' z ' + gn : g ? 'Plan zrobiony — kliknij, a program ułoży kolejne kroki' : 'Program układa plan i prowadzi Cię krok po kroku',
      nav,
      skills: x.skData.map(s => ({ name: s.name, lv: s.lv, per: s.per, small: s.small, dim: !!s.dim, tip: s.tip })),
      cal: { month: MONTHS[mo], offset: (new Date(y, mo, 1).getDay() + 6) % 7, days },
      streak: { cur: x.SI.cur, best: x.SI.best, rec: x.SI.cur > 0 && x.SI.cur >= x.SI.best, shields: x.SI.shields, max: SHIELD_MAX,
        tip: 'Seria: ' + x.SI.cur + ' · rekord: ' + x.SI.best + ' · ' + x.SI.shields + ' ' + (x.SI.shields === 1 ? 'dzień' : 'dni') + ' ochrony. Co 10 dni nauki bez przerwy +1 dzień ochrony, co miesiąc +1 dodatkowo (max ' + SHIELD_MAX + '). Dzień bez nauki zużywa ochronę i seria trwa dalej.' },
      boss: { test: monthTestDue(), state: bw && bw.won ? 'won' : pool.length < 6 ? 'locked' : 'ready', n: pool.length, clean: !!(bw && bw.clean), last: bw && !bw.won && bw.max ? bw.hits + '/' + bw.max : '' }
    };
  }
  /* nowy design — dział Minuty (upd376): wykresy wg makiety, liczby z tych samych obliczeń co klasyczne (statsData, minSideHtml, lastPeriodsHtml, forecastBars) */
  function stMinNew(sd, mode) {
    const G = '#164A39', GR = '#D3D3C7', YE = '#E3B53A', CE = '#B5523B';
    const W = 1000, H = 330, X0 = 46, X1 = W - 10, Y0 = 46, Y1 = H - 40;
    const vals = sd.curBars.concat(sd.prevBars, sd.avgBars || []).filter(v => v != null);
    const maxV = Math.max(sd.goal * 1.25, Math.max.apply(null, vals.concat([1])));
    const step = maxV <= 30 ? 10 : maxV <= 75 ? 15 : maxV <= 150 ? 30 : maxV <= 300 ? 60 : 120;
    const top = Math.ceil(maxV / step) * step, y = v => Y1 - v / top * (Y1 - Y0);
    let o = '';
    for (let v = 0; v <= top; v += step) o += '<line x1="' + X0 + '" x2="' + X1 + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="' + G + '" stroke-opacity="' + (v ? .08 : .45) + '" stroke-width="' + (v ? 1 : 1.5) + '"/><text x="' + (X0 - 10) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="13" fill="' + G + '" fill-opacity=".7">' + v + '</text>';
    o += '<line x1="' + X0 + '" x2="' + X0 + '" y1="' + Y0 + '" y2="' + Y1 + '" stroke="' + G + '" stroke-opacity=".45" stroke-width="1.5"/>';
    const n = sd.labels.length, cw = (X1 - X0) / n, ser = sd.avgBars ? 3 : 2, bw = Math.min(32, cw / (ser + 1.6)), gap = 5;
    const wk = mode === 'week';
    sd.labels.forEach((lab, i) => {
      const cx = X0 + cw * i + cw / 2, x0 = cx - (ser * bw + (ser - 1) * gap) / 2;
      const bars = [[sd.prevBars[i] || 0, GR], [sd.curBars[i], G]].concat(sd.avgBars ? [[sd.avgBars[i], YE]] : []);
      bars.forEach((b, k) => { if (b[0] == null) return; const v = b[0], h = Math.max(v > 0 ? 3 : 0, Y1 - y(v)), x = x0 + k * (bw + gap);
        if (h) o += '<rect x="' + x.toFixed(1) + '" y="' + (Y1 - h).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="4" fill="' + b[1] + '"/>';
        if (k === 1 && v >= 0.5) o += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (Y1 - h - 7).toFixed(1) + '" text-anchor="middle" font-family="HnLit" font-weight="800" font-size="16" fill="' + G + '">' + Math.round(v) + '</text>'; });
      const we = wk && i >= 5;
      o += '<text x="' + cx.toFixed(1) + '" y="' + (Y1 + 24) + '" text-anchor="middle" font-size="14" font-weight="' + (we ? 800 : 500) + '" fill="' + G + '"' + (sd.curBars[i] == null ? ' fill-opacity=".5"' : '') + '>' + lab.toLowerCase() + '</text>';
    });
    o += '<line x1="' + X0 + '" x2="' + X1 + '" y1="' + y(sd.goal) + '" y2="' + y(sd.goal) + '" stroke="' + CE + '" stroke-width="1.5" stroke-dasharray="5 4"/>';
    const lg = (c, t, dash) => '<span class="hx-lg"><i' + (dash ? ' class="d"' : '') + ' style="' + (dash ? 'border-color:' + c : 'background:' + c) + '"></i>' + t + '</span>';
    const title = mode === 'all' ? 'Miesiąc po miesiącu · minuty' : mode === 'week' ? 'Dzień po dniu · minuty' : 'Tydzień po tygodniu · minuty';
    const chart = '<div class="hx-chh"><div class="hx-lbl">' + title + '</div><div class="hx-lgs">' + lg(G, mode === 'all' ? 'miesiąc' : sd.curName.toLowerCase()) + (mode === 'all' ? '' : lg(GR, sd.prevName.toLowerCase())) + (sd.avgBars ? lg(YE, 'średnio w ten dzień tygodnia') : '') + lg(CE, 'cel ' + sd.goal + ' min', 1) + '</div></div>' +
      '<svg class="hx-ch" viewBox="0 0 ' + W + ' ' + H + '" font-family="HnMon, sans-serif">' + o + '</svg>';
    /* boczne liczby — te same co minSideHtml */
    const pairs = []; minSideHtml(sd).replace(/<span>(.*?)<\/span><b>(.*?)<\/b>/g, (m, a, b) => { pairs.push([a, b]); return m; });
    const side = '<div class="hx-nrs">' + pairs.map(p => { let v = p[1], l = p[0].charAt(0).toLowerCase() + p[0].slice(1); const k = v.indexOf(' · '); if (k > 0) { l += ' · ' + v.slice(k + 3); v = v.slice(0, k); } return '<div class="hx-nr"><b>' + v + '</b><span>' + l + '</span></div>'; }).join('') + '</div>';
    /* małe wykresy: obrys, liczby nad słupkami, bieżący żółty */
    const mini = (arr, hl) => { const mx = Math.max.apply(null, arr.map(a => a.v).concat([1])), w = 300, h = 92, bw2 = Math.min(34, w / arr.length - 18), cw2 = w / arr.length;
      let t = '<line x1="0" x2="' + w + '" y1="' + (h - 18) + '" y2="' + (h - 18) + '" stroke="' + G + '" stroke-opacity=".45" stroke-width="1.5"/>';
      arr.forEach((a, i) => { const bh = Math.max(a.v > 0 ? 3 : 0, a.v / mx * (h - 44)), x = cw2 * i + cw2 / 2 - bw2 / 2;
        if (bh) t += '<rect x="' + x.toFixed(1) + '" y="' + (h - 18 - bh).toFixed(1) + '" width="' + bw2.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="3" fill="' + (a.hl ? '#F9D56E' : '#F7F3E3') + '" stroke="' + G + '" stroke-width="1.3"/>';
        t += '<text x="' + (x + bw2 / 2).toFixed(1) + '" y="' + (h - 24 - bh).toFixed(1) + '" text-anchor="middle" font-family="HnLit" font-weight="800" font-size="14" fill="' + G + '">' + a.v + '</text>' +
          '<text x="' + (x + bw2 / 2).toFixed(1) + '" y="' + (h - 3) + '" text-anchor="middle" font-size="11" font-weight="' + (a.we ? 800 : 500) + '" fill="' + G + '" fill-opacity=".8">' + a.l + '</text>'; });
      return '<svg class="hx-mini" viewBox="0 0 ' + w + ' ' + h + '" font-family="HnMon, sans-serif">' + t + '</svg>'; };
    const today = U.startOfDay(), lp = [];
    if (mode === 'week') { const m0 = mondayOf(today); for (let i = 3; i >= 0; i--) { const st = U.addDays(m0, -7 * i); lp.push({ l: new Date(st).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' }), v: Math.round(aggDays(st, 7).sec / 60), hl: !i }); } }
    else { const d = new Date(today); for (let i = 3; i >= 0; i--) { const a = new Date(d.getFullYear(), d.getMonth() - i, 1), b = new Date(d.getFullYear(), d.getMonth() - i + 1, 1); lp.push({ l: MONTHS[a.getMonth()].slice(0, 3).toLowerCase(), v: Math.round(aggDays(a.getTime(), Math.round((b - a) / U.DAY)).sec / 60), hl: !i }); } }
    const last4 = '<div class="hx-lbl">' + (mode === 'week' ? 'Ostatnie 4 tygodnie' : 'Ostatnie 4 miesiące') + '</div>' + mini(lp);
    const c = D().cards, fc = [0, 0, 0, 0, 0, 0, 0];
    Object.keys(c).forEach(id => { const x = c[id]; if (x.state !== 'review') return; const it = itemFor(id); if (!it || !typeEnabled(it.type)) return; const dd = Math.max(0, daysBetween(today, x.due)); if (dd < 7) fc[dd]++; });
    const fcA = fc.map((v, i) => { const wd = new Date(U.addDays(today, i)).getDay(); return { v, l: i === 0 ? 'dziś' : i === 1 ? 'jutro' : ['nd', 'pn', 'wt', 'śr', 'cz', 'pt', 'so'][wd], hl: i === 0, we: i > 1 && (wd === 0 || wd === 6) }; });
    const forecast = '<div class="hx-lbl">Powtórki w najbliższych dniach</div>' + (fc.some(Boolean) ? mini(fcA) : '<div class="hx-empty">brak powtórek w najbliższym tygodniu</div>');
    return { chart, side, last4, forecast };
  }
  /* nowy design — wspólny układ modułów (upd381), podgląd ?ui=new; błąd → klasyczny widok */
  function nmod(o, retry) {
    HN = false; document.documentElement.dataset.ui = '';
    if (!uiNew() || EXN_OFF || !window.ExNew || !ExNew.module) return;
    try {
      HN = true;
      ExNew[o.fn || 'module'](Object.assign({ ver: APP_VER, chips: { sync: syncChipHtml(), ai: aiChipHtml(), g: gChipHtml(), pron: pronChipHtml() }, nav: k => k === 'ai' ? qaOpen() : go(k) }, o));
      document.documentElement.dataset.ui = 'new';
    } catch (er) { HN = false; EXN_OFF = true; uiNewFail(er); if (retry) retry(); }
  }
  function homeNewBind() {
    const root = document.querySelector('.hn'); if (!root) return;
    const ai = $('#hnAi'); if (ai) ai.onclick = () => qaOpen();
    const q = $('#quick'); if (q) q.addEventListener('click', e => e.stopPropagation());
    const gd = $('#guide'); if (gd) gd.addEventListener('keydown', e => { if (e.key === ' ') { e.preventDefault(); gd.click(); } });
    /* upd439: kliknięcie „Start” — kółko powiększa się i zostaje (za chwilę inny ekran), przejście po 180 ms */
    if (gd) gd.addEventListener('click', e => { if (gd.dataset.go) return; e.preventDefault(); e.stopImmediatePropagation(); gd.dataset.go = '1'; gd.classList.add('hn-press');
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; setTimeout(() => { gd.click(); }, reduce ? 0 : 300); }, true);
    const sy = $('#wodSay'); if (sy) sy.addEventListener('click', () => { sy.classList.add('play'); setTimeout(() => sy.classList.remove('play'), 2200); });
    HomeNew.after(root);
    if (window.ExNew && ExNew.orph) ExNew.orph(root); // upd425: krótkie słowa nie na końcu linii
  }

  function wodPick() {
    const today = U.dayKey(), cur = D().wod;
    if (cur && cur.day === today && WORDS.byId[cur.id]) return cur;
    const seen = {}, hard = [], c = D().cards;
    const isKnown = id => c[id] && c[id].state === 'known';
    (D().mistakes || []).slice().reverse().forEach(m => { if (!mistakeOpen(m)) return; const id = baseWordId(m.id); if (id && !seen[id] && !isKnown(id)) { seen[id] = 1; hard.push(id); } });
    Object.keys(c).forEach(id => { if (c[id].hard) { const b = baseWordId(id); if (b && !seen[b] && !isKnown(b)) { seen[b] = 1; hard.push(b); } } });
    let pool = hard.slice(0, 15), src = 'hard';
    if (!pool.length) { pool = Object.keys(c).filter(id => WORDS.byId[id] && c[id].state !== 'known').sort((a, b) => (c[a].s || 0) - (c[b].s || 0)).slice(0, 15); src = 'weak'; }
    if (!pool.length) { pool = WORDS.list.filter(w => w.lvl === levels().vocab && !w.custom && !c[w.id]).slice(0, 50).map(w => w.id); src = 'new'; }
    if (!pool.length) return null;
    let h = 0; for (const ch of today) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const pick = { day: today, id: pool[h % pool.length], src };
    D().wod = pick; Store.save();
    return pick;
  }
  function wodWord() { const p = wodPick(); return p ? WORDS.byId[p.id] : null; }
  function wodHtml() {
    const p = wodPick(), w = p && WORDS.byId[p.id];
    if (!w) return '<div class="wod"></div>';
    const [a, b] = splitSentence(w.s);
    return '<div class="wod"><button class="btn raised wod-say" id="wodSay" aria-label="Odsłuchaj zdanie" title="Odsłuchaj zdanie">' + IC.speaker + '</button>' +
      '<div class="wod-tx"><div class="wod-lbl">Słowo dnia' + (p.src === 'hard' ? ' · sprawia Ci trudność' : p.src === 'weak' ? ' · warto utrwalić' : '') + '</div>' +
      '<div class="wod-s" lang="en"><i>' + esc(a) + '<b>' + esc(w.answers[0]) + '</b>' + esc(b) + '</i></div><i class="wod-hr"></i>' +
      '<div><span class="wod-w" lang="en">' + esc(w.answers[0]) + '</span> <span class="wod-pl">— ' + esc(w.pl) + '</span></div></div>' +
      ((hookGet(w.id) && hookGet(w.id).t) || AI.enabled() ? hookBtnHtml('wodHook') : '') +
      '<div class="wod-btns"><button class="btn raised wod-go" id="wodGo" title="Krótka runda z tym słowem: zdanie, dyktando, mówienie, tłumaczenie">Ćwicz ' + K('W') + '</button>' +
      '<button class="btn raised wod-go" id="wodKnown" title="Znam to słowo — trafi do znanych, a słowo dnia zmieni się na inne">Umiem</button></div></div>';
  }
  /* „Umiem” w Słowie dnia: słowo (z rodziną ćwiczeń) do znanych, nowe słowo dnia; z cofnięciem */
  function wodKnown() {
    const w = wodWord(); if (!w) return;
    const d = D(), ids = [w.id].concat(knownFamily(w.id).filter(x => x !== w.id)), prev = {}, prevWod = d.wod;
    ids.forEach(x => { prev[x] = d.cards[x] ? Object.assign({}, d.cards[x]) : null; const c = Object.assign({ reps: 0, lapses: 0, added: Date.now() }, d.cards[x] || {}, { state: 'known', knownAt: Date.now() }); delete c.hard; d.cards[x] = c; });
    d.wod = null; progress(); Store.save(); go('home');
    toast('„' + w.answers[0] + '” — w znanych. Nowe słowo dnia.', { label: 'Cofnij', fn: () => { ids.forEach(x => { if (prev[x]) d.cards[x] = prev[x]; else delete d.cards[x]; }); d.wod = prevWod; progress(); Store.save(); go('home'); } });
  }
  function wodPractice() {
    const w = wodWord(); if (!w) return;
    const ids = ['', 'dic:', 'say:', 'tr:', 'ord:'].map(pr => pr + w.id).filter(id => { const it = itemFor(id); return it && typeEnabled(it.type); });
    if (!ids.length) return;
    newSession({ custom: 'Słowo dnia: ' + w.answers[0], queue: ids.map(id => ({ id, isNew: false })) });
    go('exercise');
  }
  /* ---------- Twój tydzień vs poprzedni: ostatnie 7 dni i 7 dni wcześniej ---------- */
  function weekStats(from, to) {
    let sec = 0, nw = 0;
    for (let t = from; t < to; t = U.addDays(t, 1)) { const x = D().days[U.dayKey(t)]; if (x) { sec += x.sec || 0; nw += (x.newCount || 0) + (x.newExtra || 0); } }
    const ok = D().okAt || {}, ids = {};
    (D().mistakes || []).forEach(m => { const a = ok[m.id]; if (a && a > m.at && U.dayKey(a) !== U.dayKey(m.at) && a >= from && a < to) ids[m.id] = 1; });
    return { min: Math.round(sec / 60), nw, closed: Object.keys(ids).length };
  }
  function weekHtml() {
    const end = U.addDays(U.startOfDay(), 1), mid = U.addDays(end, -7), start = U.addDays(end, -14);
    const a = weekStats(mid, end), b = weekStats(start, mid);
    const row = (lbl, x, y) => { const d = x - y; return '<div><span>' + lbl + '</span><span class="v"><b>' + x + '</b>' + (d > 0 ? '<em class="up">▲ ' + d + '</em>' : d < 0 ? '<em class="dn">▼ ' + (-d) + '</em>' : '<em class="eq">=</em>') + '</span></div>'; };
    return '<div class="t2-plan t2-week" title="Ostatnie 7 dni w porównaniu z 7 dniami wcześniej"><h4>Twój tydzień vs poprzedni</h4>' +
      row('Minuty', a.min, b.min) + row('Nowe słowa', a.nw, b.nw) + row('Zamknięte błędy', a.closed, b.closed) + '</div>';
  }

  /* Od początku: opanowane/znane słowa, łączny czas, pokonane błędy (upd291) */
  function allTimeHtml() {
    let known = 0; bkWords().forEach(w => { if (bkStat(w.id) !== 'learn') known++; });
    let sec = 0; Object.values(D().days).forEach(x => { sec += (x && x.sec) || 0; });
    const h = Math.floor(sec / 3600), tm = h ? h + '<i class="u">h</i>' : Math.round(sec / 60) + '<i class="u">min</i>';
    const ok = D().okAt || {}, ids = {};
    (D().mistakes || []).forEach(m => { const a = ok[m.id]; if (a && a > m.at && U.dayKey(a) !== U.dayKey(m.at)) ids[m.id] = 1; });
    return '<div class="t2-plan t2-all" title="Od pierwszego dnia nauki"><h4>Od początku</h4>' +
      '<div title="Słowa opanowane i oznaczone „Umiem to”"><span>Umiem słów</span><b>' + known + '</b></div>' +
      '<div title="' + h + ' h ' + Math.round(sec / 60 % 60) + ' min"><span>Czas nauki</span><b>' + tm + '</b></div>' +
      '<div><span>Pokonane błędy</span><b>' + Object.keys(ids).length + '</b></div></div>';
  }

  /* ================= SESJA ================= */
  function startSession(quick, extraNew) {
    const due = dueIds().slice(0, reviewCap());
    let nNew = quick ? 0 : newLeftToday() + (extraNew || 0);
    let nX = quick ? 0 : newExtraLeftToday() + (extraNew ? 3 : 0);
    if (quick && !due.length) { nNew = 2; nX = 1; }
    const fresh = newPool().slice(0, nNew).map(id => ({ id, isNew: true, newKind: 'vocab' }));
    const freshX = newExtraPool().slice(0, nX).map(id => ({ id, isNew: true, newKind: 'extra' }));
    if (!due.length && !fresh.length && !freshX.length && !(quick ? [] : stubQueue()).length && !(quick ? [] : trQueue(1)).length) {
      toast(newPool().length ? 'Na dziś wszystko zrobione!' : 'Przerobiłeś całą bazę słówek — więcej w kolejnych etapach.');
      return;
    }
    // powtórki przemieszane rodzajami, nowe wplecione co 3 elementy
    const groups = {};
    due.forEach(id => { const tp = itemFor(id).type; (groups[tp] = groups[tp] || []).push({ id, isNew: false }); });
    const dueMixed = roundRobin(Object.keys(groups).sort((a, b) => usage(useKey(a)) - usage(useKey(b)) || Math.random() - 0.5).map(k => groups[k]));
    const freshAll = roundRobin([freshX, fresh]);
    const queue = [];
    let r = 0, n = 0;
    while (r < dueMixed.length || n < freshAll.length) {
      for (let k = 0; k < 3 && r < dueMixed.length; k++) queue.push(dueMixed[r++]);
      if (n < freshAll.length) queue.push(freshAll[n++]);
    }
    if (!quick) { const sq = stubQueue(); sq.forEach((q, i) => queue.splice(Math.min(queue.length, 2 + i * 4), 0, q)); }
    if (!quick) { const have = new Set(queue.map(q => q.id)); trQueue(8).filter(q => !have.has(q.id)).forEach((q, i) => queue.splice(Math.min(queue.length, 3 + i * 3), 0, q)); }
    S = newSession({ quick: !!quick, queue });
    const learned = WORDS.list.filter(w => D().cards[w.id] && !isKnownWord(w) && (D().cards[w.id].reps || 0) >= 1 && wordLv(w.id) < 5);
    /* rozgrzewka: wyścig, chyba że był już wczoraj i dziś — wtedy na początek 5 zadań najrzadziej ćwiczonego rodzaju */
    const yd = D().days[U.dayKey(U.addDays(U.startOfDay(), -1))], raceTired = (Store.today().ty || {}).race && yd && yd.ty && yd.ty.race;
    if (!quick && raceTired) {
      const keyOf = q => useKey(itemFor(q.id).type), keys = [...new Set(queue.map(keyOf))].filter(k => k !== 'cloze');
      keys.sort((a, b) => usage(a) - usage(b));
      if (keys.length) {
        const k0 = keys[0], front = queue.filter(q => keyOf(q) === k0).slice(0, 5);
        S.queue = front.concat(queue.filter(q => front.indexOf(q) < 0));
        setTimeout(() => toast('Rozgrzewka na dziś: ' + (USE_NAME[k0] || k0) + ' — najdawniej ćwiczone.'), 400);
      }
    }
    if (!quick && !raceTired && (D().settings.games || {}).race !== false && learned.length >= 8) {
      S.race = { left: raceSec(), sec: raceSec(), list: U.shuffle(learned), idx: 0, hits: 0, misses: [], phase: 'q' };
      go('race');
    } else go('exercise');
  }
  function newSession(extra) {
    S = Object.assign({
      quick: false, queue: [], pos: 0, first: {}, combo: 0, maxCombo: 0, xp: 0, correct: 0, total: 0, newCount: 0, newExtra: 0,
      activeSec: 0, blockStart: 0, blockNo: 1, paused: false, struggled: [], raceHits: null, mistakesN: 0,
      play: null, boss: false, custom: null, bossHit: {}, bossClean: true
    }, extra);
    resetCardState();
    return S;
  }
  function resetCardState() {
    Object.assign(S, {
      phase: 'answer', exFull: false, unsure: false, hint: false, emptyPrompt: false, answer: '', fb: null, cardStart: Date.now(),
      tiles: null, order: [], ins: null, errTok: null, errSel: null, errCursor: 0, autoPlayed: false,
      listening: false, spoken: false, interim: '', recogErr: '', heard: '', ygOpen: false, typeMs: 0, lastKeyAt: 0, pvOpts: null, tnOpts: null, exOpen: false, view: null, viewId: null, chOpts: null, chWait: false, plays: 0, premarked: false, rep: null, spPend: null, spTries: 0
    });
  }
  const cur = () => S && S.queue[S.pos];

  /* ---------- Rozgrzewka: wyścig z czasem ---------- */
  function renderRace() {
    const R = S && S.race; if (!R) return go('exercise');
    const w = R.list[R.idx % R.list.length];
    app.innerHTML =
      '<div class="wrap narrow">' +
      '<header class="ex-head"><button class="btn" id="quit">' + IC.back + (S.play ? ' Zakończ ' : ' Pomiń rozgrzewkę ') + K('Esc') + '</button>' +
      '<div class="ex-title"><b>Wyścig z czasem</b><span>' + (S.play ? 'Graj' : 'Rozgrzewka') + ' · wpisuj po angielsku jak najszybciej</span></div>' +
      '<div class="combo raised">Trafienia: ' + R.hits + '</div></header>' +
      '<main class="ex-card raised">' +
      '<div class="lcd inset deep" style="min-width:200px;padding:18px 36px"><div class="num" id="rclock" style="font-size:60px">' + U.mmss(R.left) + '</div><div class="lbl">' + (R.sec || 60) + ' s · rekord: ' + raceBestFor(R.sec || 60) + ' · czas stoi, gdy piszesz</div></div>' +
      '<div class="prompt-word race-word">' + esc(plNoLeak(w.pl, w.answers)) + '</div>' + exSentHtml(w, R.phase !== 'show', 'ex-s race-ex') +
      (function () {
        const note = x => x.same ? 'dziś już liczone' : x.d > 0 ? (x.lv === 5 ? 'opanowane!' : '+1') : x.d < 0 ? '−1' : 'bez zmian';
        const ch = R.wsc && R.wsc.id === w.id ? R.wsc : null, pv = R.wsc && !ch && WORDS.byId[R.wsc.id] ? R.wsc : null;
        return '<div class="wscale">' + (ch ? dotsHtml(ch.lv, ch.d) : wordDots(w.id)) + '<span class="small-note">' + (ch ? ch.lv : wordLv(w.id)) + '/5' + (ch ? ' · ' + note(ch) : '') + '</span></div>';
      })() +
      (R.phase === 'show'
        ? (R.res === 'ok' ? '<div class="fb ok" role="status" style="max-width:560px">' + IC.check + '<span><b>Dobrze!</b> ' + esc(w.answers[0]) + '</span></div>'
          : R.res === 'alt' ? '<div class="fb ok" role="status" style="max-width:560px">' + IC.check + '<span><b>Też dobrze!</b> ' + esc(R.ans) + ' — w tym zdaniu wzorcowo: <b>' + esc(w.answers[0]) + '</b></span></div>'
          : R.res === 'typo' ? '<div class="fb uns" role="status" style="max-width:560px">' + IC.check + '<span><b>Prawie — literówka.</b> Ty: <s>' + esc(R.ans) + '</s> → <b>' + esc(w.answers[0]) + '</b></span></div>'
          : '<div class="fb bad" role="status" style="max-width:560px">' + IC.alert + '<span>' + (R.ans ? 'Ty: <s>' + esc(R.ans) + '</s> → ' : '') + 'Poprawnie: <b>' + esc(w.answers[0]) + '</b></span></div>')
        : '') +
      '<div class="answer-box"><label for="ans">Po angielsku</label><input id="ans" class="answer" autocomplete="off" spellcheck="false" autocapitalize="off"' + (R.phase === 'show' ? ' disabled value="' + esc(R.ans || '') + '"' : '') + '></div>' +
      (R.phase === 'show' && R.res !== 'bad' ? '<div class="small-note">&nbsp;</div>'
        : R.phase === 'show'
        ? '<div class="row center"><button class="btn primary" id="rNext">Dalej ' + K('Enter') + '</button></div><div class="small-note">Czas stoi — sprawdź spokojnie, ' + K('Enter') + ' daje następne słowo.</div>'
        : '<div class="row center"><button class="btn small" id="rKnown">Umiem to — nie pokazuj więcej ' + K('Alt+U') + '</button></div>' +
          '<div class="small-note">' + K('Enter') + ' sprawdź · ' + K('Enter') + ' przy pustym polu pomija słowo · literówki są uznawane</div>') +
      '</main></div>';
    $('#quit').onclick = endRace;
    if ($('#rKnown')) $('#rKnown').onclick = raceKnown;
    if ($('#rNext')) { $('#rNext').onclick = raceNext; }
    const inp = $('#ans');
    if (R.phase === 'q') inp.focus();
    keyHandler = e => {
      if (e.repeat) return;
      if (e.key === 'Escape') { e.preventDefault(); endRace(); return; }
      if (altKey(e, 'KeyU') && R.phase === 'q') { e.preventDefault(); raceKnown(); return; }
      if (e.key === 'Enter' && R.phase === 'q') { e.preventDefault(); raceSubmit(inp.value); return; }
      if (e.key === 'Enter' && R.phase === 'show') { e.preventDefault(); raceNext(); }
    };    nmod({ fn: 'race', play: !!S.play }, () => renderRace()); // upd424
    if (R.phase === 'q' && $('#ans')) $('#ans').focus();
  }
  /* „Umiem to” w wyścigu: słowo (cała rodzina ćwiczeń) znane, znika z wyścigu i z nauki */
  function raceKnown() {
    const R = S && S.race; if (!R || R.phase !== 'q' || !R.list.length) return;
    const k = R.idx % R.list.length, w = R.list[k], fam = knownFamily(w.id), prev = {}, now = Date.now();
    fam.forEach(x => { prev[x] = D().cards[x] ? Object.assign({}, D().cards[x]) : null; D().cards[x] = Object.assign({ reps: 0, lapses: 0, added: now }, D().cards[x] || {}, { state: 'known', knownAt: now }); });
    R.list.splice(k, 1);
    R.misses = R.misses.filter(x => x !== w.id);
    if (!R.list.length) R.list = U.shuffle(learnedWords());
    progress(); Store.save(); renderRace();
    toast('„' + w.answers[0] + '” — oznaczone jako znane, nie będzie już wracać.', { label: 'Cofnij', fn: () => {
      Object.keys(prev).forEach(x => { if (prev[x]) D().cards[x] = prev[x]; else delete D().cards[x]; });
      if (S && S.race === R && R.list.indexOf(w) < 0) R.list.splice(R.idx % (R.list.length + 1), 0, w);
      progress(); Store.save(); if (screen === 'race') renderRace();
    } });
  }
  async function raceSubmit(ans) {
    const R = S.race; if (!R || R.phase !== 'q') return;
    const w = R.list[R.idx % R.list.length];
    let mm = ans.trim() ? matchAnswer(w.answers, ans) : 'idk';
    /* synonim (np. proof zamiast evidence) — jak w innych ćwiczeniach: zapamiętany albo sprawdzony przez AI; czas stoi (upd258) */
    if (mm === 'wrong') {
      const a = ans.trim().toLowerCase();
      if (altOkList(w).indexOf(a) >= 0) mm = 'ai-ok';
      else if (AI.enabled()) {
        R.phase = 'checking'; const inp = $('#ans'); if (inp) inp.disabled = true;
        try { const r = await AI.checkAnswer(w, a); if (r.acceptable) { mm = 'ai-ok'; const ao = D().altOk = D().altOk || {}; ao[w.id] = (ao[w.id] || []).concat([a]); } } catch (e) { }
        if (!S || S.race !== R || R.phase !== 'checking') return;
        R.phase = 'q';
      }
    }
    if (mm === 'ai-ok') mm = 'alt';
    const sc = scaleUpdate({ type: 'cloze', w }, mm === 'exact' || mm === 'alt' ? 'ok' : mm === 'typo' ? 'typo' : 'bad', mm !== 'wrong' && mm !== 'idk');
    if (sc) { R.wsc = Object.assign({ id: w.id }, sc); Store.save(); }
    R.ans = ans.trim();
    if (mm !== 'wrong' && mm !== 'idk') { R.hits++; R.res = mm === 'exact' ? 'ok' : mm === 'alt' ? 'alt' : 'typo'; Sound.play('ok'); }
    else { if (!R.misses.includes(w.id)) R.misses.push(w.id); R.res = 'bad'; Sound.play(ans.trim() ? 'bad' : 'idk'); }
    R.phase = 'show'; renderRace();
    /* dobra odpowiedź (także z literówką) — krótki błysk i dalej; zatrzymanie tylko przy błędzie */
    if (R.res !== 'bad') { const idx = R.idx; setTimeout(() => { if (S && S.race === R && screen === 'race' && R.phase === 'show' && R.idx === idx) raceNext(); }, R.res === 'ok' ? 700 : R.res === 'alt' ? 1800 : 1300); }
  }
  /* czas stoi, gdy widać wynik; po błędzie Enter = następne słowo */
  function raceNext() {
    const R = S && S.race; if (!R || R.phase !== 'show') return;
    R.phase = 'q'; R.idx++; R.wsc = null; R.ans = ''; R.res = '';
    if (R.left <= 0) return endRace();
    renderRace();
  }
  function endRace() {
    const R = S && S.race; if (!R || R.ended) return;
    R.ended = true;
    const t = Store.today(), tomorrow = U.addDays(U.startOfDay(), 1);
    R.misses.forEach(id => { const c = D().cards[id]; if (c && c.state === 'review' && c.due > tomorrow) c.due = tomorrow; });
    const xp = R.hits * 5;
    if (R.hits + R.misses.length) bumpUse('race');
    S.xp += xp; D().xp += xp; t.xp += xp;
    const rs = R.sec || 60, record = R.hits > raceBestFor(rs) && R.hits > 0;
    if (record) { if (rs === 60) { D().raceBest = R.hits; D().raceBestAt = Date.now(); } else { D().raceBestBy = D().raceBestBy || {}; D().raceBestBy[rs] = R.hits; } }
    t.race = Math.max(t.race || 0, R.hits);
    S.raceHits = R.hits;
    progress(); Store.save();
    S.paused = true;
    Sound.play('block');
    S.total += R.hits + R.misses.length; S.correct += R.hits;
    const summary = '<p class="muted" style="margin:0;font-size:18px">' + R.hits + ' trafień · +' + xp + ' XP' + (record ? '<br><b class="pink">Nowy rekord!</b>' : '') +
      (R.misses.length ? '<br>Słowa, które nie weszły, wrócą jutro.' : '') + '</p>';
    if (S.play) {
      modal('<h2>Koniec wyścigu</h2>' + summary +
        '<div class="row center"><button class="btn" id="mEnd" data-esc>Zakończ ' + K('Esc') + '</button><button class="btn primary" id="mAgain">Jeszcze raz ' + K('Enter') + '</button></div>',
        (ov, close) => {
          ov.querySelector('#mAgain').onclick = () => { close(); const keep = S; startRacePlay(keep); };
          ov.querySelector('#mEnd').onclick = () => { close(); S.race = null; finishSession(true); };
        });
      return;
    }
    S.total -= R.hits + R.misses.length; S.correct -= R.hits;
    modal('<h2>Rozgrzewka zakończona</h2>' + summary +
      '<button class="btn big primary" id="mGo">Do ćwiczeń ' + K('Enter') + '</button>',
      (ov, close) => {
        ov.querySelector('#mGo').onclick = () => {
          close(); S.race = null; S.paused = false; S.blockStart = S.activeSec; resetCardState(); go('exercise');
        };
      });
  }

  function updateClock() {
    if ((screen !== 'exercise' && screen !== 'yg') || !S) return;
    if (S.play || S.boss) { const el = document.getElementById('timer'); if (el) el.textContent = S.play ? limTimer() : U.mmss(S.activeSec); if (S.lim) { const bar = document.getElementById('blockbar'); if (bar) bar.style.width = limPct() + '%'; } return; }
    const blockSec = D().settings.blockMin * 60, used = S.activeSec - S.blockStart;
    const el = document.getElementById('timer'); if (el) el.textContent = U.mmss(Math.max(0, blockSec - used));
    const bar = document.getElementById('blockbar'); if (bar) bar.style.width = Math.min(100, used / blockSec * 100) + '%';
  }

  /* ---------- Przygotowanie kafelków i tokenów ---------- */
  /* łączenie słów w kafelki tak, by tworzyły sensowne kawałki zdania (nie „up so you”) */
  const TILE_CLAUSE = new Set(['and', 'but', 'or', 'so', 'because', 'where', 'when', 'while', 'if', 'that', 'which', 'who', 'whom', 'whose', 'although', 'though', 'unless', 'until', 'since', 'before', 'after', 'than', 'as', 'what', 'how', 'why']);
  const TILE_FWD = new Set(['the', 'a', 'an', 'to', 'of', 'in', 'on', 'at', 'for', 'with', 'from', 'by', 'about', 'into', 'my', 'your', 'his', 'her', 'its', 'our', 'their', 'this', 'these', 'those', 'some', 'any', 'no', 'every', 'i', 'you', 'we', 'they', 'he', 'she', 'it', 'not', "don't", "doesn't", "didn't", "can't", "won't", "isn't", "aren't", "wasn't", "weren't", 'will', 'would', 'can', 'could', 'should', 'must', 'might', 'may', 'very', 'really', 'too', 'have', 'has', 'had', 'am', 'is', 'are', 'was', 'were', 'be', 'been']);
  const TILE_BACK = new Set(['up', 'down', 'out', 'off', 'away', 'back', 'over', 'on', 'in']);
  function joinCost(a, b) {
    const lw = a[a.length - 1].toLowerCase(), rw = b[0].toLowerCase().replace(/[^a-z']/g, '');
    let c = a.join(' ').length + b.join(' ').length;
    if (/[,;:—–-]$/.test(lw)) c += 100;          // nie łącz przez przecinek
    if (TILE_CLAUSE.has(rw)) c += 60;             // nie doklejaj początku nowej części zdania
    if (TILE_FWD.has(lw.replace(/[^a-z']/g, ''))) c -= 8; // „the show”, „we look”, „to have”
    if (TILE_BACK.has(rw) && b.length === 1) c -= 6; // „look up”
    if (/^[A-Z]/.test(a[a.length - 1]) && /^[A-Z]/.test(b[0]) && a[a.length - 1] !== 'I') c -= 20; // nazwy: „Orbital Notes”
    return c;
  }
  function makeTiles(full, extra) {
    let s = full.trim();
    const m = s.match(/[.!?]+$/), endP = m ? m[0] : '';
    if (endP) s = s.slice(0, -endP.length);
    const toks = s.split(/\s+/);
    const firstClean = toks[0].replace(/[^A-Za-zÀ-ž']/g, '');
    if (!/^I($|')/.test(firstClean) && !PROPER.has(firstClean)) toks[0] = toks[0].charAt(0).toLowerCase() + toks[0].slice(1);
    let chunks = toks.map(t => [t]);
    while (chunks.length > 10 - (extra || 0)) {
      let best = 0, bl = 1e9;
      for (let i = 0; i < chunks.length - 1; i++) { const l = joinCost(chunks[i], chunks[i + 1]); if (l < bl) { bl = l; best = i; } }
      chunks.splice(best, 2, chunks[best].concat(chunks[best + 1]));
    }
    const tiles = chunks.map((c, i) => ({ t: c.join(' '), i }));
    const real = tiles.length;
    if (extra) { const have = new Set(toks.map(x => x.toLowerCase().replace(/[^a-z']/g, ''))), pool = U.shuffle(['a', 'the', 'to', 'at', 'on', 'in', 'is', 'are', 'does', 'did', 'was', 'have', 'has', 'will', 'of', 'for', 'do', 'been', 'an', 'by']).filter(w => !have.has(w)); pool.slice(0, extra).forEach(w => tiles.push({ t: w, i: -1, x: true })); }
    let sh, tries = 0;
    do { sh = U.shuffle(tiles); tries++; } while (tiles.length > 1 && sh.every((x, k) => x.i === k) && tries < 20);
    return { tiles: sh, endP, n: real, correct: tiles.filter(x => !x.x).map(x => x.t), extra: tiles.length - real };
  }
  function orderAnswer() { return S.order.map(k => S.tiles.tiles[k].t).join(' ') + S.tiles.endP; }
  function makeErrTokens(it) {
    const s = it.g.s, i = s.indexOf('_');
    const prefix = s.slice(0, i).trim(), suffix = s.slice(i + 1);
    const pre = prefix ? prefix.split(/\s+/) : [];
    const wrong = it.wrong.split(' ');
    const m = suffix.match(/^(\S*)(.*)$/);
    const attach = m[1], rest = m[2].trim();
    const toks = pre.concat(wrong);
    if (attach) toks[toks.length - 1] += attach;
    const post = rest ? rest.split(/\s+/) : [];
    return { tokens: toks.concat(post), span: [pre.length, pre.length + wrong.length - 1], attach };
  }
  function errSentence(it) { return it.g.s.replace('_', it.wrong); }

  /* ---------- Widok ćwiczenia ---------- */
  function renderExercise() {
    if (!S) return go('home');
    const c = cur();
    if (!c) return finishSession(true);
    const raw = itemFor(c.id);
    if (raw && raw.type === 'speak' && speakMuted()) { S.queue.splice(S.pos, 1); resetCardState(); return renderExercise(); }
    if (!raw || (!typeEnabled(raw.type) && !(S.play && (raw.type !== 'speak' || Pron.on())))) { S.queue.splice(S.pos, 1); resetCardState(); return renderExercise(); }
    const it = curView(c);
    if (!it.pl && (it.type === 'translate' || it.fromPl)) it.pl = (D().plCache || {})[c.id] || null;
    const TP = TYPES[it.type], ph = S.phase, st = D().settings;
    const blockSec = st.blockMin * 60, used = S.activeSec - S.blockStart;
    const dfy = itemDiff(it);
    const tag = (it.sen ? 'ZDANIE Z POLSKIEGO' : TP.tag) + (it.stub ? ' · <span class="ub-tag">' + ((stubs()[it.stub] || {}).mine ? 'TWÓJ PROBLEM' : 'UPARTY BŁĄD') + '</span> · ' + esc(it.stubRight.toUpperCase()) : it.simple ? ' · PROSTSZA WERSJA' : ' · ' + (it.w && it.w.textId ? 'Z TEKSTU' : L[it.lvl])) + (dfy && !it.simple ? ' · ZDANIE ' + diffLabel(dfy) : '') + (it.stepLabel ? ' · ' + it.stepLabel : '') + (c.isNew ? ' · NOWE' : '') + (c.relearn ? ' · JESZCZE RAZ' : '');
    if (it.type === 'order' && !S.tiles) {
      S.tiles = makeTiles(fullSentence(it), it.distr ? 3 : 0);
      if (it.prefill && !S.order.length) { const T3 = S.tiles, kk = Math.max(1, Math.floor(T3.n / 3)); for (let j = 0; j < kk; j++) { const ix = T3.tiles.findIndex((x, q) => x.t === T3.correct[j] && S.order.indexOf(q) < 0); if (ix >= 0) S.order.push(ix); } }
    }
    if (it.type === 'error' && !S.errTok) S.errTok = makeErrTokens(it);
    if (it.type === 'error' && it.premark && !S.premarked && S.phase === 'answer') { S.premarked = true; S.errSel = S.errTok.span[0]; }
    prefetchPL(S.queue.slice(S.pos, S.pos + 12).map(q => q.id));
    ensureDistr(S.queue.slice(S.pos + 1, S.pos + 15).map(q => q.id));
    ensureDefs(S.queue.slice(S.pos + 1, S.pos + 15).map(q => q.id));

    let body = '', controls = '';
    const unsureBtn = '<button class="btn unsure' + (S.unsure ? ' pressed' : '') + '" id="unsure" aria-pressed="' + S.unsure + '"><span class="dot"></span><span>Nie jestem pewien — zgaduję</span>' + K('Alt+N') + '</button>';
    const emptyNote = S.emptyPrompt ? '<div class="hint" role="status">Nic nie wpisano — naciśnij <b>Enter</b> jeszcze raz, żeby zobaczyć odpowiedź.</div>' : '';
    const knownBtn = it.stub ? '' : '<button class="btn" id="known">Umiem to ' + K('Alt+Enter') + '</button>';
    const idkBtn = '<button class="btn" id="idk">Nie wiem ' + K('Alt+W') + '</button>';
    const checkBtn = '<button class="btn primary" id="check" style="padding:0 30px;font-size:19px">Sprawdź ' + K('Enter') + '</button>';
    const fbFull = ph === 'feedback';

    if (it.type === 'choice' && !S.chOpts && !fbFull) {
      const dc = (D().distr || {})[c.id], pr = !dc && ensureDistr([c.id]) || DISTR_BUSY[c.id];
      if (pr && !S.chWait) { S.chWait = true; pr.then(() => { if (S && cur() === c && S.phase === 'answer' && !S.chOpts) renderExercise(); }); }
      if (pr) { app.innerHTML = '<div class="wrap narrow"><main class="ex-card raised"><div class="checking"><span class="spinner"></span>Przygotowuję opcje do wyboru…</div></main></div>'; keyHandler = e => { if (e.key === 'Escape') { e.preventDefault(); finishSession(false); } }; return; }
    }
    if (it.type === 'choice') {
      if (!S.chOpts) S.chOpts = choiceOpts(it);
      const [a, b] = splitSentence(it.w.s), pick = fbFull ? S.fb.ans : null, ans0 = it.w.answers[0];
      body = '<div class="prompt-lbl hx">Wybierz słowo, które pasuje do zdania: <b>' + esc(plNoLeak(it.w.pl, it.w.answers)) + '</b></div>' +
        '<div class="sentence"><span>' + esc(a) + '</span><span class="gap inset deep' + (fbFull ? '' : ' dots') + '">' + (fbFull ? esc(ans0) : '______') + '</span><span>' + esc(b) + '</span></div>' +
        '<div class="options tnopts">' + S.chOpts.map((o, i) => { const cls = !fbFull ? '' : o === ans0 || (o === pick && S.fb.m === 'ai-ok') ? ' ok' : o === pick ? ' bad' : ' dim'; return '<button class="btn' + cls + '" data-copt="' + i + '"' + (fbFull ? ' tabindex="-1"' : '') + '><span class="k">' + (i + 1) + '</span>' + esc(o) + '</button>'; }).join('') + '</div>' +
        (fbFull ? '<button class="btn pill" id="speak">' + IC.speaker + ' Odsłuchaj zdanie ' + K('S') + '</button>' : '');
      controls = unsureBtn + '<div class="row center" style="gap:14px;margin-top:4px">' + knownBtn + idkBtn + '</div><div class="small-note">' + K('1') + '–' + K('4') + ' wybierz' + (S.hint ? ' · użyłeś podpowiedzi — słowo wróci trochę wcześniej' : '') + '</div>';
    }

    else if (it.type === 'pvwrite') {
      const sp = pvSplit(it.w), [a, b] = splitSentence(it.w.s), whole = !S.hint;
      const tyAns = S.fb && S.fb.full ? S.fb.full : sp.verb + ' ' + (S.fb ? S.fb.ans : '');
      body = '<div class="prompt-lbl hx">' + (whole ? 'Wpisz brakujący phrasal verb — znaczenie:' : 'Wpisz brakującą partykułę — znaczenie:') + ' <b>' + esc(plNoLeak(it.w.pl, it.w.answers)) + '</b></div>' +
        (whole
          ? '<div class="sentence"><span>' + esc(a) + '</span><span class="gap inset deep' + (fbFull ? '' : ' dots') + '">' + (fbFull ? esc(it.w.answers[0]) : '_____ _____') + '</span><span>' + esc(b) + '</span></div>'
          : '<div class="sentence"><span>' + esc(a) + '<b>' + esc(sp.verb) + '</b></span><span class="gap inset deep' + (fbFull ? '' : ' dots') + '">' + (fbFull ? esc(sp.part) : '_____') + '</span><span>' + esc(b) + '</span></div>') +
        (fbFull ? (S.fb.ans && S.fb.kind !== 'ok' ? '<div class="hint">Ty: <s>' + esc(tyAns) + '</s></div>' : '') + '<button class="btn pill" id="speak">' + IC.speaker + ' Odsłuchaj zdanie ' + K('S') + '</button>'
          : '<div class="answer-box"><label for="ans">' + (whole ? 'Cały zwrot — czasownik i partykuła' : 'Partykuła (np. up, out, off…)') + '</label><input id="ans" class="answer" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="' + (whole ? 'np. look after' : esc(sp.verb) + ' …') + '" value="' + esc(S.answer) + '"' + (ph !== 'answer' ? ' disabled' : '') + '></div>');
      controls = unsureBtn + emptyNote + (S.hint === 1 ? '<div class="hint">Podpowiedź: czasownik to <b>' + esc(sp.verb) + '</b> — dopisz partykułę.</div>' : '') + '<div class="row center" style="gap:14px;margin-top:4px">' + hintBtn('Podpowiedź') + knownBtn + idkBtn + checkBtn + '</div><div class="small-note">Najpierw z pamięci · podpowiedź: 1. czasownik, 2. cztery partykuły</div>';
    }

    else if (it.type === 'cloze') {
      if (it.noPl && !enDef(it)) { const pr = ensureDefs([c.id]); if (pr && !S.defWait) { S.defWait = true; pr.then(() => { if (S && cur() === c && S.phase === 'answer') { S.defWait = false; renderExercise(); } }); } }
      const [a, b] = splitSentence(it.w.s);
      const words = it.w.answers[0].split(' ').length;
      const hintText = (it.noPl ? 'Znaczenie: ' + esc(it.w.pl) + '. ' : '') + 'Zaczyna się na „' + esc(it.w.answers[0][0]) + '”, ' + (words > 1 ? words + ' słowa.' : 'ma ' + it.w.answers[0].length + ' ' + plLit(it.w.answers[0].length) + '.');
      body =
        (it.noPl && !fbFull && enDef(it) ? '<div><div class="prompt-lbl">Uzupełnij zdanie — podpowiedź po angielsku</div><div class="prompt-def">„' + esc(enDef(it)) + '”</div><div class="prompt-fl">zaczyna się na <b>' + esc(it.w.answers[0][0]) + '…</b></div></div>' :
         it.noPl && !fbFull && DEF_BUSY[it.w.id] ? '<div><div class="prompt-lbl">Uzupełnij zdanie — podpowiedź po angielsku</div><div class="prompt-def"><span class="spinner"></span></div></div>' : '<div class="prompt-lbl hx">Uzupełnij zdanie słowem: <b>' + esc(plNoLeak(it.w.pl, it.w.answers)) + '</b></div>') +
        '<div class="sentence"><span>' + esc(a) + '</span><span class="gap inset deep' + (fbFull ? '' : ' dots') + '">' + (fbFull ? esc(S.fb.fill) : '______') + '</span><span>' + esc(b) + '</span></div>' +
        '<button class="btn pill" id="speak">' + IC.speaker + ' Odsłuchaj zdanie ' + K(fbFull ? 'S' : 'Alt+S') + '</button>' +
        '<div class="answer-box"><label for="ans">Twoja odpowiedź</label>' +
        '<input id="ans" class="answer" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="wpisz brakujące słowo" value="' + esc(S.answer) + '"' + (ph !== 'answer' ? ' disabled' : '') + '></div>';
      controls = unsureBtn + emptyNote + (S.hint ? '<div class="hint">Podpowiedź: ' + hintText + '</div>' : '') +
        '<div class="row center" style="gap:14px;margin-top:4px">' + hintBtn('Podpowiedź') + knownBtn + idkBtn + checkBtn + '</div>' +
        '<div class="small-note">' + K('Shift+Enter') + ' sprawdź jako „nie jestem pewien” · ' + K('Enter') + ' ' + K('Enter') + ' przy pustym polu = nie wiem</div>';
    }

    else if (it.type === 'order') {
      const T2 = S.tiles;
      /* kursor wstawiania: odstępy między słowami są klikalne, kreska pokazuje, gdzie wskoczy następny kafelek */
      const insAt = S.ins == null ? S.order.length : S.ins;
      const gap = i => S.order.length ? '<span class="ins-gap' + (i === insAt ? ' on' : '') + '" data-ins="' + i + '" title="Wstaw tutaj"></span>' : '';
      const built = S.order.length ? gap(0) + S.order.map((k, pos) => '<button class="btn small chip-w" data-un="' + pos + '">' + esc(T2.tiles[k].t) + '</button>' + gap(pos + 1)).join('') : '';
      body =
        '<div><div class="prompt-lbl hx">' + (it.plPrompt ? 'Ułóż z kafelków tłumaczenie zdania' + (T2.extra ? ' · <b>' + T2.extra + ' kafelki są zbędne</b>' : '') : 'Ułóż zdanie w dobrej kolejności') + '</div>' + (it.plPrompt ? '<div class="pl-sent" style="margin-top:6px">' + esc(it.plPrompt) + '</div>' : '') + '<div class="hint" style="margin-top:6px">' + (it.simple ? 'Prostsza wersja zdania' + (it.note ? ' — ' + esc(it.note) : '') : it.topic ? 'Ćwiczenie do tematu: <b>' + esc(it.fromText) + '</b>' : it.fromText ? 'Zdanie z tekstu: <b>' + esc(it.fromText) + '</b>' : 'Słowo z lekcji: <b>' + esc(it.w.answers[0]) + '</b> — ' + esc(it.w.pl)) + '</div></div>' +
        (fbFull
          ? '<div class="sentence">' + esc(fullSentence(it)) + '</div>' +
            (S.fb.kind === 'bad' && S.fb.ans ? '<div class="hint">Twoja wersja: <s>' + esc(S.fb.ans) + '</s></div>' : '')
          : '<div class="built inset deep" id="built" aria-label="Ułożone zdanie">' + (built || '<span class="placeholder">wybierz słowa po kolei — klawisze 1–' + Math.min(9, T2.tiles.length) + (T2.tiles.length === 10 ? ', 0' : '') + '</span>') + (S.order.length ? '<span class="endp">' + esc(T2.endP) + '</span>' : '') + '</div>' +
            '<div class="tiles">' + T2.tiles.map((x, k) => '<button class="btn tile' + (S.order.includes(k) ? ' used' : '') + '" data-tile="' + k + '"' + (S.order.includes(k) ? ' tabindex="-1" aria-hidden="true"' : '') + '><span class="n">' + (k === 9 ? 0 : k + 1) + '</span>' + esc(x.t) + '</button>').join('') + '</div>') +
        '<button class="btn pill" id="speak"' + (fbFull ? '' : ' hidden') + '>' + IC.speaker + ' Odsłuchaj zdanie ' + K('S') + '</button>';
      controls = emptyNote + (S.orderIncomplete ? '<div class="hint" role="status">Ułóż wszystkie kafelki, zanim sprawdzisz.</div>' : '') +
        '<div class="ctl-sep"></div><div class="ctl-row">' +
        '<button class="btn unsure' + (S.unsure ? ' pressed' : '') + '" id="unsure" aria-pressed="' + S.unsure + '"><span class="dot"></span><span>Zgaduję</span>' + K('Alt+N') + '</button><span class="vsep"></span>' +
        '<button class="btn" id="undo"' + (S.order.length ? '' : ' disabled') + '>Cofnij ' + K('⌫') + '</button>' +
        '<button class="btn" id="hint">Podpowiedź ' + K('Alt+P') + '</button>' + knownBtn + idkBtn + '<span class="vsep"></span>' +
        '<button class="btn" id="check">Sprawdź ' + K('Enter') + '</button></div>';
    }

    else if (it.type === 'error') {
      const E = S.errTok, [s0, s1] = E.span;
      if (fbFull) {
        const [a, b] = splitSentence(it.g.s);
        body = '<div class="prompt-lbl">Znajdź i popraw błąd</div>' +
          '<div class="sentence sent-mark">' + esc(a) + '<mark>' + esc(it.g.correct) + '</mark>' + esc(b) + '</div>' +
          '<div class="hint">Było: <s>' + esc(errSentence(it)) + '</s></div>' +
          '<button class="btn pill" id="speak">' + IC.speaker + ' Odsłuchaj poprawne zdanie ' + K('S') + '</button>';
      } else if (S.errSel == null) {
        body = '<div class="prompt-lbl">W tym zdaniu jest jeden błąd. Kliknij miejsce z błędem.</div>' +
          '<div class="etoks">' + E.tokens.map((tk, k) => '<button class="btn etok' + (k === S.errCursor ? ' cursor' : '') + '" data-tok="' + k + '">' + (k < 10 ? '<span class="n">' + (k === 9 ? 0 : k + 1) + '</span>' : '') + esc(tk) + '</button>').join('') + '</div>' +
          '<div class="small-note">' + K('←') + ' ' + K('→') + ' wybierz · ' + K('Enter') + ' zatwierdź · albo klawisz z numerem</div>';
      } else {
        const toks = E.tokens.map((tk, k) => k >= s0 && k <= s1 ? '<mark>' + esc(tk) + '</mark>' : esc(tk)).join(' ');
        body = '<div class="prompt-lbl">Dobrze, błąd jest tutaj. Jak powinno być?</div>' +
          '<div class="sentence sent-mark">' + toks + '</div>' +
          '<div class="answer-box"><label for="ans">Popraw zaznaczony fragment</label>' +
          '<input id="ans" class="answer" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="poprawna forma" value="' + esc(S.answer) + '"' + (ph !== 'answer' ? ' disabled' : '') + '></div>';
      }
      const eHalf = S.hint === 1 && S.errSel == null && E ? '<div class="hint">Podpowiedź: błąd jest w ' + ((E.span[0] + E.span[1]) / 2 < E.tokens.length / 2 ? 'pierwszej' : 'drugiej') + ' połowie zdania.</div>' : '';
      controls = (S.errSel == null ? eHalf : unsureBtn + emptyNote) +
        '<div class="row center" style="gap:14px;margin-top:4px">' + (S.errSel == null ? hintBtn('Podpowiedź') : '') + knownBtn + idkBtn + (S.errSel == null ? '' : checkBtn) + '</div>';
    }

    else if (it.type === 'dictation') {
      if (fbFull) {
        const dfx = wordDiff(fullSentence(it), S.fb.ans || '');
        body = '<div class="prompt-lbl">Posłuchaj i zapisz całe zdanie</div>' +
          '<div class="sentence wd">' + (S.fb.ans ? dfx.A.map((w, k) => dfx.aNear[k] ? '<mark class="near">' + esc(w) + '</mark>' : dfx.aOk[k] ? esc(w) : '<mark>' + esc(w) + '</mark>').join(' ') : esc(fullSentence(it))) + '</div>' +
          (S.fb.ans ? '<div class="hint wd">Ty: ' + dfx.B.map((w, k) => dfx.bNear[k] ? '<u class="near">' + esc(w) + '</u>' : dfx.bOk[k] ? esc(w) : '<s>' + esc(w) + '</s>').join(' ') + '</div>' : '') +
          '<button class="btn pill" id="speak">' + IC.speaker + ' Odsłuchaj jeszcze raz ' + K('S') + '</button>';
      } else {
        body = '<div class="prompt-lbl">Posłuchaj i zapisz całe zdanie</div>' +
          '<div class="row center"><button class="btn play-big primary" id="speak" aria-label="Odtwórz (Alt+S)">' + IC.speakerBig + '</button></div>' +
          (it.fast ? '<div class="small-note">Tryb trudniejszy: lektor szybciej, tylko jedno odsłuchanie.</div>' : '<div class="row center" style="gap:12px"><span class="small-note">' + K('Alt+S') + ' odtwórz</span>' + hintBtn('Wolniej', 'small') + '</div>') +
          (it.hintLetters ? '<div class="dict-hint" aria-label="Podpowiedź: pierwsze litery">' + esc(fullSentence(it).split(' ').map(w => w.replace(/[A-Za-z]+/, m => m[0] + '_'.repeat(m.length - 1))).join('  ')) + '</div>' : '') +
          '<div class="answer-box" style="max-width:760px"><label for="ans">Co słyszysz?</label>' +
          '<input id="ans" class="answer" style="font-size:22px" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="wpisz całe zdanie" value="' + esc(S.answer) + '"' + (ph !== 'answer' ? ' disabled' : '') + '></div>';
      }
      controls = unsureBtn + emptyNote + '<div class="row center" style="gap:14px;margin-top:4px">' + knownBtn + idkBtn + checkBtn + '</div>';
    }

    else if (it.ts) {
      const r = tenseExerciseBody(it, ph, fbFull, unsureBtn, emptyNote, knownBtn, idkBtn, checkBtn);
      body = r.body; controls = r.controls;
    }

    else if (it.type === 'particle') {
      if (!S.pvOpts) S.pvOpts = makePvOpts(it.w);
      const { verb, part } = pvSplit(it.w), [a, b] = splitSentence(it.w.s);
      const pick = fbFull ? S.fb.ans : null;
      body =
        '<div class="prompt-lbl hx">Dobierz brakującą partykułę — znaczenie: <b>' + esc(plNoLeak(it.w.pl, it.w.answers)) + '</b></div>' +
        '<div class="sentence"><span>' + esc(a) + '<b>' + esc(verb) + '</b></span><span class="gap inset deep' + (fbFull ? '' : ' dots') + '">' + (fbFull ? esc(part) : '_____') + '</span><span>' + esc(b) + '</span></div>' +
        '<div class="options pvopts">' + S.pvOpts.map((o, i) => {
          const cls = !fbFull ? '' : o === part || (o === pick && S.fb.m === 'ai-ok') ? ' ok' : o === pick ? ' bad' : ' dim';
          return '<button class="btn' + cls + '" data-popt="' + i + '"' + (fbFull ? ' tabindex="-1"' : '') + '><span class="k">' + (i + 1) + '</span>' + esc(verb) + ' <b>' + esc(o) + '</b></button>';
        }).join('') + '</div>' +
        (fbFull ? '<button class="btn pill" id="speak">' + IC.speaker + ' Odsłuchaj zdanie ' + K('S') + '</button>' : '');
      controls = unsureBtn + '<div class="row center" style="gap:14px;margin-top:4px">' + knownBtn + idkBtn + '</div>' +
        '<div class="small-note">' + K('1') + '–' + K('4') + ' wybierz' + (S.hint ? ' · użyłeś podpowiedzi — wróci trochę wcześniej' : ' · ' + K('Alt+N') + ' przed wyborem = nie jestem pewien') + '</div>';
    }

    else if (it.type === 'translate') {
      const hintText = it.fromText ? 'Zaczyna się od: „' + esc(fullSentence(it).split(' ').slice(0, 2).join(' ')) + ' …”' : 'Użyj słowa: <b>' + esc(it.w.answers[0]) + '</b> (' + esc(it.w.pl) + ')';
      if (!it.pl) {
        const err = PL_ERR[it.id];
        body = '<div class="prompt-lbl hx">Przetłumacz na angielski</div>' + (err
          ? '<div class="fb bad" role="status">' + IC.alert + '<span>Nie udało się przygotować polskiego zdania: ' + esc(err) + '</span></div>'
          : '<div class="checking"><span class="spinner"></span>Przygotowuję polskie zdanie…</div>');
        controls = '<div class="row center" style="gap:14px;margin-top:4px">' + (err ? '<button class="btn" id="plRetry">Spróbuj ponownie</button>' : '') + '<button class="btn" id="skip" title="Nie mogę teraz mówić — pomiń">Pomiń ' + K('Alt+K') + '</button></div>';
        if (!err) ensurePL([it.id]).then(() => { if (S && cur() === c && S.phase === 'answer') renderExercise(); });
      } else {
        body =
          '<div class="prompt-lbl hx">Przetłumacz na angielski' + (it.fromText ? ' · zdanie z tekstu <b>' + esc(it.fromText) + '</b>' : '') + '</div>' +
          '<div class="pl-sent">' + esc(it.pl) + '</div>' +
          (fbFull
            ? '<div class="answer-box" style="max-width:820px"><label>Po angielsku — wpisz albo powiedz</label><div class="ans-row"><input class="answer" style="font-size:22px" disabled value="' + esc(S.fb.ans || '') + '"></div></div>' +
              '<button class="btn pill" id="speak">' + IC.speaker + ' Odsłuchaj ' + K('S') + '</button>'
            : '<div class="answer-box" style="max-width:820px"><label for="ans">Po angielsku — wpisz albo powiedz</label>' +
              (it.letters ? '<div class="fl-hint" lang="en" title="pierwsze litery słów">' + esc(fullSentence(it).split(/\s+/).map(w => { const m = /^([^A-Za-z]*)([A-Za-z])/.exec(w); return m ? m[1] + m[2] + '…' : w; }).join(' ')) + '</div>' : '') +
              '<div class="ans-row"><input id="ans" class="answer" style="font-size:22px" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="' + (S.listening ? 'słucham…' : 'twoje tłumaczenie') + '" value="' + esc(S.answer) + '"' + (ph !== 'answer' ? ' disabled' : '') + '>' +
              (Recog.supported() ? '<button class="btn mic-sm' + (S.listening ? ' on primary' : '') + '" id="mic" aria-label="' + (S.listening ? 'Zatrzymaj' : 'Powiedz (Alt+M)') + '">' + IC.micSm + '</button>' : '') + '</div>' +
              (S.recogErr ? '<div class="fb bad" role="status">' + IC.alert + '<span>' + esc(S.recogErr) + '</span></div>' : '') + '</div>');
        controls = unsureBtn + emptyNote + (S.hint ? '<div class="hint">Podpowiedź: ' + hintText + '</div>' : '') +
          '<div class="row center" style="gap:14px;margin-top:4px">' + hintBtn('Podpowiedź') + knownBtn + idkBtn + checkBtn + '</div>' +
          '<div class="small-note">Liczy się, czy Anglik Cię zrozumie — nie musi być słowo w słowo.' + (Recog.supported() ? ' ' + K('Alt+M') + ' mów zamiast pisać.' : '') + '</div>';
      }
    }

    else if (it.type === 'speak') {
      const [a, b] = splitSentence(it.w.s);
      if (it.fromPl && !fbFull) {
        if (!it.pl) ensurePL([it.id]).then(() => { if (S && cur() === c && S.phase === 'answer') { it.pl = (D().plCache || {})[c.id] || null; if (it.pl) renderExercise(); } });
        body = '<div class="prompt-lbl">Powiedz to zdanie po angielsku — z pamięci</div>' + (it.pl ? '<div class="pl-sent">' + esc(it.pl) + '</div><div class="hint">Słowo: <b>' + esc(it.w.answers[0]) + '</b></div>' : '<div class="checking"><span class="spinner"></span>Przygotowuję polskie zdanie…</div>');
      } else if (it.readAloud && !fbFull) {
        body = '<div class="prompt-lbl">Przeczytaj na głos całe zdanie:</div><div class="sentence">' + esc(fullSentence(it)) + '</div>';
      } else body =
        '<div class="prompt-lbl hx">Powiedz na głos całe zdanie, wstawiając słowo: <b>' + esc(plNoLeak(it.w.pl, it.w.answers)) + '</b></div>' +
        '<div class="sentence"><span>' + esc(a) + '</span><span class="gap inset deep' + (fbFull ? '' : ' dots') + '">' + (fbFull ? esc(it.w.answers[0]) : '______') + '</span><span>' + esc(b) + '</span></div>';
      if (fbFull) {
        const heard = S.fb.heard2 != null ? S.fb.heard2 : S.fb.heard;
        if (S.fb.azw) body += '<div class="interim inset deep wd">' + (S.fb.tries ? 'Próba ' + (S.fb.tries + 1) + ' · ' : '') + '<b>Wymowa ' + (S.fb.az2 != null ? S.fb.az2 : S.fb.az) + '</b> · ' + azWordsHtml(S.fb.azw) + '</div>' + myWavHtml(S.azHeard) + (S.fb.tries && S.fb.az2 >= 80 ? '<div class="fb ok" role="status" style="max-width:640px">' + IC.check + '<span><b>Teraz dobrze!</b></span></div>' : '');
        else if (heard) {
          const dfx = wordDiff(fullSentence(it), heard), match = speakMatch(dfx);
          body += '<div class="interim inset deep wd">' + (S.fb.tries ? 'Próba ' + (S.fb.tries + 1) + ' — u' : 'U') + 'słyszałem: „' + dfx.B.map((w, k) => dfx.bNear[k] ? '<u class="near">' + esc(w) + '</u>' : dfx.bOk[k] ? esc(w) : '<s>' + esc(w) + '</s>').join(' ') + '”</div>' +
            (match ? (S.fb.tries ? '<div class="fb ok" role="status" style="max-width:640px">' + IC.check + '<span><b>Teraz się zgadza!</b></span></div>' : '')
              : '<div class="hint wd">Wzór: ' + dfx.A.map((w, k) => dfx.aOk[k] ? esc(w) : '<mark>' + esc(w) + '</mark>').join(' ') + '</div>');
        }
        body += '<div class="row center" style="gap:14px"><button class="btn pill" id="speak">' + IC.speaker + ' Posłuchaj wzoru ' + K('S') + '</button>' +
          (Pron.on() ? '<button class="btn pill' + (S.reListening ? ' primary' : '') + '" id="reMic">' + IC.mic + ' ' + (S.reListening ? 'Nagrywam… (kliknij, by skończyć)' : 'Powiedz jeszcze raz') + ' ' + K('M') + '</button>' : '') + '</div>' +
          (S.reListening ? (S.azPh ? azPhaseHtml() : '<div class="interim inset deep" id="interim" aria-live="polite">' + esc(S.interim || '') + '</div>') : '');
      } else {
        body += '<button class="btn mic' + (S.listening && (!S.azPh || S.azPh === 'rec') ? ' on primary' : '') + '" id="mic" aria-label="' + (S.listening ? 'Zatrzymaj nagrywanie' : 'Mów (Spacja)') + '">' + IC.mic + '</button>' +
          (S.azPh ? azPhaseHtml() : '<div class="small-note">' + (S.listening ? 'Mów spokojnie całe zdanie — skończę po chwili ciszy albo gdy klikniesz jeszcze raz' : S.spPend ? 'Chcesz poprawić? ' + K('Spacja') + ' — powiedz jeszcze raz, ta próba się nie liczy · ' + K('Enter') + ' — zatwierdź' : K('Spacja') + ' albo kliknij, żeby mówić') + '</div>') + (S.azPh ? '' : micHint()) +
          (S.spPend && !S.listening
            ? (function () { const dfx = wordDiff(fullSentence(it), S.spPend.heard); if (S.spPend.azw) return '<div class="interim inset deep wd" id="interim"><b>Wymowa ' + S.spPend.az + '</b> · ' + azWordsHtml(S.spPend.azw) + '</div>' + myWavHtml(S.azHeard); return '<div class="interim inset deep wd" id="interim">Usłyszałem: „' + dfx.B.map((w, k) => dfx.bNear[k] ? '<u class="near">' + esc(w) + '</u>' : dfx.bOk[k] ? esc(w) : '<s>' + esc(w) + '</s>').join(' ') + '”</div>'; })()
            : S.azPh ? '' : '<div class="interim inset deep" id="interim" aria-live="polite">' + esc(S.interim || '') + '</div>') +
          (S.recogErr ? '<div class="fb bad" role="status" style="max-width:640px">' + IC.alert + '<span>' + esc(S.recogErr) + '</span></div>' : '');
      }
      const sFirst = S.hint === 1 && !fbFull && !it.readAloud ? '<div class="hint">Podpowiedź: zaczyna się od „' + esc(fullSentence(it).split(' ').slice(0, 2).join(' ')) + ' …”</div>' : '';
      controls = sFirst + '<div class="row center" style="gap:14px;margin-top:4px">' + (!fbFull && !it.readAloud && !S.spPend ? hintBtn('Podpowiedź') : '') + knownBtn + idkBtn +
        '<button class="btn" id="skip" title="Nie mogę teraz mówić — pomiń">Pomiń ' + K('Alt+K') + '</button>' +
        (S.spPend && !S.listening ? '<button class="btn primary" id="check">Sprawdź ' + K('Enter') + '</button>' : '') + '</div>';
    }

    let lower;
    const popTr = fbFull && it.type === 'translate' && !!it.pl; // upd354: ocena tłumaczenia w okienku nad planszą
    const popMode = popTr || (fbFull && it.type !== 'translate'); // upd356: okienko we wszystkich ćwiczeniach
    if (ph === 'answer') lower = controls;
    else if (ph === 'checking') lower = '<div class="checking"><span class="spinner"></span>' + (it.type === 'translate' ? 'AI sprawdza, czy Anglik by Cię zrozumiał…' : 'AI sprawdza Twoją odpowiedź…') + '</div>';
    else lower = (popMode ? '<div class="fb-pop ' + popCls(it) + (popTr ? '' : ' slim') + '">' + (popTr ? '<div class="sentence pop-s" lang="en">' + popSentence(it) + '</div>' + (S.fb.ans ? '<div class="hint pop-ty">Ty: ' + tyMark(S.fb.ans, S.fb.points) + '</div>' : '') : '') : '') + feedbackHtml(it) +
      '<div id="explain" class="explain inset" hidden></div>' +
      '<div id="report" class="explain report inset" hidden></div>' +
      (S.ygOpen ? ygPanelHtml() : '') +
      '<div class="ctl-sep"></div><div class="ctl-row eq">' +
      (explainEligible(S.fb) ? '<button class="btn" id="exBtn">' + (S.exOpen ? 'Zwiń ' : askMode() ? 'Dopytaj ' : 'Wyjaśnij ') + K('E') + '</button>' : '') +
      (canSimplify(it, S.fb) ? '<button class="btn" id="simpBtn">' + ((D().sentFails || {})[c.id] >= 3 ? '<span class="rec-dot" title="To zdanie nie wychodzi kilka razy — spróbuj prostszej wersji"></span>' : '') + 'Uprość ' + K('Z') + '</button>' : '') +
      (it.simple ? '' : '<button class="btn' + (D().cards[c.id] && D().cards[c.id].hard ? ' pressed' : '') + '" id="hardBtn" title="Dla mnie trudne — niech wraca częściej (kliknij jeszcze raz, by zdjąć)">Trudne ' + K('T') + '</button>') +
      ((D().cards[c.id] && D().cards[c.id].state === 'known') || it.stub ? '' : '<button class="btn" id="known">Umiem to ' + K('Alt+Enter') + '</button>') +
      '<button class="btn" id="next">Dalej ' + K('Enter') + '</button></div>' + (popMode ? '</div>' : '') +
      (it.w && !it.fromText ? '<button class="btn yg-ic" id="ygBtn" title="Filmy — posłuchaj słowa w filmach (V)" aria-label="Filmy (V)"' + (S.ygOpen ? ' disabled' : '') + '><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4" fill="#C2584A"/><path d="M10 9.2v5.6l4.8-2.8z" fill="#fff"/></svg></button>' : '') +
      (fixInfo(it) ? '<button class="btn rep-ic trash-ic" id="trashBtn" data-tip="' + (fixInfo(it).kind === 'w' ? 'Usuń to słowo z nauki' : 'Usuń to zdanie z nauki') + ' · Del" aria-label="Usuń z nauki (Delete)"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg></button>' : '') +
      (fixInfo(it) ? '<button class="btn rep-ic" id="repBtn" title="Zdanie jest złe? (X)" aria-label="Zdanie jest złe? (X)"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg></button>' : '');

    app.innerHTML =
      '<div class="wrap narrow">' +
      '<header class="ex-head"><button class="btn" id="quit">' + IC.back + ' Przerwij ' + K('Esc') + '</button>' +
      '<div class="ex-title"><b>' + (S.boss ? 'Boss tygodnia' : TP.title) + '</b><span>' + (S.finishing ? 'Poprawka błędów · ' + Math.max(1, S.finN - (S.queue.length - S.pos) + 1) + '/' + S.finN : S.topicId ? esc(S.custom) : S.guide && GUIDE ? 'Krok po kroku' : S.boss ? TP.title + ' · podwójne XP' : S.play ? (S.lim ? 'Graj · ' + limText() : 'Graj · bez limitu') : S.custom ? esc(S.custom) : S.quick ? 'Szybka sesja' : 'Blok ' + S.blockNo) + '</span>' + serDots(S.pos, S.guideMax ? Math.min(S.queue.length, S.guideMax) : S.queue.length) + '</div>' +
      '<div class="row" style="gap:12px"><div class="combo raised" id="combo">Combo ×' + S.combo + '</div>' +
      '<div class="timer inset deep" id="timer" title="' + (S.play || S.boss ? 'Czas gry' : 'Czas do końca bloku') + '">' + (S.play || S.boss ? (S.play ? limTimer() : U.mmss(S.activeSec)) : U.mmss(Math.max(0, blockSec - used))) + '</div></div></header>' +
      (S.boss ? bossBarHtml() : S.play ? (S.lim ? '<div class="bar thin inset"><div id="blockbar" style="width:' + limPct() + '%"></div></div>' : '') : '<div class="bar thin inset"><div id="blockbar" style="width:' + Math.min(100, used / blockSec * 100) + '%"></div></div>') +
      '<main class="ex-card raised"><div class="ex-top"><div class="tag">' + tag + '</div>' + (function () {
        if (it.stub) { const x = stubs()[it.stub]; return x ? '<div class="wscale"><span class="ub-dots">' + [0, 1, 2, 3].map(i => '<i' + (i < (x.state === 'done' ? STUB_DAYS : x.days.length) ? ' class="ok"' : '') + '></i>').join('') + '</span><span class="small-note">' + (x.state === 'done' ? 'opanowany' : x.days.length + '/' + STUB_DAYS + ' dni bez błędu') + '</span></div>' : ''; }
        if (it.sen) { const cd = D().cards[it.id] || {}, l = stepList('translate'), ix = Math.max(0, l.indexOf(cardStep(it.id, 'translate'))), sb = cd.sb || 0;
          return '<div class="wscale" title="Zdanie — krok ' + (ix + 1) + ' z 5: ' + STEP_WORDS.translate[l[ix]] + '">' + dotsHtml(ix + 1, 0) + (sb ? basketHtml(sb) : '<span class="small-note">zdanie · krok ' + (ix + 1) + '/5</span>') + '</div>'; }
        const wid = scaleKey(it); if (!wid) return '';
        const w2 = ph === 'feedback' && S.fb && S.fb.wsc;
        const b = w2 ? (w2.b || 0) : basketOf(wid);
        const note = w2 ? (w2.same ? 'dziś już liczone' : w2.d > 0 ? '+1' : w2.d < 0 ? '−1' : 'bez zmian') : '';
        return '<div class="wscale">' + (w2 ? dotsHtml(w2.lv, b ? 0 : w2.d) : wordDots(wid)) + (b ? basketHtml(b) : '<span class="small-note">' + (w2 ? w2.lv : wordLv(wid)) + '/5' + (note ? ' · ' + note : '') + '</span>') + '</div>';
      })() + '</div>' + body + lower + '</main></div>';

    if (ph === 'answer') { unifyControls(); iconControls(); }
    else fbControls();
    fitPrompt(it, ph);
    keepCardFrame(ph); // upd332: po dopasowaniu zdania — mierzymy ostateczną wysokość
    vcPill(c); setTimeout(() => { if (S && cur() === c) vcPill(c); }, 0);
    if (ph === 'answer' && S.retry && S.retry.id === c.id) { const ab = document.querySelector('main.ex-card .answer-box'); if (ab && !document.querySelector('.retry-note')) ab.insertAdjacentHTML('beforebegin', '<div class="retry-note"><b>Blisko!</b> „' + esc(S.retry.ans) + '” pasuje do zdania, ale szukam innego słowa — spróbuj jeszcze raz.</div>'); }
    speakIcon();
    if (ph === 'feedback') hookIcon(it);
    bindExercise(it, c);
    /* nowy design — ekran ćwiczenia, na razie tylko podgląd z adresu ?ui=new (upd369); błąd → klasyczny */
    HN = false; document.documentElement.dataset.ui = '';
    if (uiNew() && !EXN_OFF && window.ExNew) {
      try {
        HN = true;
        const g = GUIDE, gs = S.guide && g && g.steps.length ? 'krok ' + Math.min(g.steps.length, gIdx(g) + 1) + ' z ' + g.steps.length : '';
        ExNew.layout({ phase: ph, ver: APP_VER, timerLabel: S.play || S.boss ? 'Czas gry' : 'Do końca bloku', stub: !!it.stub, sen: !!it.sen, guideStep: gs, gDots: S.guide ? guideDotsHtml() : '',
          chips: { sync: syncChipHtml(), ai: aiChipHtml(), g: gChipHtml(), pron: pronChipHtml() }, ai: () => qaOpen(),
          fbKind: ph === 'feedback' && S.fb ? S.fb.kind : '', fbAns: ph === 'feedback' && S.fb ? (S.fb.ans || '') : '', // upd432: luka po odpowiedzi — wpisane słowo
          res: ph === 'feedback' && S.fb ? popCls(it) : '', checking: ph === 'checking', choice: it.type === 'choice' || it.type === 'particle', ask: askMode(),
          voice: Speech.gOn() ? () => { const L = voiceCycle(), i = S.vcKey === S.pos + ':' + c.id ? S.vcI || 0 : 0; return L[i][1]; } : null });
        document.documentElement.dataset.ui = 'new';
      } catch (er) { HN = false; EXN_OFF = true; uiNewFail(er); return renderExercise(); }
    }
  }
  /* który model AI odpowiedział — delikatny dopisek przy znaczku AI */
  function mdlShort(m) { m = String(m || ''); return /sonnet/i.test(m) ? 'Sonnet' : /haiku/i.test(m) ? 'Haiku' : /opus/i.test(m) ? 'Opus' : m; }
  function mdlTag(m) { return m ? '<i class="mdl" title="Odpowiedział model: ' + esc(m) + '"> · ' + esc(mdlShort(m)) + '</i>' : ''; }
  function aiTag(m) { return '<span class="ai-tag">AI' + mdlTag(m) + '</span>'; }
  /* ---------- Haczyk pamięciowy: ikonka żarówki po błędzie przy słowach, okienko po kliknięciu (klawisz H) ---------- */
  const HOOK_TYPES = { cloze: 1, choice: 1, particle: 1, pvwrite: 1 };
  const HOOK_BUSY = {}, HOOK_MSG = {};
  const LIGHTBULB = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg>';
  function hookWordId(it) { if (!it || !it.w || it.fromText || !it.id) return null; const id = it.id.indexOf(':') >= 0 ? it.id.slice(it.id.indexOf(':') + 1) : it.id; return WORDS.byId[id] ? id : null; }
  const c0 = it => (cur() || {}).id || it.id;
  function hookGet(wid) { return ((D().hooks || {})[wid]) || null; }
  function hookFetch(wid, avoid) {
    const w = WORDS.byId[wid]; if (!w || !AI.enabled() || HOOK_BUSY[wid]) return Promise.resolve(hookGet(wid));
    HOOK_BUSY[wid] = true; delete HOOK_MSG[wid];
    return AI.memHook(w.answers[0], w.pl, fullSentence({ w }), L[levels().vocab], avoid || [])
      .then(r => {
        const H = D().hooks = D().hooks || {}, prev = H[wid];
        if (r.ok) H[wid] = { t: r.hook, m: AI.lastModel(), at: Date.now(), tried: ((prev && prev.tried) || []).concat(prev && prev.t && !prev.own ? [prev.t] : []).slice(-5) };
        else if (!prev) H[wid] = { none: 1, at: Date.now() };
        else if (prev.t) HOOK_MSG[wid] = 'AI nie znalazło innego dobrego haczyka — zostaje ten. Spróbuj jeszcze raz albo wpisz własny.';
        const se = AI.smartErr(), st = D().settings; if (se && st.smartOn !== false && AI.lastModel() === (st.model || 'claude-haiku-5-5').trim()) HOOK_MSG[wid] = (HOOK_MSG[wid] ? HOOK_MSG[wid] + ' ' : '') + 'Lepszy model nie zadziałał (' + se + ') — użyto szybkiego. Sprawdź nazwę modelu w Ustawieniach → Sztuczna inteligencja.';
        Store.save(); return H[wid];
      })
      .catch(e => { HOOK_MSG[wid] = 'Nie udało się zapytać AI: ' + AI.humanError(e); return hookGet(wid); })
      .then(x => { delete HOOK_BUSY[wid]; return x; });
  }
  function hookBtnHtml(id) { return '<button class="btn raised hk-btn" id="' + id + '" title="Haczyk — jak zapamiętać (H)" aria-label="Haczyk — jak zapamiętać (H)">' + LIGHTBULB + '</button>'; }
  function hookIcon(it) {
    const fb = S && S.fb; if (!fb || !HOOK_TYPES[it.type]) return;
    const wid = hookWordId(it); if (!wid) return;
    const h = hookGet(wid);
    const weak = fb.kind === 'bad' || fb.kind === 'idk' || fb.kind === 'uns' || S.unsure || (D().cards[c0(it)] || {}).hard; // błąd, „Zgaduję” albo „Trudne” — haczyk przygotowany od razu
    if (h && h.none && !h.t && weak) return;
    if (!h && !AI.enabled()) return;
    const line = document.querySelector('.ex-card .fb > span'); if (!line) return;
    const sm = line.querySelector('small');
    const tmp = document.createElement('span'); tmp.innerHTML = hookBtnHtml('hkBtn'); const btn = tmp.firstChild;
    if (sm) line.insertBefore(btn, sm); else line.appendChild(btn);
    btn.onclick = e => { e.stopPropagation(); hookToggle(btn, wid); };
    if (!h && weak) { const sess = S; hookFetch(wid).then(x => { if (S === sess && S.phase === 'feedback' && x && x.none && !x.t) { const b = document.getElementById('hkBtn'); if (b && !document.querySelector('.hk-pop')) b.remove(); } else { const p = document.querySelector('.hk-pop'); if (p && p.dataset.wid === wid) hookRender(p, wid); } }); }
  }
  function hookClose() { const p = document.querySelector('.hk-pop'); if (p) p.remove(); document.removeEventListener('click', hookOutside, true); }
  function hookOutside(e) { const p = document.querySelector('.hk-pop'); if (p && !p.contains(e.target) && !e.target.closest('.hk-btn')) hookClose(); }
  function hookToggle(btn, wid) {
    if (document.querySelector('.hk-pop')) { hookClose(); return; }
    const box = btn.closest('.ex-card, header.top, .rs-sec') || document.body;
    const pop = document.createElement('div'); pop.className = 'hk-pop'; pop.dataset.wid = wid;
    box.appendChild(pop);
    const r = btn.getBoundingClientRect(), br = box.getBoundingClientRect(), W = Math.min(420, br.width - 24);
    let left = r.right - br.left - W + 30; left = Math.max(12, Math.min(left, br.width - W - 12));
    pop.style.width = W + 'px'; pop.style.left = left + 'px'; pop.style.top = (r.bottom - br.top + 12) + 'px';
    pop.style.setProperty('--ax', Math.max(14, r.left + r.width / 2 - br.left - left - 7) + 'px');
    hookRender(pop, wid);
    if (!hookGet(wid) || (!hookGet(wid).t)) hookFetch(wid).then(() => { if (pop.isConnected) hookRender(pop, wid); });
    setTimeout(() => document.addEventListener('click', hookOutside, true), 0);
  }
  function hookRender(pop, wid, editing) {
    const h = hookGet(wid), busy = !!HOOK_BUSY[wid], w = WORDS.byId[wid];
    const body = editing
      ? '<textarea class="txt hk-in" rows="3" placeholder="Twoje skojarzenie — np. obraz, podobne polskie słowo…">' + esc(h && h.own ? h.t : '') + '</textarea><div class="hb"><button class="btn small" data-hk="cancel">Anuluj</button><button class="btn small primary" data-hk="save">Zapisz</button></div>'
      : (busy && !(h && h.t) ? '<div class="checking"><span class="spinner"></span>AI szuka dobrego haczyka…</div>'
        : h && h.t ? '<div class="hk-t">' + qaFmt(h.t) + '</div>'
        : '<div class="small-note">' + (AI.enabled() ? 'AI nie znalazło dobrego haczyka do tego słowa. Możesz wpisać własny.' : 'Haczyki od AI wymagają klucza API. Możesz wpisać własny.') + '</div>') +
        (HOOK_MSG[wid] && !busy ? '<div class="small-note hk-msg">' + esc(HOOK_MSG[wid]) + '</div>' : '') +
        '<div class="hb">' + (h && h.t ? (h.own ? '<span class="small-note" style="margin-right:auto;align-self:center">Twój haczyk</span>' : '<span style="margin-right:auto;align-self:center">' + aiTag(h.m) + '</span>') : '') +
        (AI.enabled() ? '<button class="btn small raised" data-hk="other"' + (busy ? ' disabled' : '') + '>' + (busy && h && h.t ? 'Szukam…' : 'Inny') + '</button>' : '') +
        '<button class="btn small raised" data-hk="own">Mój</button></div>';
    pop.innerHTML = '<div class="hl"><span>' + LIGHTBULB.replace('width="20" height="20"', 'width="14" height="14"') + ' Haczyk · <span lang="en">' + esc(w ? w.answers[0] : '') + '</span></span><button data-hk="x" aria-label="Zamknij">×</button></div>' + body;
    pop.querySelectorAll('[data-hk]').forEach(b => b.onclick = e => {
      e.stopPropagation();
      const k = b.dataset.hk;
      if (k === 'x') return hookClose();
      if (k === 'own') { hookRender(pop, wid, true); const t = pop.querySelector('.hk-in'); if (t) t.focus(); return; }
      if (k === 'cancel') return hookRender(pop, wid);
      if (k === 'save') { const v = (pop.querySelector('.hk-in').value || '').trim(); const H = D().hooks = D().hooks || {}; if (v) H[wid] = Object.assign({}, H[wid], { t: v, own: 1, none: 0, at: Date.now() }); Store.save(); return hookRender(pop, wid); }
      if (k === 'other') { const cur = hookGet(wid), avoid = ((cur && cur.tried) || []).concat(cur && cur.t ? [cur.t] : []); if (cur && cur.own) { /* własny zostaje jako zapas */ } hookFetch(wid, avoid).then(() => { if (pop.isConnected) hookRender(pop, wid); }); hookRender(pop, wid); }
    });
  }
  /* „Odsłuchaj zdanie” rzadko używane: mała ikonka głośnika na początku zdania (klawisz bez zmian) */
  function speakIcon() {
    const b = document.getElementById('speak'), sent = document.querySelector('.ex-card .sentence');
    if (!b || !sent || sent.closest('.fb-pop')) { ygTop(); return; } // upd360: gdy zdanie jest w okienku oceny, Filmy i tak zostają na górze planszy
    const k = b.querySelector('.kbd'), key = k ? k.textContent.trim() : 'S';
    b.className = 'btn spk-ic'; b.innerHTML = IC.speaker;
    b.title = 'Odsłuchaj zdanie (' + key + ')'; b.setAttribute('aria-label', b.title);
    sent.insertBefore(b, sent.firstChild);
    // Filmy (YouTube) razem z głośnikiem, przed nim
    const y = document.getElementById('ygBtn');
    if (y) { y.className = 'btn spk-ic yg-in'; sent.insertBefore(y, b); }
  }
  /* upd360: przycisk Filmy (YouTube) zawsze na górze planszy, nigdy w okienku oceny ani na dole */
  function ygTop() {
    const y = document.getElementById('ygBtn'), main = document.querySelector('main.ex-card');
    if (!y || !main) return;
    const sp = document.getElementById('speak'), spTop = sp && !sp.closest('.fb-pop') && main.contains(sp);
    y.className = 'btn yg-top' + (spTop ? '' : ' yg-solo');
    if (y.parentElement !== main) main.appendChild(y);
  }
  /* wspólny dolny rząd przycisków we wszystkich ćwiczeniach: Zgaduję | … | Sprawdź (pod cienką kreską) */
  function unifyControls() {
    const main = document.querySelector('main.ex-card');
    if (!main || main.querySelector('.ctl-row')) return;
    const rows = [...main.children].filter(el => el.classList.contains('row') && el.classList.contains('center') && el.querySelector('#known, #idk, #check, #undo, #skip'));
    const un = main.querySelector(':scope > #unsure');
    if (!rows.length && !un) return;
    const btns = []; rows.forEach(r => [...r.querySelectorAll('button')].forEach(b => btns.push(b)));
    const chk = btns.find(b => b.id === 'check'), rest = btns.filter(b => b !== chk);
    const row = document.createElement('div'); row.className = 'ctl-row';
    const vs = () => { const d = document.createElement('span'); d.className = 'vsep'; return d; };
    if (un) { const t = un.querySelector('span:nth-child(2)'); if (t) t.textContent = 'Zgaduję'; row.append(un); if (rest.length || chk) row.append(vs()); }
    rest.forEach(b => row.append(b));
    if (chk) { chk.removeAttribute('style'); if (rest.length || un) row.append(vs()); row.append(chk); }
    rows.forEach(r => { if (!r.querySelector('button')) r.remove(); });
    const sep = document.createElement('div'); sep.className = 'ctl-sep';
    main.append(sep, row);
  }
  /* słowa z tekstów: zamiast wycinka transkrypcji — proste pełne zdanie od AI, oryginał zostaje w srcS (upd302) */
  let SIMPLE_BUSY = false;
  function needsSimple(c) { return c && c.textId && !c.simple && !c.simpleErr; }
  /* upd356: zanim słowo z tekstu wejdzie do nauki — AI sprawdza zaznaczenie (pełna fraza, znaczenie, czy warto) */
  let VET_BUSY = false;
  async function vetTextWords() {
    if (VET_BUSY || !AI.enabled()) return;
    const cust = D().custom || {}, fx = D().fixes || {};
    const ids = Object.keys(cust).filter(id => cust[id].textId && !cust[id].vet && !fx['w:' + id]).slice(0, 20);
    if (!ids.length) return;
    VET_BUSY = true; let changed = 0, blocked = 0;
    try {
      const src = c => String(c.srcS || c.s || '').replace(/_/g, c.answers[0]).replace(/^…\s*|\s*…$/g, '');
      const res = await AI.vetWords(ids.map(id => { const c = cust[id]; return { sel: c.answers[0], src: src(c), pl: String(c.pl || '') }; }));
      ids.forEach((id, k) => {
        const r = res[k], c = cust[id]; if (!r || !c) return;
        c.vet = 1;
        const full = src(c), f = { key: 'w:' + id, kind: 'w', wid: id, full: c.s.replace('_', c.answers[0]), word: c.answers[0], label: c.answers[0] + ' — ' + c.s.replace('_', c.answers[0]) };
        if (!r.ok) { blockFix(f, 'Kontrola AI zaznaczenia: ' + (r.problem || 'nie nadaje się do nauki')); blocked++; return; }
        const at = r.form ? full.toLowerCase().indexOf(r.form.toLowerCase()) : -1;
        const newForm = at >= 0 && U.norm(r.form) !== U.norm(c.answers[0]) ? full.slice(at, at + r.form.length) : '';
        const newPl = r.pl || '';
        if (newForm) { c.srcS = full; c.s = full.slice(0, at) + '_' + full.slice(at + r.form.length); c.answers = [newForm]; delete c.simple; delete c.simpleErr; delete c.qc; }
        if (newForm || (newPl && U.norm(newPl) !== U.norm(String(c.pl).replace(/\s*\([^)]*\)\s*$/, '')))) {
          c.vetWas = (c.vetWas || '') || (f.word + ' — ' + c.pl);
          if (newPl) c.pl = newPl + (r.unit && U.norm(r.unit) !== U.norm(c.answers[0]) ? ' (' + r.unit + ')' : '');
          const w = WORDS.byId[id]; if (w) { w.s = c.s; w.answers = c.answers; w.pl = c.pl; }
          if (D().plCache) delete D().plCache['tr:' + id];
          if (D().trVar) delete D().trVar[id];
          changed++;
        }
      });
      Store.save();
      if (changed || blocked) toast('Kontrola AI zaznaczonych słów: poprawiono ' + changed + ', wyłączono ' + blocked + '. Wyłączone przywrócisz w Dzienniku błędów → Poprawione zdania.');
    } catch (e) { } finally { VET_BUSY = false; }
    if (Object.keys(D().custom || {}).some(id => { const c = D().custom[id]; return c.textId && !c.vet && !(D().fixes || {})['w:' + id]; })) setTimeout(vetTextWords, 3000);
  }
  async function fixTextSentences() {
    if (!VET_BUSY && AI.enabled() && Object.keys(D().custom || {}).some(id => { const c = D().custom[id]; return c.textId && !c.vet && !(D().fixes || {})['w:' + id]; })) await vetTextWords(); // upd356: najpierw weryfikacja zaznaczenia
    if (SIMPLE_BUSY || !AI.enabled()) return;
    const cust = D().custom || {}, ids = Object.keys(cust).filter(id => needsSimple(cust[id])).slice(0, 15);
    if (!ids.length) return;
    SIMPLE_BUSY = true;
    try {
      const items = ids.map(id => { const c = cust[id]; return { phrase: c.answers[0], pl: String(c.pl || '').replace(/\s*\([^)]*\)\s*$/, ''), src: String(c.srcS || c.s || '').replace(/_/g, c.answers[0]).replace(/^…\s*|\s*…$/g, '') }; });
      const out = await AI.simpleSentences(items, L[levels().vocab]);
      ids.forEach((id, k) => {
        const c = cust[id], sn = out[k], a = c.answers[0];
        const at = sn ? sn.toLowerCase().indexOf(a.toLowerCase()) : -1;
        if (!sn || at < 0 || sn.split(/\s+/).length > 16) { c.simpleErr = (c.simpleErr || 0) + 1; return; }
        c.srcS = c.srcS || c.s; c.s = sn.slice(0, at) + '_' + sn.slice(at + a.length); c.answers = [sn.slice(at, at + a.length)].concat(c.answers.slice(1)); c.simple = 1; delete c.qc;
        const w = WORDS.byId[id]; if (w) { w.s = c.s; w.answers = c.answers; }
        if (D().plCache) delete D().plCache['tr:' + id];
        if (D().trVar) delete D().trVar[id];
      });
      Store.save();
    } catch (e) { } finally { SIMPLE_BUSY = false; }
    setTimeout(qcOldAiWords, 1500); // upd337: od razu kontrola nowych zdań
    if ((D().custom ? Object.keys(D().custom).some(id => needsSimple(D().custom[id])) : false)) setTimeout(fixTextSentences, 3000);
  }
  const APP_VER = '1.220'; // wersja programu — +0.001 przy każdej aktualizacji (upd303)
  /* seria zadań jako kropki: zrobione niebieskie, bieżące z obwódką (upd299) */
  function serDots(pos, n, lbl) {
    if (!n || n > 40) return '';
    let h = ''; for (let k = 0; k < n; k++) h += '<i class="' + (k < pos ? 'd' : k === pos ? 'c' : '') + '"></i>';
    return '<div class="sdots" title="' + (lbl || 'zadanie') + ' ' + Math.min(pos + 1, n) + ' z ' + n + '">' + h + '</div>';
  }
  /* polska podpowiedź: bez angielskiego w nawiasie, który zdradza odpowiedź; długie teksty mniejszą czcionką (upd288) */
  function plNoLeak(pl, answers) {
    const st = (answers || []).join(' ').toLowerCase().split(/[^a-z']+/).filter(x => x.length >= 3).map(x => x.slice(0, 4));
    return String(pl || '').replace(/\s*\(([^)]*)\)/g, (m, inner) => { const lw = inner.toLowerCase().split(/[^a-z']+/).filter(Boolean); return lw.some(x => st.some(t => x.startsWith(t))) ? '' : m; }).trim();
  }
  /* zdanie zawsze w polu na 2 wersy — karta nie skacze; dłuższe zdanie mniejszą czcionką (upd316) */
  function fitSentence(el) {
    const BASE = 30, LH = 1.28, box = Math.round(2 * BASE * LH);
    el.classList.remove('long'); el.style.height = 'auto'; el.style.paddingTop = '0';
    let fs = BASE; el.style.fontSize = fs + 'px';
    while (el.scrollHeight > 2 * fs * LH + 4 && fs > 17) { fs -= 1; el.style.fontSize = fs + 'px'; }
    const h = el.scrollHeight;
    el.style.paddingTop = Math.max(0, Math.round((box - h) / 2)) + 'px'; el.style.height = box + 'px';
  }
  function fitPrompt(it, ph) {
    const main = document.querySelector('main.ex-card'); if (!main) return;
    main.querySelectorAll('.prompt-word').forEach(el => {
      if (ph === 'answer' && it && it.w && it.w.answers) { const t = plNoLeak(el.textContent, it.w.answers); if (t && t !== el.textContent) el.textContent = t; }
      const n = el.textContent.length; el.classList.toggle('long', n > 22 && n <= 40); el.classList.toggle('xlong', n > 40);
    });
    main.querySelectorAll('.sentence:not(.tsent):not(.pop-s)').forEach(fitSentence);
  }
  /* stały układ: rząd po odpowiedzi w tym samym stylu i miejscach co przed; ramka karty nie zmienia wysokości (upd320) */
  const FB_IC = {
    exBtn: ['E', '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 21H20"/><path d="M9 8h7M9 11.5h5"/>', 'Wyjaśnij'],
    simpBtn: ['Z', '<path d="M4 7h16M7 12h10M10 17h4"/>', 'Uprość zdanie'],
    hardBtn: ['T', '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.8 2.5-5 .3 1.7 1 2.6 2 3 .4-3-.3-5.7.5-8z"/>', 'Trudne — niech wraca częściej'],
    known: ['Alt+↵', '<path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.3"/>', 'Umiem to — nie pokazuj']
  };
  const FB_LB = { exBtn: 'Wyjaśnij', simpBtn: 'Uprość', hardBtn: 'Trudne', known: 'Umiem to' };
  function fbControls() {
    const row = document.querySelector('main.ex-card .ctl-row.eq'); if (!row) return;
    row.classList.remove('eq'); row.classList.add('icn', 'fbr');
    const nx = row.querySelector('#next');
    const ex = row.querySelector('#exBtn');
    Object.keys(FB_IC).forEach(id => {
      const b = row.querySelector('#' + id); if (!b) return;
      const [k, svg, tt] = FB_IC[id];
      b.title = (id === 'exBtn' && S.exOpen ? 'Zwiń wyjaśnienie' : id === 'hardBtn' && b.classList.contains('pressed') ? 'Oznaczone jako trudne — kliknij, by zdjąć' : tt) + ' (' + k.replace('↵', 'Enter') + ')';
      b.classList.add('ci');
      b.dataset.tip = b.title.replace(/ \(([^)]*)\)$/, ' · $1'); b.removeAttribute('title');
      if (id === 'exBtn' && askMode()) b.dataset.tip = 'Dopytaj AI · E';
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + svg + '</svg><span class="lb">' + (id === 'exBtn' && askMode() ? 'Dopytaj' : FB_LB[id]) + '</span>';
    });
    // te same miejsca co przed odpowiedzią: [Zgaduję|Wyjaśnij] | [Podpowiedź|Trudne] [Umiem to] [Nie wiem|Wyjaśnij] … [Sprawdź|Dalej]
    // upd333: pomoc po lewej [Wyjaśnij][Trudne][Uprość] … po prawej [Umiem to][Dalej] — Umiem to zawsze w tym samym miejscu
    const hd = row.querySelector('#hardBtn'), kn = row.querySelector('#known'), sp = row.querySelector('#simpBtn');
    [ex, sp, hd, kn, nx].forEach(b => b && b.remove());
    row.querySelectorAll('.vsep, .ghost').forEach(x => x.remove());
    [ex, hd, sp].forEach(b => b && row.append(b));
    knownRight(row, kn, nx);
  }
  function knownRight(row, kn, end) {
    if (!end) { end = document.createElement('span'); end.className = 'btn ghost endg'; end.setAttribute('aria-hidden', 'true'); }
    row.append(end);
    if (kn) { kn.classList.add('kn-r'); row.insertBefore(kn, end); }
    row.querySelectorAll('.vsep').forEach(v => { if (v === row.firstElementChild || v.nextElementSibling === kn || v.nextElementSibling === end || (v.previousElementSibling && v.previousElementSibling.classList.contains('vsep'))) v.remove(); });
  }
  function keepCardFrame(ph) {
    const main = document.querySelector('main.ex-card'); if (!main || !S) return;
    const key = S.pos + ':' + (cur() ? cur().id : '');
    main.style.minHeight = ''; let h = main.offsetHeight;
    if (S.frameKey !== key) { S.frameKey = key; S.frameH = h; return; }
    if (h < S.frameH) { main.style.minHeight = S.frameH + 'px'; return; }
    /* upd332: komunikat po odpowiedzi nie powiększa ramki — przewija się w środku */
    const fb = ph === 'feedback' && main.querySelector(':scope > .fb');
    if (fb && h > S.frameH) { // upd338: najpierw lekko mniejsza czcionka, przewijanie dopiero na końcu
      for (const t of ['tight1', 'tight2']) { fb.classList.remove('tight1'); fb.classList.add(t); h = main.offsetHeight; if (h <= S.frameH) return; }
      const room = fb.offsetHeight - (h - S.frameH);
      if (room >= 60) { fb.style.maxHeight = room + 'px'; fb.style.overflowY = 'auto'; return; }
    }
    S.frameH = Math.max(S.frameH, h);
  }
  /* głośnik w ćwiczeniu jako owal: UK/US + ikonka z obwódką (róż = kobieta, niebieski = mężczyzna) (upd330) */
  function vcPill(c) {
    const sp = document.querySelector('main.ex-card #speak'), main = document.querySelector('main.ex-card');
    if (!sp || !main || !Speech.gOn() || getComputedStyle(sp).position !== 'absolute') return;
    const L = voiceCycle(), i = S.vcKey === S.pos + ':' + c.id ? S.vcI || 0 : 0, lab = L[i][1];
    sp.classList.add('vcp'); main.classList.add('has-vcp');
    sp.innerHTML = '<b>' + lab.slice(0, 2) + '</b><span class="vci ' + (lab.indexOf('♀') >= 0 ? 'f' : 'm') + '">' + IC.speaker + '</span>';
    sp.dataset.tip = 'Odsłuchaj · kliknij znowu — inny lektor (Alt+S)'; sp.removeAttribute('title');
  }
  /* 4 lektorzy do przełączania w ćwiczeniu; główny pierwszy (upd329) */
  function voiceCycle() {
    const st = D().settings, main = st.gVoice || 'en-GB-Chirp3-HD-Charon';
    const four = [[st.gUKm || 'en-GB-Chirp3-HD-Charon', 'UK ♂'], [st.gUKf || 'en-GB-Chirp3-HD-Aoede', 'UK ♀'], [st.gUSm || 'en-US-Chirp3-HD-Charon', 'US ♂'], [st.gUSf || 'en-US-Chirp3-HD-Aoede', 'US ♀']];
    const lab = v => (/^en-GB/.test(v) ? 'UK' : 'US') + ' ' + ((Speech.GVOICES.find(x => x[0] === v) || [, ''])[1].indexOf('kobieta') >= 0 ? '♀' : '♂');
    const out = [[main, lab(main)]]; four.forEach(x => { if (x[0] !== main) out.push(x); });
    return out;
  }
  /* pomocnicze przyciski jako ikonki ze skrótem w środku; Sprawdź zawsze ostatni po prawej, jeden rząd */
  const CTL_IC = {
    unsure: ['Alt+N', '<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="9" cy="9" r="1.1" fill="currentColor"/><circle cx="15" cy="15" r="1.1" fill="currentColor"/><circle cx="15" cy="9" r="1.1" fill="currentColor"/><circle cx="9" cy="15" r="1.1" fill="currentColor"/>'],
    undo: ['⌫', '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>'],
    hint: ['Alt+P', '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>'],
    known: ['Alt+↵', '<path d="M5 12.5l4.5 4.5L19 7.5" stroke="#4E8A5D" stroke-width="2.3"/>'],
    idk: ['Alt+W', '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17h.01"/>'],
    skip: ['Alt+K', '<path d="M5 6l7 6-7 6M13 6l7 6-7 6"/>']
  };
  const CTL_LB = { unsure: 'Zgaduję', undo: 'Cofnij', hint: 'Podpowiedź', known: 'Umiem to', idk: 'Nie wiem', skip: 'Pomiń' };
  const CTL_TT = { unsure: 'Zgaduję — nie jestem pewien', undo: 'Cofnij', known: 'Umiem to — nie pokazuj', idk: 'Nie wiem', skip: 'Nie mogę teraz mówić — pomiń' };
  function iconControls() {
    const row = document.querySelector('main.ex-card .ctl-row:not(.eq)');
    if (!row) return;
    row.classList.add('icn'); S.hadUnsure = !!row.querySelector('#unsure'); S.hadUndo = !!row.querySelector('#undo');
    Object.keys(CTL_IC).forEach(id => {
      const b = row.querySelector('#' + id); if (!b) return;
      const [k, svg] = CTL_IC[id];
      let tt = CTL_TT[id];
      if (id === 'hint') { const t = b.textContent.replace(/Alt\+P/, '').trim(); tt = t || 'Podpowiedź'; }
      if (id === 'unsure' && S.unsure) tt += ' (włączone)';
      b.title = tt + ' (' + k.replace('↵', 'Enter') + ')'; b.setAttribute('aria-label', tt);
      b.classList.add('ci');
      b.dataset.tip = tt + ' · ' + k.replace('↵', 'Enter'); b.removeAttribute('title');
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + svg + '</svg><span class="lb">' + CTL_LB[id] + '</span>';
    });
    const chk = row.querySelector('#check');
    if (chk) chk.removeAttribute('style');
    knownRight(row, row.querySelector('#known'), chk);
  }

  function bindExercise(it, c) {
    const ph = S.phase, inp = $('#ans');
    const full = fullSentence(it);
    const on = (sel, fn) => { const el = $(sel); if (el) el.onclick = fn; };
    on('#quit', () => finishSession(false));
    const speakFn = () => {
      if (Speech.gOn()) { // każde kolejne kliknięcie = inny lektor (UK ♂, UK ♀, US ♂, US ♀); nowe ćwiczenie = lektor główny (upd329)
        const L = voiceCycle(), key = S.pos + ':' + c.id;
        if (S.vcKey !== key) { S.vcKey = key; S.vcI = 0; } else S.vcI = (S.vcI + 1) % L.length;
        Speech.setOver(L[S.vcI][0]); vcPill(c);
        setTimeout(() => Speech.setOver(''), 0);
      }
      if ((it.type === 'cloze' || it.type === 'choice') && ph !== 'feedback') { const [a, b] = splitSentence(it.w.s); Speech.speak([a, b]); }
      else if (it.type === 'dictation' && it.fast && ph === 'answer') { if (S.plays >= 1) { toast('W tym trybie tylko jedno odsłuchanie.'); return; } S.plays++; Speech.speak(full, (D().settings.rate || 0.95) * 1.15); }
      else Speech.speak(full);
    };
    on('#speak', speakFn);
    on('#reMic', retrySpeak);
    on('#topicBtn', () => openTopic(it));
    on('#hardBtn', () => hardAsk(c));
    $$('[data-slearn]').forEach(b => b.onclick = () => sideMark(+b.dataset.slearn, 'learn', it));
    $$('[data-styp]').forEach(b => b.onclick = () => sideMark(+b.dataset.styp, 'typo', it));
    const keepAnswer = () => { if (inp && !inp.disabled) S.answer = inp.value; };
    const toggleUnsure = () => { keepAnswer(); S.unsure = !S.unsure; try { Sound.tick(S.unsure); } catch (e) { } renderExercise(); }; // upd458: tik przełącznika
    if (ph === 'answer') {
      if (inp) {
        inp.oninput = () => { S.answer = inp.value; if (S.emptyPrompt) { S.emptyPrompt = false; const h = app.querySelector('.hint[role=status]'); if (h) h.remove(); } autoCheck(it, c); };
        inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length);
      }
      on('#unsure', toggleUnsure);
      on('#check', () => submit(false));
      on('#known', markKnown);
      on('#idk', dontKnow);
      on('#hint', () => showHint(it));
      on('#slow', () => Speech.speak(full, (D().settings.rate || 0.95) * 0.7));
      on('#undo', orderBack);
      $$('[data-ins]').forEach(b => b.onclick = () => { const i = +b.dataset.ins; S.ins = i >= S.order.length ? null : i; renderExercise(); });
      on('#skip', skipCard);
      on('#mic', it.type === 'translate' || it.type === 'tense_t' ? toggleDictate : toggleListen);
      $$('[data-topt]').forEach(b => b.onclick = () => pickTenseOpt(it, +b.dataset.topt));
      $$('[data-copt]').forEach(b => b.onclick = () => pickChoice(it, +b.dataset.copt));
      on('#plRetry', () => { delete PL_ERR[it.id]; renderExercise(); });
      $$('[data-popt]').forEach(b => b.onclick = () => pickParticle(it, +b.dataset.popt));
      $$('[data-tile]').forEach(b => b.onclick = () => pickTile(+b.dataset.tile));
      $$('[data-un]').forEach(b => b.onclick = () => { const u = +b.dataset.un; S.order.splice(u, 1); if (S.ins != null) { if (u < S.ins) S.ins--; if (S.ins >= S.order.length) S.ins = null; } renderExercise(); });
      $$('[data-tok]').forEach(b => b.onclick = () => pickToken(it, +b.dataset.tok));
      if (it.type === 'dictation' && !S.autoPlayed) { S.autoPlayed = true; setTimeout(() => { if (cur() === c && S.phase === 'answer') speakFn(); }, 350); }
    } else if (ph === 'feedback') {
      on('#next', next);
      on('#known', markKnown);
      on('#ygBtn', () => openFilms(it.w.answers[0]));
      const exToggle = () => { if (S.exOpen) { S.exOpen = false; renderExplainPanel(it); const b = $('#exBtn'); if (b) { b.classList.remove('pressed'); b.dataset.tip = 'Wyjaśnij · E'; } } else { openExplain(it); const b = $('#exBtn'); if (b) { b.classList.add('pressed'); b.dataset.tip = 'Zwiń wyjaśnienie · E'; } } };
      on('#exBtn', exToggle);
      on('#simpBtn', () => simplifyCurrent(it));
      on('#repBtn', () => reportToggle(it));
      on('#trashBtn', () => trashAsk(it));
      if (S.rep) renderReportPanel(it);
      S.exToggle = exToggle;
      if (S.exOpen) renderExplainPanel(it);
      if ($('#ygX')) $('#ygX').onclick = () => ygClose();
      if (S.ygOpen) { const q = ygQuery(it.w); ygMount(q, q === it.w.answers[0] ? {} : { onFetch: e => { if (!e.totalResult && S && S.ygOpen) ygMount(it.w.answers[0]); } }); }
    }

    keyHandler = e => {
      if (e.repeat || !S) return;
      const p = S.phase;
      if (S.trashAsk) { e.preventDefault(); if (e.key === 'Enter') trashDo(it, c); else if (e.key === 'Escape') trashCancel(); return; } // upd341
      if (e.key === 'Escape' && S.ygOpen) { e.preventDefault(); ygClose(); return; } // upd449: Esc zamyka okienko filmów
      if (e.key === 'Escape') { e.preventDefault(); if (S.listening) stopListening(); finishSession(false); return; }
      if (p === 'answer') {
        if (altKey(e, 'KeyU') || (e.key === 'Enter' && e.altKey && !e.ctrlKey && !e.metaKey)) { e.preventDefault(); markKnown(); return; }
        if (altKey(e, 'KeyW')) { e.preventDefault(); dontKnow(); return; }
        if (altKey(e, 'KeyN') && $('#unsure')) { e.preventDefault(); toggleUnsure(); return; }
        if (altKey(e, 'KeyP')) { e.preventDefault(); showHint(it); return; }
        if (altKey(e, 'KeyS') && $('#speak') && !$('#speak').hidden) { e.preventDefault(); speakFn(); return; }
        if (it.type === 'choice' && !e.altKey && !e.ctrlKey && !e.metaKey) {
          if (/^[1-4]$/.test(e.key)) { e.preventDefault(); pickChoice(it, +e.key - 1); }
          return;
        }
        if (it.type === 'tense_c' && !e.altKey && !e.ctrlKey && !e.metaKey) {
          if (/^[1-4]$/.test(e.key)) { e.preventDefault(); pickTenseOpt(it, +e.key - 1); }
          return;
        }
        if (it.type === 'tense_t' && altKey(e, 'KeyM') && $('#mic')) { e.preventDefault(); toggleDictate(); return; }
        if (it.type === 'particle' && !e.altKey && !e.ctrlKey && !e.metaKey) {
          if (/^[1-4]$/.test(e.key)) { e.preventDefault(); pickParticle(it, +e.key - 1); }
          return;
        }
        if (it.type === 'translate') {
          if (altKey(e, 'KeyM') && $('#mic')) { e.preventDefault(); toggleDictate(); return; }
          if (altKey(e, 'KeyK') && $('#skip')) { e.preventDefault(); skipCard(); return; }
        }
        if (it.type === 'speak') {
          if (altKey(e, 'KeyK')) { e.preventDefault(); skipCard(); return; }
          if ((e.code === 'Space' || altKey(e, 'KeyM') || (plainKey(e, 'KeyM') && S.spPend)) && !typingInField()) { e.preventDefault(); toggleListen(); return; }
          if (e.key === 'Enter' && !e.altKey && S.spPend && !S.listening && !onButton()) { e.preventDefault(); confirmSpeak(); return; }
          return;
        }
        if (it.type === 'order' && !typingInField() && !e.altKey && !e.ctrlKey && !e.metaKey) {
          if (/^[0-9]$/.test(e.key)) { e.preventDefault(); const k = e.key === '0' ? 9 : +e.key - 1; if (k < S.tiles.tiles.length) pickTile(k); return; }
          if (e.key === 'Backspace') { e.preventDefault(); orderBack(); return; }
          if (e.key === 'ArrowLeft') { e.preventDefault(); orderMove(-1); return; }
          if (e.key === 'ArrowRight') { e.preventDefault(); orderMove(1); return; }
          if (e.key === 'Home') { e.preventDefault(); S.ins = S.order.length ? 0 : null; renderExercise(); return; }
          if (e.key === 'End') { e.preventDefault(); S.ins = null; renderExercise(); return; }
          if (e.key === 'Enter' && !onButton()) { e.preventDefault(); submit(e.shiftKey); return; }
          return;
        }
        if (it.type === 'error' && S.errSel == null && !e.altKey && !e.ctrlKey && !e.metaKey) {
          const n = S.errTok.tokens.length;
          if (e.key === 'ArrowRight') { e.preventDefault(); S.errCursor = (S.errCursor + 1) % n; renderExercise(); return; }
          if (e.key === 'ArrowLeft') { e.preventDefault(); S.errCursor = (S.errCursor - 1 + n) % n; renderExercise(); return; }
          if ((e.key === 'Enter' || e.code === 'Space') && !onButton()) { e.preventDefault(); pickToken(it, S.errCursor); return; }
          if (/^[0-9]$/.test(e.key)) { const k = e.key === '0' ? 9 : +e.key - 1; if (k < n) { e.preventDefault(); pickToken(it, k); } return; }
          return;
        }
        if (e.key === 'Enter' && !onButton()) { e.preventDefault(); submit(e.shiftKey); }
        return;
      }
      if (p === 'feedback') {
        if (altKey(e, 'KeyS') || plainKey(e, 'KeyS')) { e.preventDefault(); speakFn(); return; }
        if ((plainKey(e, 'KeyM') || altKey(e, 'KeyM')) && $('#reMic')) { e.preventDefault(); retrySpeak(); return; }
        if (plainKey(e, 'KeyR') && !S.ygOpen && AI.enabled() && !it.topic && !S.topicId) { e.preventDefault(); openTopic(it); return; }
        if (plainKey(e, 'KeyT') && $('#hardBtn')) { e.preventDefault(); hardAsk(c); return; }
        if (plainKey(e, 'KeyL') && S.fb && S.fb.side && S.fb.side.length) { const sel = S.fb.sideSel || {}, i = S.fb.side.findIndex((_, j) => !sel[j]); if (i >= 0) { e.preventDefault(); sideMark(i, 'learn', curView(c)); return; } }
        if (plainKey(e, 'KeyH') && $('#hkBtn')) { e.preventDefault(); $('#hkBtn').click(); return; }
        if ((altKey(e, 'KeyU') || plainKey(e, 'KeyU') || (e.key === 'Enter' && e.altKey)) && $('#known')) { e.preventDefault(); markKnown(); return; }
        if (plainKey(e, 'KeyE') && $('#exBtn') && S.exToggle) { e.preventDefault(); S.exToggle(); return; }
        if (plainKey(e, 'KeyZ') && $('#simpBtn')) { e.preventDefault(); simplifyCurrent(it); return; }
        if (plainKey(e, 'KeyX') && $('#repBtn')) { e.preventDefault(); reportToggle(it); return; }
        if (e.key === 'Delete' && $('#trashBtn')) { e.preventDefault(); trashAsk(it); return; }
        if ((altKey(e, 'KeyV') || plainKey(e, 'KeyV')) && it.w && !it.fromText) { e.preventDefault(); if (S.ygOpen) ygClose(); else openFilms(it.w.answers[0]); return; }
        if (S.ygOpen && plainKey(e, 'ArrowRight')) { e.preventDefault(); ygCmd('next'); return; }
        if (S.ygOpen && plainKey(e, 'ArrowLeft')) { e.preventDefault(); ygCmd('previous'); return; }
        if (S.ygOpen && plainKey(e, 'KeyR')) { e.preventDefault(); ygCmd('replay'); return; }
        if (e.key === 'Enter' && !onButton()) { e.preventDefault(); next(); }
      }
    };
  }

  /* Zatwierdzaj automatycznie: odpowiedź identyczna z wzorcem → od razu „Dobrze”, bez Entera */
  function isExactAnswer(it, ans) {
    if (!ans || !ans.trim()) return false;
    if (it.type === 'cloze') return it.w.answers.map(U.norm).includes(U.norm(ans));
    if (it.type === 'pvwrite') { const sp = pvSplit(it.w); return U.norm(ans).replace(new RegExp('^' + escapeRe(sp.verb) + '\\s+'), '') === sp.part; }
    if (it.type === 'error') return S.errSel != null && U.norm(ans) === U.norm(it.g.correct);
    if (it.type === 'tense_w' && it.ts) return it.ts.correct.some(x => contractions(x) === contractions(ans));
    if (it.type === 'tense_t' && it.ts) return contractions(ans).replace(/[.!?]+$/, '') === contractions(it.ts.full).replace(/[.!?]+$/, '');
    if (it.type === 'translate') return U.norm(ans) === U.norm(fullSentence(it));
    if (it.type === 'dictation') return wordsOf(ans).join(' ') === wordsOf(fullSentence(it)).join(' ');
    return false;
  }
  let autoTimer = 0;
  function autoCheck(it, c) {
    clearTimeout(autoTimer);
    if (D().settings.autoOk === false || !S || S.phase !== 'answer' || !isExactAnswer(it, S.answer)) return;
    const sess = S;
    autoTimer = setTimeout(() => {
      if (S !== sess || cur() !== c || S.phase !== 'answer') return;
      const inp = $('#ans'); if (inp) S.answer = inp.value;
      if (isExactAnswer(it, S.answer)) submit(false);
    }, 300);
  }

  function hintBtn(first, cls) { const lv = S.hint || 0; return '<button class="btn' + (cls ? ' ' + cls : '') + '" id="hint"' + (lv >= 2 ? ' disabled' : '') + '>' + (lv === 0 ? first : 'Więcej pomocy') + ' ' + K('Alt+P') + '</button>'; }
  function showHint(it) {
    if (S.phase !== 'answer') return;
    const lv = S.hint || 0, inp = $('#ans');
    if (inp) S.answer = inp.value;
    const swap = o => { S.view = Object.assign({}, it, o); };
    const LBL2 = 'POMOC · ';
    if (it.type === 'order') {
      const T2 = S.tiles; let p = 0;
      while (p < S.order.length && T2.tiles[S.order[p]].t === T2.correct[p]) p++;
      S.order = S.order.slice(0, p); S.ins = null;
      if (p < T2.correct.length) { const k = T2.tiles.findIndex((x, idx) => x.t === T2.correct[p] && !S.order.includes(idx)); if (k >= 0) S.order.push(k); }
      S.hint = Math.min(2, lv + 1); S.orderIncomplete = false; renderExercise(); return;
    }
    if (lv >= 2) return;
    if (lv === 0) {
      S.hint = 1;
      if (it.type === 'pvwrite') { const vb = pvSplit(it.w).verb; S.answer = U.norm(S.answer || '').replace(new RegExp('^' + escapeRe(vb) + '\\s*'), ''); }
      if (it.type === 'dictation') Speech.speak(fullSentence(it), (D().settings.rate || 0.95) * 0.7);
      renderExercise(); return;
    }
    S.hint = 2;
    if (it.type === 'cloze') { S.chOpts = null; swap({ type: 'choice', stepLabel: LBL2 + '4 PROPOZYCJE' }); }
    else if (it.type === 'pvwrite') { S.pvOpts = null; swap({ type: 'particle', stepLabel: LBL2 + '4 PROPOZYCJE' }); }
    else if (it.type === 'tense_w') { S.tnOpts = null; swap({ type: 'tense_c', stepLabel: LBL2 + '4 FORMY' }); }
    else if (it.type === 'tense_t') { swap({ type: 'tense_w', stepLabel: LBL2 + 'WPISZ FORMĘ' }); S.answer = ''; }
    else if (it.type === 'translate') { S.tiles = null; S.order = []; S.ins = null; swap({ type: 'order', plPrompt: it.pl, stepLabel: LBL2 + 'KAFELKI' }); }
    else if (it.type === 'dictation') swap({ hintLetters: true, stepLabel: LBL2 + 'PIERWSZE LITERY' });
    else if (it.type === 'error') { if (S.errTok) S.errSel = S.errTok.span[0]; }
    else if (it.type === 'speak') swap({ readAloud: true, fromPl: false, stepLabel: LBL2 + 'PRZECZYTAJ' });
    renderExercise();
  }
  function pickParticle(it, i) {
    if (!S || S.phase !== 'answer' || !S.pvOpts || i >= S.pvOpts.length) return;
    const ans = S.pvOpts[i], part = pvSplit(it.w).part, el = (Date.now() - S.cardStart) / 1000;
    if (ans === part) return applyOutcome(cur(), it, 'exact', el, { ans });
    judgeAlt(it, pvSplit(it.w).verb + ' ' + ans, ans, el, ans);
  }
  function pickTile(k) {
    if (S.phase !== 'answer' || S.order.includes(k)) return;
    if (S.ins == null || S.ins >= S.order.length) { S.order.push(k); S.ins = null; }
    else { S.order.splice(S.ins, 0, k); S.ins++; }
    S.emptyPrompt = false; S.orderIncomplete = false;
    renderExercise();
    orderAutoCheck();
  }
  /* wszystkie kafelki ułożone i dobrze → sprawdza samo (jak przy pisaniu; wyłącza „Zatwierdzaj automatycznie” w Ustawieniach) */
  function orderAutoCheck() {
    if (D().settings.autoOk === false || !S || S.phase !== 'answer' || !S.tiles || S.order.length !== S.tiles.n) return;
    const got = U.norm(S.order.map(k => S.tiles.tiles[k].t).join(' ')), want = U.norm(S.tiles.correct.join(' '));
    if (got !== want) return;
    const sess = S, c = cur();
    setTimeout(() => { if (S === sess && cur() === c && S.phase === 'answer' && S.order.length === S.tiles.n) submit(false); }, 350);
  }
  /* usuń słowo przed kursorem (Backspace / Cofnij) */
  function orderBack() {
    const at = S.ins == null ? S.order.length : S.ins;
    if (at <= 0) return;
    S.order.splice(at - 1, 1);
    if (S.ins != null) S.ins = at - 1 >= S.order.length ? null : at - 1;
    S.orderIncomplete = false; renderExercise();
  }
  function orderMove(d) {
    const at = S.ins == null ? S.order.length : S.ins, nx = Math.max(0, Math.min(S.order.length, at + d));
    S.ins = nx >= S.order.length ? null : nx; renderExercise();
  }
  function pickToken(it, k) {
    if (S.phase !== 'answer' || S.errSel != null) return;
    const [s0, s1] = S.errTok.span;
    if (k >= s0 && k <= s1) { S.errSel = k; S.answer = ''; renderExercise(); return; }
    applyOutcome(cur(), it, 'wrongplace', (Date.now() - S.cardStart) / 1000, { picked: S.errTok.tokens[k] });
  }
  function skipCard() {
    if (!S || S.phase !== 'answer') return;
    if (S.listening) stopListening();
    { const it0 = itemFor(cur().id); if (it0 && it0.type === 'speak') { NOSPEAK_UNTIL = Date.now() + 10 * 60000; for (let i = S.queue.length - 1; i > S.pos; i--) { const x = itemFor(S.queue[i].id); if (x && x.type === 'speak') S.queue.splice(i, 1); } toast('Przez 10 minut bez ćwiczeń z mówieniem.', 2500); } }
    if (S.boss) S.bossHit[cur().id] = 1;
    S.queue.splice(S.pos, 1);
    resetCardState();
    if (S.boss && Object.keys(S.bossHit).length >= S.bossMax) { S.bossWon = true; return finishSession(true); }
    if (S.pos >= S.queue.length) return finishSession(true);
    renderExercise();
  }
  /* program otwarty jako plik (file://) — Chrome nie zapamiętuje wtedy zgody na mikrofon i pyta za każdym razem */
  const FILE_MODE = location.protocol === 'file:';
  function micHint() { return FILE_MODE ? '<div class="hint mic-hint">Chrome pyta o mikrofon za każdym razem, bo program jest otwarty jako plik. Uruchom go przez <b>Uruchom.bat</b> (adres <b>localhost:8642</b>) i raz kliknij „Zezwalaj” — wtedy zapamięta.</div>' : ''; }
  function recogMsg(err) {
    if (err === 'not-allowed' && FILE_MODE) return 'Brak zgody na mikrofon. Program jest otwarty jako plik — uruchom go przez Uruchom.bat (localhost:8642), wtedy Chrome zapamięta zgodę.';
    return ({
      'not-allowed': 'Brak dostępu do mikrofonu. Kliknij ikonę kłódki/mikrofonu w pasku adresu i ustaw „Mikrofon: Zezwalaj” (nie „tylko tym razem”) — albo pomiń to ćwiczenie.',
      'service-not-allowed': 'Przeglądarka nie pozwala na rozpoznawanie mowy. Spróbuj w Chrome albo Edge.',
      'no-speech': 'Nic nie usłyszałem — naciśnij Spację i spróbuj jeszcze raz.',
      'network': 'Rozpoznawanie mowy wymaga połączenia z internetem.',
      'audio-capture': 'Nie znaleziono mikrofonu.',
      'unsupported': 'Ta przeglądarka nie rozpoznaje mowy — użyj Chrome albo Edge.',
      'start': 'Nie udało się uruchomić mikrofonu — spróbuj jeszcze raz.'
    })[err] || ('Błąd rozpoznawania mowy: ' + err);
  }
  /* upd361: „Powiedz to” — nagranie i ocena wymowy w Azure względem zdania wzorcowego (rozpoznawanie Google poprawiało słowa z kontekstu) */
  /* upd454: ocena wymowy, potem (po kolei — darmowy Azure F0 odrzuca dwa zapytania naraz: błąd 429) ślepe rozpoznanie; przy 429 jedna ponowna próba po 1,2 s */
  async function azAssessAndCheck(wav, full) {
    const r = await Pron.assess(wav, full, 'en-GB');
    let bl = null;
    for (let k = 0; k < 2 && !bl; k++) {
      try { bl = await Pron.recognize(wav, 'en-GB'); S.azBlind = bl && bl.text ? 'ok' : 'pusto'; }
      catch (e) { S.azBlind = 'błąd: ' + e.message; if (!/429/.test(e.message) || k) break; await new Promise(res => setTimeout(res, 1200)); }
    }
    return [r, bl];
  }
  function azSpeakJudge(r, it, bl, full) {
    const ws = (r.words || []).filter(x => x.err !== 'Insertion');
    let tgt = null;
    for (const a of it.w.answers) {
      const toks = U.norm(a).split(/\s+/).filter(Boolean); if (!toks.length) continue;
      for (let i = 0; i + toks.length <= ws.length && !tgt; i++) if (toks.every((t, j) => U.norm(ws[i + j].w) === t)) tgt = ws.slice(i, i + toks.length);
      if (tgt) break;
    }
    const tOk = tgt ? tgt.every(x => x.err !== 'Omission' && (x.score || 0) >= 60) : (r.completeness || 0) >= 80;
    const sc = r.score || 0, comp = r.completeness == null ? 100 : r.completeness;
    const m = tOk && sc >= 80 && comp >= 80 ? 'exact' : tOk && sc >= 60 ? 'typo' : 'wrong';
    let heard = (r.words || []).filter(x => x.err !== 'Omission').map(x => x.w).join(' ');
    /* upd452: ślepe rozpoznanie — jeśli słowa z lekcji w ogóle nie było, to „Jeszcze nie”, niezależnie od oceny wymowy */
    let said = '', mm = m, tOk2 = tOk;
    if (bl && bl.text) {
      const toksOf = s => U.norm(s).split(/\s+/).filter(Boolean), has = (hay, nd) => { for (let i = 0; i + nd.length <= hay.length; i++) if (nd.every((x, j) => hay[i + j] === x)) return true; return false; };
      const cands = [bl.text].concat(bl.alts || []).map(toksOf);
      const found = it.w.answers.some(a => { const nd = toksOf(a); return nd.length && cands.some(h => has(h, nd)); });
      if (!found) { const ref = toksOf(full || ''); said = toksOf(bl.text).filter(x => ref.indexOf(x) < 0).join(' '); mm = 'wrong'; tOk2 = false; }
      heard = bl.text;
    }
    return { m: mm, heard, hasTarget: tOk2, said, score: sc, words: (r.words || []).filter(x => x.err !== 'Insertion').map(x => ({ w: x.w, s: x.err === 'Omission' ? 0 : (x.score || 0), om: x.err === 'Omission' })) };
  }
  /* słowa zdania pokolorowane według oceny Azure: zielone 80+, żółte 60–79, czerwone poniżej, przekreślone — pominięte */
  function azWordsHtml(ws) { return (ws || []).map(x => '<span class="azw ' + (x.om ? 'om' : x.s >= 80 ? 'g' : x.s >= 60 ? 'y' : 'r') + '" title="' + (x.om ? 'pominięte' : 'wymowa ' + x.s) + '">' + esc(x.w) + '</span>').join(' '); }
  /* upd364: odsłuchanie dokładnie tego nagrania, które poszło do oceny Azure + co Azure rozpoznał */
  let myWav = null, myWavAudio = null;
  function keepWav(wav) { myWav = wav; }
  function myWavHtml(heard) {
    if (!myWav) return '';
    const sec = Math.max(0, (myWav.size - 44) / 32000);
    return '<div class="mywav"><button type="button" class="btn small" data-mywav>' + IC.speaker + 'Moje nagranie ' + K('O') + '</button><span>' + sec.toFixed(1).replace('.', ',') + ' s' + (heard != null ? ' · Azure usłyszał: „<b lang="en">' + esc(heard || '—') + '</b>”' + (S && S.azBlind ? ' <i class="az-bl" title="Sprawdzenie słowa bez wzorca (upd453)">' + (S.azBlind === 'ok' ? '✓ sprawdzone bez wzorca' : 'sprawdzenie słowa: ' + esc(S.azBlind)) + '</i>' : '') : '') + '</span></div>';
  }
  function playMyWav() { if (!myWav) return; try { if (myWavAudio) { myWavAudio.pause(); URL.revokeObjectURL(myWavAudio.src); } myWavAudio = new Audio(URL.createObjectURL(myWav)); myWavAudio.play(); } catch (e) { } }
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-mywav]')) { e.preventDefault(); playMyWav(); } });
  document.addEventListener('keydown', e => { if (e.code === 'KeyO' && !e.altKey && !e.ctrlKey && !e.metaKey && !e.repeat && document.querySelector('[data-mywav]') && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); e.stopPropagation(); playMyWav(); } }, true);
  /* upd363: jak w Wymowie — CZEKAJ… (mikrofon się włącza) → MÓW TERAZ ze słupkami głośności → NAGRANO, oceniam */
  function azLevel(lv, voice) { const m = document.getElementById('spLvl'); if (m) { m.classList.toggle('voice', !!voice); [...m.children].forEach((b, k) => b.style.height = Math.max(4, Math.round(lv * (10 + 18 * Math.sin((k + 1) * 1.3 + Date.now() / 120) ** 2))) + 'px'); } }
  function azPhaseHtml() {
    const ph = S && S.azPh;
    if (ph === 'prep') return '<div class="sp-az"><div class="pl-say wait">CZEKAJ…</div><div class="pl-st">Włączam mikrofon — jeszcze nie mów.</div></div>';
    if (ph === 'rec') return '<div class="sp-az"><div class="pl-say">MÓW TERAZ</div><div class="pl-lvl" id="spLvl">' + '<b></b>'.repeat(9) + '</div><div class="pl-st">Skończę po chwili ciszy albo gdy klikniesz mikrofon.</div></div>';
    if (ph === 'busy') return '<div class="sp-az"><div class="pl-say wait">NAGRANO</div><div class="pl-st">Oceniam wymowę…</div></div>';
    return '';
  }
  /* przerwanie nagrania przy wyjściu z ćwiczenia — bez wysyłania do Azure */
  function stopListening() { if (S && S.azRec) { const r = S.azRec; r.cancelled = true; S.azRec = null; S.azPh = null; S.listening = false; S.reListening = false; try { r.stop(); } catch (e) { } } else if (S && S.listening) Recog.stop(); }
  function azRecord(onDone) {
    const sess = S, c = cur(), it = curView(c), full = fullSentence(it);
    if (window.speechSynthesis) speechSynthesis.cancel();
    S.recogErr = ''; S.interim = ''; S.listening = true; S.azPh = 'prep';
    renderExercise();
    const words = full.split(/\s+/).length;
    const rec = Pron.record(words > 14 ? 20000 : 12000, azLevel, 1400, () => { if (S === sess && S.azPh === 'prep') { S.azPh = 'rec'; renderExercise(); } });
    S.azRec = rec;
    rec.then(async wav => {
      if (rec.cancelled || S !== sess || cur() !== c) return;
      S.azRec = null; S.azPh = 'busy'; renderExercise();
      try {
        keepWav(wav);
        const [r, bl] = await azAssessAndCheck(wav, full); // upd452: + ślepe rozpoznanie
        if (S !== sess || cur() !== c) return;
        const J0 = azSpeakJudge(r, it, bl, full);
        S.listening = false; S.interim = ''; S.azPh = null; S.azHeard = bl && bl.text ? bl.text : (r.heard || '');
        onDone(J0, r);
      } catch (e) {
        if (S !== sess || cur() !== c) return;
        S.listening = false; S.interim = ''; S.azPh = null; S.recogErr = 'Ocena wymowy (Azure) nie zadziałała: ' + e.message; renderExercise();
      }
    }).catch(e => {
      if (rec.cancelled || S !== sess || cur() !== c) return;
      S.azRec = null; S.listening = false; S.interim = ''; S.azPh = null; S.recogErr = e.message === 'nic nie usłyszałem' ? 'Nic nie usłyszałem — naciśnij Spację i spróbuj jeszcze raz.' : 'Mikrofon: ' + e.message; renderExercise();
    });
  }
  function toggleListen() {
    if (!S || S.phase !== 'answer') return;
    if (S.listening) { if (S.azRec) { try { S.azRec.stop(); } catch (e) { } } return; } // drugie naciśnięcie kończy nagranie wcześniej
    if (!Pron.on()) { S.recogErr = 'To ćwiczenie ocenia Azure — wpisz klucz i region w Ustawieniach (Klucze i usługi).'; renderExercise(); return; }
    const c = cur();
    azRecord(J => {
      const el = S.spPend ? S.spPend.el : (Date.now() - S.cardStart) / 1000;
      S.spPend = { m: J.m, el, heard: J.heard, score: J.score, hasTarget: J.hasTarget, az: J.score, azw: J.words, said: J.said };
      // dobra wymowa — oceniamy od razu; inaczej najpierw pokazujemy wynik (można powtórzyć, zanim program oceni)
      if (J.m === 'exact') return confirmSpeak();
      renderExercise();
    });
  }

  function confirmSpeak() {
    if (!S || S.phase !== 'answer' || !S.spPend) return;
    stopListening();
    const c = cur(), it = curView(c), P = S.spPend;
    applyOutcome(c, it, P.m, P.el, { heard: P.heard, score: P.score, hasTarget: P.hasTarget, az: P.az, azw: P.azw, said: P.said });
  }
  /* mówienie: pełna zgodność zdania (literówki rozpoznawania dopuszczalne) */
  function speakMatch(dfx) { return dfx.aOk.every(Boolean) && dfx.bOk.every(Boolean); }
  /* ćwiczenie wymowy po ocenie — kolejne próby nie zmieniają wyniku, tylko pokazują, co się zgadza */
  function retrySpeak() {
    if (!S || S.phase !== 'feedback') return;
    const sess = S, c = cur(), it = curView(c);
    if (it.type !== 'speak') return;
    if (S.reListening) { if (S.azRec) { try { S.azRec.stop(); } catch (e) { } } return; }
    if (!Pron.on()) return;
    if (window.speechSynthesis) speechSynthesis.cancel();
    S.reListening = true; S.interim = ''; S.azPh = 'prep'; renderExercise();
    const full = fullSentence(it), rec = Pron.record(full.split(/\s+/).length > 14 ? 20000 : 12000, azLevel, 1400, () => { if (S === sess && S.azPh === 'prep') { S.azPh = 'rec'; renderExercise(); } });
    S.azRec = rec;
    rec.then(async wav => {
      if (rec.cancelled || S !== sess || cur() !== c) return;
      S.azRec = null; S.azPh = 'busy'; renderExercise();
      keepWav(wav);
      const [r, bl] = await azAssessAndCheck(wav, full); S.azHeard = bl && bl.text ? bl.text : (r.heard || ''); // upd452
      if (S !== sess || cur() !== c) return;
      const J = azSpeakJudge(r, it, bl, full);
      S.reListening = false; S.interim = ''; S.azPh = null;
      if (S.fb.heard2 != null || S.fb.heard) S.fb.tries = (S.fb.tries || 0) + 1;
      S.fb.heard2 = J.heard; S.fb.az2 = J.score; S.fb.azw = J.words;
      if (J.m === 'exact') Sound.play('ok');
      renderExercise();
    }).catch(e => { if (rec.cancelled || S !== sess || cur() !== c) return; S.azRec = null; S.reListening = false; S.interim = ''; S.azPh = null; toast(e.message === 'nic nie usłyszałem' ? 'Nic nie usłyszałem — spróbuj jeszcze raz.' : 'Ocena wymowy: ' + e.message); renderExercise(); });
  }
  function dontKnow() {
    if (!S || S.phase !== 'answer') return;
    const c = cur();
    if (S.listening) stopListening();
    S.emptyPrompt = false;
    applyOutcome(c, curView(c), 'idk', 0, {});
  }
  function emptyEnter() {
    if (S.emptyPrompt) return dontKnow();
    S.emptyPrompt = true;
    renderExercise();
    shake($('#ans') || $('#built'));
  }

  /* kafelki są małymi literami i bez przecinków — AI ma oceniać tylko kolejność słów */
  const ORDER_TASK = 'Ułóż podane słowa (kafelki) w poprawne angielskie zdanie. WAŻNE: „please” na końcu zdania (come in please) lub na początku jest tak samo poprawne jak przed czasownikiem; słowa czasu (today, now, tomorrow, yesterday, then, again) na początku lub na końcu zdania też są poprawne — uznaj takie zdania. Dalej: kafelki są pisane małymi literami i nie da się dodać ani usunąć przecinków — NIE oceniaj wielkich liter ani interpunkcji, tylko to, czy kolejność słów daje poprawne, naturalne zdanie o tym samym sensie. Inna poprawna kolejność (np. zdanie podrzędne na początku: „although…, …”) jest w porządku.';
  async function submit(asUnsure) {
    if (!S || S.phase !== 'answer') return;
    const c = cur(), it = curView(c), sess = S;
    if (it.type === 'speak') { if (S.spPend && !S.listening) confirmSpeak(); return; }
    const elapsed = thinkElapsed();
    const full = fullSentence(it);
    const guard = () => S === sess && cur() === c;
    const checking = () => { S.phase = 'checking'; renderExercise(); };

    if (it.type === 'order') {
      if (!S.order.length) return emptyEnter();
      if (S.order.length < S.tiles.n) { S.orderIncomplete = true; renderExercise(); shake($('#built')); return; }
      if (asUnsure) S.unsure = true;
      const ans = orderAnswer();
      let m = U.norm(ans) === U.norm(full) ? 'exact' : 'wrong', expl = '', aiErr = '';
      const altO = D().altOrd = D().altOrd || {};
      if (m === 'wrong' && (altO[c.id] || []).indexOf(U.norm(ans)) >= 0) { m = 'ai-ok'; expl = 'Ta kolejność też jest poprawna (sprawdzone wcześniej).'; }
      /* zamienione miejscami dwie nazwy własne / liczby (np. z Gdańska do Warszawy) — zdanie dalej poprawne */
      if (m === 'wrong') {
        const tok = x => x.replace(/[.,!?;:]+$/g, '').split(/\s+/), A = tok(full), B = tok(ans), dif = [];
        if (A.length === B.length) A.forEach((w, k) => { if (w.toLowerCase() !== B[k].toLowerCase()) dif.push(k); });
        const prop = w => /^[A-ZĄĆĘŁŃÓŚŹŻ0-9]/.test(w);
        if (dif.length === 2 && dif[0] > 0 && A[dif[0]].toLowerCase() === B[dif[1]].toLowerCase() && A[dif[1]].toLowerCase() === B[dif[0]].toLowerCase() && prop(A[dif[0]]) && prop(A[dif[1]])) { m = 'ai-ok'; expl = 'Zamienione miejscami „' + A[dif[0]] + '” i „' + A[dif[1]] + '” — zdanie też jest poprawne, tylko znaczy co innego.'; }
      }
      /* upd485: „please” i słowa czasu przeniesione na początek albo koniec zdania — też poprawnie (bez pytania AI) */
      if (m === 'wrong') {
        const MOV = ['please', 'today', 'tomorrow', 'yesterday', 'now', 'then', 'again', 'sometimes', 'here'];
        const tk = x => x.toLowerCase().replace(/[.,!?;:]+/g, ' ').split(/\s+/).filter(Boolean), A = tk(full), B = tk(ans);
        for (const w of MOV) {
          const ia = A.indexOf(w), ib = B.indexOf(w);
          if (ia < 0 || ib < 0 || ia === ib || (ib !== 0 && ib !== B.length - 1)) continue;
          const A2 = A.slice(), B2 = B.slice(); A2.splice(ia, 1); B2.splice(ib, 1);
          if (A2.join(' ') === B2.join(' ')) { m = 'ai-ok'; expl = '„' + w + '” w innym miejscu — też poprawnie. Wzór: ' + full; altO[c.id] = (altO[c.id] || []).concat([U.norm(ans)]); break; }
        }
      }
      if (m === 'wrong' && AI.enabled()) {
        checking();
        try { const r = await AI.checkSentence(ORDER_TASK, full, ans); expl = r.explanation; if (r.acceptable) { m = 'ai-ok'; altO[c.id] = (altO[c.id] || []).concat([U.norm(ans)]); } }
        catch (e) { aiErr = AI.humanError(e); m = 'ai-ok'; S.unsure = true; expl = 'Nie mogłem sprawdzić tej kolejności (AI niedostępne) — liczę jako „niepewne”, bez kary.'; }
        if (!guard()) return;
      }
      return applyOutcome(c, it, m, elapsed, { ans, expl, aiErr });
    }

    if (it.type === 'error' && S.errSel == null) return;
    const inp = $('#ans');
    const ans = inp ? inp.value : S.answer;
    S.answer = ans;
    if (!ans.trim()) return emptyEnter();
    if (asUnsure) S.unsure = true;

    if (it.type === 'choice') return;
    if (it.type === 'pvwrite') return submitPvWrite(it, asUnsure);
    if (it.ts) return submitTense(it, c, asUnsure, elapsed, guard, checking);
    if (it.type === 'translate') {
      if (S.listening) Recog.stop();
      let m = U.norm(ans) === U.norm(full) ? 'exact' : 'wrong', expl = '', aiErr = '', better = '', wordOk = null, side = [], pts = [], probOk, probNote = '';
      const sx = it.stub ? stubs()[it.stub] : null, prob = sx ? { wrong: sx.wrong, right: sx.right, rule: sx.rule } : null;
      const lw = it.vw || (!it.stub && !it.fromText && it.w && it.w.answers && it.w.answers[0] ? it.w.answers[0] : '');
      if (m === 'wrong') {
        if (AI.enabled()) {
          checking();
          try {
            const r = await AI.judgeTranslation(it.pl, full, ans.trim(), '', !!S.spoken, lw, prob);
            expl = r.explanation; better = r.better; wordOk = r.wordOk; side = r.side || []; pts = r.points || []; probOk = r.problemOk; probNote = r.problemNote || '';
            m = r.verdict === 'natural' ? 'ai-ok' : r.verdict === 'understandable' ? 'typo' : 'wrong';
          } catch (e) { aiErr = AI.humanError(e); m = listenScore(full, ans) >= 0.8 ? 'typo' : 'wrong'; }
          if (!guard()) return;
        } else m = listenScore(full, ans) >= 0.8 ? 'typo' : 'wrong';
      }
      { // upd482: inny dzień / miesiąc / liczba niż we wzorze → zawsze błąd (niezależnie od AI)
        const fx = factMismatch(full, ans);
        fx.forEach(f => { if (!pts.some(x => U.norm(x.wrong || '') === U.norm(f.wrong))) pts.unshift({ wrong: f.wrong, right: f.right, why: f.why, kind: 'error' }); });
        if (fx.length && (m === 'ai-ok' || m === 'exact')) m = 'typo';
      }
      const wOk = lw && wordOk && side.length && m !== 'ai-ok';
      return applyOutcome(c, it, m, elapsed, { ans, expl, aiErr, better, wordOk: wOk && m !== 'wrong' ? lw : '', wordKeep: wOk && m === 'wrong' ? lw : '', side: m !== 'ai-ok' ? side : [], points: pts, probOk, probNote });
    }

    if (it.type === 'dictation') {
      const sc = listenScore(full, ans);
      const exact = wordsOf(ans).join(' ') === wordsOf(full).join(' ');
      const m = exact ? 'exact' : sc >= 0.75 ? 'typo' : 'wrong';
      return applyOutcome(c, it, m, elapsed, { ans, score: sc });
    }

    if (it.type === 'error') {
      let m = matchAnswer([it.g.correct], ans), expl = '', aiErr = '';
      if (m === 'wrong' && AI.enabled()) {
        checking();
        const E = S.errTok;
        const fixed = E.tokens.slice(0, E.span[0]).concat([ans.trim() + E.attach], E.tokens.slice(E.span[1] + 1)).join(' ');
        try { const r = await AI.checkSentence('Popraw jeden błąd w zdaniu: "' + errSentence(it) + '".', full, fixed); expl = r.explanation; if (r.acceptable) m = 'ai-ok'; }
        catch (e) { aiErr = AI.humanError(e); }
        if (!guard()) return;
      }
      return applyOutcome(c, it, m, elapsed, { ans, expl, aiErr });
    }

    // cloze
    let m = matchAnswer(it.w.answers, ans), expl = '', aiErr = '', own = null;
    if (m === 'wrong' && AI.enabled()) {
      checking();
      try {
        const r = await AI.checkAnswer(it.w, ans); expl = r.explanation; own = r.own || null;
        if (r.acceptable) m = 'ai-ok';
        else if (r.fits && !(S.retry && S.retry.id === c.id)) { // druga szansa: pasuje do zdania, ale to nie szukane słowo (upd321)
          if (!guard()) return;
          S.retry = { id: c.id, ans }; S.hint = Math.max(S.hint || 0, 1); S.phase = 'answer'; renderExercise();
          const inp = $('#ans'); if (inp) { inp.value = ''; inp.focus(); }
          Sound.play('uns'); return;
        }
        else if (r.fits && it.noPl) m = 'fits';
      }
      catch (e) { aiErr = AI.humanError(e); }
      if (!guard()) return;
    } else if (m === 'typo' && AI.enabled() && !formDiff(it.w.answers, ans) && !it.w.answers.some(x => U.norm(x).replace(/[\s-]/g, '') === U.norm(ans).replace(/[\s-]/g, ''))) { // upd515: sama spacja/łącznik (life style → lifestyle) to pisownia, bez pytania AI
      checking();
      try { const r = await AI.checkTypo(it.w, ans); if (r.realWord && r.explanation.trim().length > 8) { m = 'wrong'; expl = r.explanation; } } // upd513: bez wyjaśnienia „to inne słowo” nie zamienia literówki w błąd
      catch (e) { /* bez AI zostaje literówka */ }
      if (!guard()) return;
    }
    applyOutcome(c, it, m, elapsed, { ans, expl, aiErr, own });
  }

  // dłuższe zdania = więcej czasu: +3 s za każde słowo powyżej 5
  const LEN_TYPES = { order: 1, dictation: 1, speak: 1, translate: 1, tense_t: 1 };
  function lenBonus(it) {
    if (!LEN_TYPES[it.type]) return 0;
    let n = 0;
    try { n = fullSentence(it).split(/\s+/).filter(Boolean).length; } catch (e) { return 0; }
    return 3 * Math.max(0, n - 5);
  }

  function applyOutcome(c, it, m, elapsed, extra) {
    if (m === 'fits') { // pasuje do zdania, ale to inne słowo — bez kary, wraca w tej sesji (upd284)
      if (!S.finishing) S.queue.splice(Math.min(S.queue.length, S.pos + 4), 0, { id: c.id, isNew: false, relearn: true });
      S.fb = Object.assign({ kind: 'fits', m, xp: 0, isFirst: false, fill: it.w.answers[0] }, extra);
      if (S.fb.expl && AI.lastAt() >= S.cardStart) S.fb.mdl = AI.lastModel();
      S.phase = 'feedback'; renderExercise(); Sound.play('uns'); return;
    }
    const st = D().settings;
    const correct = !['wrong', 'idk', 'wrongplace'].includes(m);
    const slowLimit = st.slowSec * ({ cloze: 1, error: 1.5, order: 2, dictation: 2, speak: 2, translate: 3, particle: 1, tense_c: 1, tense_w: 1.5, tense_t: 3, choice: 1, pvwrite: 1 }[it.type] || 1) + lenBonus(it);
    const slow = elapsed > slowLimit;
    let g, cap = 0, kind;
    if (m === 'idk') { g = 1; kind = 'idk'; }
    else if (!correct) { g = 1; kind = 'bad'; }
    else if (S.unsure) { g = 2; cap = 2; kind = 'uns'; }
    else if (m === 'typo') { g = 2; kind = 'typo'; }
    else if (S.hint || slow) { g = 2; kind = 'ok'; }
    else { g = 3; kind = 'ok'; }

    const isFirst = !(c.id in S.first);
    if (isFirst && it.type === 'translate' && !it.stub && (m === 'typo' || !correct) && m !== 'idk') { const sm = extra.side && extra.side.length ? stubDetectSide(it, extra.side) : stubDetect(it, extra); if (sm) extra = Object.assign({}, extra, { stubMsg: sm }); }
    if (isFirst && it.stub) extra = Object.assign({}, extra, { stubMsg: stubProgress(it, kind, correct, extra) });
    if (isFirst) { const pr0 = D().cards[c.id]; if (pr0 && pr0.state === 'review' && pr0.last && !it.stub) { // upd353: zapis pamięci — po ilu dniach od ostatniej nauki i czy pamiętałeś bez pomocy
      const rl = D().retLog = D().retLog || []; rl.push([Date.now(), Math.round((Date.now() - pr0.last) / U.DAY * 10) / 10, correct && m !== 'typo' && !S.hint && !S.unsure ? 1 : 0, it.type]); if (rl.length > 6000) rl.splice(0, rl.length - 6000); } }
    if (isFirst) { S.snap = S.snap || {}; const pc0 = D().cards[c.id]; const wk0 = scaleKey(it), ws0 = wk0 && (D().wsc || {})[wk0]; S.snap[c.id] = { card: pc0 ? JSON.parse(JSON.stringify(pc0)) : null, mlen: (D().mistakes || []).length, wk: wk0, wsc: ws0 ? JSON.parse(JSON.stringify(ws0)) : null }; }
    S.stepMsg = '';
    if (isFirst && it.ts) pushTenseHist(it.ts.tid, correct);
    if (isFirst && SENT_TYPES[it.type] && !it.simple) pushSentHist(correct);
    if (!correct && SENT_TYPES[it.type] && !it.simple) { const sf = D().sentFails = D().sentFails || {}; sf[c.id] = (sf[c.id] || 0) + 1; }
    const t = Store.today();
    D().typesPlayed = D().typesPlayed || {}; D().typesPlayed[it.type] = 1;
    if (isFirst && !it.simple) bumpUse(useKey(it.baseType || it.type));
    if (!correct || m === 'typo') logMistake(it, m, extra);
    else if (kind === 'ok' && !it.simple) (D().okAt = D().okAt || {})[c.id] = Date.now(); // zamyka wcześniejsze błędy tego elementu (z innych dni)
    if (S.boss && correct && !S.bossHit[c.id]) S.bossHit[c.id] = 1;
    if (S.boss && !correct) S.bossClean = false;
    /* upd447: Krok po kroku — zapamiętaj, które zadania kroku są już zrobione (po odświeżeniu strony nie wracają) */
    if (isFirst && S.guide && GUIDE && GUIDE.steps[gIdx(GUIDE)]) { const gs = GUIDE.steps[gIdx(GUIDE)]; gs.done = gs.done || []; if (gs.done.indexOf(c.id) < 0) { gs.done.push(c.id); guideSave(); } }
    if (isFirst && (S.play || it.simple)) {
      // granie: dobre odpowiedzi nie zmieniają planu powtórek, błędy wracają w najbliższej sesji
      S.first[c.id] = g;
      if (!correct && !it.simple) playMiss(c.id);
      if (!it.simple && D().cards[c.id] && D().cards[c.id].hard) hardProgress(D().cards[c.id], kind, correct, false);
      if (!it.simple && D().cards[c.id]) { const sr = stepUpdate(D().cards[c.id], it, kind, correct, elapsed, true, slowLimit) || {}; S.stepMsg = sr.msg || ''; }
      t.total++; S.total++;
      if (correct) { t.correct++; S.correct++; }
      pushHist(skStat(it.type), correct, histMeta(it, c));
      const skn = skStat(it.type); t.sk = t.sk || {}; const ska = t.sk[skn] || (t.sk[skn] = [0, 0]); ska[1]++; if (correct) ska[0]++;
    } else if (isFirst) {
      S.first[c.id] = g;
      const prev = D().cards[c.id];
      const nc = FSRS.review(prev && prev.state === 'review' ? prev : null, g, { cap });
      nc.added = (prev && prev.added) || Date.now();
      if (prev) ['st', 'sk', 'ft', 'mastered', 'hard', 'hardOk', 'hardDay'].forEach(k => { if (prev[k] != null) nc[k] = prev[k]; });
      if (nc.hard) hardProgress(nc, kind, correct, true);
      const sr = stepUpdate(nc, it, kind, correct, elapsed, true, slowLimit) || {};
      if (sr.master) masterCard(nc);
      if (sr.basketDays) { nc.due = U.addDays(U.startOfDay(), sr.basketDays); nc.ivl = sr.basketDays; nc.state = 'review'; }
      S.stepMsg = sr.msg || '';
      D().cards[c.id] = nc;
      if (c.isNew) {
        if (c.newKind === 'extra') { t.newExtra = (t.newExtra || 0) + 1; S.newExtra++; }
        else { t.newCount++; S.newCount++; }
      } else t.reviews++;
      t.total++; S.total++;
      if (correct) { t.correct++; S.correct++; }
      pushHist(skStat(it.type), correct, histMeta(it, c));
      // dzienna trafność każdej umiejętności — do przyszłych statystyk
      const skn = skStat(it.type); t.sk = t.sk || {}; const ska = t.sk[skn] || (t.sk[skn] = [0, 0]); ska[1]++; if (correct) ska[0]++;
    }
    if (g <= 2 && !S.struggled.includes(c.id)) S.struggled.push(c.id);
    if (isFirst && it.type === 'translate' && !it.stub && !it.fromText && it.w && WORDS.byId[it.w.id]) trAfter(it, c);

    let xp = 0;
    if (correct) {
      S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
      xp = Math.round((xpBase(it) + (S.combo >= 3 ? 5 : 0)) * (S.boss ? 2 : 1) * (S.hint >= 2 ? 0.3 : S.hint ? 0.6 : 1));
      if (S.hint >= 2 && !S.finishing && !S.play) S.queue.splice(Math.min(S.queue.length, S.pos + 6), 0, { id: c.id, isNew: false, relearn: true });
      S.xp += xp; D().xp += xp; t.xp += xp;
      if (S.combo > D().bestCombo) { D().bestCombo = S.combo; D().bestComboAt = Date.now(); }
    } else {
      S.combo = 0;
      if (!S.finishing) S.queue.splice(Math.min(S.queue.length, S.pos + 4), 0, { id: c.id, isNew: false, relearn: true });
    }
    const wsc = isFirst && !extra.wordKeep ? (extra.wordOk ? scaleUpdate(it, 'ok', true) : scaleUpdate(it, kind, correct)) : null; // zdanie złe, słowo dobre → słowo bez zmian (upd275) // słowo dobre, błędy poza nim nie zabierają kropek (upd257)
    if (wsc) extra = Object.assign({}, extra, { wsc }, wsc.d > 0 && wsc.lv === 5 ? { stepMsg: '' } : {});
    progress(); Store.save();
    const fill = it.type === 'cloze' && m === 'ai-ok' ? (extra.ans || '').trim() : (it.type === 'cloze' || it.type === 'choice') ? it.w.answers[0] : '';
    S.reListening = false;
    S.fb = Object.assign({ stepMsg: S.stepMsg, kind, m, xp, isFirst, fill, slow: correct && kind === 'ok' && (S.hint || slow), hinted: S.hint }, extra);
    if (S.fb.expl && !S.fb.mdl && AI.lastAt() >= S.cardStart) S.fb.mdl = AI.lastModel();
    S.phase = 'feedback';
    renderExercise();
    if (correct) { const cb = document.getElementById('combo'); if (cb) { cb.classList.add('bump'); setTimeout(() => cb.classList.remove('bump'), 220); } }
    Sound.play(kind === 'ok' ? (S.combo >= 5 && S.combo % 5 === 0 ? 'combo' : 'ok') : kind === 'bad' ? 'bad' : kind === 'idk' ? 'idk' : 'uns');
    if (st.speakAfter) {
      const say = it.type === 'cloze' ? it.w.s.replace('_', fill) : fullSentence(it);
      setTimeout(() => { if (S && S.phase === 'feedback') Speech.speak(say); }, Sound.on() ? 450 : 0);
    }
  }

  function feedbackHtml(it) {
    const fb = S.fb;
    const xp = fb.xp ? ' · +' + fb.xp + ' XP' : '';
    const ai = t => aiTag(fb.mdl) + qaFmt(t);
    let cls = 'ok', icon = IC.check, title = fb.m === 'ai-ok' ? 'Też dobrze!' : 'Dobrze!', main = '';
    const smalls = []; let tailNote = '';
    if (fb.kind === 'bad') { cls = 'bad'; icon = IC.alert; title = 'Jeszcze nie.'; }
    else if (fb.kind === 'idk') { cls = 'info'; icon = IC.question; title = it.type === 'cloze' ? 'Nowe dla Ciebie:' : 'Rozwiązanie jest wyżej.'; }
    else if (fb.kind === 'uns') { cls = 'uns'; icon = IC.question; title = 'Trafione, choć na niepewno.'; }
    else if (fb.kind === 'fits') { cls = 'info'; icon = IC.question; title = 'Pasuje do zdania, ale chodziło o inne słowo.'; }
    else if (fb.kind === 'typo') { cls = 'uns'; title = it.type === 'speak' ? 'Prawie.' : it.type === 'dictation' ? 'Prawie — drobne błędy.' : (it.w && (it.type === 'cloze' || it.type === 'choice') && formDiff(it.w.answers, fb.ans || '')) ? 'Prawie — zła forma.' : 'Prawie — literówka.'; }

    if (it.type === 'cloze') {
      const w = it.w;
      if (fb.kind === 'fits') { main = 'Chodziło o <b>' + esc(w.answers[0]) + '</b> — ' + esc(w.pl) + '.'; smalls.push('Ty: <b>' + esc(fb.ans) + '</b>' + (fb.expl ? ' · ' + ai(fb.expl) : '')); smalls.push('Nie liczę tego jako błąd — słowo wróci jeszcze w tej sesji.'); }
      else if (fb.kind === 'bad') main = 'Poprawnie: <b>' + esc(w.answers[0]) + '</b>' + (it.noPl ? ' — ' + esc(w.pl) : '') + '.'; // upd338: polskie znaczenie jest już w poleceniu wyżej
      if (fb.kind === 'bad' && fb.ans) { // upd339: podobna pisownia → pokaż różnicę liter zamiast opisu AI
        const a2 = U.norm(fb.ans), x2 = U.norm(w.answers[0]), al2 = U.align(a2, x2), nd = al2.aM.filter(Boolean).length + al2.bM.filter(Boolean).length;
        if (a2.length > 2 && nd <= Math.max(3, Math.round(x2.length * 0.5))) { const mk2 = (s2, mm) => s2.split('').map((ch, i) => mm[i] ? '<mark>' + esc(ch) + '</mark>' : esc(ch)).join('');
          smalls.push('Ty: <span class="diff">' + mk2(a2, al2.aM) + '</span> → <span class="diff">' + mk2(x2, al2.bM) + '</span>'); fb._diff = true; }
      }
      else if (fb.kind === 'idk') main = esc(w.answers[0]) + ' — ' + esc(w.pl);
      else if (fb.kind === 'typo') {
        const a = U.norm(fb.ans), x = U.norm(w.answers[0]), al = U.align(a, x);
        const marked = (s, mk) => s.split('').map((ch, i) => mk[i] ? '<mark>' + esc(ch) + '</mark>' : esc(ch)).join('');
        main = esc(w.pl) + xp; const fd = formDiff(w.answers, fb.ans || '');
        smalls.push('Ty: <span class="diff">' + marked(a, al.aM) + '</span> → poprawnie: <span class="diff">' + marked(x, al.bM) + '</span>');
        if (fd) { smalls.push('<b>' + esc(fd.msg) + '</b> Słowo znasz — pomyliła się końcówka, więc liczę jak literówkę (wróci wcześniej).'); fb._form = 1; }
      } else main = esc(fb.fill || w.answers[0]) + ' — ' + esc(w.pl) + xp;
      if (fb.m === 'ai-ok') smalls.push(ai(fb.expl) + ' Wzorcowa odpowiedź: ' + esc(w.answers[0]) + '.');
    } else if (it.type === 'order') {
      if (fb.kind === 'bad') main = 'Poprawna kolejność — poniżej.';
      else if (fb.m === 'ai-ok') main = 'Inna poprawna kolejność' + xp;
      else if (fb.kind !== 'idk') main = xp.replace(' · ', '');
      if (fb.m === 'ai-ok') { smalls.push('Ty: <b>' + esc(fb.ans) + '</b> · wzór: <i>' + esc(fullSentence(it)) + '</i>'); if (fb.expl) smalls.push(ai(fb.expl)); }
    } else if (it.type === 'error') {
      const pair = '<b>' + esc(it.wrong) + '</b> → <b>' + esc(it.g.correct) + '</b>';
      if (m(fb) === 'wrongplace') main = 'Błąd był w innym miejscu: ' + pair + '.';
      else if (fb.kind === 'bad') main = 'Poprawnie: ' + pair + '.';
      else if (fb.kind === 'idk') { title = 'Rozwiązanie:'; main = pair; }
      else main = pair + xp;
      if (fb.ans && fb.ans.trim() && fb.kind !== 'idk' && m(fb) !== 'wrongplace' && U.norm(fb.ans) !== U.norm(it.g.correct)) {
        if (fb.kind === 'typo') { const a = U.norm(fb.ans), x = U.norm(it.g.correct), al = U.align(a, x), mk = (s2, mm) => s2.split('').map((ch, i) => mm[i] ? '<mark>' + esc(ch) + '</mark>' : esc(ch)).join(''); smalls.unshift('Ty: <span class="diff">' + mk(a, al.aM) + '</span> → poprawnie: <span class="diff">' + mk(x, al.bM) + '</span>'); }
        else smalls.unshift('Ty: ' + (fb.m === 'ai-ok' ? '<b>' + esc(fb.ans) + '</b>' : '<s>' + esc(fb.ans) + '</s>'));
      }
      if (it.g.expl) smalls.push('Dlaczego: ' + esc(it.g.expl));
      if (fb.m === 'ai-ok') smalls.push(ai(fb.expl));
    } else if (it.type === 'dictation') {
      if (fb.kind === 'bad') main = 'Zaznaczone słowa się nie zgadzają.';
      else if (fb.kind === 'typo') { main = xp.replace(' · ', ''); smalls.push('Zaznaczone słowa mają literówki — liczę jako trafienie, ale wróci wcześniej.'); }
      else if (fb.kind !== 'idk') main = xp.replace(' · ', '');
    } else if (it.type === 'choice') {
      const w = it.w;
      if (fb.kind === 'bad') main = 'Poprawnie: <b>' + esc(w.answers[0]) + '</b> — ' + esc(w.pl) + '.';
      else if (fb.kind === 'idk') main = esc(w.answers[0]) + ' — ' + esc(w.pl);
      else main = esc(w.answers[0]) + ' — ' + esc(w.pl) + xp;
      if (fb.m === 'ai-ok') { main = esc(fb.ans) + xp; smalls.push(ai(fb.expl) + ' Wzorcowo: ' + esc(w.answers[0]) + ' — ' + esc(w.pl) + '.'); }
    } else if (it.type === 'pvwrite') {
      const w = it.w;
      if (fb.kind === 'bad') { main = 'Poprawnie: <b>' + esc(w.answers[0]) + '</b> — ' + esc(w.pl) + '.'; if (fb.verbOk) smalls.push('Czasownik dobry (<b>' + esc(pvSplit(w).verb) + '</b>) — pomyliła się partykuła.'); }
      else if (fb.kind === 'idk') { title = 'Tak to wygląda:'; main = esc(w.answers[0]) + ' — ' + esc(w.pl); }
      else main = esc(w.answers[0]) + ' — ' + esc(w.pl) + xp;
      if (fb.m === 'ai-ok') { main = esc(fb.full || pvSplit(w).verb + ' ' + fb.ans) + xp; smalls.push(ai(fb.expl) + ' Wzorcowo: ' + esc(w.answers[0]) + ' — ' + esc(w.pl) + '.'); }
    } else if (it.ts) {
      main = tenseFeedback(it, fb, xp, smalls, t => { title = t; });
    } else if (it.type === 'particle') {
      const w = it.w;
      if (fb.kind === 'bad') main = 'Poprawnie: <b>' + esc(w.answers[0]) + '</b> — ' + esc(w.pl) + '.' + (fb.ans ? (function () { const ph = pvSplit(w).verb + ' ' + fb.ans, o2 = WORDS.list.find(x => x.answers[0] === ph); return ' <span class="small-note">(' + (o2 ? '„' + esc(ph) + '” znaczy: ' + esc(o2.pl) : '„' + esc(ph) + '” nie ma tego znaczenia') + ')</span>'; })() : '');
      else if (fb.kind === 'idk') { title = 'Tak to wygląda:'; main = esc(w.answers[0]) + ' — ' + esc(w.pl); }
      else main = esc(w.answers[0]) + ' — ' + esc(w.pl) + xp;
      if (fb.m === 'ai-ok') { main = esc(pvSplit(w).verb + ' ' + fb.ans) + xp; smalls.push(ai(fb.expl) + ' Wzorcowo: ' + esc(w.answers[0]) + ' — ' + esc(w.pl) + '.'); }
    } else if (it.type === 'translate') {
      const better = fb.better && U.norm(fb.better) !== U.norm(fb.ans || '') ? fb.better : '';
      const sideW = (fb.side || []).map(x => U.norm(x.wrong)), pts = (fb.points || []).filter(x => !(fb.wordOk || fb.wordKeep) || sideW.indexOf(U.norm(x.wrong)) < 0);
      if ((fb.points || []).length && fb.kind !== 'idk') { // upd335: krótka ocena w punktach — bez długiego opisu i bez „Wzorcowo”
        const nE = fb.points.filter(x => x.kind !== 'style').length, nS = fb.points.length - nE;
        const pl = (n, a, b, c) => n === 1 ? a : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)) ? b : c;
        title = (fb.kind === 'bad' ? 'Jeszcze nie' : fb.m === 'ai-ok' ? 'Dobrze' : 'Zrozumiałe') + ' — ' + [nE ? nE + ' ' + pl(nE, 'błąd', 'błędy', 'błędów') : '', nS ? nS + ' do poprawy' : ''].filter(Boolean).join(', ') + '.';
        fb._nE = nE; fb._nS = nS; fb._plE = pl(nE, 'błąd', 'błędy', 'błędów'); // upd431: liczby do etykiet pod słowem oceny
        const cap = 6, more = pts.length - cap; // upd354: okienko mieści wszystkie (do 6) // upd336: w karcie 3 najważniejsze, reszta w „Dopytaj”
        main = pts.length ? '<ul class="fb-pts">' + pts.slice(0, cap).map(x => '<li' + (x.kind === 'style' ? ' class="st"' : '') + '>' + (x.wrong && U.norm(x.wrong) !== U.norm(x.right) ? '<s lang="en">' + esc(x.wrong) + '</s> → ' : '') + '<b lang="en">' + esc(x.right) + '</b>' + (x.why ? ' — ' + esc(x.why) : '') + (x.kind === 'style' ? ' <i>(nie liczy się)</i>' : '') + '</li>').join('') + '</ul>' : '';
        if (more > 0) title += '<span class="fb-more">+ ' + more + ' ' + pl(more, 'drobniejszy', 'drobniejsze', 'drobniejszych') + (AI.enabled() ? ' — Dopytaj ' + K('E') : ' — zaznaczone w „Ty”') + '</span>';
        fb._pts = true; fb._noAi = true; // upd354: bez linii AI — powtarzała punkty
      } else {
      if (fb.kind === 'typo') { title = 'Zrozumiałe — da się lepiej.'; main = better ? 'Lepiej: <b lang="en">' + esc(better) + '</b>' + xp : xp.replace(' · ', ''); }
      else if (fb.kind === 'bad') main = better ? 'Poprawiona wersja: <b lang="en">' + esc(better) + '</b>' : 'Przykładowe tłumaczenie jest wyżej.';
      else if (fb.kind === 'idk') { title = 'Tak można to powiedzieć:'; main = ''; }
      else main = xp.replace(' · ', '');
      if (fb.expl && fb.kind !== 'bad') smalls.push(ai(fb.expl));
      if (fb.kind === 'typo' && !fb.expl && fb.aiErr) smalls.push(esc(fb.aiErr) + ' Oceniam po podobieństwie do wzoru.');
      if (fb.m === 'ai-ok' || fb.kind === 'typo') smalls.push('Wzorcowo: ' + esc(fullSentence(it)));
      }
      if ((fb.wordOk || fb.wordKeep) && fb.side && fb.side.length) { const sel = fb.sideSel || {}, firstOpen = fb.side.findIndex((_, i) => !sel[i]);
        smalls.push('<span class="fb-split' + (it.sen ? ' one' : '') + '">' + (it.sen ? '' : '<span class="fs-ok"><b>✓ Słowo „' + esc(fb.wordOk || fb.wordKeep) + '” — dobrze</b>' + (fb.wordKeep ? 'Zdanie złe → słowo bez zmian (bez kropki, bez kary).' : 'Liczę do słowa — kropka i koszyk jak przy dobrej odpowiedzi.') + '</span>') +
        '<span class="fs-side"><b>Do poprawy poza słowem</b>' + fb.side.map((x, i) => '<span class="fs-row"><span><s>' + esc(x.wrong) + '</s> → <b>' + esc(x.right) + '</b>' + (x.why ? '<i>' + esc(x.why) + '</i>' : '') + '</span><span class="fs-bt">' +
          '<button class="btn small' + (sel[i] === 'learn' ? ' sel' : ' pk') + '" data-slearn="' + i + '"' + (sel[i] ? ' disabled' : '') + '>' + (sel[i] === 'learn' ? 'Dodane do nauki ✓' : 'Ucz mnie tego' + (i === firstOpen ? ' ' + K('L') : '')) + '</button>' +
          (sel[i] === 'learn' ? '' : '<button class="btn small' + (sel[i] === 'typo' ? ' sel' : '') + '" data-styp="' + i + '"' + (sel[i] ? ' disabled' : '') + '>Literówka</button>') + '</span></span>').join('') +
          '<small class="fs-note">Wybrane trafi do „Moje błędy → Do nauki”. Bez wyboru — nic się nie dzieje.</small></span></span>'); }
    } else if (it.type === 'speak') {
      if (fb.kind === 'bad') main = fb.azw ? (fb.hasTarget ? 'Słowo dobre, ale wymowa zdania za słaba (poniżej 60).' : 'Słowo <b>' + esc(it.w.answers[0]) + '</b> niewyraźne albo pominięte.') : fb.hasTarget ? 'Słowo było dobre, ale zdanie niepełne.' : 'Nie usłyszałem słowa <b>' + esc(it.w.answers[0]) + '</b>.';
      else if (fb.kind === 'typo') { main = esc(it.w.answers[0]) + xp; smalls.push(fb.azw ? 'Słowo dobre, ale wymowa jeszcze nie całkiem — żółte i czerwone słowa popraw. Posłuchaj wzoru (S) i powiedz jeszcze raz (M).' : 'Słowo dobre, ale nie całe zdanie się zgadza — przekreślone usłyszałem inaczej, zaznaczonych brakuje. Powiedz jeszcze raz (M), aż się zgodzi.'); }
      else if (fb.kind !== 'idk') main = esc(it.w.answers[0]) + ' — ' + esc(it.w.pl) + xp;
      else main = esc(it.w.answers[0]) + ' — ' + esc(it.w.pl);
    }
    if (fb.kind === 'bad' && fb.expl && fb.m !== 'ai-ok' && !fb._diff && !fb._noAi) smalls.push(ai(fb.expl));
    if (fb.own && fb.ans && (fb.kind === 'bad' || fb.kind === 'fits')) // upd469: co znaczy to, co wpisałeś, i jak tego używać
      smalls.push('<div class="fb-own"><div class="fo-h">Twoje: <b>' + esc(fb.ans) + '</b> — ' + esc(fb.own.pl) + '</div>' + (fb.own.use ? '<div class="fo-u">' + esc(fb.own.use) + '</div>' : '') + '<div class="fo-ex">' + esc(fb.own.ex) + '</div></div>');
    if (fb.kind === 'bad' && !fb.expl && fb.aiErr) smalls.push(esc(fb.aiErr));
    if ((fb.kind === 'bad' || fb.kind === 'idk') && !(fb._pts && fb.stepMsg && !it.stub)) tailNote = '<span class="fb-more">· wróci w tej sesji</span>'; // upd337: bez osobnej linii
    if (fb.wsc && fb.wsc.bm) smalls.push('<span class="bk-msg">' + fb.wsc.bm + '</span>');
    if (fb.stepMsg && !it.stub) smalls.push('<span class="step-msg">' + (fb._pts && fb.kind === 'bad' ? 'Wróci w tej sesji · ' : '') + esc(fb.stepMsg) + '</span>');
    if (fb.stubMsg) smalls.push('<span class="ub-msg">' + fb.stubMsg + '</span>');
    if (fb.kind === 'uns' && fb.isFirst) smalls.push('Wróci za 1–2 dni, żeby się utrwaliło.');
    if (fb.slow) smalls.push((fb.hinted ? 'Z podpowiedzią' : 'Długo to trwało') + ' — wróci trochę wcześniej.');
    if ((fb.wordOk || fb.wordKeep) && fb.side && fb.side.length) { /* informacja w polu z błędami */ }
    else if ((it.type === 'cloze' || it.type === 'translate' || it.type === 'tense_w' || it.type === 'tense_t') && fb.kind === 'typo' && !fb._pts) smalls.push('Liczę jako trafienie, ale wróci trochę wcześniej.');
    /* upd431: ocena w 4 stopniach — Świetnie! · Dobrze · Prawie · Jeszcze nie; liczby i rodzaj uwag w małych etykietach pod słowem */
    let lv = '', chips = [];
    const more = (title.match(/<span class="fb-more">[\s\S]*<\/span>$/) || [''])[0];
    if (fb.kind === 'bad') { lv = 'bad'; title = 'Jeszcze nie'; }
    else if (fb.kind === 'uns') { lv = 'almost'; title = 'Prawie'; chips.push(['s', 'zgadywane']); }
    else if (fb.kind === 'fits') { lv = 'almost'; title = 'Prawie'; chips.push(['s', 'pasuje, ale chodziło o inne słowo']); }
    else if (fb.kind === 'typo') { lv = 'almost'; title = 'Prawie'; if (it.type === 'dictation') chips.push(['s', 'drobne błędy']); else if (it.type === 'translate' && !fb._pts) chips.push(['s', 'zrozumiałe — da się lepiej']); else if (it.type !== 'speak' && it.type !== 'translate') chips.push(['s', 'literówka']); }
    else if (fb.kind !== 'idk') { if (fb._pts && fb._nS) { lv = 'good'; title = 'Dobrze'; } else { lv = 'great'; title = 'Świetnie!'; if (fb.m === 'ai-ok') chips.push(['s', it.type === 'translate' ? 'inna poprawna wersja' : 'inne poprawne słowo']); } }
    if (it.type === 'speak' && fb.said) chips.push(['e', 'powiedziałeś: ' + esc(fb.said)]); // upd452
    if (fb._pts) { if (fb._nE) chips.push(['e', fb._nE + ' ' + fb._plE]); if (fb._nS) chips.push(['s', fb._nS + ' do poprawy · nie liczy się']); }
    if (lv) { cls += ' lv-' + lv; title += more; }
    const chipH = chips.length ? '<span class="fb-chips">' + chips.map(c => '<i class="fb-ch ' + c[0] + '">' + c[1] + '</i>').join('') + '</span>' : '';
    return '<div class="fb ' + cls + '" role="status">' + icon + '<span><b>' + title + (main.indexOf('<ul') >= 0 ? tailNote : '') + '</b> ' + chipH + main + (main.indexOf('<ul') >= 0 ? '' : tailNote) + smalls.map(s => '<small>' + s + '</small>').join('') + '</span></div>';
  }
  function m(fb) { return fb.m; }
  /* upd335: w linii „Ty:” błąd przekreślony, „do poprawy” podkreślone */
  /* upd354: okienko oceny — kolor wg wyniku, w zdaniu wzorcowym poprawki podkreślone */
  function popCls(it) { const k = S.fb.kind; return k === 'bad' || k === 'idk' ? 'bad' : k === 'typo' || k === 'uns' ? 'uns' : 'ok'; }
  function popSentence(it) {
    const s = fullSentence(it), marks = [];
    (S.fb.points || []).forEach(x => { if (x.kind === 'style' || !x.right) return; const r = String(x.right).trim(); if (!r) return;
      const re = new RegExp('(^|[^\\p{L}])(' + r.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![\\p{L}])', 'iu'), m = re.exec(s); if (!m) return;
      const a = m.index + m[1].length, b = a + m[2].length; if (!marks.some(z => a < z[1] && b > z[0])) marks.push([a, b]); });
    marks.sort((x, y) => x[0] - y[0]); let h = '', i = 0;
    marks.forEach(([a, b]) => { h += esc(s.slice(i, a)) + '<u class="fx">' + esc(s.slice(a, b)) + '</u>'; i = b; });
    return '<span class="ps-t">' + h + esc(s.slice(i)) + '</span>';
  }
  function tyMark(ans, pts) {
    let h = esc(ans);
    (pts || []).forEach(x => { const w = esc(x.wrong || '').trim(); if (!w) return;
      const re = new RegExp('(^|[^\\p{L}])(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![\\p{L}])', 'iu');
      const rw = U.norm(x.right).split(' '), extra = U.norm(x.wrong).split(' ').filter(t => rw.indexOf(t) < 0);
      const part = x.kind !== 'style' && extra.length && rw.every(t => U.norm(x.wrong).split(' ').indexOf(t) >= 0); // np. „a films” → „films”: przekreśl tylko „a”
      h = h.replace(re, (all, pre, mid) => pre + (part ? mid.split(' ').map(t => extra.indexOf(U.norm(t)) >= 0 ? '<s class="ty-e">' + t + '</s>' : t).join(' ') : (x.kind === 'style' ? '<u class="ty-s">' : '<s class="ty-e">') + mid + (x.kind === 'style' ? '</u>' : '</s>'))); });
    return h;
  }

  /* „Trudne”: krótsze przerwy (o połowę); znacznik schodzi sam po 3 dobrych odpowiedziach w różne dni (bez podpowiedzi i „Zgaduję”) */
  function hardProgress(card, kind, correct, rescheduled) {
    if (rescheduled && card.due > Date.now() + U.DAY) card.due = Date.now() + Math.round((card.due - Date.now()) / 2);
    if (kind === 'ok' && !S.hint && !S.unsure) {
      const dk = U.dayKey(Date.now());
      if (card.hardDay !== dk) { card.hardOk = (card.hardOk || 0) + 1; card.hardDay = dk; }
      if (card.hardOk >= 3) { delete card.hard; delete card.hardOk; delete card.hardDay; setTimeout(() => toast('Zdjęto znacznik „trudne” — 3 razy dobrze w różne dni.'), 400); }
    } else if (!correct) { card.hardOk = 0; }
  }
  function toggleHard(c) {
    if (!S || S.phase !== 'feedback') return;
    let card = D().cards[c.id];
    if (card && card.hard) { delete card.hard; delete card.hardOk; delete card.hardDay; Store.save(); toast('Zdjęto znacznik „trudne”.'); renderExercise(); return; }
    if (!card) { playMiss(c.id); card = D().cards[c.id]; }
    else if (!S.play && S.first[c.id] === 3 && S.snap && S.snap[c.id]) {
      // było „Dobrze” — przeliczamy jak „Prawie”: wróci szybciej i nie awansuje
      const prev = S.snap[c.id].card;
      const nc = FSRS.review(prev && prev.state === 'review' ? prev : null, 2, { cap: 0 });
      nc.added = (prev && prev.added) || Date.now();
      if (prev) ['st', 'sk', 'ft', 'mastered'].forEach(k => { if (prev[k] != null) nc[k] = prev[k]; });
      D().cards[c.id] = card = nc; S.first[c.id] = 2;
      // cofamy też to, co dała odpowiedź „Dobrze”: kropkę dnia (skala słowa) i komunikat o trudności
      const sn = S.snap[c.id];
      if (sn.wk) {
        const ws = D().wsc = D().wsc || {};
        if (sn.wsc) ws[sn.wk] = Object.assign({}, sn.wsc, { day: U.dayKey() }); else ws[sn.wk] = { lv: 0, day: U.dayKey() };
        if (S.fb) S.fb.wsc = { lv: ws[sn.wk].lv, d: 0 };
      }
      S.stepUps = (S.stepUps || []).filter(x => x !== c.id); S.mastered = (S.mastered || []).filter(x => x !== c.id);
      S.stepMsg = '';
      if (S.fb) S.fb.stepMsg = 'Trudne — nie liczę tego jako pewnej odpowiedzi, wróci szybciej.';
    }
    card.hard = 1; card.hardOk = 0; delete card.hardDay;
    if (card.due > Date.now() + U.DAY) card.due = Date.now() + Math.round((card.due - Date.now()) / 2);
    if (!S.struggled.includes(c.id)) S.struggled.push(c.id);
    Store.save(); toast('Oznaczone jako trudne — będzie wracać częściej.'); renderExercise();
    const wid = hookWordId(curView(c)); if (wid && HOOK_TYPES[curView(c).type] && !hookGet(wid) && AI.enabled()) hookFetch(wid);
  }
  /* „Trudne” z opisem problemu (upd256): co dokładnie trudne → AI: zasada + 5 zdań pod ten problem; problem śledzony jak uparty błąd */
  const HARD_CATS = ['nie pamiętam słowa', 'przyimek (to / at / in…)', 'szyk zdania', 'czas', 'wymowa'];
  /* błąd poza słowem: „Ucz mnie tego” → lekcja w Moje błędy (AI: zasada + zdania); „Literówka” → nie liczę (upd275) */
  function sideMark(i, how, it) {
    const fb = S && S.fb; if (!fb || !fb.side || !fb.side[i]) return;
    const sel = fb.sideSel = fb.sideSel || {}; if (sel[i]) return;
    sel[i] = how;
    const sd = fb.side[i], c0 = { wrong: stubTok(sd.wrong).join(' '), right: stubTok(sd.right).join(' '), rule: sd.why || '' };
    const S0 = stubs(), k = c0.wrong + '>' + c0.right;
    if (how === 'typo') { const x = S0[k]; if (x && x.state === 'watch' && x.n > 0) x.n--; Store.save(); renderExercise(); return; }
    let en = ''; try { en = fullSentence(it); } catch (e) { }
    const x = S0[k] || (S0[k] = { wrong: c0.wrong, right: c0.right, rule: c0.rule, n: 1, days: [], src: [] });
    if (en && !x.src.some(q => q.en === en)) x.src.push({ pl: it.pl || '', en });
    x.state = 'active'; x.days = []; x.since = x.since || Date.now(); x.mine = 1; x.fromErr = 1; if (!x.rule) x.rule = c0.rule; delete x.doneAt;
    Store.save(); stubPrepare(k); renderExercise();
    toast('Dodane do „Moje błędy → Do nauki”: ' + c0.right + '.');
  }
  function sideProblem(c) {
    const sd = S && S.fb && S.fb.side; if (!sd || !sd.length) return;
    hardAsk(c, { cats: [/^(in|at|on|to|for|of|from|with|by|into|onto|about)$/.test(stubTok(sd[0].right).join(' ')) || /^(in|at|on|to|for|of|from|with|by)\b/.test(sd[0].right) ? 1 : -1].filter(i => i >= 0),
      note: 'Słowo z lekcji umiem, ale pomyliłem: ' + sd.map(x => x.wrong + ' → ' + x.right + (x.why ? ' (' + x.why + ')' : '')).join('; ') + '. Ćwiczenia pod: ' + sd[0].right + '.' });
  }
  function hardAsk(c, preset) {
    if (!S || S.phase !== 'feedback') return;
    const card = D().cards[c.id];
    if (card && card.hard && !preset) return toggleHard(c);
    const it = curView(c); let sent = ''; try { sent = fullSentence(it); } catch (e) { }
    const word = it.w && it.w.answers ? it.w.answers[0] : '';
    const sel = {}, ai = AI.enabled();
    if (preset) (preset.cats || []).forEach(i => { sel[i] = true; });
    let busy = false, res = null, kh;
    const ask = () => '<div class="hd-mod"><h2>Co jest trudne?</h2>' + (sent ? '<p class="hd-sent" lang="en">' + esc(sent) + '</p>' : '') +
      '<div class="hd-lbl">Wybierz — można kilka</div><div class="hd-chips">' + HARD_CATS.map((x, i) => '<button class="btn hd-chip' + (sel[i] ? ' sel' : '') + '" data-hc="' + i + '">' + esc(x) + ' ' + K(String(i + 1)) + '</button>').join('') + '</div>' +
      '<div class="hd-lbl">Albo napisz swoimi słowami (nieobowiązkowe)</div><div class="hd-in inset"><input id="hdNote" type="text" autocomplete="off" placeholder="np. sam bym nie wiedział, że przed „my party” trzeba dać „to”">' + (Recog.supported() ? '<button class="btn mic-sm" id="hdMic" aria-label="Powiedz (Alt+M)">' + IC.micSm + '</button>' : '') + '</div>' +
      (ai ? '' : '<p class="small-note">Ćwiczenia pod problem przygotowuje AI — włącz je w Ustawieniach. Teraz mogę tylko oznaczyć.</p>') +
      '<div class="row hd-act"><button class="btn" id="hdMark">Tylko oznacz ' + K('Esc') + '</button>' + (ai ? '<button class="btn primary" id="hdGo">Przygotuj ćwiczenia ' + K('Enter') + '</button>' : '') + '</div></div>';
    const wait = () => '<div class="hd-mod"><h2>Przygotowuję ćwiczenia…</h2><p class="small-note">AI szuka sedna problemu i układa zdania pod Ciebie.</p><div class="row hd-act"><button class="btn" id="hdLater">Zamknij ' + K('Esc') + '</button></div></div>';
    const done = () => '<div class="hd-mod"><h2>Twój problem: „' + esc(res.title) + '”</h2><div class="hd-why">' + qaFmt(res.why) + '</div>' +
      '<div class="hd-lbl">' + res.items.length + ' ćwiczeń — najpierw z pamięci</div><div class="hd-list">' + res.items.map((x, i) => '<div class="hd-ex"><span class="hd-n inset">' + (i + 1) + '</span>' + esc(x.pl) + '<small>przetłumacz</small></div>').join('') + '</div>' +
      '<div class="row hd-act"><button class="btn" id="hdLater">Później ' + K('Esc') + '</button><button class="btn primary" id="hdNow">Ćwicz teraz ' + K('Enter') + '</button></div></div>';
    const errV = msg => '<div class="hd-mod"><h2>Nie udało się</h2><p>' + esc(msg) + '</p><p class="small-note">Zdanie jest oznaczone jako trudne i będzie wracać częściej.</p><div class="row hd-act"><button class="btn primary" id="hdLater">OK ' + K('Enter') + '</button></div></div>';
    const close0 = modal(ask(), () => { });
    const ov = document.querySelector('.overlay:last-of-type'), box = ov.querySelector('.modal');
    const close = () => { document.removeEventListener('keydown', kh, true); Recog.stop(); close0(); };
    const show = h => { box.innerHTML = h; bind(); };
    const note = () => { const i = box.querySelector('#hdNote'); return i ? i.value.trim() : ''; };
    function mark() { const x = D().cards[c.id]; if (!(x && x.hard)) toggleHard(c); }
    async function go2() {
      if (busy) return; busy = true;
      const cats = Object.keys(sel).filter(k => sel[k]).map(k => HARD_CATS[k]), nt = note();
      if (!preset) mark(); show(wait());
      try {
        const r = await AI.hardDrill({ level: L[levels().grammar], task: TYPES[it.type] ? TYPES[it.type].title : it.type, sentence: sent, pl: it.pl || '', word, cats, note: nt });
        if (!r.items.length) throw new Error('AI nie przygotowało zdań.');
        const S0 = stubs(), k = 'hd:' + (r.title || sent).toLowerCase().slice(0, 40);
        const x = S0[k] || (S0[k] = { wrong: '', right: r.title || 'mój problem', n: 0, days: [], src: [] });
        Object.assign(x, { mine: 1, rule: r.why, sents: r.items, state: 'active', days: [], since: Date.now(), note: nt, cats, at: Date.now() }); x.n++; delete x.doneAt; delete x.lastDay;
        if (sent && !x.src.some(q => q.en === sent)) x.src.push({ pl: it.pl || '', en: sent });
        Store.save(); res = Object.assign({ k }, r);
        if (document.body.contains(ov)) show(done());
      } catch (e) { if (document.body.contains(ov)) show(errV(AI.humanError ? AI.humanError(e) : String(e.message || e))); }
      busy = false;
    }
    function now() {
      if (!res || !S) return close();
      const q = res.items.map((_, i) => ({ id: 'stb:' + res.k + ':' + i, isNew: false })).filter(z => itemFor(z.id));
      S.queue.splice(S.pos + 1, 0, ...q); if (S.guideMax) S.guideMax += q.length;
      close(); toast('Dodane ' + q.length + ' ćwiczeń — zaczną się zaraz po tym zdaniu.');
    }
    function mic() {
      if (!Recog.supported()) return;
      const b = box.querySelector('#hdMic'); if (b) b.classList.add('on', 'primary');
      Recog.listen({ silenceMs: 2500, lang: 'pl-PL',
        onInterim: t => { const i = box.querySelector('#hdNote'); if (i) i.value = t; },
        onResult: a => { const i = box.querySelector('#hdNote'); if (i) i.value = a[0] || ''; const bb = box.querySelector('#hdMic'); if (bb) bb.classList.remove('on', 'primary'); },
        onError: () => { const bb = box.querySelector('#hdMic'); if (bb) bb.classList.remove('on', 'primary'); } });
    }
    function bind() {
      const o = (sel2, f) => { const e = box.querySelector(sel2); if (e) e.onclick = f; };
      box.querySelectorAll('[data-hc]').forEach(b => b.onclick = () => { const i = +b.dataset.hc; sel[i] = !sel[i]; b.classList.toggle('sel', !!sel[i]); });
      o('#hdMark', () => { close(); mark(); }); o('#hdGo', go2); o('#hdLater', close); o('#hdNow', now); o('#hdMic', mic);
      const f = box.querySelector('#hdNote'); if (f) f.focus(); else { const p = box.querySelector('.btn.primary'); if (p) p.focus(); }
    }
    kh = e => {
      const inF = e.target && e.target.id === 'hdNote';
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); const b = box.querySelector('#hdMark, #hdLater'); if (b) b.click(); return; }
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.stopPropagation(); const b = box.querySelector('#hdGo, #hdNow') || box.querySelector('#hdLater'); if (b) b.click(); else if (!ai && box.querySelector('#hdMark')) box.querySelector('#hdMark').click(); return; }
      if (e.altKey && e.code === 'KeyM') { e.preventDefault(); e.stopPropagation(); mic(); return; }
      if ((!inF || !e.target.value) && /^Digit[1-5]$/.test(e.code) && !e.altKey && !e.ctrlKey) { e.preventDefault(); e.stopPropagation(); const b = box.querySelector('[data-hc="' + (+e.code.slice(5) - 1) + '"]'); if (b) b.click(); return; }
      e.stopPropagation();
    };
    document.addEventListener('keydown', kh, true);
    bind();
    if (preset) { const i = box.querySelector('#hdNote'); if (i) i.value = preset.note || ''; if (ai) go2(); }
  }
  function hardIds() { const cc = D().cards; return Object.keys(cc).filter(id => cc[id].hard && itemFor(id) && typeEnabled(itemFor(id).type)); }
  function next() {
    if (!S) return;
    if (S.listening || S.reListening) { stopListening(); Recog.stop(); S.reListening = false; S.azRec = null; }
    ygTeardown();
    S.pos++;
    resetCardState();
    if (S.boss && Object.keys(S.bossHit).length >= S.bossMax) { S.bossWon = true; return finishSession(true); }
    if (S.finishing) { if (S.pos >= S.queue.length) return finishSession(true); return renderExercise(); }
    const quickEnd = S.quick && !S.play && !S.boss && !S.guide && S.activeSec - S.blockStart >= D().settings.blockMin * 60;
    if (limitDone() || quickEnd) return startFinishing() ? renderExercise() : finishSession(true);
    if ((S.guide || S.topicId) && S.pos >= S.guideMax) return finishSession(true); // krok nie ciągnie się w nieskończoność przy powtarzanych błędach
    if (S.play && !S.guide && !S.topicId && S.pos >= S.queue.length - 2) S.queue = S.queue.concat(buildPlayQueue(S.play, 12, S.queue.slice(-6).map(q => q.id)));
    if (S.pos >= S.queue.length) return finishSession(true);
    if (!S.play && !S.boss && !S.guide && S.activeSec - S.blockStart >= D().settings.blockMin * 60) {
      if (S.quick) return finishSession(true);
      return blockDone();
    }
    renderExercise();
  }

  /* po limicie: słowa źle wpisane w tej sesji, które jeszcze nie wróciły poprawnie — każde jeszcze raz, do 1 poprawnego */
  function startFinishing() {
    const ids = [];
    S.queue.slice(S.pos).forEach(q => { if (q.relearn && ids.indexOf(q.id) < 0 && itemFor(q.id)) ids.push(q.id); });
    if (!ids.length) return false;
    S.queue = S.queue.slice(0, S.pos).concat(ids.map(id => ({ id, isNew: false, relearn: true })));
    S.finishing = true; S.finN = ids.length;
    toast('Czas minął — jeszcze ' + ids.length + ' ' + (ids.length === 1 ? 'słowo' : ids.length < 5 ? 'słowa' : 'słów') + ' do poprawienia, każde raz.', 4000);
    return true;
  }
  function blockDone() {
    S.paused = true;
    S.blockSound = true;
    Sound.play('block');
    const t = Store.today(), goal = D().settings.goalMin;
    const mins = Math.floor(t.sec / 60);
    renderExercise();
    modal(
      '<h2>Blok ' + S.blockNo + ' ukończony</h2>' +
      '<p class="muted" style="margin:0;font-size:18px">' + (mins >= goal ? 'Cel dzienny zaliczony! ' : '') + 'Dzisiaj: ' + fmtHM(mins) + ' z ' + fmtHM(goal) + '.</p>' +
      '<div class="row center"><button class="btn" id="mEnd" data-esc>Zakończ sesję ' + K('Esc') + '</button><button class="btn primary" id="mNext">Kolejny blok · ' + D().settings.blockMin + ' min ' + K('Enter') + '</button></div>',
      (ov, close) => {
        ov.querySelector('#mNext').onclick = () => { close(); S.blockSound = false; S.blockNo++; S.blockStart = S.activeSec; S.paused = false; renderExercise(); };
        ov.querySelector('#mEnd').onclick = () => { close(); finishSession(true); };
      });
  }

  /* „Umiem to” dotyczy całego słowa: wszystkich ćwiczeń z nim (zdanie, dyktando, mówienie, tłumaczenie, phrasal verbs) */
  const WORD_PREFIXES = ['', 'ord:', 'dic:', 'say:', 'tr:', 'pv:'];
  function knownFamily(id) {
    const it = itemFor(id);
    if (it && it.ts) return ['tnc:', 'tnw:', 'tnt:'].map(p => p + it.ts.id).filter(x => itemFor(x));
    if (it && it.w && !it.fromText && it.type !== 'error') {
      const wid = WORDS.byId[it.w.id] ? it.w.id : (WORDS.list.find(w => w === it.w) || {}).id;
      if (wid) return WORD_PREFIXES.map(p => p + wid).filter(x => itemFor(x));
    }
    return [id];
  }
  function isKnownWord(w) { const c = D().cards[w.id]; return !!c && c.state === 'known'; }
  function markKnown() {
    if (!S) return;
    const c = cur(), id = c.id;
    if (S.listening) stopListening();
    const prevCard = D().cards[id] ? Object.assign({}, D().cards[id]) : null;
    const hadFirst = id in S.first;
    const fam = knownFamily(id).filter(x => x !== id), prevFam = {};
    fam.forEach(x => { prevFam[x] = D().cards[x] ? Object.assign({}, D().cards[x]) : null; D().cards[x] = Object.assign({ reps: 0, lapses: 0, added: Date.now() }, D().cards[x] || {}, { state: 'known', knownAt: Date.now() }); });
    D().cards[id] = Object.assign({ reps: 0, lapses: 0, added: Date.now() }, prevCard || {}, { state: 'known', knownAt: Date.now() });
    const t = Store.today();
    if (!hadFirst) {
      S.first[id] = 'known';
      if (c.isNew) { if (c.newKind === 'extra') { t.newExtra = (t.newExtra || 0) + 1; S.newExtra++; } else { t.newCount++; S.newCount++; } }
    }
    if (S.boss) S.bossHit[id] = 1;
    (S.knownIds = S.knownIds || []).push(id);
    const removed = [];
    for (let i = S.queue.length - 1; i > S.pos; i--) if (S.queue[i].id === id || prevFam.hasOwnProperty(S.queue[i].id)) removed.push(S.queue.splice(i, 1)[0]);
    const wasStruggled = S.struggled.includes(id);
    S.struggled = S.struggled.filter(x => x !== id);
    progress(); Store.save();
    const sess = S;
    next();
    toast(itemShort(id) + ' — oznaczone jako znane' + (fam.length ? ' we wszystkich ćwiczeniach' : '') + ', nie będzie powtarzane.', {
      label: 'Cofnij', fn: () => {
        if (prevCard) D().cards[id] = prevCard; else delete D().cards[id];
        Object.keys(prevFam).forEach(x => { if (prevFam[x]) D().cards[x] = prevFam[x]; else delete D().cards[x]; });
        if (!hadFirst && sess) {
          delete sess.first[id];
          if (c.isNew) { if (c.newKind === 'extra') { t.newExtra = Math.max(0, (t.newExtra || 0) - 1); sess.newExtra--; } else { t.newCount = Math.max(0, t.newCount - 1); sess.newCount--; } }
        }
        if (wasStruggled && sess) sess.struggled.push(id);
        if (sess && sess.knownIds) sess.knownIds = sess.knownIds.filter(x => x !== id);
        Store.save();
        if (S === sess && screen === 'exercise') {
          S.queue.splice(S.pos + 1, 0, Object.assign({}, c, { relearn: false }));
          removed.forEach(q => S.queue.push(q));
          toast('Przywrócone — pojawi się jako następne.');
        } else if (screen === 'home') renderHome();
        else toast('Przywrócone do powtórek.');
      }
    });
  }

  function finishSession(completed) {
    if (!S) return go('home');
    if (S.listening || S.reListening) stopListening();
    S.paused = true;
    const t = Store.today();
    if (S.quick && completed && S.total > 0) t.quick = true;
    const promos = [];
    const lv = levels();
    if (lv.vocab < 4 && mastery(lv.vocab) >= 0.8) { lv.vocab++; promos.push('Słownictwo: poziom ' + L[lv.vocab] + ' — nowe słowa będą teraz z tego poziomu.'); }
    ['grammar', 'listening', 'speaking'].forEach(sk => {
      if (promoteReady(sk)) { lv[sk]++; hist()[sk] = []; promos.push(SKILL_NAME[sk] + ': poziom ' + L[lv[sk]] + '.'); }
    });
    if (promos.length) { progress(); recordLevels('promo'); }
    if (S.boss) {
      const wk = weekKey();
      D().boss = D().boss || {};
      const prevB = D().boss[wk] || {};
      D().boss[wk] = { won: !!(S.bossWon || prevB.won), at: Date.now(), clean: !!(S.bossWon && S.bossClean && S.total > 0) || !!prevB.clean, hits: Object.keys(S.bossHit).length, max: S.bossMax };
    }
    if (S.total > 0) { const h = new Date().getHours(); if (h < 8) D().earlySession = 1; if (h >= 23) D().lateSession = 1; }
    const newBadges = checkBadges();
    Store.save();
    const res = Object.assign({}, S, { promos, newBadges });
    S = null;
    if (res.topicId) { const T = (D().topics || {})[res.topicId]; if (T) { T.res = { total: res.total, correct: res.correct, xp: res.xp, at: Date.now() }; Store.save(); } if (res.total) Sound.play('block'); syncAfterSession(); return go('topic'); }
    if (res.guide) { if (completed && res.total) Sound.play('block'); guideStepDone({ total: res.total, correct: res.correct, xp: res.xp, promos }); syncAfterSession(); return; }
    if (res.total === 0 && res.raceHits == null && !res.boss) { if (res.textId) TXO.open = res.textId; return go(res.textId && (D().texts || {})[res.textId] ? 'texts' : res.play && res.play !== 'text' && res.play !== 'tense' ? 'play' : 'home'); }
    if (completed && !res.blockSound) Sound.play('block');
    go('result', res);
    { const nm = milesTick(); if (nm.length) setTimeout(() => milesShow(nm), 600); }
    syncAfterSession();
  }

  /* ================= WYNIK SESJI ================= */
  function renderResult(r) {
    const t = Store.today(), goal = D().settings.goalMin;
    const goalDone = t.sec >= goal * 60;
    const mins = Math.max(1, Math.round(r.activeSec / 60));
    const acc = r.total ? Math.round(r.correct / r.total * 100) : 0;
    const str = streak();
    const prevCards = {};
    const items = r.struggled.filter(id => itemFor(id) && D().cards[id] && D().cards[id].state !== 'known');

    const WORD_T = { cloze: 1, choice: 1, particle: 1, pvwrite: 1 };
    const known = (r.knownIds || []).filter((x, k, a) => a.indexOf(x) === k);
    const newWords = (r.queue || []).filter(q => q.isNew && q.newKind !== 'extra' && r.first && r.first[q.id] != null).map(q => q.id).filter((x, k, a) => a.indexOf(x) === k);
    const label = id => { const it = itemFor(id); if (!it) return esc(id); if (it.w && WORD_T[it.type]) return '<b lang="en">' + esc(it.w.answers[0]) + '</b> — ' + esc(it.w.pl); const f = fullSentence(it); return '<span lang="en">' + esc(f.length > 90 ? f.slice(0, 88) + '…' : f) + '</span>'; };
    const short = id => { const it = itemFor(id); return it && it.w && it.w.answers[0] ? it.w.answers[0] : itemShort(id); };
    let undoMode = false;
    const rowsHtml = () => items.map(id => {
      const it = itemFor(id), kn = D().cards[id] && D().cards[id].state === 'known';
      const wid = it && WORD_T[it.type] ? hookWordId(it) : null;
      return '<div class="rs-row"><span class="rs-tag">' + esc((TYPES[it.type] || {}).tag || '') + '</span><span class="rs-t">' + label(id) + '</span>' +
        (wid && (AI.enabled() || (hookGet(wid) && hookGet(wid).t)) ? '<button class="btn raised hk-btn rs-hk" data-hk-w="' + esc(wid) + '" title="Haczyk — jak zapamiętać" aria-label="Haczyk">' + LIGHTBULB + '</button>' : '<span></span>') +
        '<button class="btn small raised' + (kn ? ' done-state' : '') + '" data-id="' + esc(id) + '">' + (kn ? '✓ Umiem' : 'Umiem to') + '</button></div>';
    }).join('');
    const allKnown = () => known.concat(items.filter(id => D().cards[id] && D().cards[id].state === 'known' && known.indexOf(id) < 0));
    const newHtml = () => {
      const kn = allKnown(), up = (r.stepUps || []), ms = (r.mastered || []);
      if (!newWords.length && !kn.length && !up.length && !ms.length) return '';
      return '<section class="rs-sec"><h2>Dziś nowe</h2>' +
        (newWords.filter(id => kn.indexOf(id) < 0).length ? '<div class="rs-chips">' + newWords.filter(id => kn.indexOf(id) < 0).slice(0, 20).map(id => { const it = itemFor(id); return '<span class="rs-chip"><b lang="en">' + esc(it && it.w ? it.w.answers[0] : short(id)) + '</b>' + (it && it.w ? ' <small>' + esc(it.w.pl) + '</small>' : '') + '</span>'; }).join('') + '</div>' : '') +
        (kn.length ? '<div class="rs-lbl">Oznaczone „Umiem to” — nie będą powtarzane (' + kn.length + ') · <button class="lnk" id="rsUndo">' + (undoMode ? 'gotowe' : 'cofnij') + '</button>' + (undoMode ? ' <span>— kliknij słowo, które ma wrócić do nauki</span>' : '') + '</div><div class="rs-chips">' +
          kn.map(id => undoMode ? '<button class="rs-chip rs-undo" data-undo="' + esc(id) + '" lang="en">' + esc(short(id)) + ' ↺</button>' : '<span class="rs-chip" lang="en">' + esc(short(id)) + '</span>').join('') + '</div>' : '') +
        (up.length ? '<div class="rs-lbl">Następnym razem trudniej (' + up.length + ')</div><div class="rs-chips">' + up.slice(0, 12).map(id => '<span class="rs-chip" lang="en">' + esc(short(id)) + '</span>').join('') + '</div>' : '') +
        (ms.length ? '<div class="rs-lbl">Opanowane — wrócą za ok. 3 tygodnie (' + ms.length + ')</div><div class="rs-chips">' + ms.slice(0, 12).map(id => '<span class="rs-chip ok" lang="en">' + esc(short(id)) + ' ✓</span>').join('') + '</div>' : '') +
        '</section>';
    };
    const goalPct = Math.min(100, Math.round(t.sec / (goal * 60) * 100));
    const kpi = (v, l, cls) => '<div class="rs-k"><b' + (cls ? ' class="' + cls + '"' : '') + '>' + v + '</b><span>' + l + '</span></div>';
    const kpis = [kpi(mins, mins === 1 ? 'minuta' : 'minut'), kpi('+' + r.xp, 'XP', 'pink'), kpi(acc + '%', 'poprawnych'), kpi('×' + r.maxCombo, 'najdłuższe combo'),
      kpi(r.newCount + (r.newExtra ? ' + ' + r.newExtra : ''), r.newExtra ? 'nowe słowa + ćwiczenia' : 'nowe słowa')]
      .concat(allKnown().length ? [kpi(allKnown().length, '„Umiem to”')] : [])
      .concat(r.raceHits != null ? [kpi(r.raceHits, 'trafień w rozgrzewce')] : [])
      .concat([kpi(str + ' ' + (str === 1 ? 'dzień' : 'dni'), 'seria')]);

    app.innerHTML =
      '<div class="wrap narrow rs">' +
      '<header style="text-align:center"><h1 style="font-size:40px">' + (r.lim ? 'Runda zakończona' : 'Sesja zakończona') + '</h1>' +
      '<p class="muted" style="font-size:18px;margin:6px 0 0">' + (goalDone ? 'Świetna robota' + (D().profile.name ? ', ' + esc(D().profile.name) : '') + '. Cel dzienny zaliczony ✓' : 'Dobra robota. Do celu dziennego zostało ' + Math.max(1, Math.ceil((goal * 60 - t.sec) / 60)) + ' min.') + '</p></header>' +
      (r.boss ? (r.bossWon
        ? '<div class="fb ok" style="margin:0 auto">' + IC.star + '<span><b>Boss pokonany!</b> ' + (r.bossClean && r.total > 0 ? 'Bez ani jednego błędu. ' : '') + 'Wszystkie trudne elementy z tego tygodnia zaliczone · podwójne XP.</span></div>'
        : '<div class="fb info" style="margin:0 auto">' + IC.question + '<span><b>Boss jeszcze stoi.</b> Pokonane: ' + Object.keys(r.bossHit).length + ' z ' + r.bossMax + '. Możesz wrócić do walki w tym tygodniu.</span></div>') : '') +
      r.promos.map(p => '<div class="fb ok" style="margin:0 auto">' + IC.star + '<span><b>Awans!</b> ' + esc(p) + '</span></div>').join('') +
      (r.newBadges && r.newBadges.length ? '<section class="rs-sec" style="align-items:center;text-align:center"><h2>Nowa odznaka!</h2><div class="badges">' + r.newBadges.map(b => badgeHtml(b, true)).join('') + '</div></section>' : '') +
      '<section class="rs-sum"><div class="rs-kpis">' + kpis.join('<div class="rs-sep"></div>') + '</div>' +
      '<div class="rs-goal"><span>Cel dzienny <b>' + fmtHM(goal) + '</b></span><div class="bar thin inset gbar"><div style="width:' + goalPct + '%"></div></div><span class="small-note">' + (goalDone ? '✓ zaliczony' : Math.floor(t.sec / 60) + ' z ' + goal + ' min') + '</span></div></section>' +
      (items.length ? '<section class="rs-sec rs-trouble"><h2>Z czym był kłopot <small>wróci wkrótce · jeśli już umiesz, oznacz</small></h2><div id="rows">' + rowsHtml() + '</div></section>' : '') +
      '<div id="rsNew">' + newHtml() + '</div>' +
      '<div class="row center small-note" id="syncLine">' + syncLineHtml() + '</div>' +
      (r.lim ? '<div class="row center" style="gap:20px"><button class="btn big" id="end">Wróć ' + K('Esc') + '</button><button class="btn big primary" id="more">Kolejna runda ' + K('Enter') + '</button></div>' : '<div class="row center" style="gap:20px"><button class="btn big" id="more">' + (r.tenseTids ? 'Jeszcze raz ' : r.textId ? 'Jeszcze raz z tekstu ' : r.play ? 'Zagraj jeszcze raz ' : 'Jeszcze jeden blok · ' + D().settings.blockMin + ' min ') + K('B') + '</button><button class="btn big primary" id="end">' + (r.tenseTids ? 'Wróć do czasów ' : r.textId ? 'Wróć do Moich tekstów ' : r.play ? 'Wróć ' : 'Zakończ na dziś ') + K('Enter') + '</button></div>') +
      nextIdeasLine() +
      '</div>';
    const bindNew = () => {
      const u = $('#rsUndo'); if (u) u.onclick = () => { undoMode = !undoMode; $('#rsNew').innerHTML = newHtml(); bindNew(); };
      $$('[data-undo]').forEach(b => b.onclick = () => {
        const id = b.dataset.undo;
        knownFamily(id).concat([id]).forEach(x => { const k = D().cards[x]; if (k && k.state === 'known') { k.state = 'review'; delete k.knownAt; k.due = U.addDays(U.startOfDay(), 1); } });
        const ki = known.indexOf(id); if (ki >= 0) known.splice(ki, 1);
        progress(); Store.save(); toast(short(id) + ' — wróci do nauki od jutra.');
        $('#rsNew').innerHTML = newHtml(); bindNew(); if ($('#rows')) { $('#rows').innerHTML = rowsHtml(); bindRows(); }
      });
    };
    const bindHooks = () => $$('[data-hk-w]').forEach(b => b.onclick = e => { e.stopPropagation(); hookToggle(b, b.dataset.hkW); });

    const bindRows = () => $$('#rows [data-id]').forEach(b => b.onclick = () => {
      const id = b.dataset.id, card = D().cards[id];
      const fam = knownFamily(id);
      if (card.state === 'known') { fam.forEach(x => { if (prevCards[x] === null) delete D().cards[x]; else if (prevCards[x]) D().cards[x] = prevCards[x]; }); }
      else fam.forEach(x => { prevCards[x] = D().cards[x] ? Object.assign({}, D().cards[x]) : null; D().cards[x] = Object.assign({ reps: 0, lapses: 0, added: Date.now() }, D().cards[x] || {}, { state: 'known', knownAt: Date.now() }); });
      progress(); Store.save();
      $('#rows').innerHTML = rowsHtml(); bindRows(); bindHooks();
      if ($('#rsNew')) { $('#rsNew').innerHTML = newHtml(); bindNew(); }
    });
    bindRows(); bindNew(); bindHooks();
    const rT = r.textId && (D().texts || {})[r.textId];
    const again = () => r.tenseTids ? startTenseSession(r.tenseTids, r.custom) : rT ? startTextSession(rT) : r.play ? startPlay(r.play) : startSession(false, (dueIds().length || newLeftToday() || newExtraLeftToday()) ? 0 : 5); // gdy plan na dziś zrobiony — blok z 5 dodatkowymi nowymi
    $('#more').onclick = again;
    $('#end').onclick = () => r.tenseTids ? go('tenses') : rT ? (TXO.open = r.textId, go('texts')) : go(r.play ? 'play' : 'home');
    bindSyncLine();
    if (r.newBadges && r.newBadges.length) setTimeout(() => Sound.play('combo'), 500);
    keyHandler = e => {
      if (e.repeat) return;
      if (e.key === 'Enter' && document.activeElement === document.body) { e.preventDefault(); if (r.lim) again(); else $('#end').click(); return; }
      if (e.key === 'Escape' && r.lim) { e.preventDefault(); $('#end').click(); return; }
      if (plainKey(e, 'KeyB')) { e.preventDefault(); again(); return; }
      if (!e.altKey && !e.ctrlKey && /^[1-3]$/.test(e.key)) { const b = $$('[data-next]')[+e.key - 1]; if (b) { e.preventDefault(); b.click(); } }
    };
    $$('[data-next]').forEach(b => b.onclick = () => { S = null; goStale(b.dataset.next); });
    /* nowy design — podsumowanie sesji, podgląd ?ui=new (upd374); błąd → klasyczny */
    HN = false; document.documentElement.dataset.ui = '';
    if (uiNew() && !EXN_OFF && window.ExNew && ExNew.result) {
      try {
        HN = true;
        const gn = $('.rs-goal .small-note');
        ExNew.result({ ver: APP_VER, goal, goalTxt: (gn ? gn.textContent.replace(/^✓\s*/, '') : '') + ' · seria ' + str + ' ' + (str === 1 ? 'dzień' : 'dni'), lim: !!r.lim, blockTxt: D().settings.blockMin + ' min',
          chips: { sync: syncChipHtml(), ai: aiChipHtml(), g: gChipHtml(), pron: pronChipHtml() }, nav: k => k === 'ai' ? qaOpen() : go(k) });
        document.documentElement.dataset.ui = 'new';
      } catch (er) { HN = false; EXN_OFF = true; uiNewFail(er); return renderResult(r); }
    }
  }

  /* ================= KOPIA NA DYSKU GOOGLE ================= */
  const syncState = { needsPerm: false, status: '', ok: true, busy: false };
  function fmtTime(ts) { return new Date(ts).toLocaleString('pl-PL', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }); }
  function syncLineHtml() {
    if (!D().settings.syncFolder) return '';
    if (syncState.busy) return '<span>' + IC.cloud + ' Zapisuję na Dysku Google…</span>';
    if (syncState.status) return '<span class="status ' + (syncState.ok ? 'ok' : 'bad') + '">' + IC.cloud + ' ' + esc(syncState.status) + '</span>' + (syncState.ok ? '' : ' <button class="btn small" id="syncRetry">Zapisz teraz</button>');
    return '';
  }
  /* kropka stanu Dysku Google na stronie głównej: zielona = działa, czerwona = coś nie tak */
  /* AI: zielony = działa, czerwony = nie działa (brak klucza albo ostatnie zapytanie zwróciło błąd klucza/sieci) */
  /* upd342: płaskie kontrolki stanu — szara ikona i kreska w rowku: zielona działa, czerwona błąd, szara wyłączone */
  function stInd(ic, st, tip, id, click) {
    if (HN) return click ? '<button class="perm" id="' + id + '" aria-label="' + esc(tip) + '" data-tip="' + esc(tip) + '"></button>' : '<i class="' + st + '"' + (id ? ' id="' + id + '"' : '') + ' role="img" aria-label="' + esc(tip) + '" data-tip="' + esc(tip) + '"></i>';
    return '<' + (click ? 'button class="st-ind clk"' : 'span class="st-ind"') + (id ? ' id="' + id + '"' : '') + ' role="img" aria-label="' + esc(tip) + '" data-tip="' + esc(tip) + '"><span class="st-ic">' + IC[ic] + '</span><i class="st-bar ' + st + '"><b></b></i></' + (click ? 'button' : 'span') + '>';
  }
  function pronChipHtml() {
    const b = Pron.bad();
    return stInd('mic', !Pron.on() ? 'off' : b ? 'bad' : 'ok', !Pron.on() ? 'Ocena wymowy (Azure) wyłączona — brak klucza. Wpisz go w Ustawieniach.' : b ? 'Ocena wymowy nie działa — ' + b.msg + ' (' + fmtTime(b.at) + ')' : 'Ocena wymowy (Azure) — klucz wpisany', 'pronChip');
  }
  window.addEventListener('pron-quota', e => toast(e.detail >= 1 ? 'Wykorzystany darmowy limit Azure (5 h nagrań w tym miesiącu). Ocena wymowy wróci od 1. dnia następnego miesiąca.' : 'Uwaga: wykorzystano 80% darmowego limitu Azure (4 z 5 h nagrań w tym miesiącu).', 9000));
  window.addEventListener('pron-health', () => { const bx = document.getElementById('pronChipBox'); if (bx) bx.innerHTML = pronChipHtml(); });
  function aiChipHtml() {
    const bad = AI.bad(), ok = AI.enabled() && !bad;
    const t = !AI.enabled() ? 'AI nie działa — brak klucza API. Kliknij, aby wpisać go w ustawieniach.' : bad ? 'AI nie działa — ' + bad.msg + ' (' + fmtTime(bad.at) + '). Kliknij, aby sprawdzić w ustawieniach.' : 'AI działa — ustawienia AI';
    return stInd('sparkle', ok ? 'ok' : bad && AI.enabled() ? 'bad' : 'off', t.replace(/ Kliknij[^.]*\./, '').replace(' — ustawienia AI', ''), 'aiChip');
  }
  /* głos Google HD: zielony = działa, różowy = brak klucza albo błąd Google (upd331) */
  function gChipHtml() {
    const EL = D().settings.ttsProv === 'el', key = !!((EL ? D().settings.elKey : D().settings.gKey) || '').trim(), bad = Speech.gBad && Speech.gBad(), ok = key && !bad, NM = EL ? 'ElevenLabs' : 'Google'; // upd490
    const t = !key ? 'Głos ' + NM + ' HD wyłączony — brak klucza. Czyta głos przeglądarki. Kliknij, aby ustawić.' : bad ? 'Głos ' + NM + ' nie działa — ' + bad.msg + ' (' + fmtTime(bad.at) + '). Czyta głos przeglądarki. Kliknij, aby sprawdzić.' : 'Głos ' + NM + ' HD działa — ustawienia lektora';
    return stInd('speaker', ok ? 'ok' : key && bad ? 'bad' : 'off', t.replace(/ Kliknij[^.]*\./, '').replace(' — ustawienia lektora', ''), 'gChip');
  }
  window.addEventListener('g-health', () => { const bx = document.getElementById('gChipBox'); if (bx) { bx.innerHTML = gChipHtml(); } });
  window.addEventListener('ai-health', () => { if (window.onAiHealth && document.getElementById('aiChipBox')) window.onAiHealth(); });
  function syncChipHtml() {
    const dot = c => '<span style="width:9px;height:9px;border-radius:50%;background:' + c + '"></span> ';
    const st = D().settings;
    let ok = false, label, title;
    if (!Sync.supported) { label = 'Dysk — nieobsługiwany'; title = 'Ta przeglądarka nie zapisuje do folderu — użyj Chrome albo Edge.'; }
    else if (!st.syncFolder) { label = 'Dysk niepodłączony'; title = 'Kliknij, aby wybrać folder kopii na Dysku Google.'; }
    else if (syncState.needsPerm) { label = 'Połącz z Dyskiem'; title = 'Przeglądarka potrzebuje Twojej zgody na zapis w folderze kopii.'; }
    else if (syncState.busy) { label = 'Dysk — zapisuję…'; title = 'Zapis trwa — zielony będzie dopiero po udanym zapisie.'; }
    else if (!syncState.ok) { label = 'Dysk — błąd'; title = syncState.status || 'Ostatni zapis się nie udał.'; }
    else if (!syncState.okAt) { label = 'Dysk — nie sprawdzono'; title = 'W tym uruchomieniu nie było jeszcze udanego zapisu' + (D().lastSync ? ' · ostatni zapis: ' + fmtTime(D().lastSync) : '') + '.'; }
    else if (!D().lastSync || Date.now() - D().lastSync > 26 * 3600 * 1000) { label = 'Dysk — dawno bez zapisu'; title = 'Ostatni zapis: ' + (D().lastSync ? fmtTime(D().lastSync) : 'nigdy') + '.'; }
    else { ok = true; label = 'Dysk Google'; title = 'Synchronizacja działa · folder: ' + st.syncFolder + ' · ostatni zapis: ' + fmtTime(D().lastSync); }
    const stt = ok ? 'ok' : (!Sync.supported || !st.syncFolder || syncState.busy || (syncState.ok && !syncState.okAt)) ? 'off' : 'bad';
    // brak zgody przeglądarki: jedyny stan, w którym kontrolka jest przyciskiem (wypukła) — kliknięcie daje zgodę na zapis
    return stInd('cloud', stt, label + (title ? ' — ' + title.replace(/^Kliknij, aby [^.]*\./, '').trim() : ''), 'syncChip', syncState.needsPerm);
  }
  function bindSyncChip() { const b = document.getElementById('syncChip'); if (b && syncState.needsPerm) b.onclick = () => connectSync(); }
  function bindSyncLine() { const b = document.getElementById('syncRetry'); if (b) b.onclick = () => syncNow(true); }
  function refreshSyncUI() {
    const el = document.getElementById('syncLine'); if (el) { el.innerHTML = syncLineHtml(); bindSyncLine(); }
    const st = document.getElementById('syncStatus'); if (st) st.innerHTML = syncStatusHtml();
    const sd = document.getElementById('syncDot'); if (sd) sd.innerHTML = syncDotHtml();
    const ch = document.getElementById('syncChipBox'); if (ch) { ch.innerHTML = syncChipHtml(); bindSyncChip(); }
  }
  /* zapis z limitem czasu — Dysk Google potrafi „zawiesić” zapis bez błędu (upd264) */
  const withTimeout = (pr, ms) => Promise.race([pr, new Promise((_, rej) => setTimeout(() => rej(new Error('Dysk nie odpowiada od ' + Math.round(ms / 1000) + ' s — sprawdź, czy Dysk Google działa na komputerze')), ms))]);
  /* upd372: ochrona przed nadpisaniem — urządzenie ze starszymi danymi nie może zastąpić większych postępów na Dysku (14.12: wersja online z 540 kartami nadpisała 3683) */
  function progSize(d) { let sec = 0, dn = 0; Object.values((d && d.days) || {}).forEach(x => { sec += (x && x.sec) || 0; if (isStudyDay(x)) dn++; }); return { cards: Object.keys((d && d.cards) || {}).length, sec, days: dn }; }
  function remoteBigger(remote) { if (!remote || !remote.cards) return false; const a = progSize(remote), b = progSize(D()); return a.cards > b.cards + 20 || a.sec > b.sec + 600 || a.days > b.days + 1; }
  const sizeTxt = z => z.cards + ' elementów w nauce · ' + Math.round(z.sec / 3600) + ' h nauki · ' + z.days + ' dni';
  function guardWarn(remote) {
    const a = progSize(remote), b = progSize(D());
    modal('<h2>Nie zapisałem kopii na Dysku</h2>' +
      '<p class="muted" style="margin:0;line-height:1.5">Na Dysku są <b>większe postępy</b> niż w tej przeglądarce — zapis by je zastąpił.<br>Na Dysku: <b>' + esc(sizeTxt(a)) + '</b><br>Tutaj: <b>' + esc(sizeTxt(b)) + '</b><br>Najpewniej ta przeglądarka ma stare dane (np. wersja online albo inny komputer). Wczytaj postępy z Dysku.</p>' +
      '<div class="row center"><button class="btn" id="gForce">Zapisz mimo to</button><button class="btn" id="mNo" data-esc>Zostaw ' + K('Esc') + '</button><button class="btn primary" id="mYes">Wczytaj z Dysku ' + K('Enter') + '</button></div>',
      (ov, close) => {
        ov.querySelector('#mNo').onclick = close;
        ov.querySelector('#mYes').onclick = () => { close(); offerRemote(remote); };
        ov.querySelector('#gForce').onclick = async () => { close(); const ok = await syncNow(false, false, true); toast(ok ? 'Zapisano na Dysku — poprzednia kopia zastąpiona.' : 'Nie udało się zapisać: ' + (syncState.status || 'nieznany błąd'), 9000); };
      });
  }
  async function syncNow(ask, fresh, force) {
    if (!Sync.supported) return false;
    if (syncState.busy && Date.now() - (syncState.busyAt || 0) < 40000) return false;
    let h;
    try { h = await withTimeout(Sync.handle(), 8000); } catch (e) { syncState.ok = false; syncState.status = 'Nie mogę odczytać zapamiętanego folderu (' + e.message + ').'; refreshSyncUI(); return false; }
    if (!h) { syncState.ok = false; syncState.noHandle = true; syncState.status = 'Ta przeglądarka nie ma dostępu do folderu „' + (D().settings.syncFolder || '') + '” — kliknij „Zmień folder” i wskaż go jeszcze raz.'; refreshSyncUI(); return false; }
    syncState.noHandle = false;
    syncState.busy = true; syncState.busyAt = Date.now(); syncState.phase = 'perm'; refreshSyncUI(); const tk = setInterval(refreshSyncUI, 1000);
    try {
      let p = 'granted';
      if (!fresh) { try { p = await withTimeout(Sync.perm(h, ask), 10000); } catch (e) { syncState.ok = false; syncState.needsPerm = false; syncState.status = 'Przeglądarka nie odpowiada na sprawdzenie zgody do tego folderu — kliknij „Zmień folder” i wskaż go jeszcze raz (to odświeży dostęp).'; return false; } }
      syncState.phase = 'write'; refreshSyncUI();
      if (p !== 'granted') { syncState.ok = false; syncState.status = 'Brak zgody na zapis w folderze kopii.'; syncState.needsPerm = true; return false; }
      if (!force) {
        let remote = null; try { remote = await withTimeout(Sync.read(h), 10000); } catch (e) { }
        if (remoteBigger(remote)) { syncState.ok = false; syncState.status = 'Na Dysku są większe postępy niż w tej przeglądarce — nie nadpisuję. Wczytaj je w Ustawieniach (Kopie zapasowe).'; setTimeout(() => guardWarn(remote), 300); return false; }
      }
      await withTimeout(Sync.write(h), 25000);
      syncState.ok = true; syncState.okAt = Date.now(); syncState.needsPerm = false; syncState.status = 'Zapisano na Dysku Google · ' + fmtTime(Date.now());
      return true;
    } catch (e) {
      syncState.ok = false; syncState.status = 'Nie udało się zapisać kopii (' + (e && e.message ? e.message : 'błąd') + ').';
      return false;
    } finally { clearInterval(tk); syncState.busy = false; refreshSyncUI(); }
  }
  function syncAfterSession() { if (D().settings.syncFolder) syncNow(true); }
  async function connectSync() {
    const h = await Sync.handle(); if (!h) return;
    try {
      const p = await Sync.perm(h, true);
      if (p !== 'granted') { toast('Bez zgody program nie zapisze kopii na Dysku.'); return; }
      syncState.needsPerm = false;
      const newer = await checkRemote(h, false);
      if (!newer) { await syncNow(false); toast('Połączono z Dyskiem Google.'); }
      if (screen === 'home') renderHome();
    } catch (e) { toast('Nie udało się połączyć z folderem kopii.'); }
  }
  /* czy na Dysku jest nowsza kopia (np. z innego komputera lub przeglądarki)? */
  async function checkRemote(h, always) {
    let remote;
    try { remote = await Sync.read(h); } catch (e) { if (always) toast('Nie udało się odczytać kopii z folderu „' + (h.name || '') + '” (' + (e && (e.name || e.message) || 'błąd') + '). Jeśli to Dysk Google, sprawdź, czy plik jest dostępny offline.', 9000); return false; }
    if (!remote || !remote.cards) { if (always) toast('W folderze „' + (h.name || '') + '” nie ma pliku angielski-postepy.json. Wybierz folder, w którym leży ten plik (ten sam, który był ustawiony w starej wersji).', 9000); return false; }
    const localEmpty = !D().profile.placementDone;
    const newer = (remote.progressAt || 0) > (D().progressAt || 0) + 2000;
    if (always || newer || (localEmpty && remote.profile && remote.profile.placementDone)) { offerRemote(remote); return true; }
    return false;
  }
  function offerRemote(remote) {
    const when = remote.savedAt ? new Date(remote.savedAt).toLocaleString('pl-PL', { dateStyle: 'short', timeStyle: 'short' }) : 'nieznana data';
    const localWhen = D().progressAt ? new Date(D().progressAt).toLocaleString('pl-PL', { dateStyle: 'short', timeStyle: 'short' }) : 'brak';
    const ra = progSize(remote), la = progSize(D()), smaller = !!D().profile.placementDone && (la.cards > ra.cards + 20 || la.sec > ra.sec + 600 || la.days > ra.days + 1); // upd372
    modal('<h2>Postępy na Dysku Google</h2>' +
      '<p class="muted" style="margin:0;line-height:1.5">Kopia na Dysku: <b>' + esc(when) + '</b> — ' + esc(sizeTxt(ra)) + '.<br>W tej przeglądarce: ostatnia nauka <b>' + esc(localWhen) + '</b> — ' + esc(sizeTxt(la)) + '.<br>' +
      (smaller ? '<b style="color:var(--bad-ink)">Uwaga: kopia na Dysku ma MNIEJ postępów niż ta przeglądarka. Wczytanie zastąpi większe postępy mniejszymi — raczej zostaw obecne.</b>' : 'Wczytać kopię z Dysku? Obecne dane w tej przeglądarce zostaną zastąpione.') + '</p>' +
      '<div class="row center"><button class="btn' + (smaller ? ' primary' : '') + '" id="mNo" data-esc>Zostaw obecne ' + K('Esc') + '</button><button class="btn' + (smaller ? '' : ' primary') + '" id="mYes">Wczytaj z Dysku' + (smaller ? '' : ' ' + K('Enter')) + '</button></div>',
      (ov, close) => {
        ov.querySelector('#mNo').onclick = close;
        ov.querySelector('#mYes').onclick = () => {
          close();
          const key = D().settings.apiKey, gk = D().settings.gKey, azk = D().settings.azKey, azr = D().settings.azRegion, elk = D().settings.elKey, folder = D().settings.syncFolder;
          delete remote.savedAt;
          Store.replace(remote);
          D().settings.apiKey = D().settings.apiKey || key; D().settings.gKey = D().settings.gKey || gk; D().settings.azKey = D().settings.azKey || azk; D().settings.azRegion = D().settings.azRegion || azr; D().settings.elKey = D().settings.elKey || elk;
          D().settings.syncFolder = folder || D().settings.syncFolder;
          Store.save();
          toast('Wczytano postępy z Dysku Google.');
          go(D().profile.placementDone ? 'home' : 'welcome');
        };
      });
  }
  async function pickSyncFolder(loadOnly) {
    if (!Sync.supported) { toast('Ta przeglądarka nie obsługuje zapisu do folderu — użyj Chrome albo Edge.'); return; }
    let h;
    try { h = await Sync.choose(); }
    catch (e) { if (e && e.name !== 'AbortError') toast('Nie udało się wybrać folderu: ' + e.message); return; }
    syncState.needsPerm = false;
    const offered = await checkRemote(h, !!loadOnly);
    if (!offered && !loadOnly) { const ok = await syncNow(false, true); toast(ok ? 'Folder podłączony — kopia zapisana.' : 'Folder wybrany, ale zapis się nie udał: ' + (syncState.status || ''), 8000); }
    if (screen === 'settings') renderSettings();
  }
  async function syncStartup() {
    if (!Sync.supported || !D().settings.syncFolder) return;
    const h = await Sync.handle();
    if (!h) { syncState.ok = false; syncState.noHandle = true; syncState.status = 'Ta przeglądarka nie ma dostępu do folderu kopii — wskaż go jeszcze raz w Ustawieniach („Zmień folder”).'; refreshSyncUI(); if (screen === 'home') renderHome(); return; }
    let p; try { p = await Sync.perm(h, false); } catch (e) { return; }
    if (p !== 'granted') { syncState.needsPerm = true; syncState.ok = false; if (screen === 'home') renderHome(); return; }
    const offered = await checkRemote(h, false);
    if (!offered) await syncNow(false); // przy starcie: próbny zapis — przełącznik pokaże, czy Dysk naprawdę działa
    refreshSyncUI();
  }
  /* upd359: krótki stan Dysku w nagłówku panelu Kopii */
  function syncDotHtml() {
    const st = D().settings; let c = '', t;
    if (!Sync.supported) t = 'nieobsługiwane';
    else if (!st.syncFolder) t = 'niepodłączony';
    else if (syncState.needsPerm) { c = 'bad'; t = 'potrzebna zgoda'; }
    else if (syncState.busy) t = 'zapisuję…';
    else if (syncState.status && !syncState.ok) { c = 'bad'; t = 'błąd zapisu'; }
    else if (D().lastSync) { c = 'ok'; t = 'zapisano ' + fmtTime(D().lastSync); }
    else t = 'jeszcze bez zapisu';
    return '<span class="sn-st ' + c + '"><i></i>' + t + '</span>';
  }
  /* upd359: w panelu Kopii folder i datę widać raz (nagłówek + ścieżka) — tu tylko komunikaty: zapis trwa, błąd, potrzebna zgoda */
  function syncStatusHtml() {
    if (!Sync.supported || !D().settings.syncFolder) return '';
    return (syncState.busy ? '<span class="status">' + (syncState.phase === 'perm' ? 'Czekam na zgodę przeglądarki na zapis w folderze (okienko przy pasku adresu)…' : 'Zapisuję… (' + Math.round((Date.now() - (syncState.busyAt || Date.now())) / 1000) + ' s)') + '</span>' : '') +
      (syncState.status && !syncState.ok ? '<span class="status bad">' + esc(syncState.status) + '</span>' : '') +
      (syncState.needsPerm ? '<span class="status bad">Przeglądarka potrzebuje Twojej zgody — kliknij „Zapisz teraz”.</span>' : '');
  }

  /* ================= USTAWIENIA ================= */
  function renderSettings(focus) {
    const d = D(), st = d.settings, games = st.games || {};
    const known = Object.keys(d.cards).filter(id => d.cards[id].state === 'known' && itemFor(id)).filter(id => { const f = knownFamily(id); return f[0] === id || !(d.cards[f[0]] && d.cards[f[0]].state === 'known'); });
    const knownWords = known.filter(id => baseWordId(id)).length, knownOther = known.filter(id => !baseWordId(id));
    const voiceOpts = Speech.voices.length
      ? Speech.voices.map(v => '<option value="' + esc(v.voiceURI) + '"' + (v.voiceURI === st.voiceURI ? ' selected' : '') + '>' + esc(v.name + ' (' + v.lang + ')') + '</option>').join('')
      : '<option value="">Domyślny głos angielski</option>';
    const studied = Object.keys(d.cards).length;
    const gameRow = (key, label, note, disabled) =>
      '<label class="check"><input type="checkbox" data-game="' + key + '"' + (games[key] !== false && !disabled ? ' checked' : '') + (disabled ? ' disabled' : '') + '> ' + label + (note ? ' <span class="small-note">' + note + '</span>' : '') + '</label>';

    const SI = d0 => '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d0 + '</svg>';
    const SIC = {
      sound: SI('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>'), ok: SI('<path d="M20 6L9 17l-5-5"/>'),
      folder: SI('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
      up: SI('<path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8"/><path d="M12 12v8M9 15l3-3 3 3"/>'), down: SI('<path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8"/><path d="M12 12v8M9 17l3 3 3-3"/>'),
      unlink: SI('<path d="M9 15l6-6"/><path d="M10 6l1-1a4 4 0 0 1 6 6l-1 1M14 18l-1 1a4 4 0 0 1-6-6l1-1"/>'),
      save: SI('<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 20h14"/>'), load: SI('<path d="M12 20V9M7 14l5-5 5 5"/><path d="M5 4h14"/>'),
      list: SI('<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>'), book: SI('<path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h12"/>'),
      target: SI('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'), trash: SI('<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/>'),
      speaker: SI('<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>')
    };
    const cb = (id, on, label, extra) => '<label class="check s3-cb"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '> ' + label + '</label>' + (extra || '');
    const row = (lbl, ctl, forId) => '<div class="s3-r"><label' + (forId ? ' for="' + forId + '"' : '') + '>' + lbl + '</label>' + ctl + '</div>';
    const CHV = d => '<svg viewBox="0 0 12 8" width="11" height="7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
    /* pole liczbowe z własnymi strzałkami (bez systemowych prostokątnych przycisków) (upd247) */
    const numIn = (id, v, min, max) => '<span class="s3-numw"><input id="' + id + '" class="txt num s3-num" type="number" min="' + min + '" max="' + max + '" value="' + v + '"><span class="s3-spin"><button type="button" tabindex="-1" data-spin="' + id + ':1" aria-label="więcej">' + CHV('M2 6l4-4 4 4') + '</button><button type="button" tabindex="-1" data-spin="' + id + ':-1" aria-label="mniej">' + CHV('M2 2l4 4 4-4') + '</button></span></span>';
    const gameCb = (key, label, title, disabled) => '<label class="check s3-cb"' + (title ? ' title="' + esc(title) + '"' : '') + '><input type="checkbox" data-game="' + key + '"' + (games[key] !== false && !disabled ? ' checked' : '') + (disabled ? ' disabled' : '') + '> ' + label + '</label>';
    /* upd359: nowy układ Ustawień (makieta v5 z 9.12) — rząd 1: Nauka | Lektor | Ćwiczenia + Dane; rząd 2: Klucze i usługi (3 jednakowe panele) | Kopie zapasowe */
    const dotSt = (cls, txt, id) => '<span class="sn-st ' + cls + '"' + (id ? ' id="' + id + '"' : '') + '><i></i>' + txt + '</span>';
    const aiBad = AI.bad && AI.bad(), aiSt = !AI.enabled() ? ['off', 'wyłączone'] : aiBad ? ['bad', 'błąd'] : ['ok', 'włączone'];
    const isEL = st.ttsProv === 'el' && !!(st.elKey || '').trim(), gOn = !!(st.gKey || '').trim(), gBad = Speech.gBad && Speech.gBad(); // upd491: Google i ElevenLabs w osobnych zakładkach
    const gSt = !gOn ? ['off', 'brak klucza'] : isEL ? ['off', 'nieużywany'] : gBad ? ['bad', 'błąd'] : ['ok', 'czyta lektora'];
    const elOn = !!(st.elKey || '').trim(), elSt = !elOn ? ['off', 'brak klucza'] : !isEL ? ['off', 'nieużywany'] : gBad ? ['bad', 'błąd'] : ['ok', 'czyta lektora'];
    const azBad = Pron.bad(), azSt = !Pron.on() ? ['off', 'wyłączone'] : azBad ? ['bad', 'błąd'] : ['ok', 'włączone'];
    const EYE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
    const keyF = (id, val, ph) => '<div class="sn-f"><label for="' + id + '">Klucz</label><span class="sn-kw"><input id="' + id + '" class="txt s3-txt" type="password" autocomplete="off" spellcheck="false" placeholder="' + ph + '" value="' + esc(val || '') + '"><button type="button" class="sn-eye" data-eye="' + id + '" title="Pokaż klucz" aria-label="Pokaż klucz">' + EYE + '</button></span></div>';
    const fld = (lbl, ctl, id) => '<div class="sn-f"' + (id ? ' id="' + id + '"' : '') + '><label>' + lbl + '</label>' + ctl + '</div>';
    const apiP = (ic, name, use, stt, body, testId) => '<div class="sn-api"><div class="sn-api-h"><span class="sn-ic">' + ic + '</span><span class="sn-nm"><b>' + name + '</b><small>' + use + '</small></span>' + dotSt(stt[0], stt[1]) + '</div>' + body + '<div class="sn-api-f"><button class="btn small sn-test" id="' + testId + '">Test</button></div></div>';
    const IC_SP = SI('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>').replace(/15/g, '18'), IC_SPK = SI('<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>').replace(/15/g, '18'), IC_MIC = SI('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4"/>').replace(/15/g, '18');
    const acc = st.ygAccent || 'us', accUS = acc === 'us' || acc === 'all', accUK = acc === 'uk' || acc === 'all';
    const used = Pron.usedMin();
    const gVoices = gOn ? '<div class="s3-vcs">' + [['gUKm', 'en-GB-Chirp3-HD-Charon', 'UK ♂'], ['gUKf', 'en-GB-Chirp3-HD-Aoede', 'UK ♀'], ['gUSm', 'en-US-Chirp3-HD-Charon', 'US ♂'], ['gUSf', 'en-US-Chirp3-HD-Aoede', 'US ♀']].map(x => {
        const grp = (Speech.GVOICES.find(v => v[0] === x[1]) || [])[2];
        return '<label><i class="vtag ' + (x[2].indexOf('♀') >= 0 ? 'f' : 'm') + '">' + x[2].slice(0, 2) + '</i><select id="' + x[0] + '" class="txt s3-sel s3-vc">' + Speech.GVOICES.filter(v => v[2] === grp).map(v => '<option value="' + v[0] + '"' + ((st[x[0]] || x[1]) === v[0] ? ' selected' : '') + '>' + v[1] + '</option>').join('') + '</select></label>';
      }).join('') + '</div>' : '';
    const syncOn = Sync.supported && !!st.syncFolder;
    app.innerHTML =
      '<div class="wrap s3-wrap sn-wrap">' +
      '<header class="ex-head"><button class="btn" id="back">' + IC.back + ' Wróć ' + K('Esc') + '</button><div class="ex-title"><b>Ustawienia</b></div><div style="width:110px"></div></header>' +
      '<div class="sn-grid">' +

      '<section class="set-card s3"><h2>Nauka</h2>' +
      row('Imię', '<input id="name" class="txt s3-txt" value="' + esc(d.profile.name) + '">', 'name') +
      row('Nowe słowa dziennie', numIn('newPerDay', st.newPerDay, 0, 40), 'newPerDay') +
      row('Nowe ćwiczenia dziennie', numIn('newExtraPerDay', st.newExtraPerDay == null ? 6 : st.newExtraPerDay, 0, 30), 'newExtraPerDay') +
      row('Cel dzienny (min)', numIn('goalMin', st.goalMin, 5, 120), 'goalMin') +
      row('Długość bloku (min)', numIn('blockMin', st.blockMin, 2, 20), 'blockMin') +
      row('Długa odpowiedź po (s)', numIn('slowSec', st.slowSec, 5, 120), 'slowSec') +
      row('Poziom słownictwa', '<div class="lvl-pills s3-pills">' + L.map((l, i) => '<button class="btn pill small' + (levels().vocab === i ? ' pressed' : '') + '" data-lv="' + i + '">' + l + '</button>').join('') + '</div>') +
      '<p class="small-note desc" style="margin:0">Nowe ćwiczenia dziennie — oprócz nowych słów. Długa odpowiedź — dłuższe myślenie liczy się jak lekka niepewność. Test poziomu ustawi poziomy wszystkich umiejętności od nowa.</p>' +
      '<div class="s3-foot"><button class="btn small" id="retest">' + SIC.target + 'Test poziomu</button></div>' +
      '</section>' +

      '<section class="set-card s3"><h2>Lektor i dźwięk</h2>' +
      (gOn ? row('Głos (Google HD)', '<select id="gVoice" class="txt s3-sel">' + [...new Set(Speech.GVOICES.map(v => v[2]))].map(g => '<optgroup label="' + g + '">' + Speech.GVOICES.filter(v => v[2] === g).map(v => '<option value="' + v[0] + '"' + ((st.gVoice || 'en-GB-Chirp3-HD-Charon') === v[0] ? ' selected' : '') + '>' + v[1] + '</option>').join('') + '</optgroup>').join('') + '</select>', 'gVoice')
        : row('Głos', '<select id="voice" class="txt s3-sel">' + voiceOpts + '</select>', 'voice')) +
      row('Tempo lektora', '<span class="s3-rng"><input id="rate" type="range" min="0.6" max="1.2" step="0.05" value="' + (st.rate || 0.95) + '" style="accent-color:#5A84BC"><span class="small-note" id="rateVal">' + rateLabel(st.rate || 0.95) + '</span></span>', 'rate') +
      row('Głośność dźwięków', '<span class="s3-rng"><input id="volume" type="range" min="5" max="100" step="5" value="' + (st.volume == null ? 50 : st.volume) + '" aria-label="Głośność dźwięków" style="accent-color:#5A84BC"><span class="small-note" id="volVal">' + (st.volume == null ? 50 : st.volume) + '%</span></span>', 'volume') +
      row('Akcent w filmach', '<div class="lvl-pills s3-pills"><button class="btn pill small' + (accUS ? ' pressed' : '') + '" data-acc="us" aria-pressed="' + accUS + '">US</button><button class="btn pill small' + (accUK ? ' pressed' : '') + '" data-acc="uk" aria-pressed="' + accUK + '">UK</button></div>') +
      '<div class="s3-cbs sn-cbs">' + cb('sounds', st.sounds !== false, 'Dźwięki włączone') + cb('speakAfter', !!st.speakAfter, 'Czytaj zdanie po odpowiedzi') + cb('autoOk', st.autoOk !== false, 'Sprawdzaj po pauzie w mówieniu') + '</div>' +
      '<p class="small-note desc" style="margin:0" id="voiceNote">' + (gOn ? 'Czyta głos Google HD — zmienisz go tutaj; głosy do przełączania (UK/US, kobiety/mężczyźni) są w panelu Google.' : voiceNote()) + '</p>' +
      '<p class="small-note desc" style="margin:0">Akcent w filmach: wciśnij US, UK albo oba. ' + (CAN_EMBED ? 'Filmy YouGlish odtwarzają się w programie.' : 'Program otwarty z pliku — filmy YouGlish otworzą się w nowej karcie. Żeby grały w programie, uruchamiaj go plikiem <b>Uruchom.bat</b>.') + ' „Sprawdzaj po pauzie w mówieniu” — odpowiedź mówiona sprawdza się sama, gdy przestaniesz mówić; ułożone zdanie — gdy wszystkie kafelki są dobrze.</p>' +
      '<div class="s3-foot"><button class="btn small" id="testVoice" title="Test głosu lektora">' + SIC.speaker + 'Test</button><button class="btn small" id="testSound" title="Posłuchaj dźwięków">' + SIC.sound + 'Test</button></div>' +
      '</section>' +

      '<div class="sn-col">' +
      '<section class="set-card s3"><h2>Ćwiczenia w sesjach</h2>' +
      '<div class="s3-games">' +
      gameCb('race', 'Na start (' + raceSec() + ' s)', 'Na początek sesji — długość zmienisz w Graj') + gameCb('order', 'Ułóż zdanie') +
      gameCb('error', 'Znajdź błąd') + gameCb('dictation', 'Dyktando') +
      gameCb('speak', 'Powiedz to' + (Pron.on() ? '' : ' · Azure'), Pron.on() ? 'Ocenia wymowę Azure' : 'Wymaga klucza Azure (Klucze i usługi)', !Pron.on()) + gameCb('particle', 'Phrasal verbs') +
      gameCb('tenses', 'Czasy', 'Zdania z otwartych lekcji w codziennych sesjach') + gameCb('translate', 'Przetłumacz' + (AI.enabled() ? '' : ' · AI'), AI.enabled() ? '' : 'Wymaga klucza API', !AI.enabled()) +
      '</div></section>' +
      '<section class="set-card s3 sn-grow"><h2>Dane</h2>' +
      '<div class="sn-stats"><div><small>Słów<br>w bazie</small><b>' + fmtNum(WORDS.list.length) + '</b></div><div><small>Elementów<br>w nauce</small><b>' + fmtNum(studied) + '</b></div><div><small>Zdobyte<br>XP</small><b>' + fmtNum(d.xp) + '</b></div><div><small>Najlepsze<br>combo</small><b>×' + (d.bestCombo || 0) + '</b></div></div>' +
      row('Wygląd', '<div class="lvl-pills s3-pills" title="Nowy wygląd „Siatka 4×8” na wszystkich ekranach; klasyczny — dawny wygląd">' + [['classic', 'klasyczny'], ['new', 'nowy']].map(x => '<button class="btn pill small' + ((st.ui !== 'classic') === (x[0] === 'new') ? ' pressed' : '') + '" data-ui="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>') +
      '<div class="s3-foot"><button class="btn small s3-danger" id="wipe">' + SIC.trash + 'Usuń dane</button>' + (knownOther.length ? '<button class="btn small" id="knownOther">' + SIC.list + 'Znane zdania (' + knownOther.length + ')</button>' : '') + '<button class="btn small" id="toBook" title="Znane słowa (' + knownWords + ') przywrócisz w Moim słowniku">' + SIC.book + 'Otwórz słownik</button></div>' +
      '</section></div>' +

      '<section class="set-card s3 sn-keys"><h2>Klucze i usługi</h2>' +
      '<p class="small-note desc" style="margin:0">Klucze zostają tylko w tej przeglądarce i nie trafiają do kopii. <b>Claude</b> (<a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener">console.anthropic.com</a>): wyjaśnia błędy po polsku i uznaje poprawne odpowiedzi napisane inaczej niż wzorzec; szybki model — sprawdzanie odpowiedzi, rozmowa, zdania do słówek; model do wyjaśnień — Wyjaśnij, ocena tłumaczeń, plan „Krok po kroku”. Bez klucza działa wszystko poza Tłumaczem z AI, Rozmową, Audycją i oceną zdań. <b>Google</b>: lektor wysokiej jakości (głosy HD); bez klucza czyta głos przeglądarki. <b>Azure</b>: ocena wymowy (darmowy limit F0: 300 min nagrań w miesiącu); test — powiedz „Think about it”.</p>' +
      '<div class="sn-apis">' +
      apiP(IC_SP, 'Claude', 'asystent AI', aiSt,
        keyF('key', st.apiKey, 'sk-ant-…') + fld('Model szybki', '<input id="model" class="txt s3-txt" spellcheck="false" value="' + esc(st.model) + '">') +
        fld('Model do wyjaśnień', '<input id="modelSmart" class="txt s3-txt" spellcheck="false" value="' + esc(st.modelSmart == null ? 'claude-sonnet-5-5' : st.modelSmart) + '">', 'smartField') +
        cb('smartOn', st.smartOn !== false, 'Lepszy model do wyjaśnień') + '<div class="sn-res" id="aiStatus"></div>', 'testAi') +
      apiP(IC_SPK, 'Google', 'głos lektora HD', gSt,
        keyF('gKey', st.gKey, 'AIza…') + (gOn ? fld('Głosy do przełączania', gVoices) : '<div class="sn-hint">Bez klucza czyta zwykły głos z przeglądarki.</div>') +
        (gOn ? cb('useG', !isEL, 'Ten głos czyta lektora') : '') + '<div class="sn-res" id="gRes"></div>', 'gTest') +
      apiP(IC_SPK, 'ElevenLabs', 'głos lektora HD', elSt,
        keyF('elKey', st.elKey, 'sk_…') +
        fld('Głos', '<select id="elVoice" class="txt s3-txt">' + (Speech.EL_VOICES || []).map(v => '<option value="' + v[0] + '"' + ((st.elVoice || ((Speech.EL_VOICES || [])[0] || [''])[0]) === v[0] ? ' selected' : '') + '>' + v[1] + '</option>').join('') + (st.elVoice && !(Speech.EL_VOICES || []).some(v => v[0] === st.elVoice) ? '<option value="' + esc(st.elVoice) + '" selected>własny: ' + esc(st.elVoice) + '</option>' : '') + '<option value="__own">własny (wklej ID)…</option></select>') +
        fld('Model', '<select id="elModel" class="txt s3-txt"><option value="eleven_flash_v2_5"' + ((st.elModel || 'eleven_flash_v2_5') === 'eleven_flash_v2_5' ? ' selected' : '') + '>Flash · tańszy</option><option value="eleven_multilingual_v2"' + (st.elModel === 'eleven_multilingual_v2' ? ' selected' : '') + '>Multilingual · ładniejszy</option></select>') +
        (m => fld('Zużycie w tym miesiącu', '<span class="sn-use"><span class="sn-bar"><i style="width:' + Math.min(100, Math.round(m / 100)) + '%' + (m >= 8000 ? ';background:#C8524B' : '') + '"></i></span><small title="plan darmowy: 10 000 znaków miesięcznie; zapisane nagrania odtwarzają się za darmo">' + m.toLocaleString('pl-PL') + ' / 10 000 zn.</small></span>'))(st.elMonth === new Date().toISOString().slice(0, 7) ? (st.elChars || 0) : 0) +
        (elOn ? cb('useEL', isEL, 'Ten głos czyta lektora') : '<div class="sn-hint">Klucz: elevenlabs.io → profil → API Keys (uprawnienie Text to Speech).</div>') + '<div class="sn-res" id="elRes"></div>', 'elTest') +
      apiP(IC_MIC, 'Azure', 'ocena wymowy', azSt,
        keyF('azKey', st.azKey, 'KEY 1') + fld('Region', '<input id="azRegion" class="txt s3-txt" autocomplete="off" spellcheck="false" placeholder="np. swedencentral" value="' + esc(st.azRegion || '') + '">') +
        fld('Nagrania w tym miesiącu', '<span class="sn-use"><span class="sn-bar"><i style="width:' + Math.min(100, Math.round(used / 3)) + '%' + (used >= 240 ? ';background:#C8524B' : '') + '"></i></span><small>' + used + ' z 300 min' + (used >= 240 ? ' — blisko limitu' : '') + '</small></span>') +
        '<div class="sn-res" id="azRes"></div>', 'azTest') +
      '</div>' +
      '<div class="s3-foot"><button class="btn small" id="testAll">' + SIC.ok + 'Sprawdź wszystkie</button></div>' +
      '</section>' +

      '<section class="set-card s3" id="syncCard"><h2>Kopie zapasowe</h2>' +
      '<p class="small-note desc" style="margin:0">Dysk Google: wskaż folder na Dysku Google na komputerze (np. <b>G:\\Mój dysk\\Angielski</b>). Po każdej sesji program zapisze tam postępy; w podfolderze „kopie” zostają kopie z 14 ostatnich dni. Kopia w pliku trafia do folderu Pobrane — możesz ją przenieść np. na pendrive. Klucze nie są zapisywane w kopiach.</p>' +
      '<div class="sn-blk"><div class="sn-blk-h"><b>Dysk Google</b><span id="syncDot">' + syncDotHtml() + '</span></div>' +
      '<div class="sn-path">' + SIC.folder + '<span>' + (!Sync.supported ? 'ta przeglądarka nie zapisuje do folderu — użyj Chrome albo Edge' : st.syncFolder ? esc(st.syncFolder) : 'nie wybrano folderu') + '</span>' +
        (syncOn ? '<button class="s3-link" id="syncPick2">zmień</button><button class="s3-link" id="syncOff">odłącz</button>' : '') + '</div>' +
      '<div class="small-note s3-sync" id="syncStatus">' + syncStatusHtml() + '</div>' +
      (Sync.supported ? '<div class="sn-btns">' + (syncOn ? '<button class="btn small" id="syncLoad">' + SIC.down + 'Wczytaj z Dysku</button><button class="btn small" id="syncNow">' + SIC.up + 'Zapisz teraz</button>' : '<button class="btn small sn-wide" id="syncPick">' + SIC.folder + 'Wybierz folder</button>') + '</div>' : '') + '</div>' +
      '<div class="sn-blk"><div class="sn-blk-h"><b>Plik na komputerze</b>' + dotSt('', d.lastBackup ? 'ostatnio ' + new Date(d.lastBackup).toLocaleDateString('pl-PL') : 'jeszcze nie było') + '</div>' +
      '<div class="sn-path">' + SIC.save + '<span>kopia ręczna, np. na pendrive</span></div>' +
      '<div class="sn-btns"><button class="btn small" id="import">' + SIC.load + 'Wczytaj z pliku</button><button class="btn small" id="export">' + SIC.save + 'Zapisz do pliku</button><input type="file" id="file" accept=".json,application/json" hidden></div></div>' +
      '</section>' +
      '</div></div>';

    const save = () => Store.save();
    const on = (sel, fn) => { const el = $(sel); if (el) el.onclick = fn; };
    on('#back', () => go(d.profile.placementDone ? 'home' : 'welcome'));
    on('#syncPick', () => pickSyncFolder(false)); on('#syncPick2', () => pickSyncFolder(false));
    on('#syncNow', async () => { if (!(await Sync.handle())) { toast('Wskaż folder kopii jeszcze raz — ta przeglądarka nie ma do niego dostępu.', 6000); return pickSyncFolder(); } const ok = await syncNow(true); toast(ok ? 'Zapisano na Dysku Google.' : 'Nie udało się zapisać: ' + (syncState.status || 'nieznany błąd'), 9000); if (screen === 'settings') renderSettings(); });
    on('#syncLoad', async () => { const h = await Sync.handle(); if (!h) return; if (await Sync.perm(h, true) === 'granted') checkRemote(h, true); });
    on('#syncOff', async () => { await Sync.forget(); syncState.status = ''; syncState.needsPerm = false; renderSettings(); toast('Odłączono folder kopii. Pliki na Dysku zostały.'); });
    $('#key').oninput = e => { st.apiKey = e.target.value.trim(); save(); };
    if ($('#gKey')) $('#gKey').onchange = e => { st.gKey = e.target.value.trim(); Speech.resetG(); save(); setTimeout(() => renderSettings(), 0); };
    if ($('#useG')) $('#useG').onchange = e => { st.ttsProv = e.target.checked ? 'g' : (st.elKey ? 'el' : 'g'); Speech.resetG(); save(); setTimeout(() => renderSettings(), 0); };
    if ($('#useEL')) $('#useEL').onchange = e => { st.ttsProv = e.target.checked ? 'el' : 'g'; Speech.resetG(); save(); setTimeout(() => renderSettings(), 0); };
    if ($('#elKey')) $('#elKey').onchange = e => { const was = !!st.elKey; st.elKey = e.target.value.trim(); if (st.elKey && !was) st.ttsProv = 'el'; Speech.resetG(); save(); setTimeout(() => renderSettings(), 0); }; // pierwszy klucz → od razu czyta ElevenLabs
    if ($('#elVoice')) $('#elVoice').onchange = e => { let v = e.target.value; if (v === '__own') { v = (prompt('Wklej Voice ID z ElevenLabs (Głosy → … → Kopiuj ID głosu):', st.elVoice || '') || '').trim(); if (!v) { renderSettings(); return; } } st.elVoice = v; save(); Speech.resetG(); Speech.speak('Hello! This is your new English voice.'); if (e.target.value === '__own') setTimeout(() => renderSettings(), 0); };
    if ($('#elModel')) $('#elModel').onchange = e => { st.elModel = e.target.value; save(); Speech.speak('Hello! This is your new English voice.'); };
    ['gUKm', 'gUKf', 'gUSm', 'gUSf'].forEach(k => { const el = $('#' + k); if (el) el.onchange = e => { st[k] = e.target.value; save(); Speech.setOver(e.target.value); Speech.speak('Hello! This is your new English voice.'); setTimeout(() => Speech.setOver(''), 0); }; });
    if ($('#gVoice')) $('#gVoice').onchange = e => { st.gVoice = e.target.value; save(); Speech.speak('Hello! This is your new English voice.'); };
    const azSave = () => { st.azKey = $('#azKey').value.trim(); st.azRegion = $('#azRegion').value.trim().toLowerCase().replace(/[^a-z0-9]/g, ''); $('#azRegion').value = st.azRegion; Pron.resetBad(); save(); };
    $('#azKey').onchange = azSave; $('#azRegion').onchange = azSave;
    on('#azTest', async () => {
      azSave(); const out = $('#azRes');
      if (!Pron.on()) { out.textContent = 'Wpisz klucz i region.'; return; }
      const ref = 'Think about it.';
      out.innerHTML = '🎙 Mów teraz: <b lang="en">' + ref + '</b>';
      try {
        const wav = await Pron.record(6000);
        out.textContent = 'Oceniam…';
        const r = await Pron.assess(wav, ref, 'en-GB');
        const col = v => v >= 80 ? '#2F7A45' : v >= 60 ? '#9A5A1E' : '#B33A2E';
        out.innerHTML = 'Działa ✓ Wynik <b>' + r.score + '</b> · dokładność ' + r.accuracy + ' · płynność ' + r.fluency + ' — ' + r.words.map(w => '<b lang="en" style="color:' + col(w.score) + '">' + esc(w.w) + ' ' + w.score + '</b>').join(', ');
      } catch (e) { out.textContent = 'Nie działa: ' + e.message; }
    });
    const gRun = async (quiet, EL) => { const out = $(EL ? '#elRes' : '#gRes'), kf = $(EL ? '#elKey' : '#gKey'), prevP = st.ttsProv; st.ttsProv = EL ? 'el' : 'g'; st[EL ? 'elKey' : 'gKey'] = kf.value.trim(); save(); if (!st[EL ? 'elKey' : 'gKey']) { out.className = 'sn-res bad'; out.textContent = 'Wklej najpierw klucz ' + (EL ? 'ElevenLabs' : 'Google') + '.'; return; } out.className = 'sn-res'; out.textContent = 'Sprawdzam…'; try { Speech.resetG(); const url = await Speech.gTest(); st.ttsProv = prevP; save(); if (!quiet && url) { try { new Audio(url).play(); } catch (e) { } } out.className = 'sn-res ok'; out.textContent = '✓ Głos ' + (EL ? 'ElevenLabs' : 'Google') + ' działa.'; } catch (e) { st.ttsProv = prevP; save(); out.className = 'sn-res bad'; out.textContent = 'Nie działa: ' + e.message; } };
    on('#gTest', () => gRun(false)); on('#elTest', () => gRun(false, true));
    $$('[data-eye]').forEach(b => b.onclick = () => { const k = $('#' + b.dataset.eye); k.type = k.type === 'password' ? 'text' : 'password'; b.classList.toggle('on', k.type === 'text'); });
    $('#model').oninput = e => { st.model = e.target.value.trim() || 'claude-haiku-5-5'; save(); };
    $('#modelSmart').oninput = e => { st.modelSmart = e.target.value.trim(); save(); };
    $('#smartOn').onchange = e => { st.smartOn = e.target.checked; save(); $('#smartField').hidden = !e.target.checked; };
    const aiRun = async () => {
      const s = $('#aiStatus');
      if (!AI.enabled()) { s.className = 'sn-res bad'; s.textContent = 'Najpierw wklej klucz API.'; return; }
      s.className = 'sn-res'; s.textContent = 'Sprawdzam…';
      try {
        await AI.test();
        if (st.smartOn === false) { s.className = 'sn-res ok'; s.textContent = '✓ Połączenie działa (lepszy model wyłączony).'; return; }
        try { await AI.testSmart(); s.className = 'sn-res ok'; s.textContent = '✓ Połączenie działa (oba modele).'; }
        catch (e2) { s.className = 'sn-res bad'; s.textContent = 'Szybki model działa, model do wyjaśnień nie: ' + AI.humanError(e2); }
      }
      catch (e) { s.className = 'sn-res bad'; s.textContent = AI.humanError(e); }
    };
    on('#testAi', aiRun);
    on('#testAll', async () => { const az = $('#azRes'); if (az) { az.className = 'sn-res'; az.textContent = Pron.on() ? 'Wymowę sprawdzisz przyciskiem „Test” — trzeba coś powiedzieć.' : 'Brak klucza Azure.'; } await Promise.all([aiRun(), gRun(true)]); });
    $$('[data-acc]').forEach(b => b.onclick = () => { // upd359: US i UK niezależnie; oba wciśnięte = 'all'; co najmniej jeden zostaje
      const cur = st.ygAccent || 'us'; let us = cur === 'us' || cur === 'all', uk = cur === 'uk' || cur === 'all';
      if (b.dataset.acc === 'us') us = !us; else uk = !uk;
      if (!us && !uk) return;
      st.ygAccent = us && uk ? 'all' : us ? 'us' : 'uk'; save(); renderSettings(); });
    $$('[data-game]').forEach(cb => cb.onchange = () => { st.games = Object.assign({}, st.games, { [cb.dataset.game]: cb.checked }); save(); });
    $('#name').oninput = e => { d.profile.name = e.target.value.trim(); save(); };
    const num = (id, key, min, max) => { $('#' + id).onchange = e => { let v = Math.round(+e.target.value); if (!isFinite(v)) v = st[key]; v = Math.min(max, Math.max(min, v)); st[key] = v; e.target.value = v; save(); }; };
    $$('[data-spin]').forEach(b => b.onclick = () => { const [id, d] = b.dataset.spin.split(':'), inp = $('#' + id); if (!inp) return; d > 0 ? inp.stepUp() : inp.stepDown(); inp.dispatchEvent(new Event('change')); });
    num('newPerDay', 'newPerDay', 0, 40); num('newExtraPerDay', 'newExtraPerDay', 0, 30); num('goalMin', 'goalMin', 5, 120); num('blockMin', 'blockMin', 2, 20); num('slowSec', 'slowSec', 5, 120);
    if ($('#voice')) $('#voice').onchange = e => { st.voiceURI = e.target.value; save(); Speech.speak('Practice a little English every day.'); };
    on('#testVoice', () => Speech.speak('Practice a little English every day.'));
    $('#rate').oninput = e => { st.rate = +e.target.value; $('#rateVal').textContent = rateLabel(st.rate); };
    $('#rate').onchange = () => { save(); Speech.speak('Practice a little English every day.'); };
    $('#sounds').onchange = e => { st.sounds = e.target.checked; save(); if (st.sounds) Sound.play('ok'); };
    $('#volume').oninput = e => { $('#volVal').textContent = e.target.value + '%'; };
    $('#volume').onchange = e => { st.volume = +e.target.value; save(); Sound.play('ok'); };
    on('#testSound', () => { ['ok', 'uns', 'bad', 'combo'].forEach((n, i) => setTimeout(() => Sound.play(n), i * 650)); });
    $('#speakAfter').onchange = e => { st.speakAfter = e.target.checked; save(); };
    $('#autoOk').onchange = e => { st.autoOk = e.target.checked; save(); };
    $$('[data-ui]').forEach(b => b.onclick = () => { D().settings.ui = b.dataset.ui; D().settings.uiDef = 1; save(); if (/[?&]ui=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash); EXN_OFF = false; renderSettings(); toast(b.dataset.ui === 'new' ? 'Nowy wygląd włączony. Powrót: Ustawienia → Wygląd: klasyczny.' : 'Klasyczny wygląd włączony. Powrót: Ustawienia → Wygląd: nowy.'); });
    $$('[data-lv]').forEach(b => b.onclick = () => { const lv = levels(); lv.vocab = +b.dataset.lv; save(); renderSettings(); toast('Nowe słowa będą z poziomu ' + L[lv.vocab] + '.'); });
    on('#export', () => { exportBackup(); renderSettings(); });
    on('#import', () => $('#file').click());
    $('#file').onchange = e => { const f = e.target.files[0]; if (f) importBackup(f); };
    on('#knownOther', () => modal('<h2>Zdania i ćwiczenia oznaczone jako znane</h2><div class="known-list" style="max-height:60vh;overflow:auto">' + knownOther.map(id => '<div class="list-item inset"><div>' + itemLabel(id) + '</div><button class="btn small" data-restore="' + esc(id) + '">Przywróć do powtórek</button></div>').join('') + '</div><div class="row center"><button class="btn" id="mNo" data-esc>Zamknij</button></div>',
      (ov, close) => { ov.querySelector('#mNo').onclick = close; ov.querySelectorAll('[data-restore]').forEach(b => b.onclick = () => { close(); restoreKnown(b.dataset.restore); }); }));
    const restoreKnown = id => {
      knownFamily(id).concat([id]).forEach(x => { const c = d.cards[x]; if (!c || c.state !== 'known') return; if (!c.reps) delete d.cards[x]; else d.cards[x] = Object.assign({}, c, { state: 'review', due: Date.now() }); });
      progress(); save(); renderSettings(); toast(itemShort(id) + ' — wróci w najbliższej sesji.');
    };
    $$('[data-restore]').forEach(b => b.onclick = () => {
      const id = b.dataset.restore;
      knownFamily(id).concat([id]).forEach(x => {
        const c = d.cards[x]; if (!c || c.state !== 'known') return;
        if (!c.reps) delete d.cards[x];
        else d.cards[x] = Object.assign({}, c, { state: 'review', due: Date.now() });
      });
      progress(); save(); renderSettings(); toast(itemShort(id) + ' — wróci w najbliższej sesji.');
    });
    on('#retest', () => startTest());
    on('#toBook', () => { wTab = 'dict'; go('words'); });
    on('#wipe', () => {
      modal('<h2>Usunąć wszystkie dane?</h2><p class="muted" style="margin:0">Postępy, statystyki i ustawienia zostaną usunięte z tej przeglądarki. Kopie na Dysku Google zostaną — możesz je potem wczytać.</p>' +
        '<div class="row center"><button class="btn primary" id="mNo" data-esc>Anuluj</button><button class="btn" id="mYes" style="color:var(--bad-ink)">Usuń wszystko</button></div>',
        (ov, close) => {
          ov.querySelector('#mNo').onclick = close;
          ov.querySelector('#mYes').onclick = () => { close(); Store.reset(); go('welcome'); };
        });
    });
    if (focus === 'sync') { const el = $('#syncCard'); if (el) el.scrollIntoView({ block: 'start' }); }
    keyHandler = e => { if (e.key === 'Escape') { e.preventDefault(); $('#back').click(); } };
    /* nowy design — Ustawienia, podgląd ?ui=new (upd380); błąd → klasyczne */
    HN = false; document.documentElement.dataset.ui = '';
    if (uiNew() && !EXN_OFF && window.ExNew && ExNew.settings) {
      try { ExNew.settings({ ver: APP_VER }); document.documentElement.dataset.ui = 'new'; }
      catch (er) { EXN_OFF = true; uiNewFail(er); return renderSettings(focus); }
    }
  }
  function voiceNote() {
    const n = Speech.voices.length;
    const natural = Speech.voices.some(v => /Natural|Google/i.test(v.name));
    if (!Speech.supported) return 'Ta przeglądarka nie ma lektora — użyj Chrome lub Edge.';
    if (natural) return 'Dostępne głosy: ' + n + '. Najlepiej brzmią te z „Natural” lub „Google” w nazwie.';
    return 'Dostępne głosy: ' + n + '. Więcej i ładniejszych głosów: otwórz program w <b>Microsoft Edge</b> (naturalne głosy, np. Aria, Jenny, Guy, Sonia) albo w Chrome przy włączonym internecie (głosy Google).';
  }
  function rateLabel(r) { return r < 0.85 ? 'wolno' : r > 1.05 ? 'szybko' : 'normalnie'; }
  Speech.onChange(() => {
    if (screen !== 'settings') return;
    const sel = document.getElementById('voice'); if (!sel) return;
    const uri = Store.data.settings.voiceURI;
    sel.innerHTML = Speech.voices.map(v => '<option value="' + esc(v.voiceURI) + '"' + (v.voiceURI === uri ? ' selected' : '') + '>' + esc(v.name + ' (' + v.lang + ')') + '</option>').join('') || '<option value="">Domyślny głos angielski</option>';
    const note = document.getElementById('voiceNote'); if (note) note.innerHTML = voiceNote();
  });

  /* ---------- Kopia w pliku ---------- */
  function exportBackup() {
    D().lastBackup = Date.now(); Store.save();
    const copy = JSON.parse(JSON.stringify(D()));
    copy.settings.apiKey = ''; copy.settings.gKey = ''; copy.settings.azKey = ''; copy.settings.elKey = '';
    copy.exportedAt = new Date().toISOString();
    const blob = new Blob([JSON.stringify(copy)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'angielski-kopia-' + U.dayKey() + '.json';
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    toast('Kopia zapisana w folderze Pobrane.');
  }
  function importBackup(file) {
    const reader = new FileReader();
    reader.onload = () => {
      let obj;
      try { obj = JSON.parse(reader.result); if (!obj.cards || !obj.settings) throw 0; }
      catch (e) { toast('To nie jest plik kopii tego programu.'); return; }
      const when = obj.exportedAt || obj.savedAt;
      modal('<h2>Wczytać kopię?</h2><p class="muted" style="margin:0">Kopia z dnia ' + esc(when ? new Date(when).toLocaleDateString('pl-PL') : 'nieznana data') + ' (' + Object.keys(obj.cards).length + ' elementów). Obecne postępy w tej przeglądarce zostaną zastąpione.</p>' +
        '<div class="row center"><button class="btn" id="mNo" data-esc>Anuluj</button><button class="btn primary" id="mYes">Wczytaj</button></div>',
        (ov, close) => {
          ov.querySelector('#mNo').onclick = close;
          ov.querySelector('#mYes').onclick = () => {
            close();
            const key = D().settings.apiKey, gk = D().settings.gKey, azk = D().settings.azKey, azr = D().settings.azRegion, elk = D().settings.elKey, folder = D().settings.syncFolder;
            delete obj.exportedAt; delete obj.savedAt;
            Store.replace(obj);
            D().settings.apiKey = D().settings.apiKey || key; D().settings.gKey = D().settings.gKey || gk; D().settings.azKey = D().settings.azKey || azk; D().settings.azRegion = D().settings.azRegion || azr; D().settings.elKey = D().settings.elKey || elk;
            D().settings.syncFolder = folder;
            progress(); Store.save();
            toast('Kopia wczytana.');
            go(D().profile.placementDone ? 'home' : 'welcome');
          };
        });
    };
    reader.readAsText(file);
  }


  /* ================= ETAP 3 — wspólne ================= */
  const CAN_EMBED = location.protocol === 'http:' || location.protocol === 'https:';
  const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function fmtNum(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  /* ---------- Mapa słownictwa: postęp w całej bazie słów ---------- */
  const VM_COL = { known: '#8CC79A', mon: '#3F6597', week: '#5A84BC', learn: '#A2C0E2', mast: '#5A84BC' };
  function vocabMap() {
    const c = D().cards, lv = WORDS.list.filter(w => !w.custom), rows = L.map(() => ({ mast: 0, known: 0, learn: 0, unseen: 0, total: 0, week: 0, mon: 0 }));
    lv.forEach(w => {
      const r = rows[w.lvl], k = c[w.id], b = basketOf(w.id); r.total++;
      if (!k) r.unseen++;
      else if (k.state === 'known' || b >= 3) r.known++;
      else if (b === 2) { r.mast++; r.mon++; }
      else if (b === 1 || wordLv(w.id) >= 5) { r.mast++; r.week++; }
      else r.learn++;
    });
    const sum = f => rows.reduce((a, r) => a + r[f], 0);
    const tot = { mast: sum('mast'), known: sum('known'), learn: sum('learn'), unseen: sum('unseen'), total: lv.length };
    let n14 = 0; for (let i = 0; i < 14; i++) { const x = D().days[U.dayKey(U.addDays(U.startOfDay(), -i))]; if (x) n14 += x.newCount || 0; }
    const pace = n14 / 14, cur = levels().vocab, cr = rows[cur];
    const eta = left => pace >= 0.3 ? U.addDays(U.startOfDay(), Math.ceil(left / pace)) : null;
    return { rows, tot, pace, cur, custom: WORDS.list.length - lv.length, etaAll: eta(tot.unseen), etaCur: eta(cr.unseen), curPct: cr.total ? Math.round((cr.mast + cr.known) / cr.total * 100) : 0 };
  }
  function vmBar(r, h) {
    const seg = (f, col) => r[f] ? '<div style="width:' + (r[f] / r.total * 100).toFixed(2) + '%;background:' + col + '" title="' + r[f] + '"></div>' : '';
    return '<div class="vm-bar inset"' + (h ? ' style="height:' + h + 'px"' : '') + '>' + seg('known', VM_COL.known) + (r.mon != null ? seg('mon', VM_COL.mon) + seg('week', VM_COL.week) : seg('mast', VM_COL.mast)) + seg('learn', VM_COL.learn) + '</div>';
  }
  const fmtMonth = t => new Date(t).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/^\d+\s+/, '');
  function vocabMapHtml(view) {
    const v = vocabMap(), t = v.tot, knowN = t.mast + t.known;
    const legend = '<div class="legend"><span><i style="background:' + VM_COL.learn + '"></i>nauka</span><span><i style="background:' + VM_COL.week + '"></i>tydzień</span><span><i style="background:' + VM_COL.mon + '"></i>miesiąc</span><span><i style="background:' + VM_COL.known + '"></i>znam</span><span><i class="vm-empty"></i>jeszcze nie było</span></div>';
    const rows = v.rows.map((r, i) => '<div class="vm-row' + (i === v.cur ? ' cur' : '') + '"><b>' + L[i] + '</b>' + vmBar(r) + '<span class="small-note" title="znam ' + r.known + ' · miesiąc ' + r.mon + ' · tydzień ' + r.week + ' · nauka ' + r.learn + ' · z ' + r.total + '">znasz ' + Math.round(r.known / Math.max(1, r.total) * 100) + '% · w drodze ' + Math.round((r.mast + r.learn) / Math.max(1, r.total) * 100) + '%</span>' + (!view && sweepLeft(i) ? '<button class="btn small vm-sweep" data-sweep="' + i + '" title="Przesiej słowa ' + L[i] + ', które już znasz">Przegląd</button>' : view ? '' : '<span></span>') + '</div>').join('');
    const pvw = WORDS.list.filter(w => isPV(w) && !w.custom), pr = { mast: 0, known: 0, learn: 0, total: pvw.length }, cc = D().cards;
    pr.week = 0; pr.mon = 0;
    pvw.forEach(w => { const k = cc[w.id], b = basketOf(w.id); if (!k) return; if (k.state === 'known' || b >= 3) pr.known++; else if (b === 2) { pr.mast++; pr.mon++; } else if (b === 1 || wordLv(w.id) >= 5) { pr.mast++; pr.week++; } else pr.learn++; });
    const pvRow = pr.total ? '<div class="vm-row vm-pv"><b title="Phrasal verbs">PV</b>' + vmBar(pr) + '<span class="small-note"' + (pr.learn ? ' title="w nauce ' + pr.learn + '"' : '') + '>' + (pr.mast + pr.known) + ' / ' + pr.total + '</span>' +
      (view ? '' : '<span class="vm-btns"><button class="btn small vm-sweep" id="pvPlay" title="Gra: dobierz partykułę">Ćwicz</button>' + (sweepLeft('pv') ? '<button class="btn small vm-sweep" id="pvSweep" title="Przesiej phrasal verbs, które już znasz">Przegląd</button>' : '') + '</span>') + '</div>' : '';
    const eta = v.etaAll ? 'Przy obecnym tempie (ok. ' + (Math.round(v.pace * 10) / 10).toString().replace('.', ',') + ' nowych słów dziennie) poziom ' + L[v.cur] + ' przejdziesz do ok. ' + fmtMonth(v.etaCur) + ', całą bazę do ok. ' + fmtMonth(v.etaAll) + '.' : 'Szacunek końca pojawi się, gdy przez kilka dni będziesz uczyć się nowych słów.';
    return '<div class="row between"><h2>Mapa słownictwa</h2>' + legend + '</div>' +
      '<div class="vm-head"><div class="vm-big">' + fmtNum(knowN) + ' <span>z ' + fmtNum(t.total) + ' słów · ' + Math.round(knowN / t.total * 100) + '%</span></div>' +
      '<div class="small-note">Etap: <b>' + L[v.cur] + '</b> — ' + v.curPct + '% poziomu · nie było jeszcze ' + fmtNum(t.unseen) + ' słów' + (v.custom ? ' · do tego ' + v.custom + ' Twoich słów' : '') + '</div></div>' +
      '<div class="vm-rows">' + rows + (pvRow ? '<div class="vm-sep"></div>' + pvRow : '') + '</div><div class="small-note">' + eta + (view ? ' <a href="#" id="vmGo" style="white-space:nowrap;margin-left:8px">Przejrzyj słowa →</a>' : '') + '</div>';
  }
  function levelInfo(xp) {
    let level = 1, acc = 0, need = 100;
    while (xp >= acc + need) { acc += need; level++; need = 100 + (level - 1) * 50; }
    return { level, into: xp - acc, need };
  }
  /* ---------- Poziom gracza: droga 1→50, rangi co 10 poziomów, daty awansów ---------- */
  const PL_MAX = 50, PL_RANKS = ['Początkujący', 'Regularny', 'Wytrwały', 'Zaprawiony', 'Niezłomny', 'Maratończyk'];
  /* bramki rang: ranga 2+ wymaga poziomu angielskiego (średnia z 4 umiejętności): Wytrwały A2, Zaprawiony B1, Niezłomny B2, Maratończyk C1 */
  function engLevel() { const lv = levels(); return Math.floor(['vocab', 'grammar', 'listening', 'speaking'].reduce((a, k) => a + (lv[k] || 0), 0) / 4 + 1e-9); }
  function plCap() { const e = engLevel(); return e >= 4 ? Infinity : (e + 2) * 10 - 1; }
  function plPoz(n) { const d = n % 10, t = n % 100; return n + ' ' + (n === 1 ? 'poziom' : d >= 2 && d <= 4 && (t < 12 || t > 14) ? 'poziomy' : 'poziomów'); }
  function plLevel() { return Math.min(levelInfo(D().xp).level, plCap()); }
  /* XP za dobrą odpowiedź zależne od poziomu materiału: A1 10 … C1 18; materiał 2 poziomy poniżej Twojego — połowa, niżej — ćwierć */
  function xpBase(it) {
    const m = histMeta(it, { isNew: true }), lv = m.l;
    if (typeof lv !== 'number') return 10;
    const base = 10 + 2 * lv, gap = (levels()[TYPES[it.type].skill] || 0) - lv;
    return Math.round(base * (gap >= 3 ? 0.25 : gap === 2 ? 0.5 : 1));
  }
  const plRank = lv => PL_RANKS[Math.min(5, Math.floor(lv / 10))];
  function xpForLevel(lv) { let acc = 0; for (let l = 1; l < lv; l++) acc += 100 + (l - 1) * 50; return acc; }
  /* daty osiągnięcia poziomów: przy pierwszym uruchomieniu odtworzone z XP zapisanego w dniach nauki, potem zapisywane na bieżąco */
  function playerLevelDates() {
    const d = D(), cur = plLevel();
    let pl = d.plDates;
    if (!pl) {
      pl = {}; const keys = Object.keys(d.days).sort(); let sum = 0;
      const dayXp = keys.map(k => d.days[k].xp || 0), known = dayXp.reduce((a, b) => a + b, 0), extra = Math.max(0, d.xp - known); // XP sprzed zapisywania w dniach → pierwszy dzień
      keys.forEach((k, i) => { sum += dayXp[i] + (i === 0 ? extra : 0); const lv = levelInfo(sum).level; for (let l = 2; l <= lv; l++) if (!pl[l]) pl[l] = new Date(k + 'T12:00:00').getTime(); });
      if (keys.length) pl[1] = new Date(keys[0] + 'T12:00:00').getTime();
      d.plDates = pl;
    }
    for (let l = 2; l <= cur; l++) if (!pl[l]) pl[l] = Date.now();
    return pl;
  }
  function playerLevelHtml() {
    const li = levelInfo(D().xp), lv = plLevel(), gated = li.level > lv, pl = playerLevelDates();
    const fd = t => t ? new Date(t).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric', year: '2-digit' }) : '';
    /* kropki: jeden rząd na rangę (1–9, 10–19 … 40–49, 50); najechanie pokazuje datę */
    let dots = '';
    [[1, 9], [10, 19], [20, 29], [30, 39], [40, 49], [50, 50]].forEach((rg, i) => {
      let row = '';
      for (let l = rg[0]; l <= rg[1]; l++) {
        const got = l <= lv, tip = got ? 'Poziom ' + l + ' — ' + (pl[l] ? fd(pl[l]) : 'osiągnięty') : 'Poziom ' + l + ' — jeszcze przed Tobą';
        row += '<span class="pl-dot' + (got ? ' on' : '') + (l === lv ? ' me' : '') + '" data-tip="' + esc(tip) + '" tabindex="0" aria-label="' + esc(tip) + '"></span>';
      }
      dots += '<div class="pl-row' + (Math.min(5, Math.floor(lv / 10)) === i ? ' cur' : '') + '"><span class="pl-rn">' + PL_RANKS[i] + '</span><div class="pl-dots">' + row + '</div><small class="pl-rg">poz. ' + rg[0] + (rg[1] > rg[0] ? '–' + rg[1] : '') + '</small></div>';
    });
    const toMax = Math.max(0, xpForLevel(PL_MAX) - D().xp), ri = Math.min(5, Math.floor(lv / 10)), next = ri < 5 ? (ri + 1) * 10 : null;
    const hist = Object.keys(pl).map(Number).filter(l => l <= lv).sort((a, b) => b - a);
    return '<div class="pl-top"><b>' + lv + '</b><div><span class="pink">' + plRank(lv) + '</span><small>' + (pl[lv] ? 'poziom ' + lv + ' od ' + fd(pl[lv]) : '') + (next ? ' · ' + PL_RANKS[ri + 1] + ' od poziomu ' + next + (ri >= 1 && engLevel() < ri ? ' (wymaga ' + L[ri] + ')' : '') : lv >= PL_MAX ? ' · ' + PL_RANKS[5] + ' +' + (lv - PL_MAX) : '') + '</small></div></div>' +
      '<div class="pl-grid">' + dots + '</div>' +
      '<div class="pl-two"><div><span>Za Tobą</span><b>' + fmtNum(D().xp) + ' XP</b> <small>· ' + plPoz(Math.min(lv, PL_MAX)) + '</small></div>' +
      '<div><span>Przed Tobą do rangi ' + PL_RANKS[5] + '</span><b>' + (toMax ? '~' + fmtNum(Math.round(toMax / 100) * 100) + ' XP' : '✓ osiągnięty') + '</b>' + (toMax ? ' <small>· ' + plPoz(PL_MAX - lv) + '</small>' : '') + '</div></div>' +
      (gated ? '<div class="pl-gate">Do rangi <b>' + PL_RANKS[ri + 1] + '</b> potrzebny poziom angielskiego <b>' + L[ri] + '</b> (teraz ' + L[engLevel()] + ') — zrób test miesiąca. XP zbiera się dalej: czeka już ' + plPoz(li.level - lv) + '.</div>'
        : '<div class="pl-near"><span>do poziomu ' + (lv + 1) + '</span><div class="bar thin inset"><div style="width:' + Math.round(li.into / li.need * 100) + '%"></div></div><span>' + fmtNum(li.need - li.into) + ' XP</span></div>') +
'';
  }
  function mondayOf(t) { const d = new Date(U.startOfDay(t)); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); }
  function weekKey(t) { return U.dayKey(mondayOf(t == null ? Date.now() : t)); }
  function fmtHM(m) { m = Math.round(m || 0); return m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '') : m + ' min'; }
  /* upd518: zasada czasu — do 60 min minuty, potem „2 h 15 min” (fmtHM); odstępy w dniach: do 6 dni dni, potem tygodnie, od ok. 30 dni miesiące */
  function fmtDays(d) { d = Math.round(d); if (d < 7) return d + ' ' + (d === 1 ? 'dzień' : 'dni'); if (d < 30) { const w = Math.round(d / 7); return w + ' ' + (w === 1 ? 'tydzień' : w < 5 ? 'tygodnie' : 'tygodni'); } const m = Math.round(d / 30); return m + ' ' + (m === 1 ? 'miesiąc' : m < 5 ? 'miesiące' : 'miesięcy'); }
  function fmtClock(m) { return m >= 60 ? Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0') : String(m); }
  /* pasek dookoła ikony: każdy dzień bez wejścia = 1/12 okręgu; 1–3 zielony, 4–6 żółty, 7–9 pomarańczowy, 10–12 czerwony (upd233) */
  const GAME_KEYS = ['race', 'cloze', 'order', 'error', 'dictation', 'speak', 'translate', 'particle', 'yg', 'pron'];
  function idleDays(keys) {
    let best = null; (Array.isArray(keys) ? keys : [keys]).forEach(k => { const d = daysSinceUse(k); if (d != null && (best == null || d < best)) best = d; });
    return best == null ? 12 : Math.min(12, best);
  }
  function idleArc(n, size) {
    const r = size / 2 - 2, C = 2 * Math.PI * r, col = n <= 3 ? '#6FAE7E' : n <= 6 ? '#E2C25A' : n <= 9 ? '#E0904A' : '#D96A8C', h = size / 2;
    return '<svg class="idle-arc" width="' + size + '" height="' + size + '" viewBox="' + (-h) + ' ' + (-h) + ' ' + size + ' ' + size + '" aria-hidden="true"><circle r="' + r + '" fill="none" stroke="rgba(120,110,100,.14)" stroke-width="3"/>' +
      (n ? '<circle r="' + r + '" fill="none" stroke="' + col + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="' + (C * n / 12).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90)"/>' : '') + '</svg>';
  }
  const idleTxt = n => n === 0 ? 'dziś było' : n >= 12 ? '12 dni albo dłużej bez' : n === 1 ? 'wczoraj ostatnio' : n + ' dni bez';
  const NAV_IDLE = { texts: 'texts', play: GAME_KEYS, tenses: 'tense', path: 'path', words: 'words', talk: 'talk', listen: 'listen' };
  function navTile(nav, icon, title, sub, key, cls) {
    const ik = NAV_IDLE[nav], n = ik ? idleDays(ik) : null;
    return '<button class="btn nav-tile raised' + (cls ? ' ' + cls : '') + (ik ? ' has-idle' : '') + '" data-nav="' + nav + '" title="' + esc(sub + (ik ? ' · ' + idleTxt(n) : '')) + '"><span class="ic inset">' + icon + (ik ? idleArc(n, 64) : '') + '</span><span class="tx"><b>' + title + '</b><small>' + sub + '</small></span>' + K(key) + '</button>';
  }
  /* polska typografia: krótkie słowa (z, w, i, do…) nie zostają na końcu linii */
  function nbspPl(s) { return String(s).replace(/(^|[\s(])(z|w|i|a|o|u|do|na|po|we|ze|od|bez)\s+/gi, '$1$2\u00a0'); }
  function backHeader(title, sub) {
    return '<header class="ex-head"><button class="btn" id="back">' + IC.back + ' Wróć ' + K('Esc') + '</button>' +
      '<div class="ex-title"><b>' + title + '</b>' + (sub ? '<span>' + sub + '</span>' : '') + '</div><div style="width:110px"></div></header>';
  }

  /* ---------- Własne słówka w bazie ---------- */
  function registerCustom() {
    const cust = D().custom || {};
    for (let i = WORDS.list.length - 1; i >= 0; i--) {
      const w = WORDS.list[i];
      if (w.custom && !cust[w.id]) { WORDS.list.splice(i, 1); delete WORDS.byId[w.id]; }
    }
    Object.keys(cust).forEach(id => {
      const c = cust[id];
      if (WORDS.byId[id]) return;
      const w = { id, answers: c.answers, pl: c.pl, s: c.s, lvl: c.lvl, custom: true, added: c.added, ai: !!c.ai, textId: c.textId };
      WORDS.byId[id] = w; WORDS.list.push(w);
    });
    applyFixes();
  }

  /* ---------- Odznaki ---------- */
  function maxStreak() { return Math.max(streakInfo().best, maxStreakRaw()); }
  function maxStreakRaw() {
    const ks = Object.keys(D().days).filter(k => isStudyDay(D().days[k])).sort();
    let best = 0, run = 0, prev = null;
    ks.forEach(k => {
      const t = new Date(k + 'T00:00:00').getTime();
      run = prev != null && U.dayKey(U.addDays(prev, 1)) === k ? run + 1 : 1;
      best = Math.max(best, run); prev = t;
    });
    return best;
  }
  function goalDays() { const g = D().settings.goalMin * 60; return Object.values(D().days).filter(d => d.sec >= g).length; }
  function wordsLearned() { const c = D().cards; return Object.keys(c).filter(id => id.indexOf(':') < 0 && ((c[id].reps || 0) >= 1 || c[id].state === 'known')).length; }
  const BADGES = [
    { id: 'first', name: 'Pierwszy krok', desc: 'Ukończ pierwszą sesję', test: () => Object.values(D().days).some(d => d.total > 0) },
    { id: 'streak3', name: 'Rozgrzany', desc: '3 dni nauki z rzędu', test: () => maxStreak() >= 3 },
    { id: 'streak7', name: 'Tydzień bez przerwy', desc: '7 dni nauki z rzędu', test: () => maxStreak() >= 7 },
    { id: 'streak30', name: 'Miesiąc nawyku', desc: '30 dni nauki z rzędu', test: () => maxStreak() >= 30 },
    { id: 'goal7', name: 'Systematyczny', desc: 'Cel dzienny zaliczony 7 razy', test: () => goalDays() >= 7 },
    { id: 'words50', name: '50 słów', desc: '50 słów w nauce', test: () => wordsLearned() >= 50 },
    { id: 'words100', name: '100 słów', desc: '100 słów w nauce', test: () => wordsLearned() >= 100 },
    { id: 'words250', name: '250 słów', desc: '250 słów w nauce', test: () => wordsLearned() >= 250 },
    { id: 'combo10', name: 'Seria 10', desc: 'Combo ×10', test: () => D().bestCombo >= 10 },
    { id: 'combo25', name: 'Seria 25', desc: 'Combo ×25', test: () => D().bestCombo >= 25 },
    { id: 'race15', name: 'Szybkie palce', desc: '15 trafień w wyścigu', test: () => (D().raceBest || 0) >= 15 },
    { id: 'race25', name: 'Błyskawica', desc: '25 trafień w wyścigu', test: () => (D().raceBest || 0) >= 25 },
    { id: 'boss1', name: 'Pogromca bossa', desc: 'Pokonaj bossa tygodnia', test: () => Object.values(D().boss || {}).some(b => b.won) },
    { id: 'bossClean', name: 'Czysta walka', desc: 'Pokonaj bossa bez błędu', test: () => Object.values(D().boss || {}).some(b => b.clean) },
    { id: 'allGames', name: 'Wszechstronny', desc: 'Zagraj we wszystkie gry', test: () => ['cloze', 'order', 'error', 'dictation', 'speak'].filter(t => t !== 'speak' || Pron.on()).every(t => (D().typesPlayed || {})[t]) },
    { id: 'custom5', name: 'Własny słownik', desc: 'Dodaj 5 własnych słów', test: () => Object.keys(D().custom || {}).length >= 5 },
    { id: 'xp1000', name: '1 000 XP', desc: 'Zdobądź 1 000 XP', test: () => D().xp >= 1000 },
    { id: 'xp5000', name: '5 000 XP', desc: 'Zdobądź 5 000 XP', test: () => D().xp >= 5000 },
    { id: 'early', name: 'Ranny ptaszek', desc: 'Sesja przed 8:00', test: () => !!D().earlySession },
    { id: 'late', name: 'Nocny marek', desc: 'Sesja po 23:00', test: () => !!D().lateSession },
    { id: 'listen1', name: 'Uważny słuchacz', desc: 'Audycja bez żadnego błędu', test: () => (D().audio || []).some(x => x.score === x.n) },
    { id: 'listen10', name: 'Stały słuchacz', desc: '10 wysłuchanych audycji', test: () => (D().audio || []).length >= 10 },
    { id: 'monthTest', name: 'Sprawdzian', desc: 'Zrób test miesiąca', test: () => levelHist().some(e => e.kind === 'test') },
    { id: 'talk1', name: 'Pierwsza rozmowa', desc: 'Porozmawiaj z AI w scenkach', test: () => (D().convos || []).length >= 1 },
    { id: 'talkGoal5', name: 'Dogadam się', desc: 'Osiągnij cel w 5 scenkach', test: () => (D().convos || []).filter(c => c.goal).length >= 5 }
  ];
  function checkBadges() {
    const got = D().badges = D().badges || {}, now = Date.now(), fresh = [];
    BADGES.forEach(b => { if (!got[b.id]) { let ok = false; try { ok = b.test(); } catch (e) { } if (ok) { got[b.id] = now; fresh.push(b); } } });
    return fresh;
  }
  function badgeHtml(b, earned) {
    const at = (D().badges || {})[b.id];
    return '<div class="badge' + (earned ? ' on' : '') + '" title="' + esc(b.desc) + '"><span class="medal' + (earned ? ' raised' : ' inset') + '">' + IC.trophy + '</span>' +
      '<b>' + esc(b.name) + '</b><small>' + (earned && at ? new Date(at).toLocaleDateString('pl-PL') : esc(b.desc)) + '</small></div>';
  }

  /* ---------- Boss tygodnia ---------- */
  function bossPool() {
    const c = D().cards, now = Date.now(), cut = now - 21 * U.DAY;
    const recent = new Set((D().mistakes || []).filter(m => m.at > now - 14 * U.DAY).map(m => m.id));
    const ids = Object.keys(c).filter(id => {
      const x = c[id];
      if (x.state !== 'review') return false;
      const it = itemFor(id); if (!it || !typeEnabled(it.type)) return false;
      return !!x.hard || recent.has(id) || ((x.last || 0) > cut && ((x.lapses || 0) > 0 || (x.s || 0) < 4));
    });
    ids.sort((a, b) => ((!!c[b].hard) - (!!c[a].hard)) || (recent.has(b) - recent.has(a)) || ((c[a].s || 0) - (c[b].s || 0)));
    return ids.slice(0, 12);
  }
  function bossNoteHtml() {
    const b = (D().boss || {})[weekKey()];
    if (b && b.won) return '<section class="note raised locked bs-note"><div class="ic inset">' + IC.trophy + '</div><div class="tx"><b>Boss pokonany' + (b.clean ? ' — bez błędu!' : '') + '</b><span>kolejny w poniedziałek</span></div></section>'; // nieaktywny: sama ramka
    const pool = bossPool();
    if (pool.length < 6) return '<section class="note raised locked bs-note"><div class="ic inset">' + IC.lock + '</div><div class="tx" title="Pojawi się, gdy uzbiera się co najmniej 6 trudnych elementów z ostatnich tygodni."><b>Boss tygodnia</b><span>trudnych: ' + pool.length + ' z 6</span></div></section>';
    return '<section class="note bs-note bs-on" id="bossGo" role="button" tabindex="0" title="Najtrudniejsze elementy z ostatnich tygodni · podwójne XP"><div class="ic">' + IC.trophy + '</div><div class="tx"><b>Boss tygodnia</b><span>' + pool.length + ' trudnych · ×2 XP' + (b ? ' · ostatnio ' + b.hits + '/' + b.max : '') + '</span></div>' +
      '<span class="bs-go">Walcz ' + K('B') + '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span></section>';
  }
  function startBoss() {
    const pool = bossPool();
    if (pool.length < 6) { toast('Boss jeszcze się nie pojawił.'); return; }
    const groups = {};
    pool.forEach(id => { const tp = itemFor(id).type; (groups[tp] = groups[tp] || []).push({ id, isNew: false }); });
    newSession({ boss: true, queue: roundRobin(Object.values(groups)), bossMax: pool.length });
    go('exercise');
  }
  function bossBarHtml() {
    const left = S.bossMax - Object.keys(S.bossHit).length;
    return '<div class="boss-bar"><span class="small-note">Życie bossa</span><div class="bar thin inset" style="flex:1"><div style="width:' + (left / S.bossMax * 100) + '%;background:#B85674"></div></div><b>' + left + ' / ' + S.bossMax + '</b></div>';
  }

  /* ---------- Graj ---------- */
  /* limit rundy w grach: co nastąpi pierwsze — czas albo liczba pytań */
  function playLimits() { const st = D().settings; return { min: st.playMin == null ? 10 : st.playMin, q: st.playQ == null ? 25 : st.playQ }; }
  function limitDone() { const l = S && S.lim; return !!l && ((l.q && S.total >= l.q) || (l.min && S.activeSec >= l.min * 60)); }
  function limPct() { const l = S.lim; return Math.min(100, Math.max(l.q ? S.total / l.q : 0, l.min ? S.activeSec / (l.min * 60) : 0) * 100); }
  function limText() { const l = S.lim; return [l.q ? S.total + '/' + l.q + ' pytań' : '', l.min ? 'max ' + l.min + ' min' : ''].filter(Boolean).join(' · '); }
  function limTimer() { return S.lim && S.lim.min ? U.mmss(Math.max(0, S.lim.min * 60 - S.activeSec)) : U.mmss(S.activeSec); }
  const PLAY_GAMES = [
    { id: 'race', title: 'Wyścig z czasem', desc: 'jak najwięcej słów — czas stoi, gdy piszesz' },
    { id: 'cloze', title: 'Słowo do zdania', desc: 'wpisz brakujące słowo' },
    { id: 'order', title: 'Ułóż zdanie', desc: 'kafelki w dobrej kolejności' },
    { id: 'error', title: 'Znajdź błąd', desc: 'wskaż i popraw błąd' },
    { id: 'dictation', title: 'Dyktando', desc: 'posłuchaj i zapisz' },
    { id: 'speak', title: 'Powiedz to', desc: 'mów do mikrofonu' },
    { id: 'translate', title: 'Przetłumacz', desc: 'z polskiego na angielski' },
    { id: 'particle', title: 'Dobierz partykułę', desc: 'phrasal verbs: up, out, off…' },
    { id: 'yg', title: 'Co on powiedział?', desc: 'prawdziwe nagrania — wybierz, co usłyszałeś' },
    { id: 'pron', title: 'Wymowa', desc: 'pary dźwięków: tram – Trump, ship – sheep' },
    { id: 'pairs', title: 'Pary', desc: 'gra pamięciowa: odkryj angielskie słowo i jego polskie znaczenie' },
    { id: 'flight', title: 'Flight', desc: 'samolot: zestrzel słowo i jego tłumaczenie, nie daj się zmylić podobnym' }
  ];
  function gameNote(id) {
    if (id === 'speak' && !Pron.on()) return 'wymaga klucza Azure (Ustawienia → Klucze i usługi)';
    if (id === 'yg' && !CAN_EMBED) return 'uruchom program przez Uruchom.bat';
    if (id === 'translate' && !AI.enabled()) return 'wymaga klucza API w ustawieniach';
    return '';
  }
  function learnedWords() {
    const c = D().cards;
    let ws = WORDS.list.filter(w => c[w.id] && c[w.id].state !== 'known' && (c[w.id].reps || 0) >= 1 && wordLv(w.id) < 5);
    if (ws.length < 8) { const lv = levels().vocab; ws = ws.concat(WORDS.list.filter(w => w.lvl === lv && !c[w.id] && ws.indexOf(w) < 0)); }
    return ws;
  }
  const GAME_IC = (function () { const sv = d => '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; return {
    race: sv('<path d="M12 8v5l3 2"/><circle cx="12" cy="13" r="8"/><path d="M9 2h6"/>'), cloze: sv('<rect x="3" y="9" width="18" height="6" rx="2"/><path d="M8 12h3"/>'),
    flight: sv('<path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>'),
    pairs: sv('<rect x="3" y="4" width="8" height="10" rx="1.5"/><rect x="13" y="10" width="8" height="10" rx="1.5"/>'),
    order: sv('<rect x="3" y="4" width="8" height="6" rx="1.5"/><rect x="13" y="4" width="8" height="6" rx="1.5"/><rect x="7" y="14" width="10" height="6" rx="1.5"/>'), error: sv('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>'),
    dictation: sv('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>'), speak: sv('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
    translate: sv('<path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c0 3-2 6-6 8"/><path d="M13 21l4-9 4 9M14.5 18h5"/>'), particle: sv('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    yg: sv('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>'), pron: sv('<path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 11v2"/>') }; })();
  function renderPlayMenu() {
    S = null;
    /* „polecane” = dwie gry najrzadziej używane w ostatnich 14 dniach */
    const recG = PLAY_GAMES.filter(g => !gameNote(g.id) && (g.id === 'race' || g.id === 'yg' || g.id === 'pron' || typeEnabled(g.id)))
      .map(g => ({ id: g.id, u: usage(g.id) })).sort((a, b) => a.u - b.u || PLAY_GAMES.findIndex(x => x.id === b.id) - PLAY_GAMES.findIndex(x => x.id === a.id)).slice(0, 2).map(x => x.id);
    app.innerHTML =
      '<div class="wrap narrow pm-wide">' + backHeader('Graj', 'Dobre odpowiedzi nie przesuwają powtórek, błędy wrócą w najbliższej sesji.') +
      (function () {
        const lm = playLimits(), pill = (kind, v, lab) => '<button class="btn pill small' + (lm[kind] === v ? ' pressed' : '') + '" data-lim="' + kind + ':' + v + '">' + lab + '</button>';
        return '<section class="set-card raised limits"><div class="row between"><h2 style="font-size:19px">Limit rundy <span class="small-note">— kończy się to, co nastąpi pierwsze</span></h2><span class="small-note">' + K('L') + ' wł./wył.</span></div>' +
          '<div class="row" style="gap:22px"><div class="row" style="gap:8px"><span class="small-note">Czas:</span>' + [5, 10, 15].map(v => pill('min', v, v + ' min')).join('') + pill('min', 0, 'bez') + '</div>' +
          '<div class="row" style="gap:8px"><span class="small-note">Pytania:</span>' + [15, 25, 40].map(v => pill('q', v, String(v))).join('') + pill('q', 0, 'bez') + '</div>' +
          '<div class="row" style="gap:8px"><span class="small-note">Wyścig:</span>' + [60, 90, 120].map(v => '<button class="btn pill small' + (raceSec() === v ? ' pressed' : '') + '" data-race="' + v + '">' + v + ' s</button>').join('') + '</div></div>' +
          '<div class="small-note">' + (lm.min || lm.q ? 'Runda: ' + [lm.min ? lm.min + ' min' : '', lm.q ? lm.q + ' pytań' : ''].filter(Boolean).join(' albo ') + '. Potem możesz od razu zacząć kolejną.' : 'Bez limitu — grasz, ile chcesz.') + ' Wyścig nie ma limitu rundy. Czas liczy się tylko, gdy myślisz — gdy piszesz, zegar stoi.</div></section>';
      })() +
      '<section class="games">' + PLAY_GAMES.map((g, i) => {
        const note = gameNote(g.id);
        const n = note ? null : idleDays(g.id), tip = (note || g.desc) + (g.id === 'race' ? ' · ' + raceSec() + ' s' + (raceBestFor(raceSec()) ? ' · rekord: ' + raceBestFor(raceSec()) : '') : '') + (n != null ? ' · ' + idleTxt(n) : '');
        return '<button class="btn game raised g2' + (note ? ' off' : '') + '" data-game-go="' + g.id + '" title="' + esc(tip) + '"' + (note ? ' aria-disabled="true"' : '') + '>' +
          '<span class="gi">' + GAME_IC[g.id] + (n != null ? idleArc(n, 48) : '') + '</span><b>' + nbspPl(g.title) + '</b>' + (g.id === 'pron' && pronMine().length ? '<span class="rec-tag pr-tag">' + pronMine().length + ' ' + (pronMine().length === 1 ? 'twoja para' : pronMine().length < 5 ? 'twoje pary' : 'twoich par') + '</span>' : '') +
          '<span class="kbd gk">' + ((i + 1) % 10) + '</span></button>';
      }).join('') + '</section>' +
      '<p class="small-note" style="text-align:center">Wybierz klawiszem ' + K('1') + '–' + K('0') + ' albo kliknij. XP, combo i minuty liczą się normalnie.</p>' +
      (function () { const n = sweepLeft(0); return n ? '<section class="note raised"><div class="tx"><b>Przegląd A1</b><span>szybko przejrzyj łatwe słowa — znane oznaczysz, nieznane pójdą do nauki · zostało ' + n + ' z ' + WORDS.list.filter(w => w.lvl === 0 && !w.custom).length + '</span></div><button class="btn primary" id="sweepGo">Przeglądaj ' + K('P') + '</button></section>' : ''; })() +
      '</div>';
    $('#back').onclick = () => go('home');
    $$('[data-game-go]').forEach(b => b.onclick = () => startPlay(b.dataset.gameGo));
    if ($('#sweepGo')) $('#sweepGo').onclick = () => startSweep(0, 'play');
    const st = D().settings;
    $$('[data-race]').forEach(b => b.onclick = () => { st.raceSec = +b.dataset.race; Store.save(); renderPlayMenu(); });
    $$('[data-lim]').forEach(b => b.onclick = () => { const [k, v] = b.dataset.lim.split(':'); st[k === 'min' ? 'playMin' : 'playQ'] = +v; Store.save(); renderPlayMenu(); });
    keyHandler = e => {
      if (e.key === 'Escape') { e.preventDefault(); go('home'); return; }
      if (plainKey(e, 'KeyL')) {
        e.preventDefault();
        const lm = playLimits();
        if (lm.min || lm.q) { st.playLimPrev = lm; st.playMin = 0; st.playQ = 0; } else { const pv = st.playLimPrev || { min: 10, q: 25 }; st.playMin = pv.min; st.playQ = pv.q; }
        Store.save(); renderPlayMenu(); toast(st.playMin || st.playQ ? 'Limit rundy włączony.' : 'Bez limitu.'); return;
      }
      if (plainKey(e, 'KeyP') && $('#sweepGo')) { e.preventDefault(); startSweep(0, 'play'); return; }
      if (!e.altKey && !e.ctrlKey && /^[0-9]$/.test(e.key)) { e.preventDefault(); const g = PLAY_GAMES[(+e.key + 9) % 10]; if (g) startPlay(g.id); }
    };    nmod({ fn: 'play' }, () => renderPlayMenu()); // upd411
  }


  /* upd473: Statystyki → Gry: Flight i Pary (rekord, średnia, liczba gier, wykres ostatnich 100) */
  function flightChartHtml() {
    const H = (D().flightH || []).slice(-100), MAX = 100, W = 820, Hh = 84, X0 = 32, bw = (W - X0 - 30) / MAX;
    if (!H.length) return '<div class="pr-leg"><span class="t">Tu zbuduje się wykres Twoich lotów — czas lotu, ostatnie 100.</span></div>';
    const sMax = Math.max(60, ...H.map(g => g.s)), y = v => Hh - v / sMax * Hh, av = H.reduce((a, g) => a + g.s, 0) / H.length;
    let g = '';
    for (let i = 0; i < MAX; i++) { const x = X0 + i * bw; g += i < H.length ? '<rect x="' + (x + bw * .18).toFixed(1) + '" y="' + y(H[i].s).toFixed(1) + '" width="' + (bw * .64).toFixed(1) + '" height="' + (Hh - y(H[i].s)).toFixed(1) + '" rx="1.5" fill="' + (i === H.length - 1 ? '#F9D56E' : '#164A39') + '"><title>' + new Date(H[i].at).toLocaleDateString('pl-PL') + ': ' + pmss(H[i].s) + ' · ' + H[i].p + ' par</title></rect>' : '<rect x="' + (x + bw * .18).toFixed(1) + '" y="' + (Hh - 2) + '" width="' + (bw * .64).toFixed(1) + '" height="2" rx="1" fill="#E2DDCD"/>'; }
    g += '<line x1="' + X0 + '" x2="' + (X0 + MAX * bw) + '" y1="' + y(av).toFixed(1) + '" y2="' + y(av).toFixed(1) + '" stroke="#4A8CCB" stroke-width="1.5" stroke-dasharray="5 4"/>';
    g += '<text x="0" y="' + (y(av) + 4).toFixed(1) + '" font-size="11" font-weight="600" fill="#4A8CCB">' + pmss(av) + '</text><text x="' + (X0 + MAX * bw + 6) + '" y="' + Hh + '" font-size="10" fill="#8a9a8f">100</text>';
    return '<div class="pr-leg"><span><i style="background:#164A39"></i>czas lotu</span><span><i style="background:#F9D56E"></i>ostatni lot</span><span><i class="dash" style="border-color:#4A8CCB;opacity:1"></i>średnia</span><span class="t">' + H.length + ' z 100 lotów</span></div>' +
      '<svg width="' + (W + 20) + '" height="' + (Hh + 14) + '" viewBox="0 -12 ' + (W + 20) + ' ' + (Hh + 14) + '" font-family="HnMon, sans-serif">' + g + '</svg>';
  }
  /* upd511: Statystyki — Wyniki ścieżki zdań */
  function pathStatsHtml() {
    const S = ptStages(), pd = ptD(), ci = ptCurIdx(), L = ptLvName(), log = ptLogAll().slice().reverse();
    const kv = (a, b) => '<div class="gs-kv"><span>' + a + '</span><b>' + b + '</b></div>';
    const passed = S.filter((s, k) => pd.pass[s.id] || k < ci).length, tests = log.filter(e => !/^exam:/.test(e.st)), exams = log.filter(e => /^exam:/.test(e.st));
    const firstDay = Object.values(pd.p).map(r => r.last).filter(v => v != null), avg = firstDay.length ? Math.round(firstDay.reduce((a, b) => a + b, 0) / firstDay.length) : null;
    const lvls = [...new Set(S.map(s => s.lv))].map(lv => { const ss = S.filter(s => s.lv === lv), d = ss.filter(s => pd.pass[s.id] || S.indexOf(s) < ci).length; return '<div class="ps-lv"><b>' + lv + '</b><span class="ps-bar"><i style="width:' + Math.round(d / ss.length * 100) + '%"></i></span><small>' + d + ' z ' + ss.length + ' etapów' + (ptExamOk(lv) ? ' · egzamin ✓' : '') + '</small></div>'; }).join('');
    const rows = log.slice(0, 14).map(e => '<div class="ps-row"><span>' + esc(new Date(e.at || U.startOfDay()).toLocaleDateString('pl-PL')) + '</span><b>' + esc(e.name) + (e.check ? ' <small>kontrola</small>' : '') + '</b><span>' + (/^exam:/.test(e.st) ? e.ok + ' z ' + e.n + ' na 80%' : (e.ok != null ? e.ok + ' z ' + e.n + ' na 95%' : 'najsłabsze ' + e.min + '%')) + '</span><span>śr. ' + (e.avg != null ? e.avg + '%' : '—') + '</span><i class="' + (e.pass ? 'ok' : 'no') + '">' + (e.pass ? 'zaliczony' : 'nie tym razem') + '</i></div>').join('') || '<div class="small-note">Jeszcze bez sprawdzianów. Sprawdzian zrobisz kafelkiem „Sprawdzian” na ścieżce albo klikając etap na liście.</div>';
    return '<div class="ps"><div class="ps-side">' + kv('Poziom gramatyki', L.lv + ' · etap ' + L.k) + kv('Zaliczone etapy', passed + ' z ' + S.length) + kv('Wzory opanowane (5 kropek)', Object.values(pd.p).filter(r => r.lv >= 5).length) + kv('Średni wynik (ostatnie odp.)', avg != null ? avg + '%' : '—') +
      kv('Sprawdziany', tests.length ? tests.filter(e => e.pass).length + ' zaliczonych z ' + tests.length : '—') + kv('Egzaminy', exams.length ? exams.filter(e => e.pass).length + ' zdanych z ' + exams.length : '—') + '<div class="ps-lvs">' + lvls + '</div></div>' +
      '<div class="ps-main"><div class="ps-h">Ostatnie sprawdziany i egzaminy</div>' + rows + '</div></div>';
  }
  function gamesStatsHtml() {
    const kv = (a, b) => '<div class="gs-kv"><span>' + a + '</span><b>' + b + '</b></div>';
    const FH = D().flightH || [], FA = D().flightAll || { n: FH.length, s: FH.reduce((a, g) => a + g.s, 0), p: FH.reduce((a, g) => a + g.p, 0) };
    const fBest = Math.max(FA.best || 0, FH.reduce((a, g) => Math.max(a, g.s), 0)), fBestP = Math.max(FA.bestP || 0, FH.reduce((a, g) => Math.max(a, g.p), 0));
    const PH = D().pairsH || [], PA = D().pairsAll || { n: PH.length, m: PH.reduce((a, g) => a + g.m, 0), s: PH.reduce((a, g) => a + g.s, 0) };
    const pBest = PH.reduce((a, g) => !a || g.m < a.m || (g.m === a.m && g.s < a.s) ? g : a, null);
    const sec = (id, name, side, chart, n) => '<section class="gs-row"><div class="gs-side"><div class="gs-h"><span class="gs-ic">' + GAME_IC[id] + '</span><b>' + name + '</b></div>' + side + '</div><div class="gs-ch">' + chart + '</div>' +
      '<button type="button" class="btn small gs-go" data-gs="' + id + '">' + (n ? 'Zagraj' : 'Pierwsza gra') + '</button></section>';
    return '<div class="gs">' +
      sec('flight', 'Flight', kv('Rekord lotu', fBest ? pmss(fBest) : '—') + kv('Średni lot', FA.n ? pmss(FA.s / FA.n) : '—') + kv('Najwięcej par w locie', fBestP || '—') + kv('Loty · pary razem', FA.n ? FA.n + ' · ' + FA.p : '—'), flightChartHtml(), FA.n) +
      sec('pairs', 'Pary', kv('Rekord', pBest ? pBest.m + ' ruchów · ' + pmss(pBest.s) : '—') + kv('Średnio', PA.n ? Math.round(PA.m / PA.n) + ' ruchów · ' + pmss(PA.s / PA.n) : '—') + kv('Gier', PA.n || '—'), pairsChartHtml(), PA.n) +
      '<div class="small-note">Do czasu nauki każda z tych gier liczy się najwyżej 10 minut dziennie.</div></div>';
  }
  /* ================= ŚCIEŻKA ZDAŃ (upd494) =================
     Gramatyka krok po kroku: etapy z js/path.js (Core Inventory), wzory zdań z kropkami jak przy słowach.
     D().path = { p: { 'be1:3': { lv, vi, day, due, intro, n, last } }, pass: { be1: at }, first: { be1: { 'be1:1': wynik } }, start }
     Kropka: tylko pierwsza odpowiedź dnia; ≥80% i powtórka na czas → +1; 60–79 bez zmian; <60 → −1. Etap zaliczony: 80% wzorów z ≥3 kropkami
     albo 8 pierwszych wzorów ≥95% za pierwszym razem. Od 3. etapu ok. 30% porcji to mieszanka z poprzednich etapów. */
  let TZ_FROM = ''; // upd495: skąd weszliśmy do Czasów (ścieżka → powrót na ścieżkę)
  const PT_INT = [1, 1, 3, 7, 14, 30], PT_NEW = 6, PT_SES = 12;
  let PTS = null;
  const ptD = () => { const d = D(); return d.path = d.path || { p: {}, pass: {}, first: {}, start: Date.now() }; };
  const ptStages = () => window.PATH || [];
  const ptPats = st => (st.p || []).map((p, i) => ({ id: st.id + ':' + (i + 1), st, p }));
  function ptStageInfo(st) {
    const pd = ptD(), ps = ptPats(st), n = ps.length;
    const three = ps.filter(x => (pd.p[x.id] || {}).lv >= 3).length, seen = ps.filter(x => pd.p[x.id]).length;
    const f = pd.first[st.id] || {}, f8 = ps.slice(0, 8);
    const skip = n >= 8 && f8.every(x => f[x.id] >= 95);
    if (n && !pd.pass[st.id] && (three / n >= 0.8 || skip)) { pd.pass[st.id] = Date.now(); Store.save(); }
    return { n, three, seen, need: Math.ceil(n * 0.8), passed: !!pd.pass[st.id], ready: n > 0 };
  }
  /* upd504: pierwszy etap kolejnego poziomu odblokowuje dopiero zdany egzamin poprzedniego */
  const ptExamOk = lv => !!((ptD().exam || {})[lv] || {}).pass;
  function ptCurIdx() { const S = ptStages(); for (let i = 0; i < S.length; i++) { if (i && S[i].lv !== S[i - 1].lv && !ptExamOk(S[i - 1].lv)) return i - 1; if (!ptStageInfo(S[i]).passed) return i; } return S.length - 1; }
  const ptExamDue = () => { const S = ptStages(), ci = ptCurIdx(), st = S[ci]; return st && ptStageInfo(st).passed && !ptExamOk(st.lv) ? st.lv : null; };
  const ptExamToday = lv => ((ptD().examTry || {})[lv] === U.dayKey());
  const PT_EX_N = 20, PT_EX_OK = 16;
  async function ptBuildExam(lv) {
    const S = ptStages().filter(s => s.lv === lv && s.p), pd = ptD();
    if (AI.enabled()) {
      try {
        const it = await AI.pathExam({ lv, n: PT_EX_N, which: 4, stages: S.map(s => ({ id: s.id, name: s.name, rule: s.rule })) });
        const q = it.map((t, i) => { const st = S.find(s => s.id === t.stage) || S[i % S.length]; return { id: 'exam:' + lv + ':' + i, st, kind: 'test', p: { c: t.ctx, v: [] }, tv: [t.pl, t.en, (t.alts || []).slice(0, 3), null, t.ctx] }; }).slice(0, PT_EX_N);
        if (q.length >= PT_EX_N - 2) return q;
      } catch (e) { toast('AI nie ułożyło egzaminu (' + AI.humanError(e) + ') — biorę zdania z etapów.'); }
    }
    const all = U.shuffle(S.flatMap(ptPats)), out = [];
    for (const x of all) { if (out.length >= PT_EX_N) break; const vs = ptVs(x), r = pd.p[x.id], vi = (r && r.vi) || 0; out.push(Object.assign({ kind: 'test', tv: vs[(vi + 1) % vs.length] }, x)); }
    return out;
  }
  const ptLvName = () => { const S = ptStages(), ci = ptCurIdx(), st = S[ci], inLv = S.filter(s => s.lv === st.lv); return { lv: st.lv, k: inLv.indexOf(st) + 1, of: inLv.length, st }; };
  function ptBuild() {
    const pd = ptD(), now = Date.now(), today = U.dayKey(), S = ptStages(), ci = ptCurIdx(), cur = S[ci];
    const all = S.slice(0, ci + 1).filter(s => s.p).flatMap(ptPats);
    const due = all.filter(x => { const r = pd.p[x.id]; return r && r.due <= now && r.day !== today; }).sort((a, b) => pd.p[a.id].due - pd.p[b.id].due);
    const fresh = cur && cur.p ? ptPats(cur).filter(x => !pd.p[x.id]) : [];
    const newToday = Object.values(pd.p).filter(r => r.intro === today).length;
    const nNew = Math.max(0, Math.min(PT_NEW - newToday, fresh.length));
    let q = due.slice(0, PT_SES - nNew).map(x => Object.assign({ kind: 'rev' }, x)).concat(fresh.slice(0, nNew).map(x => Object.assign({ kind: 'new' }, x)));
    if (ci >= 2) {
      const need = Math.round(Math.max(q.length, 6) * 0.3) - q.filter(x => x.st !== cur).length;
      const pool = U.shuffle(all.filter(x => x.st !== cur && pd.p[x.id] && !q.some(y => y.id === x.id)));
      pool.slice(0, Math.max(0, need)).forEach(x => q.push(Object.assign({ kind: 'mix' }, x)));
    }
    q = U.shuffle(q); q.forEach(x => { if (x.kind === 'rev' && x.st !== cur) x.kind = 'mix'; });
    return q;
  }
  /* upd496: „Dalej” po planie dnia — dodatkowa porcja: kolejne nowe wzory z bieżącego etapu (ponad limit) + utrwalanie poznanych, najdawniej ćwiczone najpierw.
     Kropki nadal tylko za 1. odpowiedź dnia i tylko dla powtórek na czas — dodatkowe ćwiczenie nie „nabija” kropek. */
  function ptBuildExtra(ids) {
    const pd = ptD(), S = ptStages(), ci = ptCurIdx(), cur = S[ci], today = U.dayKey();
    const all = S.slice(0, ci + 1).filter(s => s.p).flatMap(ptPats);
    if (ids) return U.shuffle(all.filter(x => ids.indexOf(x.id) >= 0).map(x => Object.assign({ kind: 'again' }, x)));
    const fresh = cur && cur.p ? ptPats(cur).filter(x => !pd.p[x.id]).slice(0, PT_NEW).map(x => Object.assign({ kind: 'new' }, x)) : [];
    const seen = all.filter(x => pd.p[x.id]).sort((a, b) => ((pd.p[a.id].day === today) - (pd.p[b.id].day === today)) || (pd.p[a.id].lv - pd.p[b.id].lv) || ((pd.p[a.id].due || 0) - (pd.p[b.id].due || 0)));
    const rest = seen.slice(0, PT_SES - fresh.length).map(x => Object.assign({ kind: x.st === cur ? 'extra' : 'mix' }, x));
    return U.shuffle(fresh.concat(rest));
  }
  const ptNorm = s => ' ' + String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').toLowerCase().replace(/[’`]/g, "'")
    .replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are')
    .replace(/'s\b/g, ' is').replace(/'d\b/g, ' would').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  /* upd502: wersje wzoru = wersje z treści + bliźniaki z błędów (pd.tw[id] = [[pl, en, alts, {at, from}]]); nowy bliźniak idzie jako pierwsza wersja przy następnym razie */
  const ptCtx = (x, v) => (v && v[4]) || x.p.c; // upd504: wersja może mieć własny kontekst (zdania „który czas?”)
  const ptVs = x => x.p.v.concat(((ptD().tw || {})[x.id] || []));
  const ptVer = x => { if (x.tv) return x.tv; const r = ptD().p[x.id], v = ptVs(x), fresh = v.find(z => z[3] && !z[3].seen); return fresh || v[((r && r.vi) || 0) % v.length]; };
  const PT_TW_MAX = 2, PT_TW_DAY = 10;
  /* upd517: zdania z Twoich słów — 3 na porcję, słowa w nauce (kropki 1–4), każde słowo raz dziennie */
  const PT_WS_N = 3;
  function ptWsWords() {
    const ws = D().wsc || {}, today = U.dayKey(), used = (ptD().wsUsed && ptD().wsUsed.d === today) ? ptD().wsUsed.ids : [];
    return Object.keys(ws).filter(id => { const r = ws[id], w = WORDS.byId[id]; return w && !w.simple && r.lv >= 1 && r.lv < 5 && !(r.b >= 1) && r.day !== today && used.indexOf(id) < 0 && /^[a-z][a-z' -]*$/i.test(w.answers[0]); })
      .sort((a, b) => (ws[a].lv - ws[b].lv) || String(ws[a].day).localeCompare(String(ws[b].day))).slice(0, 6).map(id => WORDS.byId[id]);
  }
  async function ptAddWordSents(P) {
    if (!AI.enabled() || P.test || P.extra === 'again') return;
    const ws = ptWsWords(); if (ws.length < 2) return;
    const S = ptStages(), ci = ptCurIdx(), cur = S[ci], stg = S.slice(Math.max(0, ci - 3), ci + 1).filter(z => z.p);
    try {
      const it = await AI.pathWords({ lv: cur.lv, cur: cur.id, n: PT_WS_N, stages: stg.map(z => ({ id: z.id, name: z.name, rule: z.rule })), words: ws.map(w => ({ id: w.id, en: w.answers[0], pl: w.pl })) });
      if (PTS !== P) return;
      const pd = ptD(), today = U.dayKey(); pd.wsUsed = pd.wsUsed && pd.wsUsed.d === today ? pd.wsUsed : { d: today, ids: [] };
      const q = it.slice(0, PT_WS_N).map((t, k) => { const st = stg.find(z => z.id === t.stage) || cur, wds = (t.words || []).filter(z => WORDS.byId[z.id] && ws.some(w => w.id === z.id)).slice(0, 2);
        wds.forEach(z => pd.wsUsed.ids.push(z.id));
        return wds.length ? { id: 'ws:' + Date.now() + ':' + k, st, kind: 'words', p: { c: t.ctx, v: [] }, tv: [t.pl, t.en, (t.alts || []).slice(0, 3), null, t.ctx], words: wds } : null; }).filter(Boolean);
      Store.save();
      const pos = [3, 7, 10]; q.forEach((x, k) => { const at = Math.min(P.q.length, Math.max(P.i + 1, pos[k] + k)); P.q.splice(at, 0, x); });
      // bez przerysowania ekranu — nie przerywa pisania; nowe zdania pojawią się po kolei
    } catch (e) { }
  }
  /* ocena słów w zdaniu: obecne (dokładnie / inna forma podana w bazie) → ok; literówka lub zła forma → typo; brak → inne słowo (zdanie ≥80) albo błąd */
  function ptWordCheck(x, ans, score) {
    const toks = U.norm(ans).replace(/[.,!?;:"“”]/g, ' ').split(/\s+/).filter(Boolean);
    return x.words.map(z => { const w = WORDS.byId[z.id], n = U.norm(w.answers[0]).split(' ').length; let best = 'miss';
      let got = ''; for (let i = 0; i + n <= toks.length; i++) { const t = toks.slice(i, i + n).join(' '), m = matchAnswer(w.answers, t); if (m === 'exact') { best = 'ok'; break; } if (m === 'typo' && best !== 'typo') { best = 'typo'; got = t; } }
      if (best === 'miss' && n === 1) for (let i = 0; i + 2 <= toks.length; i++) if (matchAnswer(w.answers, toks[i] + toks[i + 1]) === 'typo') { best = 'typo'; got = toks[i] + ' ' + toks[i + 1]; }
      const kind = best === 'ok' ? 'ok' : best === 'typo' ? 'typo' : score >= 80 ? 'other' : 'bad';
      const fd = best === 'typo' ? toks.map(t => formDiff(w.answers, t)).find(Boolean) : null;
      return { id: z.id, en: w.answers[0], pl: z.pl || w.pl, kind, fd, got }; });
  }
  function ptWordApply(res) {
    const sv = S; S = S || { hint: 0, unsure: 0 };
    try { res.forEach(z => { const w = WORDS.byId[z.id]; if (!w || z.kind === 'other') { z.d = 0; z.lv = wordLv(z.id); return; } const r = scaleUpdate({ type: 'cloze', w }, z.kind === 'ok' ? 'ok' : z.kind === 'typo' ? 'typo' : 'bad', z.kind !== 'bad'); z.d = r ? r.d : 0; z.lv = wordLv(z.id); z.same = r && r.same; }); }
    finally { S = sv; }
    Store.save();
  }
  /* upd503: Sprawdzian etapu — 10 zdań w wersjach jeszcze niewidzianych, bez podpowiedzi; każde ≥95% → etap zaliczony, wzory dostają 3 kropki. Raz dziennie na etap; można też bez nauki (przeskok). */
  const PT_TEST_N = 10, PT_TEST_MIN = 95;
  const ptTestDone = st => { const t = (ptD().test || {})[st.id]; return t && t.d === U.dayKey(); };
  function ptBuildTest(st) {
    const pd = ptD(), ps = ptPats(st), out = [];
    const pick = (x, k) => { const vs = ptVs(x), r = pd.p[x.id], vi = (r && r.vi) || 0; return vs[(vi + k) % vs.length]; }; // kolejna wersja po ostatnio widzianej
    U.shuffle(ps.slice()).forEach(x => out.push(Object.assign({ kind: 'test', tv: pick(x, 0) }, x)));
    U.shuffle(ps.slice()).slice(0, Math.max(0, PT_TEST_N - out.length)).forEach(x => out.push(Object.assign({ kind: 'test', tv: pick(x, 1) }, x)));
    return U.shuffle(out).slice(0, PT_TEST_N);
  }
  function ptExamFinish(lv, R) {
    const pd = ptD(), ok = R.filter(z => z.score >= 80).length, pass = R.length >= PT_EX_N - 2 && ok >= Math.min(PT_EX_OK, R.length - 2), g0 = levels().grammar, prev = (pd.exam = pd.exam || {})[lv] || {};
    ptLogAll(); pd.exam[lv] = { d: U.dayKey(), ok, n: R.length, pass: pass || !!prev.pass, at: pass && !prev.pass ? Date.now() : prev.at };
    ptLog({ st: 'exam:' + lv, name: 'Egzamin ' + lv, lv, pass, ok, n: R.length, min: R.length ? Math.min(...R.map(z => z.score)) : 0, avg: R.length ? Math.round(R.reduce((a, z) => a + z.score, 0) / R.length) : 0 });
    Store.save(); if (D().gramPath && levels().grammar !== g0) recordLevels('path');
    return pass;
  }
  /* upd511: historia wszystkich sprawdzianów i egzaminów (nie nadpisuje) */
  function ptLog(e) { const pd = ptD(); pd.testLog = pd.testLog || []; pd.testLog.push(Object.assign({ at: Date.now(), d: U.dayKey() }, e)); if (pd.testLog.length > 300) pd.testLog.splice(0, pd.testLog.length - 300); }
  function ptLogAll() { const pd = ptD(); if (!pd.testLog) { pd.testLog = []; const S = ptStages(); Object.keys(pd.test || {}).forEach(id => { const t = pd.test[id], st = S.find(z => z.id === id); if (t && t.pass != null && st) pd.testLog.push({ at: U.startOfDay(new Date(t.d)) || 0, d: t.d, st: id, name: st.name, lv: st.lv, pass: t.pass, min: t.min, avg: t.avg, n: 10 }); }); Object.keys(pd.exam || {}).forEach(lv => { const t = pd.exam[lv]; if (t && t.d) pd.testLog.push({ at: 0, d: t.d, st: 'exam:' + lv, name: 'Egzamin ' + lv, lv, pass: t.pass, ok: t.ok, n: t.n }); }); } return pd.testLog; }
  function ptTestFinish(st, R) {
    const pd = ptD(), pass = R.length >= PT_TEST_N && R.every(z => z.score >= PT_TEST_MIN), g0 = levels().grammar, was = !!pd.pass[st.id]; ptLogAll();
    (pd.test = pd.test || {})[st.id] = { d: U.dayKey(), pass, min: R.length ? Math.min(...R.map(z => z.score)) : 0, avg: R.length ? Math.round(R.reduce((a, z) => a + z.score, 0) / R.length) : 0 };
    ptLog({ st: st.id, name: st.name, lv: st.lv, pass, min: pd.test[st.id].min, avg: pd.test[st.id].avg, n: R.length, ok: R.filter(z => z.score >= PT_TEST_MIN).length, check: was });
    if (pass) {
      const now = Date.now(), today = U.dayKey();
      ptPats(st).forEach(x => { const r = pd.p[x.id] || (pd.p[x.id] = { lv: 0, vi: 0, intro: today, n: 0 }); if (r.lv < 3) { r.lv = 3; r.due = U.startOfDay(now) + PT_INT[3] * U.DAY; } r.n = r.n || 1; });
      if (!was) pd.pass[st.id] = now;
    }
    Store.save(); if (D().gramPath && levels().grammar !== g0) recordLevels('path');
    return pass;
  }
  async function ptTwins(x, v, ans, g) {
    const pd = ptD(), tw = pd.tw = pd.tw || {}, today = U.dayKey(), dc = pd.twDay && pd.twDay.d === today ? pd.twDay : (pd.twDay = { d: today, n: 0 });
    const have = (tw[x.id] || []).length, n = Math.min(2, PT_TW_MAX - have, PT_TW_DAY - dc.n);
    if (n <= 0 || !AI.enabled()) return;
    dc.n += n; Store.save();
    try {
      const out = await AI.pathTwins({ lv: x.st.lv, stage: x.st.name, rule: x.st.rule, ctx: ptCtx(x, v), pl: v[0], en: v[1], ans, why: g.why, errors: g.errors, n });
      const known = ptVs(x).map(z => ptNorm(z[1]));
      out.filter(t => known.indexOf(ptNorm(t.en)) < 0).forEach(t => (tw[x.id] = tw[x.id] || []).push([t.pl, t.en, (t.alts || []).slice(0, 3), { at: Date.now(), from: ans }]));
      dc.n -= Math.max(0, n - out.length); Store.save();
      if (out.length && PTS && screen === 'pathx') toast('Dodałem ' + out.length + (out.length === 1 ? ' zdanie' : ' zdania') + ' z Twojego błędu — wrócą w powtórkach tego wzoru.');
    } catch (e) { dc.n -= n; Store.save(); }
  }
  function ptTwinDel(x, v) { const tw = (ptD().tw || {})[x.id] || []; const i = tw.indexOf(v); if (i >= 0) { tw.splice(i, 1); Store.save(); } }
  const ptOkList = v => [v[1]].concat((v[2] || []).filter(a => !/…|\.\.\.|✗/.test(a)));
  const ptVerdict = s => s >= 95 ? ['ŚWIETNIE', '#4A8CCB'] : s >= 80 ? ['DOBRZE', '#5E9670'] : s >= 60 ? ['PRAWIE', '#C98A12'] : ['JESZCZE NIE', '#B5523B'];
  function ptApply(x, score) {
    const pd = ptD(), today = U.dayKey(), now = Date.now(), r = pd.p[x.id] || (pd.p[x.id] = { lv: 0, vi: 0, intro: today, n: 0 });
    const first = r.day !== today, wasDue = !r.due || r.due <= now; let ch = 0;
    if (!r.n) (pd.first[x.st.id] = pd.first[x.st.id] || {})[x.id] = score;
    r.n++; r.vi = (r.vi || 0) + 1;
    { const t = Store.today(); t.ty = t.ty || {}; t.ty.path = (t.ty.path || 0) + 1; }
    if (first) {
      if (score >= 80) { if (wasDue) { r.lv = Math.min(5, r.lv + 1); ch = 1; r.due = U.startOfDay(now) + PT_INT[r.lv] * U.DAY; } }
      else { if (score < 60 && r.lv > 0) { r.lv--; ch = -1; } r.due = U.startOfDay(now) + U.DAY; }
      r.day = today; r.last = score;
      if (D().gramPath) { const g0 = D().profile.levels.grammar; if (levels().grammar !== g0) recordLevels('path'); pushHist('grammar', score >= 80, { h: PTS && PTS.hint ? 1 : 0, r: r.n > 1 ? 1 : 0, l: L.indexOf(x.st.lv) }); const t = Store.today(); t.sk = t.sk || {}; const g = t.sk.grammar || (t.sk.grammar = [0, 0]); g[1]++; if (score >= 80) g[0]++; }
    }
    Store.save(); return ch;
  }
  function ptDueCount() { const pd = ptD(), now = Date.now(), today = U.dayKey(), S = ptStages(), ci = ptCurIdx(); return S.slice(0, ci + 1).filter(s => s.p).flatMap(ptPats).filter(x => { const r = pd.p[x.id]; return r && r.due <= now && r.day !== today; }).length; }
  function ptTodayCount() { const S = ptStages(), cur = S[ptCurIdx()], pd = ptD(), today = U.dayKey(); const fresh = cur && cur.p ? ptPats(cur).filter(x => !pd.p[x.id]).length : 0; return ptDueCount() + Math.min(fresh, Math.max(0, PT_NEW - Object.values(pd.p).filter(r => r.intro === today).length)); }
  const ptIc = d => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
  const PTI = { back: '<path d="M15 5l-7 7 7 7"/>', home: '<path d="M4 11l8-7 8 7M6 10v10h12V10"/>', idk: '<circle cx="12" cy="12" r="9.5"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>', hint: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', next: '<path d="M5 12h14M13 6l6 6-6 6"/>', play: '<path d="M8 5l11 7-11 7z"/>', rep: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>', route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h5a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h5"/>', del: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>', spk: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 010 6"/>', clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>' };
  const ptDots = (n, tot, y) => '<span class="pt-dots">' + Array.from({ length: tot }, (_, i) => '<i class="' + (i < n ? 'd' : i === n && y ? 'y' : '') + '"></i>').join('') + '</span>';
  const ptTile = (id, ic, t, sub, cls, key) => '<button type="button" class="pt-c pt-tile ' + (cls || 'pt-sep') + '" id="' + id + '"' + (key ? ' title="' + esc(t) + ' (' + key + ')"' : '') + '><span class="pt-ic">' + ptIc(PTI[ic]) + '</span><b>' + t + (sub ? '<small>' + sub + '</small>' : '') + '</b></button>';
  function ptShell(inner) {
    app.innerHTML = '<div class="pt-wrap"><div class="pt-b" id="ptB">' + inner + '</div><div class="pt-ver">v. ' + APP_VER + '</div></div>';
    document.documentElement.dataset.ui = 'new';
    const zoom = () => { const b = $('#ptB'); if (!b) { removeEventListener('resize', zoom); return; } const z = Math.min(1, (innerWidth - 80) / 1360, (innerHeight - 70) / 810); b.style.zoom = z; const v = document.querySelector('.pt-ver'); if (v) v.style.zoom = z; };
    zoom(); addEventListener('resize', zoom);
  }
  /* ekran ścieżki */
  function renderPath() {
    screen = 'path'; PTS = null;
    const S = ptStages(), pd = ptD(), ci = ptCurIdx(), L = ptLvName(), cur = S[ci], inf = ptStageInfo(cur);
    const exLv = ptExamDue(), mast = Object.values(pd.p).filter(r => r.lv >= 5).length, learn = Object.values(pd.p).filter(r => r.lv < 5).length, nToday = ptTodayCount();
    const col = (lv, first) => { const ss = S.filter(s => s.lv === lv), grey = ss.every(s => S.indexOf(s) > ci);
      return '<div class="pt-lev' + (first ? '' : ' pt-sep') + '"><h3' + (grey ? ' class="g"' : '') + '>' + lv + ' <small>' + ss.length + ' ETAPÓW</small></h3>' + ss.map(s => { const k = S.indexOf(s), si = k <= ci ? ptStageInfo(s) : null;
        if (k < ci || (si && si.passed)) return '<div class="pt-st done" data-st="' + k + '" title="' + esc((s.ex || '') + ' — kliknij: ściąga, wyniki, sprawdzian') + '"><span class="n">✓</span>' + esc(s.name) + '<span class="dt">' + (pd.pass[s.id] ? new Date(pd.pass[s.id]).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' }) : '') + '</span></div>';
        if (k === ci) return '<div class="pt-st cur" data-st="' + k + '" title="' + esc((s.ex || '') + ' — kliknij: ściąga, wyniki, sprawdzian') + '"><span class="n">' + (k + 1) + '</span>' + esc(s.name) + '<span class="bar"><i style="width:' + (si.n ? Math.round(si.three / si.n * 100) : 0) + '%"></i></span></div>';
        return '<div class="pt-st lock" title="' + esc(s.ex || '') + (s.p ? '' : ' · zdania wkrótce') + '"><span class="n">' + (k + 1) + '</span>' + esc(s.name) + '</div>'; }).join('') +
        (ptExamOk(lv) ? '<div class="pt-exam ok">Egzamin ' + lv + ' zdany <span>✓</span></div>' : exLv === lv ? '<div class="pt-exam on">Egzamin ' + lv + ' · 20 zdań · gotowy <span>S</span></div>' : '<div class="pt-exam">Egzamin ' + lv + ' · 20 zdań, mieszanka <span>🔒</span></div>') + '</div>'; };
    ptShell('<div class="pt-c"><button class="pt-ic" id="ptBack" title="Strona główna (Esc)">' + ptIc(PTI.home) + '</button></div>' +
      '<div class="pt-c pt-ttl"><h1>Ścieżka<br>zdań</h1></div>' +
      '<div class="pt-c pt-kv" style="grid-column:span 2"><span class="pt-lbl">Twój poziom gramatyki</span><b>' + L.lv + ' · etap ' + L.k + '</b><small>z ' + L.of + ' · ścieżka od ' + new Date(pd.start).toLocaleDateString('pl-PL') + '</small></div>' +
      '<div class="pt-c pt-kv pt-sep" style="grid-column:span 2"><span class="pt-lbl">Wzory zdań</span><b>' + mast + ' <em>opanowanych</em></b><small>' + learn + ' w nauce · 5 kropek = opanowany</small></div>' +
      '<div class="pt-c pt-kv pt-sep" style="grid-column:span 2"><span class="pt-lbl">Etap ' + (ci + 1) + ' · ' + esc(cur.name) + '</span>' + (inf.ready ? ptDots(inf.three, inf.n, false) + '<small>' + inf.three + ' z ' + inf.n + ' wzorów ma 3 kropki · do odblokowania ' + inf.need + ' (80%)</small>' : '<small>zdania do tego etapu wkrótce</small>') + '</div>' +
      '<div class="pt-mid">' + ['A1', 'A2', 'B1', 'B2'].map((lv, i) => col(lv, i === 0)).join('') + '</div>' +
      '<div class="pt-c pt-note" style="grid-column:span 4"><span>Sprawdzian etapu: 10 nowych zdań bez podpowiedzi, każde na 95% → etap zaliczony (raz dziennie, można bez nauki). Od etapu 3 ok. 30% porcji to mieszanka z poprzednich etapów. Zaliczenie zdania od 80%.</span></div>' +
      (exLv ? ptTile('ptTest', 'ok', 'Egzamin ' + exLv, ptExamToday(exLv) ? 'jutro kolejna próba' : '20 zdań · mieszanka', '', 'S') : ptTile('ptTest', 'ok', 'Sprawdzian', cur.p ? (ptTestDone(cur) ? 'jutro kolejna próba' : '10 zdań · etap ' + (ci + 1)) : 'zdania wkrótce', '', 'S')) + ptTile('ptRules', 'book', 'Ściąga etapu', 'reguła i 8 wzorów', '', 'W') + ptTile('ptTenses', 'clock', 'Czasy', 'oś czasu', '', 'C') +
      ptTile('ptGo', 'play', nToday ? 'Ćwicz' : 'Dalej', nToday ? nToday + ' zdań · ok. ' + Math.max(1, Math.round(nToday * 0.7)) + ' min' : 'dodatkowa porcja', 'pt-go', 'Enter'));
    $('#ptBack').onclick = () => go('home');
    /* upd505: Ściąga etapu — reguła + wszystkie wzory z przykładem i kropkami (tylko podgląd) */
    /* upd511: okienko etapu — ściąga, wyniki sprawdzianów, sprawdzian (także zaliczonych etapów — kontrola, raz dziennie) */
    const stageBox = st => { const k = S.indexOf(st), log = ptLogAll().filter(e => e.st === st.id).slice(-6).reverse(), passed = !!pd.pass[st.id] || k < ci, can = st.p && k <= ci && !ptTestDone(st);
      const rows = (st.p ? ptPats(st) : []).map((x, j) => { const v = x.p.v[0], lv = (pd.p[x.id] || {}).lv || 0; return '<div class="pt-sc"><span class="n">' + (j + 1) + '</span><div><small>' + esc(ptCtx(x, v)) + '</small><span>' + esc(v[0]) + '</span></div><b lang="en">' + esc(v[1]) + '</b>' + ptDots(lv, 5) + '</div>'; }).join('');
      const hist = log.length ? log.map(e => '<div class="pt-lg"><span>' + esc(new Date(e.at || U.startOfDay()).toLocaleDateString('pl-PL')) + (e.check ? ' · kontrola' : '') + '</span><b>' + e.avg + '% śr. · najsłabsze ' + e.min + '%</b><i class="' + (e.pass ? 'ok' : 'no') + '">' + (e.pass ? 'zaliczony' : 'nie tym razem') + '</i></div>').join('') : '<div class="pt-lg"><span>Jeszcze bez sprawdzianu</span></div>';
      modal('<h2>Etap ' + (k + 1) + ' · ' + esc(st.name) + (passed ? ' ✓' : '') + '</h2><div class="pt-scr">' + esc(st.rule || '') + '</div><div class="pt-lgh">Sprawdziany</div><div class="pt-lgs">' + hist + '</div><div class="pt-lgh">Wzory</div><div class="pt-scl">' + rows + '</div>' +
        '<div class="row">' + (can ? '<button class="btn primary" id="ptSbT">' + (passed ? 'Sprawdzian kontrolny' : 'Sprawdzian') + ' · 10 zdań</button> ' : '') + '<button class="btn' + (can ? '' : ' primary') + '" data-esc>Zamknij ' + K('Esc') + '</button>' +
        (st.p && k <= ci && !can ? ' <span class="small-note">Sprawdzian tego etapu był dziś — kolejny jutro.</span>' : '') + (passed && can ? ' <span class="small-note">Kontrola niczego nie odbiera — pokazuje, czy etap nadal umiesz.</span>' : '') + '</div>', (ov, close) => {
        ov.querySelector('[data-esc]').onclick = close;
        const b = ov.querySelector('#ptSbT'); if (b) b.onclick = () => { close(); (ptD().test = ptD().test || {})[st.id] = { d: U.dayKey(), started: 1 }; Store.save(); PTS = { q: ptBuildTest(st), i: 0, res: [], t0: Date.now(), test: st.id }; go('pathx'); };
      }); };
    $$('.pt-st[data-st]').forEach(e => e.onclick = () => stageBox(S[+e.dataset.st]));
    $('#ptRules').onclick = () => { const st = cur; if (!st.p) { TZ_FROM = 'path'; go('tenses'); return; }
      const rows = ptPats(st).map((x, k) => { const v = x.p.v[0], lv = (pd.p[x.id] || {}).lv || 0; return '<div class="pt-sc"><span class="n">' + (k + 1) + '</span><div><small>' + esc(ptCtx(x, v)) + '</small><span>' + esc(v[0]) + '</span></div><b lang="en">' + esc(v[1]) + '</b>' + ptDots(lv, 5) + '</div>'; }).join('');
      modal('<h2>Ściąga · ' + esc(st.name) + '</h2><div class="pt-scr">' + esc(st.rule || '') + '</div><div class="pt-scl">' + rows + '</div><div class="row"><button class="btn primary" data-esc>Zamknij ' + K('Esc') + '</button> <button class="btn" id="ptScT">Czasy — szersze tło</button></div>', (ov, close) => { ov.querySelector('[data-esc]').onclick = close; ov.querySelector('#ptScT').onclick = () => { close(); TZ_FROM = 'path'; go('tenses'); }; }); };
    $('#ptTenses').onclick = () => { TZ_FROM = 'path'; go('tenses'); };
    $('#ptTest').onclick = () => { if (exLv) {
        if (ptExamToday(exLv)) return toast('Egzamin był już dziś — kolejna próba jutro.');
        modal('<h2>Egzamin ' + exLv + '</h2><p>20 zdań z całego poziomu ' + exLv + ', w tym kilka „który czas?”. ' + (AI.enabled() ? 'Sonnet układa je od nowa przy każdym podejściu.' : 'Bez AI biorę wersje z etapów, których jeszcze nie pisałeś.') + ' Bez podpowiedzi i bez wzoru.</p><p>Zaliczenie: co najmniej ' + PT_EX_OK + ' z 20 zdań na 80%. Zdany → poziom gramatyki ' + ((ptStages().find((z, i, A) => i && A[i - 1].lv === exLv && z.lv !== exLv) || {}).lv || exLv) + ' i pierwszy etap kolejnego poziomu. Raz dziennie.</p><div class="row"><button class="btn primary" id="ptTGo">Zaczynam</button> <button class="btn" id="ptTNo">Nie teraz</button></div>', (ov, close) => {
          ov.querySelector('#ptTNo').onclick = close; ov.querySelector('#ptTGo').onclick = async () => { const b = ov.querySelector('#ptTGo'); b.disabled = true; b.innerHTML = '<span class="spinner"></span> Układam zdania…';
            const q = await ptBuildExam(exLv); close(); if (!q.length) return toast('Brak zdań do egzaminu.'); (ptD().examTry = ptD().examTry || {})[exLv] = U.dayKey(); Store.save(); PTS = { q, i: 0, res: [], t0: Date.now(), test: 'exam', exam: exLv }; go('pathx'); }; }); return; }
      if (!cur.p) return toast('Ten etap nie ma jeszcze zdań.'); if (ptTestDone(cur)) return toast('Sprawdzian tego etapu był już dziś — kolejna próba jutro.');
      modal('<h2>Sprawdzian · ' + esc(cur.name) + '</h2><p>10 zdań w wersjach, których jeszcze nie pisałeś. Bez podpowiedzi i bez wzoru. Każde zdanie musi mieć co najmniej 95%.</p><p>Zaliczony → etap ' + (ci + 1) + ' zaliczony, a jego wzory dostają 3 kropki (i dalej wracają w powtórkach). Niezaliczony → nic nie tracisz, kolejna próba jutro.</p><div class="row"><button class="btn primary" id="ptTGo">Zaczynam</button> <button class="btn" id="ptTNo">Nie teraz</button></div>', (ov, close) => {
        ov.querySelector('#ptTNo').onclick = close; ov.querySelector('#ptTGo').onclick = () => { close(); (ptD().test = ptD().test || {})[cur.id] = { d: U.dayKey(), started: 1 }; Store.save(); PTS = { q: ptBuildTest(cur), i: 0, res: [], t0: Date.now(), test: cur.id }; go('pathx'); }; }); };
    $('#ptGo').onclick = () => { let q = ptBuild(), extra = false; if (!q.length) { q = ptBuildExtra(); extra = true; } if (!q.length) { toast('Brak zdań do ćwiczenia w tym etapie.'); return; } PTS = { q, i: 0, res: [], t0: Date.now(), extra }; go('pathx'); };
    keyHandler = e => {
      if (e.key === 'Escape') { e.preventDefault(); go('home'); }
      else if (e.key === 'Enter') { e.preventDefault(); $('#ptGo').click(); }
      else if (plainKey(e, 'KeyW')) { e.preventDefault(); $('#ptRules').click(); }
      else if (plainKey(e, 'KeyS')) { e.preventDefault(); $('#ptTest').click(); }
      else if (plainKey(e, 'KeyC')) { e.preventDefault(); TZ_FROM = 'path'; go('tenses'); }
    };
  }
  /* ekran zdania */
  function renderPathEx() {
    if (!PTS) return go('path');
    screen = 'pathx';
    if (PTS.i >= PTS.q.length) return ptSummary();
    if (!PTS.wsReq && !PTS.test && !PTS.exam) { PTS.wsReq = 1; ptAddWordSents(PTS); } // upd517
    const x = PTS.q[PTS.i], pd = ptD(), r = pd.p[x.id] || { lv: 0 }, v = PTS.v || (PTS.v = ptVer(x)), st = x.st, ph = PTS.ph || 'q', S = ptStages(), WSX = x.kind === 'words';
    /* upd498: podpowiedź w 3 poziomach na żądanie (Ctrl+H kolejno): 1 — słowa konstrukcji, 2 — + pierwsze litery reszty, 3 — całe zdanie na 3 s.
       Z podpowiedzią nie ma kropki w górę (najwyżej 79%, poziom 3 najwyżej 60%) — to nauka; zalicza się bez podpowiedzi. */
    const hl = PTS.hint || 0, KW = /^(i'm|you're|he's|she's|it's|we're|they're|that's|there's|what's|where's|who's|am|is|are|was|were|isn't|aren't|wasn't|weren't|not|do|does|did|don't|doesn't|didn't|can|can't|cannot|could|will|won't|would|have|has|haven't|hasn't|had|there|going|to|been|be|being|must|should|might|may)$/i;
    const hint = hl >= 3 && PTS.peek ? v[1] : v[1].split(/\s+/).map(w => KW.test(w.replace(/[.,!?;:]/g, '').replace(/’/g, "'")) ? w : hl >= 2 ? w.replace(/^([A-Za-z])[\w'’]*[.,!?;:]*$/, '$1…') : '…').join(' ');
    const done = PTS.res.length, tot = PTS.q.length;
    const head = '<div class="pt-c"><button class="pt-ic" id="ptBack" title="Wróć do ścieżki (Esc)">' + ptIc(PTI.back) + '</button></div><div class="pt-c pt-ttl"><h1>' + (PTS.exam ? 'Egzamin<br>' + PTS.exam : PTS.test ? 'Spraw-<br>dzian' : 'Ścieżka<br>zdań') + '</h1></div>' +
      (PTS.exam ? '<div class="pt-c pt-kv" style="grid-column:span 2"><span class="pt-lbl">Poziom ' + PTS.exam + ' · mieszanka</span><b class="pt-stn">Który czas?</b><small>konstrukcję rozpoznajesz sam</small></div>' :
      '<div class="pt-c pt-kv" style="grid-column:span 2"><span class="pt-lbl">Etap ' + (S.indexOf(st) + 1) + ' · ' + st.lv + (x.kind === 'mix' ? ' · <i class="pt-mix">mieszanka</i>' : x.kind === 'words' ? ' · <i class="pt-mix">zdanie z Twoich słów</i>' : x.kind === 'new' ? ' · nowy wzór' : '') + '</span><b class="pt-stn">' + esc(st.name) + '</b><small lang="en">' + esc(st.ex || '') + '</small></div>') +
      '<div class="pt-c pt-kv pt-sep" style="grid-column:span 2"><span class="pt-lbl">' + (PTS.exam ? 'Egzamin' : PTS.test ? 'Sprawdzian' : 'Dziś') + ' · ' + Math.min(done + 1, tot) + ' z ' + tot + '</span>' + ptDots(done, tot, true) + '<small>' + (k => [['new', 'nowe'], ['rev', 'powtórki'], ['mix', 'mieszanka'], ['extra', 'utrwalanie'], ['again', 'powtórka porcji'], ['words', 'z Twoich słów']].map(z => k(z[0]) ? k(z[0]) + ' ' + z[1] : '').filter(Boolean).join(' · '))(t => PTS.q.filter(q => q.kind === t).length) + (PTS.extra ? ' · dodatkowa porcja' : '') + '</small></div>' +
      (WSX ? '<div class="pt-c pt-kv pt-sep" style="grid-column:span 2"><span class="pt-lbl">Słowa w zdaniu</span><b class="pt-stn">' + (ph === 'a' && PTS.wres ? PTS.wres.map(z => z.en + (z.d > 0 ? ' ▲' : z.d < 0 ? ' ▼' : '')).join(' · ') : x.words.length + ' z nauki') + '</b><small>' + (ph === 'a' ? 'kropki słów — raz dziennie na słowo' : 'ocenione razem ze zdaniem') + '</small></div>' : PTS.test ? '<div class="pt-c pt-kv pt-sep" style="grid-column:span 2"><span class="pt-lbl">Zaliczenie</span><b class="pt-stn">' + (PTS.exam ? PT_EX_OK + ' z 20' : 'każde 95%') + '</b><small>' + (PTS.exam ? 'zdań na 80% · ' : '') + 'bez podpowiedzi, kropki bez zmian</small></div>' :
      '<div class="pt-c pt-kv pt-sep" style="grid-column:span 2"><span class="pt-lbl">Ten wzór</span>' + ptDots(PTS.lvAfter != null ? PTS.lvAfter : r.lv, 5, PTS.ch > 0) + '<small>' + (PTS.lvAfter != null ? PTS.lvAfter : r.lv) + ' z 5 · wersja ' + (ptVs(x).indexOf(v) + 1) + ' z ' + ptVs(x).length + (v[3] ? ' · z Twojego błędu' : '') + (ph === 'a' ? (PTS.ch > 0 ? ' · ▲' : PTS.ch < 0 ? ' · ▼' : '') : hl ? ' · z podpowiedzią — nauka' : ' · samo pisanie') + '</small></div>');
    let body, tiles;
    if (ph !== 'a') {
      const plH = WSX ? x.words.reduce((h, z) => z.pl && h.indexOf(esc(z.pl)) >= 0 ? h.replace(esc(z.pl), '<u class="pt-wu">' + esc(z.pl) + '</u>') : h, esc(v[0])) : esc(v[0]);
      body = '<div class="pt-task"><div class="pt-ctx"><span class="pt-tag">kontekst</span>' + esc(ptCtx(x, v)) + (v[3] ? ' <span class="pt-tag pt-tw">z Twojego błędu</span>' : '') +
        (WSX ? ' <span class="pt-wlbl">Twoje słowa:</span>' + x.words.map(z => '<span class="pt-wch">' + esc(z.pl || WORDS.byId[z.id].pl) + ptDots(wordLv(z.id), 5) + '</span>').join('') : '') + '</div><div class="pt-pl">' + plH + '</div>' +
        '<input class="pt-inp" id="ptIn" lang="en" autocomplete="off" spellcheck="false" placeholder="Napisz po angielsku…"' + (ph === 'c' ? ' disabled' : '') + ' value="' + esc(PTS.ans || '') + '">' +
        '<div class="pt-hint" id="ptHint">' + (ph === 'c' ? '<span class="spinner"></span> AI sprawdza…' : hl ? 'Podpowiedź ' + hl + '/3: <span lang="en">' + esc(hint) + '</span>' + (hl >= 3 && !PTS.peek ? ' <small>(całe zdanie było widać 3 s)</small>' : '') : '') + '</div>' +
        (PTS.rule ? '<div class="pt-rule"><b>Wzór · ' + esc(st.name) + ':</b> ' + esc(st.rule || '') + (st.ex ? ' <span lang="en">' + esc(st.ex) + '</span>' : '') + '</div>' : '') + '</div>';
      tiles = '<div class="pt-c pt-note" style="grid-column:span 4"><span>' + (PTS.exam ? 'Egzamin: bez podpowiedzi i bez wzoru, zalicza ' + PT_EX_OK + ' z 20 zdań na 80%. Enter — sprawdź · Alt+W — nie wiem' : PTS.test ? 'Sprawdzian etapu: bez podpowiedzi i bez wzoru, każde zdanie musi mieć 95%. Enter — sprawdź · Alt+W — nie wiem' : 'Enter — sprawdź · Alt+W — nie wiem · Ctrl+H — podpowiedź, kolejne poziomy. Z podpowiedzią to nauka: kropka nie rośnie (najwyżej 79%, poziom 3 — 60%)') + '</span></div>' +
        (PTS.test ? '<div class="pt-c" style="grid-column:span 2"></div>' + ptTile('ptIdk', 'idk', 'Nie wiem', '', '', 'Alt+W') : ptTile('ptIdk', 'idk', 'Nie wiem', '', '', 'Alt+W') + ptTile('ptHintB', 'hint', 'Podpowiedź', ptDots(hl, 3) + ['dalej: budowa', 'dalej: litery', 'dalej: całość 3 s', 'wykorzystana'][hl], '', 'Ctrl+H') + ptTile('ptRuleB', 'book', 'Wzór', 'jak to zbudować', '', 'W')) + ptTile('ptOk', 'ok', 'Sprawdź', '', 'pt-go', 'Enter');
    } else {
      const g = PTS.g, vd = ptVerdict(g.score);
      const errs = (g.errors || []).map(e => '<s>' + esc(e.wrong) + '</s> → <b>' + esc(e.right) + '</b>').join(' · ');
      body = '<div class="pt-fb"><div class="pt-fbm"><div class="pt-vline"><span class="pt-verd" style="color:' + vd[1] + '">' + vd[0] + ' · ' + g.score + '%</span><span class="pt-vsub">' + (g.score >= 80 ? 'zaliczone' : g.score >= 60 ? 'zrozumiane, ale z błędem — kropka stoi' : 'jeszcze raz w tej porcji, w innej wersji') + (PTS.ch > 0 ? ' · kropka w górę' : PTS.ch < 0 ? ' · kropka w dół' : '') + '</span></div>' +
        '<div class="pt-plsm">' + esc(v[0]) + '</div><div class="pt-en" lang="en">' + esc(g.score >= 80 && g.alt && !(PTS.wres && PTS.wres.some(z => z.kind !== 'ok')) ? PTS.ans : v[1]) + '</div>' +
        (g.score < 100 ? '<div class="pt-yb">Ty: <span lang="en">' + esc(PTS.ans || '—') + '</span>' + (errs ? ' · ' + errs : '') + (g.fix && ptNorm(g.fix) !== ptNorm(v[1]) && ptNorm(g.fix) !== ptNorm(PTS.ans) ? '<br>Najbliżej Twojej wersji: <b lang="en">' + esc(g.fix) + '</b>' : '') + '</div>' : '') +
        (g.why ? '<div class="pt-why">' + esc(g.why) + '</div>' : '') +
        ((v[2] || []).length ? '<div class="pt-alt">Też dobrze: <span lang="en">' + esc(v[2].join(' · ')) + '</span></div>' : '') + '</div>' +
        '<div class="pt-rub"><span class="pt-lbl">' + (g.local ? 'Zgodne ze wzorem' : g.noAI ? 'Ocena bez AI (porównanie ze wzorem)' : 'Ocena AI · Sonnet') + '</span>' +
        [['Sens zdania', g.sens, 40], ['Konstrukcja etapu', g.kon, 40], ['Reszta: słowa, odmiana, szyk', g.rest, 20]].map(z => '<div class="pt-rb"><span>' + z[0] + '</span><b>' + z[1] + ' / ' + z[2] + '</b><i><em style="width:' + Math.round(z[1] / z[2] * 100) + '%"></em></i></div>').join('') +
        '<div class="pt-scale">95+ ŚWIETNIE · 80–94 DOBRZE · 60–79 PRAWIE · poniżej 60 JESZCZE NIE</div>' +
        (WSX && PTS.wres ? '<div class="pt-wsr"><span class="pt-lbl">Twoje słowa w tym zdaniu</span>' + PTS.wres.map(z => '<div class="r"><b lang="en">' + esc(z.en) + '</b><span class="' + (z.kind === 'ok' ? 'ok' : z.kind === 'bad' ? 'no' : 'al') + '">' +
          (z.kind === 'ok' ? '✓ użyte dobrze' : z.kind === 'typo' ? (z.fd ? esc(z.fd.msg) : 'literówka: ' + esc(z.got || '') + ' → ' + esc(z.en)) : z.kind === 'other' ? 'użyłeś innego słowa — zdanie dobre, ale ćwiczyliśmy „' + esc(z.en) + '”' : 'brak słowa „' + esc(z.en) + '” (' + esc(z.pl) + ')') +
          ' · ' + (z.same ? 'kropka już dziś liczona' : z.d > 0 ? 'kropka w górę' : z.d < 0 ? 'kropka w dół' : z.kind === 'typo' ? 'kropka bez zmian, wróci wcześniej' : 'kropka bez zmian') + '</span>' + ptDots(z.lv, 5, z.d > 0) + '</div>').join('') + '</div>' : '') + '</div></div>';
      if (PTS.showLes) { const L0 = PTS.les, sec = (h, t) => '<div class="pt-ls"><span class="pt-lbl">' + h + '</span><p>' + esc(t || '') + '</p></div>';
        body = '<div class="pt-fb pt-les"><div class="pt-fbm"><div class="pt-vline"><span class="pt-verd" style="color:' + vd[1] + '">' + vd[0] + ' · ' + g.score + '%</span><span class="pt-vsub">mini-lekcja na Twoim zdaniu</span></div>' +
          '<div class="pt-yb">Ty: <span lang="en">' + esc(PTS.ans || '—') + '</span> · wzór: <b lang="en">' + esc(v[1]) + '</b></div>' +
          (!L0 ? '<div class="pt-hint"><span class="spinner"></span> AI przygotowuje wyjaśnienie…</div>' : L0.err ? '<div class="pt-why">Nie udało się: ' + esc(L0.err) + '</div>' : sec('Twoja wersja', L0.twoja) + sec('Reguła', L0.regula) + sec('Uwaga, pułapka', L0.pulapka)) + '</div>' +
          '<div class="pt-rub"><span class="pt-lbl">Jeszcze 3 przykłady</span>' + (L0 && L0.przyklady ? L0.przyklady.slice(0, 3).map(z => '<div class="pt-ex"><span>' + esc(z.pl) + '</span><b lang="en">' + esc(z.en) + '</b></div>').join('') : '') + '</div></div>'; }
      tiles = '<div class="pt-c pt-note" style="grid-column:span ' + (v[3] ? 4 : 5) + '"><span>' + (PTS.i + 1 < PTS.q.length ? 'Następne: ' + (PTS.q[PTS.i + 1].kind === 'mix' ? 'mieszanka — etap ' + (S.indexOf(PTS.q[PTS.i + 1].st) + 1) : PTS.q[PTS.i + 1].kind === 'new' ? 'nowy wzór' : 'powtórka') : 'To ostatnie zdanie porcji') + '</span></div>' +
        (v[3] ? ptTile('ptTwDel', 'del', 'Usuń', 'to zdanie z błędu', '', 'Del') : '') + ptTile('ptSay', 'spk', 'Posłuchaj', '', '', 'V') + ptTile('ptLes', 'book', PTS.showLes ? 'Wynik' : 'Wyjaśnij', PTS.showLes ? 'wróć do oceny' : 'mini-lekcja', '', 'E') + ptTile('ptNext', 'next', 'Dalej', '', 'pt-go', 'Enter');
    }
    ptShell(head + body + tiles);
    $('#ptBack').onclick = () => { const gd = PTS && PTS.guide; PTS = null; go(gd ? 'guide' : 'path'); };
    const inp = $('#ptIn');
    if (inp) { inp.oninput = () => { PTS.ans = inp.value; }; if (ph === 'q') setTimeout(() => { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }, 30); }
    if ($('#ptOk')) $('#ptOk').onclick = () => ptCheck();
    if ($('#ptIdk')) $('#ptIdk').onclick = () => ptCheck(true);
    if ($('#ptHintB')) $('#ptHintB').onclick = () => { if (hl >= 3) return; PTS.hint = hl + 1; if (PTS.hint === 3) { PTS.peek = true; const at = PTS.i; setTimeout(() => { if (PTS && PTS.i === at && PTS.ph !== 'a') { PTS.peek = false; renderPathEx(); } }, 3000); } renderPathEx(); };
    if ($('#ptRuleB')) $('#ptRuleB').onclick = () => { PTS.rule = !PTS.rule; renderPathEx(); };
    if ($('#ptSay')) $('#ptSay').onclick = () => Speech.speak(v[1]);
    if ($('#ptTwDel')) $('#ptTwDel').onclick = () => { ptTwinDel(x, v); toast('Usunięte — to zdanie już nie wróci.'); $('#ptTwDel').remove(); };
    if ($('#ptLes')) $('#ptLes').onclick = () => { PTS.showLes = !PTS.showLes; renderPathEx(); if (PTS.showLes && !PTS.les && !PTS.lesBusy) ptLesson(x, v); };
    if ($('#ptNext')) $('#ptNext').onclick = () => { PTS.i++; PTS.v = null; PTS.ph = 'q'; PTS.les = null; PTS.showLes = false; PTS.lesBusy = false; PTS.ans = ''; PTS.hint = 0; PTS.peek = false; PTS.rule = false; PTS.g = null; PTS.ch = 0; PTS.lvAfter = null; renderPathEx(); };
    keyHandler = e => {
      if (e.key === 'Escape') { e.preventDefault(); $('#ptBack').click(); return; }
      if (PTS.ph === 'c') return;
      if (e.key === 'Enter') { e.preventDefault(); (PTS.ph === 'a' ? $('#ptNext') : $('#ptOk')).click(); return; }
      if (e.altKey && e.code === 'KeyW' && $('#ptIdk')) { e.preventDefault(); $('#ptIdk').click(); return; }
      if ((e.ctrlKey || e.metaKey) && e.code === 'KeyH' && $('#ptHintB')) { e.preventDefault(); $('#ptHintB').click(); return; }
      if (PTS.ph === 'a' && plainKey(e, 'KeyV')) { e.preventDefault(); $('#ptSay').click(); }
      if (PTS.ph === 'a' && plainKey(e, 'KeyE')) { e.preventDefault(); $('#ptLes').click(); }
      if (PTS.ph === 'a' && e.key === 'Delete' && $('#ptTwDel')) { e.preventDefault(); $('#ptTwDel').click(); }
    };
    if (ph === 'a' && D().settings.speakAfter && !PTS.said) { PTS.said = true; const at = PTS.i, w = PTS.sndWait || 0; PTS.sndWait = 0; setTimeout(() => { if (PTS && PTS.i === at && PTS.ph === 'a') try { Speech.speak(v[1]); } catch (e) { } }, w); }
  }
  async function ptLesson(x, v) {
    if (!AI.enabled()) { PTS.les = { err: 'mini-lekcja wymaga klucza Claude (Ustawienia).' }; renderPathEx(); return; }
    const me = PTS; me.lesBusy = true;
    try { me.les = await AI.pathLesson({ lv: x.st.lv, stage: x.st.name, rule: x.st.rule, ctx: ptCtx(x, v), pl: v[0], en: v[1], alts: v[2] || [], ans: me.ans, score: me.g.score, why: me.g.why }); }
    catch (e) { me.les = { err: AI.humanError(e) }; }
    me.lesBusy = false; if (PTS === me && screen === 'pathx' && me.ph === 'a') renderPathEx();
  }
  async function ptCheck(idk) {
    const x = PTS.q[PTS.i], v = PTS.v || ptVer(x), r = ptD().p[x.id] || { lv: 0 }, ans = idk ? '' : String(PTS.ans || '').trim(), firstToday = r.day !== U.dayKey();
    if (!idk && !ans) { const i = $('#ptIn'); if (i) i.focus(); return; }
    let g;
    if (idk) g = { score: 0, sens: 0, kon: 0, rest: 0, why: 'Nic straconego — zdanie wróci jeszcze w tej porcji, w innej wersji.', local: true };
    else if (ptOkList(v).some(a => ptNorm(a) === ptNorm(ans))) g = { score: 100, sens: 40, kon: 40, rest: 20, local: true, why: '' };
    else if (AI.enabled()) {
      PTS.ph = 'c'; renderPathEx();
      try { const a = await AI.pathGrade({ lv: x.st.lv, stage: x.st.name, rule: x.st.rule, ctx: ptCtx(x, v), pl: v[0], en: v[1], alts: v[2] || [], ans });
        g = Object.assign(a, { score: a.sens + a.kon + a.rest }); if (a.kon < 30) g.score = Math.min(g.score, 79);
      } catch (e) { g = null; toast('AI nie odpowiada (' + AI.humanError(e) + ') — porównuję ze wzorem.'); }
      if (screen !== 'pathx' || !PTS) return;
    }
    if (!g) { const d = Math.min(...ptOkList(v).map(a => U.lev(ptNorm(a), ptNorm(ans)))); const s = d <= 2 ? 85 : d <= 6 ? 65 : 30; g = { score: s, sens: Math.round(s * .4), kon: Math.round(s * .4), rest: Math.round(s * .2), noAI: true, why: d <= 2 ? 'Prawie identyczne ze wzorem — drobna literówka.' : '' }; }
    { const cap = PTS.hint >= 3 ? 60 : PTS.hint ? 79 : 100; if (g.score > cap) { g.score = cap; g.why = (g.why ? g.why + ' ' : '') + 'Z podpowiedzią (poziom ' + PTS.hint + '/3) najwyżej ' + cap + '% — to była nauka, kropka czeka na samodzielne zdanie.'; } }
    PTS.g = g; PTS.ans = ans; PTS.ch = PTS.test || x.kind === 'words' ? 0 : ptApply(x, g.score); PTS.lvAfter = (ptD().p[x.id] || { lv: 0 }).lv;
    if (x.kind === 'words') { PTS.wres = ptWordCheck(x, ans, g.score); ptWordApply(PTS.wres); if (D().gramPath && !PTS.hint) { pushHist('grammar', g.score >= 80, { l: L.indexOf(x.st.lv) }); const t = Store.today(); t.sk = t.sk || {}; const gg = t.sk.grammar || (t.sk.grammar = [0, 0]); gg[1]++; if (g.score >= 80) gg[0]++; } } else PTS.wres = null; PTS.ph = 'a'; PTS.said = false; // upd517
    PTS.res.push({ id: x.id, score: g.score, kind: x.kind, pl: v[0], ch: PTS.ch });
    if (v[3] && !v[3].seen) { v[3].seen = 1; Store.save(); }
    if (!PTS.test && x.kind !== 'words' && firstToday && !idk && g.score < 80 && !PTS.hint) ptTwins(x, v, ans, g); // upd502
    /* upd497: nagrody dźwiękowe — 95–100 trzy tony, 80–94 jeden ton, poniżej cisza; seria 5×≥95 melodyjka; kropka w górę „pyk” */
    PTS.streak = g.score >= 95 ? (PTS.streak || 0) + 1 : 0;
    try {
      const big = PTS.streak && PTS.streak % 5 === 0;
      if (big) { Sound.play('kStreak'); toast('Seria ' + PTS.streak + '! ' + PTS.streak + ' zdań z rzędu na 95% i więcej.'); }
      else if (g.score >= 95) Sound.play('kTop'); else if (g.score >= 80) Sound.play('kOk');
      if (PTS.ch > 0) setTimeout(() => { try { Sound.play('kDot'); } catch (e) { } }, big ? 420 : g.score >= 95 ? 260 : 220);
      /* upd499: lektor dopiero po dźwięku — nie nachodzą na siebie */
      PTS.sndWait = !Sound.on() ? 0 : (big ? 900 : g.score >= 80 ? 600 : 0) + (PTS.ch > 0 ? 150 : 0);
    } catch (e) { }
    if (!PTS.test && x.kind !== 'words' && g.score < 60 && !PTS.q.slice(PTS.i + 1).some(q => q.id === x.id)) PTS.q.splice(Math.min(PTS.q.length, PTS.i + 3), 0, Object.assign({}, x, { kind: 'again' }));
    renderPathEx();
  }
  function ptTestSummary() {
    screen = 'pathx';
    const S = ptStages(), EX = PTS.exam, st = EX ? { name: 'Egzamin ' + EX, lv: EX } : S.find(z => z.id === PTS.test), R = PTS.res, pass = EX ? ptExamFinish(EX, R) : ptTestFinish(st, R), L = ptLvName(), TH = EX ? 80 : PT_TEST_MIN, min = Math.max(1, Math.round((Date.now() - PTS.t0) / 60000));
    try { Sound.play(pass ? 'kStreak' : 'kOk'); } catch (e) { }
    const bad = R.filter(z => z.score < TH).map(z => '<div class="pt-li"><span>' + esc(z.pl) + '</span><b>' + z.score + '%</b></div>').join('') || '<div class="pt-li"><span>Wszystkie na ' + TH + '% i więcej</span><b>✓</b></div>';
    ptShell('<div class="pt-c"><button class="pt-ic" id="ptBack" title="Wróć do ścieżki (Esc)">' + ptIc(PTI.back) + '</button></div><div class="pt-c pt-ttl"><h1>Spraw-<br>dzian</h1></div>' +
      '<div class="pt-c pt-kv" style="grid-column:span 2"><span class="pt-lbl">' + (EX ? 'Poziom ' + EX : 'Etap ' + (S.indexOf(st) + 1) + ' · ' + st.lv) + '</span><b>' + esc(st.name) + '</b><small>' + R.length + ' zdań · ' + min + ' min</small></div>' +
      '<div class="pt-c pt-kv pt-sep" style="grid-column:span 2"><span class="pt-lbl">Wynik</span><b style="color:' + (pass ? '#4A8CCB' : '#B5523B') + '">' + (pass ? 'ZALICZONY' : 'NIE TYM RAZEM') + '</b><small>' + R.filter(z => z.score >= TH).length + ' z ' + R.length + ' zdań na ' + TH + '%+' + (EX ? ' · potrzeba ' + PT_EX_OK : '') + '</small></div>' +
      '<div class="pt-c pt-kv pt-sep" style="grid-column:span 2"><span class="pt-lbl">Poziom gramatyki</span><b>' + L.lv + ' · etap ' + L.k + '</b><small>z ' + L.of + '</small></div>' +
      '<div class="pt-sum"><div><span class="pt-lbl">Najsłabsze zdanie</span><div class="pt-big">' + (R.length ? Math.min(...R.map(z => z.score)) : 0) + '%</div><div class="pt-li"><span>średnio</span><b>' + (R.length ? Math.round(R.reduce((a, z) => a + z.score, 0) / R.length) : 0) + '%</b></div><div class="pt-li"><span>próg</span><b>' + (EX ? PT_EX_OK + ' z 20 na 80%' : 'każde 95%') + '</b></div></div>' +
      '<div><span class="pt-lbl">Poniżej ' + TH + '%</span>' + bad + '</div>' +
      '<div><span class="pt-lbl">Co dalej</span>' + (EX ? '<div class="pt-li"><span>' + (pass ? 'Poziom gramatyki' : 'Kolejna próba') + '</span><b>' + (pass ? esc(L.lv) + ' ✓' : 'jutro') + '</b></div><div class="pt-li"><span>' + (pass ? 'Następny etap' : 'Do tego czasu') + '</span><b>' + (pass ? esc(L.st.name) : 'powtórki i mieszanka') + '</b></div>' : '<div class="pt-li"><span>' + (pass ? 'Wzory etapu' : 'Kolejna próba') + '</span><b>' + (pass ? '3 kropki ✓' : 'jutro') + '</b></div><div class="pt-li"><span>' + (pass ? 'Następny etap' : 'Do tego czasu') + '</span><b>' + (pass ? esc((S[S.indexOf(st) + 1] || {}).name || '—') : 'ćwicz te wzory') + '</b></div>') + '</div></div>' +
      '<div class="pt-c pt-note" style="grid-column:span 6"><span>' + (EX ? (pass ? 'Egzamin zdany — poziom ' + EX + ' zamknięty. Jego wzory dalej wracają w powtórkach i mieszance.' : 'Do zdania potrzeba ' + PT_EX_OK + ' z 20 zdań na 80%. Kolejna próba jutro; w międzyczasie ćwicz zwykłe porcje.') : pass ? 'Etap zaliczony na nowych zdaniach. Jego wzory dalej wracają w mieszance z poprzednich etapów — jeśli coś się zatrze, kropki spadną.' : 'Liczy się każde zdanie: jedno poniżej 95% wystarczy, żeby spróbować jutro. Kropki wzorów się nie zmieniły.') + '</span></div>' +
      ptTile('ptHome', 'route', 'Etapy', 'lista A1–B2', '', 'Esc') + ptTile('ptMore', 'play', 'Ćwicz dalej', pass && !EX ? 'nowy etap' : 'porcja na dziś', 'pt-go', 'Enter'));
    const back = () => { PTS = null; go('path'); };
    const more = () => { let q = ptBuild(), extra = false; if (!q.length) { q = ptBuildExtra(); extra = true; } if (!q.length) return back(); PTS = { q, i: 0, res: [], t0: Date.now(), extra }; renderPathEx(); };
    $('#ptBack').onclick = back; $('#ptHome').onclick = back; $('#ptMore').onclick = more;
    keyHandler = e => { if (e.key === 'Escape') { e.preventDefault(); back(); } else if (e.key === 'Enter') { e.preventDefault(); more(); } };
  }
  function ptSummary() {
    if (PTS && PTS.test) return ptTestSummary();
    if (PTS && PTS.guide) { const R = PTS.res, firsts = R.filter((z, i) => R.findIndex(y => y.id === z.id) === i); PTS = null; return guideStepDone({ total: firsts.length, correct: firsts.filter(z => z.score >= 80).length, xp: 0 }); }
    screen = 'pathx';
    const R = PTS.res, ok = R.filter(z => z.score >= 80).length, S = ptStages(), ci = ptCurIdx(), cur = S[ci], inf = ptStageInfo(cur), L = ptLvName(), min = Math.max(1, Math.round((Date.now() - PTS.t0) / 60000));
    const back = R.filter(z => z.score < 80).map(z => '<div class="pt-li"><span>' + esc(z.pl) + '</span><b>' + z.score + '%</b></div>').slice(0, 6).join('') || '<div class="pt-li"><span>Wszystko zaliczone</span><b>✓</b></div>';
    ptShell('<div class="pt-c"><button class="pt-ic" id="ptBack" title="Wróć do ścieżki (Esc)">' + ptIc(PTI.back) + '</button></div><div class="pt-c pt-ttl"><h1>Ścieżka<br>zdań</h1></div>' +
      '<div class="pt-c pt-kv" style="grid-column:span 2"><span class="pt-lbl">Porcja · ' + new Date().toLocaleDateString('pl-PL') + '</span><b>' + R.length + ' zdań</b><small>' + fmtHM(min) + ' · ' + ok + ' zaliczonych</small></div>' +
      '<div class="pt-c pt-kv pt-sep" style="grid-column:span 2"><span class="pt-lbl">Etap ' + (ci + 1) + ' · ' + esc(cur.name) + '</span>' + (inf.ready ? ptDots(inf.three, inf.n, false) + '<small>' + inf.three + ' z ' + inf.n + ' wzorów z 3 kropkami · potrzeba ' + inf.need + '</small>' : '<small>zdania wkrótce</small>') + '</div>' +
      '<div class="pt-c pt-kv pt-sep" style="grid-column:span 2"><span class="pt-lbl">Poziom gramatyki</span><b>' + L.lv + ' · etap ' + L.k + '</b><small>z ' + L.of + '</small></div>' +
      '<div class="pt-sum"><div><span class="pt-lbl">Wynik</span><div class="pt-big">' + ok + ' / ' + R.length + '</div>' +
      (PTS.extra ? '<div class="pt-li"><span>kropki</span><b>tylko w powtórkach na czas</b></div>' : '<div class="pt-li"><span>kropki w górę</span><b>' + R.filter(z => z.ch > 0).length + '</b></div>') + '<div class="pt-li"><span>nowe wzory</span><b>' + R.filter(z => z.kind === 'new').length + '</b></div><div class="pt-li"><span>mieszanka</span><b>' + R.filter(z => z.kind === 'mix' && z.score >= 80).length + ' z ' + R.filter(z => z.kind === 'mix').length + '</b></div></div>' +
      '<div><span class="pt-lbl">Do poprawy</span>' + back + '</div>' +
      '<div><span class="pt-lbl">Co dalej</span><div class="pt-li"><span>Na dziś jeszcze</span><b>' + ptTodayCount() + ' zdań</b></div><div class="pt-li"><span>Następny etap</span><b>' + (inf.passed ? 'odblokowany ✓' : 'jeszcze ' + Math.max(0, inf.need - inf.three) + ' wzorów') + '</b></div><div class="pt-li"><span>Średni wynik</span><b>' + (R.length ? Math.round(R.reduce((a, z) => a + z.score, 0) / R.length) : 0) + '%</b></div></div></div>' +
      '<div class="pt-c pt-note" style="grid-column:span 5"><span>' + (ptTodayCount() ? '' : 'Plan na dziś zrobiony. „Dalej” daje dodatkową porcję: kolejne nowe wzory i utrwalanie poznanych. Kropki rosną tylko w powtórkach na czas — dodatkowe ćwiczenie ich nie „nabija”, ale utrwala.') + '</span></div>' +
      ptTile('ptHome', 'route', 'Etapy', 'lista A1–B2', '', 'Esc') + ptTile('ptAgain', 'rep', 'Powtórz', 'te same wzory, inne wersje', '', 'R') + ptTile('ptMore', 'play', 'Dalej', ptTodayCount() ? ptTodayCount() + ' zdań z planu' : 'dodatkowa porcja', 'pt-go', 'Enter'));
    const ids = R.map(z => z.id).filter((v, i, a) => a.indexOf(v) === i);
    const start = (q, extra) => { if (!q.length) { PTS = null; go('path'); return; } PTS = { q, i: 0, res: [], t0: Date.now(), extra }; renderPathEx(); };
    const more = () => { const q = ptBuild(); q.length ? start(q, false) : start(ptBuildExtra(), true); };
    $('#ptAgain').onclick = () => start(ptBuildExtra(ids), true);
    $('#ptBack').onclick = $('#ptHome').onclick = () => { PTS = null; go('path'); };
    $('#ptMore').onclick = more;
    keyHandler = e => { if (e.key === 'Escape') { e.preventDefault(); PTS = null; go('path'); } else if (e.key === 'Enter') { e.preventDefault(); more(); } else if (plainKey(e, 'KeyR')) { e.preventDefault(); $('#ptAgain').click(); } };
  }
  /* ================= FLIGHT — gra samolotem (upd471) =================
     Silnik w js/flight.js (budowany z makiety). Pary słów ze słówek w nauce; „bliźniak” każdej pary to podobnie pisane słowo (przynęta).
     Statystyki osobno: D().flightH (ostatnie 100 lotów: s = czas lotu, p = pary), D().flightAll. Pomyłki z quizu na lotnisku → Moje błędy. */
  let FL = null;
  function flLev(a, b) { if (Math.abs(a.length - b.length) > 2) return 9; const v = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = v[0]; v[0] = i; for (let j = 1; j <= b.length; j++) { const t = v[j]; v[j] = Math.min(v[j] + 1, v[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return v[b.length]; }
  function flightPairs() {
    /* upd475: para = słowo z nauki + „bliźniak” o podobnej pisowni. Bliźniaka szukamy najpierw wśród słów w nauce, potem wśród nieznanych
       (jeszcze nieruszanych) z Twojego poziomu i wyższych; słów znanych i łatwiejszych nie bierzemy. Znacznik e[3]: 1 = słowo z nauki (wchodzi do quizu i do błędów), 0 = przynęta. */
    const c = D().cards, out = [], used = {};
    const ent = w => { const en = w && w.answers && w.answers[0], pl = w && w.pl && String(w.pl).split(' / ')[0].trim(); return en && pl && en.length <= 16 && pl.length <= 22 && !/[()]/.test(en + pl) ? [en, pl, w.id] : null; };
    const isLearn = id => c[id] && c[id].state && c[id].state !== 'new' && c[id].state !== 'known' && wordLv(id) < 5;
    const learn = Object.keys(c).filter(id => id.indexOf(':') < 0 && WORDS.byId[id] && isLearn(id)).sort((a, b) => (c[a].due || 0) - (c[b].due || 0));
    const lv = levels().vocab, tiers = [learn.map(id => WORDS.byId[id]), WORDS.list.filter(w => !c[w.id] && w.lvl >= lv)] // upd476: bliźniak z nauki albo nieznany z Twojego poziomu i wyżej — nigdy znane/łatwiejsze
      .map(ws => ws.map(w => ({ w, e: ent(w) })).filter(x => x.e));
    const free = e => !used[e[0].toLowerCase()] && !used['pl:' + e[1].toLowerCase()];
    const base = U.shuffle(learn.slice(0, 60)).concat(learn.slice(60)).map(id => WORDS.byId[id]);
    for (const w of base) {
      if (out.length >= 40) break;
      const a = ent(w); if (!a || !free(a)) continue;
      const A = a[0].toLowerCase(), lim = Math.max(1, Math.floor(A.length / 3)); let pick = null;
      for (const T of tiers) {
        let bd = 9;
        for (const x of T) { const B = x.e[0].toLowerCase(); if (B === A || B.length < 3 || !free(x.e) || x.e[1].toLowerCase() === a[1].toLowerCase()) continue;
          const d = flLev(A, B) + (A[0] !== B[0] ? 1 : 0); if (d < bd && d <= lim) { bd = d; pick = x; if (d <= 1) break; } }
        if (pick) break;
      }
      if (!pick) continue;
      const tw = pick.e.slice(); tw[3] = isLearn(pick.w.id) ? 1 : 0; a[3] = 1;
      [a, tw].forEach(e => { used[e[0].toLowerCase()] = used['pl:' + e[1].toLowerCase()] = 1; out.push(e); });
    }
    return out;
  }
  function renderFlight() {
    screen = 'flight';
    if (!window.Flight) { app.innerHTML = '<div class="wrap narrow">' + backHeader('Flight', 'Nie udało się wczytać gry.') + '</div>'; $('#back') && ($('#back').onclick = () => go('play')); return; }
    const H = D().flightH = D().flightH || [];
    const best = Math.max((D().flightAll || {}).best || 0, H.reduce((a, g) => Math.max(a, g.s || 0), 0)); // rekord trzymany też poza ostatnimi 100
    app.innerHTML = '';
    FL = Flight.mount(app, {
      pairs: flightPairs(), best, hist: H, ver: APP_VER,
      onBack: () => go('play'),
      onEnd: r => {
        H.push({ s: r.s, p: r.p, at: Date.now() }); if (H.length > 100) H.splice(0, H.length - 100);
        const A = D().flightAll = D().flightAll || { n: 0, s: 0, p: 0 }; A.n++; A.s += r.s; A.p += r.p; A.best = Math.max(A.best || 0, r.s); A.bestP = Math.max(A.bestP || 0, r.p);
        const t = Store.today(); t.ty = t.ty || {}; t.ty.flight = (t.ty.flight || 0) + 1; Store.save();
      },
      onResetHist: () => { D().flightAll = { n: 0, s: 0, p: 0, best: 0, bestP: 0 }; Store.save(); }, // upd477: reset wykresu i rekordu (tablica flightH czyszczona w grze)
      onMiss: e => {
        if (!e || !e[2] || !WORDS.byId[e[2]] || e[3] === 0) return; // przynęty spoza nauki nie są błędami
        const list = D().mistakes = D().mistakes || [];
        list.push({ at: Date.now(), id: e[2], cat: 'Słowa, których nie pamiętasz', d: e[0] + ' (' + e[1] + ')' });
        if (list.length > 600) list.splice(0, list.length - 600); Store.save();
      }
    });
    window._FL = FL; // do testów
    document.documentElement.dataset.ui = 'new';
  }
  /* ================= PARY — gra pamięciowa (upd470) =================
     12 par: 10 ze słów w nauce (najpierw te, które najdłużej czekają / najsłabsze) + 2 nowe (po grze wchodzą do nauki).
     Statystyki osobno: ruchy i czas każdej gry (D().pairsH, ostatnie 100) + suma (D().pairsAll). Do czasu nauki najwyżej 10 min dziennie. */
  let PRG = null; const pmss = x => { x = Math.max(0, Math.round(x)); return Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0'); };
  function pairsWords() {
    const c = D().cards, pick = [], seenEn = {}, seenPl = {};
    const add = (id, nw) => { const w = WORDS.byId[id]; if (!w || !w.answers || !w.pl) return false; const en = w.answers[0], pl = String(w.pl).split(' / ')[0].trim();
      if (en.length > 22 || pl.length > 26 || seenEn[en.toLowerCase()] || seenPl[pl.toLowerCase()]) return false; seenEn[en.toLowerCase()] = seenPl[pl.toLowerCase()] = 1; pick.push({ id, en, pl, nw }); return true; };
    const learn = Object.keys(c).filter(id => id.indexOf(':') < 0 && WORDS.byId[id] && c[id].state && c[id].state !== 'new' && c[id].state !== 'known' && wordLv(id) < 5).sort((a, b) => (c[a].due || 0) - (c[b].due || 0)); // upd479: tylko słowa w nauce — bez „umiem” i opanowanych (5/5)
    const top = U.shuffle(learn.slice(0, 30)); for (const id of top) { if (pick.length >= 10) break; add(id, false); }
    for (const id of learn.slice(30)) { if (pick.length >= 10) break; add(id, false); }
    let nNew = 0; for (const id of newPool()) { if (pick.length >= 12 || (nNew >= 2 && pick.length >= 10)) break; if (add(id, true)) nNew++; }
    return pick.slice(0, 12);
  }
  function renderPairs() {
    screen = 'pairs';
    const words = pairsWords();
    PRG = { words, cards: U.shuffle(words.flatMap((w, i) => [{ p: i, en: w.en, nw: w.nw }, { p: i, pl: w.pl, nw: w.nw }])), open: [], moves: 0, found: 0, t0: 0, lock: false, end: false, peek: 0 };
    const H = D().pairsH || [], best = H.reduce((a, g) => !a || g.m < a.m || (g.m === a.m && g.s < a.s) ? g : a, null);
    const all = D().pairsAll, avg = all && all.n ? { m: Math.round(all.m / all.n), s: Math.round(all.s / all.n) } : null;
    const ic = d => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
    app.innerHTML = '<div class="pr-wrap"><div class="pr-b" id="prB">' +
      '<div class="pr-c"><button class="pr-ic" id="prBack" title="Wróć (Esc)">' + ic('<path d="M15 5l-7 7 7 7"/>') + '</button></div>' +
      '<div class="pr-c pr-ttl"><h1>Pary</h1></div>' +
      '<div class="pr-c pr-kv"><div class="pr-lbl">Ruchy</div><div class="pr-val" id="prMv">0</div></div>' +
      '<div class="pr-c pr-kv"><div class="pr-lbl">Czas</div><div class="pr-val" id="prTm">0:00</div></div>' +
      '<div class="pr-c pr-kv pr-sep" style="grid-column:span 2"><div class="pr-lbl" id="prPl">Pary · 0 z ' + words.length + '</div><div class="pr-dots" id="prDots"></div></div>' +
      '<div class="pr-c pr-kv pr-sep"><div class="pr-lbl">Rekord</div><div class="pr-val sm" id="prRec">' + (best ? best.m + ' · ' + pmss(best.s) : '—') + '</div></div>' +
      '<div class="pr-c pr-kv pr-sep"><div class="pr-lbl">Średnio</div><div class="pr-val sm" id="prAvg">' + (avg ? avg.m + ' · ' + pmss(avg.s) : '—') + '</div></div>' +
      '<div class="pr-board"><div class="pr-white" id="prGrid">' + PRG.cards.map((c, i) => '<button type="button" class="pr-card" data-pi="' + i + '"><div class="in"><div class="f bk"><span>?</span></div><div class="f fr">' +
        (c.en ? '<small>English</small><div class="en">' + esc(c.en) + '</div>' : '<small>Polski</small><div class="pl">' + esc(c.pl) + '</div>') + (c.nw ? '<em>nowe</em>' : '') + '</div></div></button>').join('') + '</div>' +
        '<div class="pr-win" id="prWin"></div></div>' +
      '<div class="pr-chart" id="prChart">' + pairsChartHtml(true) + '</div>' +
      '<button type="button" class="pr-c pr-tile pr-sep" id="prPeek" title="Podejrzyj wszystkie kafelki na 1 s (+3 ruchy) · P"><span class="pr-ic">' + ic('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>') + '</span><b>Podejrzyj<small>1 s · +3 ruchy</small></b></button>' +
      '<button type="button" class="pr-c pr-tile pr-sep" id="prVoice" title="Lektor czyta angielskie słowo przy odkryciu · V"><span class="pr-ic">' + ic('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 010 6"/>') + '</span><b id="prVb">' + (D().settings.pairsMute ? 'Lektor wył.' : 'Lektor') + '</b></button>' +
      '<button type="button" class="pr-c pr-tile pr-go" id="prNew" title="Nowa gra · Enter"><span class="pr-ic">' + ic('<path d="M20 12a8 8 0 11-2.3-5.6M20 4v5h-5"/>') + '</span><b>Nowa gra</b></button>' +
      '</div><div class="pr-ver">v. ' + APP_VER + '</div></div>';
    document.documentElement.dataset.ui = 'new';
    const zoom = () => { const b = $('#prB'); if (!b) { removeEventListener('resize', zoom); return; } const z = Math.min(1, (innerWidth - 80) / 1360, (innerHeight - 70) / 760); b.style.zoom = z; const v = document.querySelector('.pr-ver'); if (v) v.style.zoom = z; };
    zoom(); addEventListener('resize', zoom);
    pairsHud();
    $$('.pr-card').forEach(b => b.onclick = () => pairsFlip(+b.dataset.pi, b));
    $('#prBack').onclick = () => go('play');
    $('#prNew').onclick = () => renderPairs();
    $('#prPeek').onclick = pairsPeek;
    $('#prChart').onclick = e => { // upd481: reset wyników Par z potwierdzeniem
      const ch = $('#prChart');
      if (e.target.closest('[data-prrs]')) { const lg = ch.querySelector('.pr-leg'); if (lg) lg.innerHTML = '<span class="t" style="margin-left:0;font-weight:600;color:#164A39">Wyzerować wykres, rekord i średnią Par?</span><button type="button" class="pr-rb on" data-prok="1">Tak</button><button type="button" class="pr-rb" data-prno="1">Nie</button>'; return; }
      if (e.target.closest('[data-prno]')) { ch.innerHTML = pairsChartHtml(true); return; }
      if (e.target.closest('[data-prok]')) { D().pairsH = []; D().pairsAll = { n: 0, m: 0, s: 0 }; Store.save(); ch.innerHTML = pairsChartHtml(true); const rc = $('#prRec'), av = $('#prAvg'); if (rc) rc.textContent = '—'; if (av) av.textContent = '—'; }
    };
    $('#prVoice').onclick = () => { const st = D().settings; st.pairsMute = !st.pairsMute; Store.save(); $('#prVb').textContent = st.pairsMute ? 'Lektor wył.' : 'Lektor'; };
    keyHandler = e => {
      if (e.key === 'Escape') { e.preventDefault(); go('play'); return; }
      if (e.key === 'Enter' && PRG && PRG.end) { e.preventDefault(); renderPairs(); return; }
      if (plainKey(e, 'KeyP')) { e.preventDefault(); pairsPeek(); return; }
      if (plainKey(e, 'KeyV')) { e.preventDefault(); $('#prVoice').click(); }
    };
    if (words.length < 6) $('#prWin').innerHTML = '<div class="pr-msg">Za mało słów do gry — poucz się chwilę, a Pary będą gotowe.</div>', $('#prWin').classList.add('on');
  }
  function pairsHud() {
    if (!PRG) return; const n = PRG.words.length;
    $('#prMv').textContent = PRG.moves; $('#prPl').textContent = 'Pary · ' + PRG.found + ' z ' + n;
    $('#prDots').innerHTML = Array.from({ length: n }, (_, i) => '<i class="' + (i < PRG.found ? 'd' : '') + '"></i>').join('');
  }
  function pairsTick() { if (!PRG || PRG.end || screen !== 'pairs') return; const el = $('#prTm'); if (el) el.textContent = pmss(Math.round((Date.now() - PRG.t0) / 1000)); }
  function pairsFlip(i, b) {
    if (!PRG || PRG.lock || PRG.end || b.classList.contains('up')) return;
    if (!PRG.t0) { PRG.t0 = Date.now(); PRG.iv = setInterval(pairsTick, 500); }
    b.classList.add('up'); PRG.open.push({ i, b });
    const c = PRG.cards[i]; if (c.en && !D().settings.pairsMute) { try { Speech.speak(c.en); } catch (e) { } }
    if (PRG.open.length < 2) return;
    PRG.moves++; pairsHud(); PRG.lock = true;
    const [a, d] = PRG.open; PRG.open = [];
    if (PRG.cards[a.i].p === PRG.cards[d.i].p) {
      a.b.classList.add('ok'); d.b.classList.add('ok'); try { Sound.play('ok'); } catch (e) { }
      setTimeout(() => { a.b.classList.add('done'); d.b.classList.add('done'); PRG.found++; pairsHud(); PRG.lock = false; if (PRG.found === PRG.words.length) pairsWin(); }, 450);
    } else {
      a.b.classList.add('no'); d.b.classList.add('no');
      setTimeout(() => { [a, d].forEach(x => x.b.classList.remove('up', 'no')); PRG.lock = false; }, 1100);
    }
  }
  function pairsPeek() {
    if (!PRG || PRG.lock || PRG.end) return;
    if (!PRG.t0) { PRG.t0 = Date.now(); PRG.iv = setInterval(pairsTick, 500); }
    PRG.lock = true; PRG.moves += 3; PRG.peek++; pairsHud();
    const hid = [...document.querySelectorAll('.pr-card:not(.up):not(.done)')]; hid.forEach(b => b.classList.add('up'));
    setTimeout(() => { hid.forEach(b => b.classList.remove('up')); if (PRG) PRG.lock = false; }, 1000);
  }
  function pairsWin() {
    clearInterval(PRG.iv); PRG.end = true;
    const sec = Math.round((Date.now() - PRG.t0) / 1000), m = PRG.moves, n = PRG.words.length;
    const H = D().pairsH = D().pairsH || [], prevBest = H.reduce((a, g) => !a || g.m < a.m ? g : a, null);
    /* upd480: ocena względem Twoich wcześniejszych gier: rekord → ŚWIETNIE, lepiej niż średnia → DOBRZE, między średnią a najgorszym → PRAWIE, najgorszy wynik → JESZCZE NIE */
    const nPrev = H.length, PA0 = D().pairsAll, prevAvg = PA0 && PA0.n ? PA0.m / PA0.n : null, prevWorst = H.reduce((a, g) => Math.max(a, g.m), 0);
    H.push({ m, s: sec, at: Date.now(), n }); if (H.length > 100) H.splice(0, H.length - 100);
    const A = D().pairsAll = D().pairsAll || { n: 0, m: 0, s: 0 }; A.n++; A.m += m; A.s += sec;
    const nw = PRG.words.filter(w => w.nw).map(w => w.id);
    if (nw.length) { const pq = D().prioNew = (D().prioNew || []).filter(id => !D().cards[id]); nw.forEach(id => { if (pq.indexOf(id) < 0) pq.push(id); }); }
    const t = Store.today(); t.ty = t.ty || {}; t.ty.pairs = (t.ty.pairs || 0) + 1;
    Store.save();
    const rec = !!prevBest && m < prevBest.m;
    const v = !nPrev || prevAvg == null ? ['PIERWSZA GRA', '#164A39'] : m <= prevBest.m ? ['ŚWIETNIE!', '#4A8CCB'] : m <= prevAvg ? ['DOBRZE', '#5E9670'] : m < prevWorst ? ['PRAWIE', '#C98A12'] : ['JESZCZE NIE', '#B5523B'];
    try { Sound.play(rec ? 'goal' : 'level'); } catch (e) { }
    setTimeout(() => {
      const w = $('#prWin'); if (!w) return;
      w.innerHTML = '<div class="pr-vd" style="color:' + v[1] + '">' + v[0] + '</div><p>' + n + ' par · <b>' + m + '</b> ruchów · ' + pmss(sec) + (rec ? ' · <b>nowy rekord!</b>' : '') + '</p>' +
        '<p class="pr-sub">' + (nPrev ? 'Twoje wcześniejsze gry: najlepsza ' + prevBest.m + ' · średnio ' + Math.round(prevAvg) + ' · najgorsza ' + prevWorst + ' ruchów' : 'Następne gry porównam z tym wynikiem') + (nw.length ? ' · nowe słowa (' + nw.map(id => esc(WORDS.byId[id].answers[0])).join(', ') + ') dodane do nauki' : '') + '</p>' +
        '<div class="pr-list">' + PRG.words.map(x => '<span><b>' + esc(x.en) + '</b> — ' + esc(x.pl) + '</span>').join('') + '</div><p class="pr-sub">' + K('Enter') + ' nowa gra · ' + K('Esc') + ' wróć</p>';
      w.classList.add('on'); const ch = $('#prChart'); if (ch) ch.innerHTML = pairsChartHtml(true);
      const bb = H.reduce((a, g) => !a || g.m < a.m || (g.m === a.m && g.s < a.s) ? g : a, null), rc = $('#prRec'), av = $('#prAvg');
      if (rc && bb) rc.textContent = bb.m + ' · ' + pmss(bb.s); if (av) av.textContent = Math.round(A.m / A.n) + ' · ' + pmss(Math.round(A.s / A.n));
    }, 800);
  }
  function pairsChartHtml(rs) {
    const H = (D().pairsH || []).slice(-100), MAX = 100, W = 820, Hh = 84, X0 = 32, bw = (W - X0 - 30) / MAX;
    if (!H.length) return '<div class="pr-leg"><span class="t">Tu zbuduje się wykres Twoich gier — ruchy i czas, ostatnie 100.</span></div>';
    const mMax = Math.max(60, ...H.map(g => g.m)), sMax = Math.max(360, ...H.map(g => g.s)), y = v => Hh - v / mMax * Hh, ys = v => Hh - v / sMax * Hh;
    const A = D().pairsAll || { n: H.length, m: H.reduce((a, g) => a + g.m, 0), s: H.reduce((a, g) => a + g.s, 0) }, aM = A.m / A.n, aS = A.s / A.n;
    let g = '';
    for (let i = 0; i < MAX; i++) { const x = X0 + i * bw; g += i < H.length ? '<rect x="' + (x + bw * .18).toFixed(1) + '" y="' + y(H[i].m).toFixed(1) + '" width="' + (bw * .64).toFixed(1) + '" height="' + (Hh - y(H[i].m)).toFixed(1) + '" rx="1.5" fill="#164A39"><title>' + new Date(H[i].at).toLocaleDateString('pl-PL') + ': ' + H[i].m + ' ruchów · ' + pmss(H[i].s) + '</title></rect>' : '<rect x="' + (x + bw * .3).toFixed(1) + '" y="' + (Hh - 3) + '" width="' + (bw * .4).toFixed(1) + '" height="3" rx="1" fill="#E2DDCD"/>'; }
    g += '<polyline fill="none" stroke="#E8A33D" stroke-width="2" points="' + H.map((d, i) => (X0 + i * bw + bw / 2).toFixed(1) + ',' + ys(d.s).toFixed(1)).join(' ') + '"/>';
    H.forEach((d, i) => g += '<circle cx="' + (X0 + i * bw + bw / 2).toFixed(1) + '" cy="' + ys(d.s).toFixed(1) + '" r="2.6" fill="#E8A33D"/>');
    g += '<line x1="' + X0 + '" x2="' + (X0 + MAX * bw) + '" y1="' + y(aM).toFixed(1) + '" y2="' + y(aM).toFixed(1) + '" stroke="#164A39" stroke-width="1.3" stroke-dasharray="5 4" opacity=".55"/>';
    const bM = H.reduce((a, d) => Math.min(a, d.m), 1e9);
    g += '<line x1="' + X0 + '" x2="' + (X0 + MAX * bw) + '" y1="' + y(bM).toFixed(1) + '" y2="' + y(bM).toFixed(1) + '" stroke="#4A8CCB" stroke-width="1.3" opacity=".8"/>';
    g += '<text x="0" y="' + (y(aM) + 4).toFixed(1) + '" font-size="11" font-weight="600" fill="#164A39">' + Math.round(aM) + '</text>' + (Math.abs(y(bM) - y(aM)) > 11 ? '<text x="0" y="' + (y(bM) + 4).toFixed(1) + '" font-size="10" fill="#4A8CCB">' + bM + '</text>' : '') + '<text x="' + (X0 + MAX * bw + 6) + '" y="' + Hh + '" font-size="10" fill="#8a9a8f">100</text>';
    return '<div class="pr-leg"><span><i style="background:#164A39"></i>ruchy</span><span><i style="background:#E8A33D;height:3px"></i>czas</span><span><i class="dash"></i>średnia ruchów</span><span><i style="background:#4A8CCB;height:2px"></i>najlepsza</span><span class="t">' + H.length + ' z 100 gier · razem ' + A.n + ' · śr. ' + Math.round(aM) + ' ruchów · ' + pmss(Math.round(aS)) + '</span>' + (rs ? '<button type="button" class="pr-rs" data-prrs="1" title="Wyzeruj wykres, rekord i średnią"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#164A39" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v5h5"/></svg></button>' : '') + '</div>' +
      '<svg width="' + (W + 20) + '" height="' + (Hh + 14) + '" viewBox="0 -12 ' + (W + 20) + ' ' + (Hh + 14) + '" font-family="Montserrat, HnMon, sans-serif">' + g + '</svg>';
  }
  /* ================= WYMOWA: pary dźwięków (upd214) =================
     Krok 1 — ucho: lektor mówi jedno słowo z pary, wybierasz które. Krok 2 — usta: mówisz słowo, rozpoznawanie sprawdza, czy usłyszało je, a nie parę.
     Pary: zestawy dźwięków trudnych dla Polaków + Twoje pary zebrane z „Powiedz to” (gdy rozpoznawanie usłyszy podobne słowo zamiast szukanego). */
  const PRON_SETS = [
    { id: 'ae', name: '/æ/ – /ʌ/', ex: 'cat – cut', sa: '/æ/', sb: '/ʌ/', ta: 'szerokie /æ/ jak w cat: opuść szczękę i rozciągnij usta na boki, prawie „e”', tb: 'krótkie, luźne /ʌ/ jak w cut — zwykłe polskie „a”',
      pairs: [['cat', 'cut', 'kot', 'ciąć'], ['bad', 'bud', 'zły', 'pąk'], ['cap', 'cup', 'czapka', 'filiżanka'], ['ran', 'run', 'biegł', 'biegać'], ['hat', 'hut', 'kapelusz', 'chata'], ['match', 'much', 'mecz', 'dużo'], ['bag', 'bug', 'torba', 'robak'], ['tram', 'Trump', 'tramwaj', 'nazwisko']] },
    { id: 'aee', name: '/æ/ – /e/', ex: 'bad – bed', sa: '/æ/', sb: '/e/', ta: 'szerokie /æ/: szczęka nisko, usta rozciągnięte — dłuższe i bardziej otwarte niż „e”', tb: 'zwykłe, krótkie polskie „e”',
      pairs: [['bad', 'bed', 'zły', 'łóżko'], ['man', 'men', 'mężczyzna', 'mężczyźni'], ['sad', 'said', 'smutny', 'powiedział'], ['pan', 'pen', 'patelnia', 'długopis'], ['bat', 'bet', 'nietoperz', 'zakład'], ['land', 'lend', 'ląd', 'pożyczać']] },
    { id: 'ii', name: '/iː/ – /ɪ/', ex: 'sheep – ship', sa: '/iː/', sb: '/ɪ/', ta: 'długie, napięte /iː/ — uśmiechnij się i przeciągnij „ii”', tb: 'krótkie, luźne /ɪ/ — bliżej polskiego „y”',
      pairs: [['sheep', 'ship', 'owca', 'statek'], ['leave', 'live', 'wyjeżdżać', 'mieszkać'], ['feel', 'fill', 'czuć', 'wypełnić'], ['eat', 'it', 'jeść', 'to'], ['seat', 'sit', 'miejsce', 'siedzieć'], ['heat', 'hit', 'upał', 'uderzyć'], ['sleep', 'slip', 'spać', 'poślizgnąć się']] },
    { id: 'th', name: 'th', ex: 'think – sink', sa: '/θ/', sb: 's / f / t', ta: '/θ/ — czubek języka lekko między zębami i dmuchnij', tb: 'bez języka między zębami',
      pairs: [['think', 'sink', 'myśleć', 'tonąć'], ['three', 'free', 'trzy', 'wolny'], ['thank', 'tank', 'dziękować', 'czołg'], ['mouth', 'mouse', 'usta', 'mysz'], ['thick', 'sick', 'gruby', 'chory'], ['path', 'pass', 'ścieżka', 'podać']] },
    { id: 'wv', name: '/w/ – /v/', ex: 'west – vest', sa: '/w/', sb: '/v/', ta: '/w/ — usta w dzióbek jak do „ł”, zęby nie dotykają warg', tb: '/v/ — górne zęby na dolnej wardze, jak polskie „w”',
      pairs: [['west', 'vest', 'zachód', 'kamizelka'], ['wine', 'vine', 'wino', 'winorośl'], ['wet', 'vet', 'mokry', 'weterynarz'], ['wary', 'very', 'ostrożny', 'bardzo'], ['worse', 'verse', 'gorzej', 'wers']] },
    { id: 'end', name: 'końcówki', ex: 'bad – bat', sa: 'dźwięczna', sb: 'bezdźwięczna', ta: 'dźwięczna końcówka — nie ubezdźwięczniaj jej, samogłoska przed nią jest dłuższa', tb: 'bezdźwięczna końcówka — krótko i ostro',
      pairs: [['bad', 'bat', 'zły', 'nietoperz'], ['dog', 'dock', 'pies', 'dok'], ['bag', 'back', 'torba', 'plecy'], ['feed', 'feet', 'karmić', 'stopy'], ['prize', 'price', 'nagroda', 'cena'], ['eyes', 'ice', 'oczy', 'lód']] },
    { id: 'er', name: '/ɜː/ – /ɔː/', ex: 'work – walk', sa: '/ɜː/', sb: '/ɔː/', ta: '/ɜː/ — jak niemieckie ö, usta nie zaokrąglone, bez „r” na końcu', tb: '/ɔː/ — długie, zaokrąglone „o”',
      pairs: [['work', 'walk', 'pracować', 'spacerować'], ['shirt', 'short', 'koszula', 'krótki'], ['bird', 'board', 'ptak', 'deska'], ['firm', 'form', 'firma', 'formularz'], ['word', 'ward', 'słowo', 'oddział']] },
    { id: 'ng', name: '/ŋ/ – /ŋk/', ex: 'sing – sink', sa: '/ŋ/', sb: '/ŋk/', ta: '/ŋ/ — nosowe „ng”, bez „g” ani „k” na końcu', tb: '/ŋk/ — wyraźne „k” na końcu',
      pairs: [['sing', 'sink', 'śpiewać', 'zlew'], ['thing', 'think', 'rzecz', 'myśleć'], ['wing', 'wink', 'skrzydło', 'mrugać'], ['bang', 'bank', 'huk', 'bank']] }
  ];
  /* omówienie różnicy — jak wymówić każdy dźwięk i typowy błąd Polaka */
  const PRON_HOW = {
    ae: { a: 'Szczęka nisko jak u dentysty, usta rozciągnięte na boki, język płasko przy dolnych zębach. Brzmi pomiędzy polskim „a” i „e”.', b: 'Krótkie, luźne, ze środka ust — bardzo bliskie polskiemu „a”. Tu polski odruch jest dobry.', pl: 'Polacy mówią oba jak polskie „a”, więc <i>cat</i> brzmi jak <i>cut</i>, a <i>tram</i> jak <i>Trump</i>. Ćwiczenie: powiedz „e”, a potem opuść szczękę, nie ruszając językiem — to jest /æ/.' },
    aee: { a: 'Szczęka wyraźnie nisko, usta rozciągnięte — szerzej i dłużej niż polskie „e”.', b: 'Zwykłe, krótkie polskie „e”, szczęka wyżej.', pl: 'Gdy /æ/ jest za mało otwarte, <i>man</i> brzmi jak <i>men</i>. Różnicę robi szczęka: przy /æ/ opuść ją, jakbyś ziewał.' },
    ii: { a: 'Długie i napięte. Usta w uśmiechu, język wysoko — jak polskie „i”, ale wyraźnie dłuższe: „szii-p”.', b: 'Krótkie i luźne, między polskim „i” a „y”. Usta rozluźnione, bez uśmiechu: „szyp”.', pl: 'Polacy mówią oba jak krótkie „i”, więc <i>leave</i> i <i>live</i> brzmią tak samo. Klucz to długość i napięcie, nie barwa.' },
    th: { a: 'Czubek języka lekko wysunięty między zęby, dmuchasz powietrze — bez nacisku, język tylko dotyka zębów.', b: 'Język schowany za zębami (s, t) albo górne zęby na wardze (f).', pl: 'Polacy zastępują th przez „s”, „f” albo „t” — <i>think</i> brzmi jak <i>sink</i> albo <i>fink</i>. Sprawdź w lustrze: przy th widać czubek języka.' },
    wv: { a: 'Usta zaokrąglone w dzióbek jak do „u”, zęby nie dotykają warg — jak polskie „ł” w „łoś”.', b: 'Górne zęby lekko na dolnej wardze — jak polskie „w”.', pl: 'Polacy czytają literę <i>w</i> jak polskie „w”, więc <i>west</i> brzmi jak <i>vest</i>. Zapamiętaj: angielskie <i>w</i> = polskie „ł”.' },
    end: { a: 'Końcowe d, g, z, v z głosem (gardło wibruje), a samogłoska przed nimi wyraźnie dłuższa: „baaad”.', b: 'Końcowe t, k, s, f — krótko i ostro, samogłoska krótka: „bat”.', pl: 'Po polsku końcówki się ubezdźwięczniają („chleb” = „chlep”), więc <i>bad</i> brzmi jak <i>bat</i>. Najłatwiej: przeciągnij samogłoskę przed dźwięczną końcówką.' },
    er: { a: 'Usta rozluźnione, NIE zaokrąglone, język w środku — jak niemieckie „ö”. W brytyjskiej wymowie bez „r”.', b: 'Długie „o”, usta zaokrąglone w kółko.', pl: 'Polacy czytają <i>work</i> jak „łork”, więc brzmi jak <i>walk</i>. W <i>work</i> nie ma „o” — usta zostają płaskie.' },
    ng: { a: 'Tył języka przy podniebieniu, dźwięk idzie nosem; słowo kończy się samym „ng”, bez „g” ani „k”.', b: 'To samo nosowe „ng”, a potem wyraźne „k”.', pl: 'Polacy dodają na końcu „k” albo „g”, więc <i>sing</i> brzmi jak <i>sink</i>. Zakończ słowo samym brzmieniem w nosie.' }
  };
  function pronHowHtml(c) {
    const S0 = PRON_SETS.find(s => s.id === c.p.set), H = S0 && PRON_HOW[S0.id];
    if (!H) return '<div class="pr-how"><div class="pr-how-t">Różnica i wymowa</div><p class="small-note">Te słowa różnią się jednym dźwiękiem. Posłuchaj obu (P) kilka razy i powtarzaj za lektorem, zwracając uwagę na samogłoskę.</p></div>';
    const fa = S0.pairs.find(p => p[0].toLowerCase() === c.p.a.toLowerCase()) ? 'a' : 'b'; // c.p.a należy do strony A zestawu?
    const col = (side) => { const isA = (side === 'a') === (fa === 'a'), w = prWord(c, side);
      return '<div class="pr-how-c"><div class="pr-how-h"><b>' + esc(w) + '</b><span>' + (isA ? S0.sa : S0.sb) + '</span></div><p>' + (isA ? H.a : H.b) + '</p></div>'; };
    return '<div class="pr-how"><div class="pr-how-t">Różnica i wymowa · ' + S0.name + '</div><div class="pr-how-g">' + col('a') + col('b') + '</div><div class="pr-how-pl"><b>Typowy błąd Polaka:</b> ' + H.pl + '</div></div>';
  }
  const pronData = () => { const d = D(); d.pron = d.pron || {}; d.pron.sets = d.pron.sets || {}; d.pron.mine = d.pron.mine || {}; return d.pron; };
  const pronMine = () => { const m = pronData().mine; return Object.keys(m).map(k => m[k]).filter(p => (p.st || 0) < 4).sort((x, y) => (y.at || 0) - (x.at || 0)); };
  const pronNorm = s => String(s || '').toLowerCase().replace(/[^a-z' ]+/g, ' ').split(/\s+/).filter(Boolean);
  function pronSetOf(a, b) {
    a = a.toLowerCase(); b = b.toLowerCase();
    for (const s of PRON_SETS) for (const p of s.pairs) { const x = p[0].toLowerCase(), y = p[1].toLowerCase(); if ((x === a && y === b) || (x === b && y === a)) return { set: s, aIsA: x === a }; }
    return null;
  }
  /* z „Powiedz to”: szukane słowo nie padło, a padło podobne — zapisz parę */
  function pronNoteConfusion(target, heard, full) {
    const tw = pronNorm(target), hw = pronNorm(heard), fw = pronNorm(full);
    let best = null;
    tw.forEach(t => {
      if (t.length < 2 || hw.indexOf(t) >= 0) return;
      hw.forEach(h => { if (h === t || fw.indexOf(h) >= 0 || Math.abs(h.length - t.length) > 2) return; const d = U.lev(t, h); if (d <= 2 && d < t.length && (!best || d < best.d)) best = { t, h, d }; });
    });
    if (!best) return null;
    const m = pronData().mine, k = best.t + '|' + best.h;
    const p = m[k] || (m[k] = { a: best.t, b: best.h, n: 0, ok: 0, st: 0, seen: 0 });
    p.seen++; p.at = Date.now(); p.st = 0;
    return p;
  }
  let PR = null;
  function pronPool() {
    const out = [], ps = pronData();
    pronMine().slice(0, 4).forEach(p => { const f = pronSetOf(p.a, p.b); out.push({ a: p.a, b: p.b, pa: '', pb: '', set: f ? f.set.id : null, mine: p.a + '|' + p.b }); });
    const rate = s => { const a = ps.sets[s.id] || []; return a.length ? a.filter(Boolean).length / a.length : 0.5; };
    PRON_SETS.slice().sort((x, y) => rate(x) - rate(y) || (ps.sets[x.id] || []).length - (ps.sets[y.id] || []).length).slice(0, 2)
      .forEach(s => U.shuffle(s.pairs.slice()).slice(0, 4).forEach(p => out.push({ a: p[0], b: p[1], pa: p[2], pb: p[3], set: s.id })));
    return out;
  }
  function startPron(guide) {
    const pool = U.shuffle(pronPool()), mouth = Recog.supported(), q = [];
    for (let i = 0; i < 12; i++) { const p = pool[i % pool.length]; q.push({ kind: mouth && i >= 6 ? 'mouth' : 'ear', p, t: Math.random() < 0.5 ? 'a' : 'b', res: null, helped: false, tries: 0 }); }
    PR = { q, i: 0, xp: 0, ok: 0, guide: !!guide, done: false, listening: false, heard: '', note: '' };
    bumpUse('pron');
    go('pron');
    pronAuto();
  }
  const prCur = () => PR && PR.q[PR.i];
  const prWord = (c, side) => side === 'a' ? c.p.a : c.p.b;
  const prOther = c => c.t === 'a' ? 'b' : 'a';
  /* „Posłuchaj obu”: lektor mówi oba słowa po kolei (lewe, potem prawe), a słowo, które właśnie mówi, jest podświetlone */
  let PR_SAY = 0;
  function pronSayBoth(c) {
    const id = ++PR_SAY, seq = ['a', 'b'];
    const mark = side => $$('[data-say]').forEach(e => e.classList.toggle('saying', e.dataset.say === side));
    const step = k => {
      if (id !== PR_SAY || prCur() !== c || screen !== 'pron') return;
      if (k >= seq.length) { mark(null); return; }
      mark(seq[k]);
      Speech.speakOne(prWord(c, seq[k]), 0.8, () => setTimeout(() => step(k + 1), 600));
    };
    setTimeout(() => step(0), 150);
  }
  function pronAuto() { const c = prCur(); if (c && c.kind === 'ear' && !c.res) setTimeout(() => { if (prCur() === c && screen === 'pron') Speech.speak(prWord(c, c.t)); }, 250); }
  function pronTip(c) {
    const S0 = PRON_SETS.find(s => s.id === c.p.set), tw = prWord(c, c.t), ow = prWord(c, prOther(c));
    if (!S0) return 'Posłuchaj obu słów (P) i porównaj, czym się różnią.';
    const isA = S0.pairs.some(p => p[0].toLowerCase() === tw.toLowerCase() && p[1].toLowerCase() === ow.toLowerCase());
    return 'W <i>' + esc(tw) + '</i> jest ' + (isA ? S0.ta : S0.tb) + '.';
  }
  function pronResult(c, ok, near) {
    c.res = ok ? 'ok' : near ? 'near' : 'bad';
    const ps = pronData(), t = Store.today();
    if (c.p.set) { const a = ps.sets[c.p.set] || (ps.sets[c.p.set] = []); a.push(ok ? 1 : 0); if (a.length > 20) a.shift(); }
    if (c.p.mine && ps.mine[c.p.mine]) { const m = ps.mine[c.p.mine]; m.n++; if (ok) { m.ok++; m.st = (m.st || 0) + 1; } else m.st = 0; }
    const base = c.kind === 'mouth' ? 10 : 6, xp = ok ? Math.round(base * (c.helped ? 0.6 : 1)) : near ? 4 : 0;
    PR.xp += xp; if (ok) PR.ok++;
    D().xp += xp; t.xp += xp; t.total = (t.total || 0) + 1; t.correct = (t.correct || 0) + (ok ? 1 : 0);
    Sound.play(ok ? 'ok' : near ? 'uns' : 'bad');
    Store.save();
    if (!ok && c.kind === 'ear') setTimeout(() => { if (prCur() === c) pronSayBoth(c); }, 300);
  }
  function pronPick(side) { const c = prCur(); if (!c || c.res || c.kind !== 'ear') return; c.picked = side; pronResult(c, side === c.t); renderPron(); }
  function pronListen() {
    const c = prCur(); if (!c || c.kind !== 'mouth') return;
    if (PR.listening) { Recog.stop(); return; }
    if (window.speechSynthesis) speechSynthesis.cancel();
    PR.listening = true; PR.heard = ''; PR.note = ''; renderPron();
    const X = PR;
    Recog.listen({
      silenceMs: 1200, firstMs: 6000,
      onInterim: t => { if (PR !== X) return; const el = $('#prHeard'); if (el) el.textContent = t; },
      onResult: alts => {
        if (PR !== X || prCur() !== c) return;
        PR.listening = false;
        const T = prWord(c, c.t).toLowerCase(), O = prWord(c, prOther(c)).toLowerCase(), top = pronNorm(alts[0]);
        PR.heard = alts[0];
        if (c.res) { PR.note = top.indexOf(T) >= 0 ? 'ok' : top.indexOf(O) >= 0 ? 'bad' : 'unclear'; renderPron(); return; } // kolejne próby — tylko ćwiczenie
        if (top.indexOf(T) >= 0) pronResult(c, true);
        else if (top.indexOf(O) >= 0) pronResult(c, false);
        else if (alts.slice(1).some(a => pronNorm(a).indexOf(T) >= 0)) pronResult(c, false, true);
        else { c.tries++; PR.note = 'unclear'; if (c.tries >= 3) pronResult(c, false); }
        renderPron();
      },
      onError: err => { if (PR !== X) return; PR.listening = false; PR.note = err === 'no-speech' ? 'nospeech' : 'err'; PR.err = recogMsg(err); renderPron(); }
    });
  }
  function pronNext() {
    const c = prCur(); if (!c || !c.res) return;
    PR.i++; PR.heard = ''; PR.note = '';
    if (PR.i >= PR.q.length) { PR.done = true; Store.save(); }
    renderPron(); pronAuto();
  }
  function pronIdk() { const c = prCur(); if (!c || c.res) return; pronResult(c, false); renderPron(); }
  function pronBoth() { const c = prCur(); if (!c) return; if (!c.res) c.helped = true; c.showBoth = true; renderPron(); pronSayBoth(c); }
  function pronSlow() { const c = prCur(); if (!c || c.kind !== 'ear') return; if (!c.res) { c.helped = true; renderPron(); } Speech.speak(prWord(c, c.t), 0.6); }
  function pronStatsHtml() {
    const ps = pronData(), mine = Object.keys(ps.mine).map(k => ps.mine[k]).sort((x, y) => (y.at || 0) - (x.at || 0)).slice(0, 6);
    const row = (a, pct, b) => '<div class="pr-r"><b>' + a + '</b><span class="pr-bar"><i style="width:' + pct + '%"></i></span><small>' + b + '</small></div>';
    return '<div class="pr-st"><div><div class="st-lbl">Twoje pary (z „Powiedz to”)</div>' +
      (mine.length ? mine.map(p => row(esc(p.a) + ' – ' + esc(p.b), p.n ? Math.round(p.ok / p.n * 100) : 0, (p.st || 0) >= 4 ? 'opanowane' : p.n ? Math.round(p.ok / p.n * 100) + '%' : 'nowa')).join('') : '<div class="small-note">Pojawią się, gdy w „Powiedz to” rozpoznawanie usłyszy podobne słowo zamiast szukanego (np. Trump zamiast tram).</div>') +
      '</div><div><div class="st-lbl">Dźwięki trudne dla Polaków</div>' +
      PRON_SETS.map(s => { const a = ps.sets[s.id] || []; const pct = a.length ? Math.round(a.filter(Boolean).length / a.length * 100) : 0; return row(s.name, pct, s.ex); }).join('') + '</div></div>';
  }
  function renderPron() {
    if (!PR) return go('play');
    screen = 'pron';
    const X = PR, n = X.q.length, c = prCur();
    const dots = '<span class="pr-dots">' + X.q.map((x, k) => '<i class="' + (x.res === 'ok' ? 'ok' : x.res === 'near' ? 'near' : x.res ? 'no' : k === X.i && !X.done ? 'cur' : '') + '"></i>').join('') + ' ' + Math.min(X.i + (c && c.res ? 1 : 0), n) + '/' + n + '</span>';
    const head = '<header class="ex-head"><button class="btn" id="back">' + IC.back + (X.done ? ' Wróć ' : ' Przerwij ') + K('Esc') + '</button><div class="ex-title"><b>Wymowa: pary dźwięków</b><span>' + (X.guide ? 'Krok po kroku · ' : '') + (X.done ? 'koniec rundy' : (c.kind === 'ear' ? 'ucho' : 'usta') + ' · ' + (X.i + 1) + '/' + n) + '</span></div><div style="width:150px;text-align:right" class="small-note">+' + X.xp + ' XP</div></header>';
    let body;
    if (X.done) {
      body = '<section class="pr-card"><div class="pr-top"><span>Koniec rundy</span>' + dots + '</div>' +
        '<div class="pr-sum"><b>' + X.ok + ' / ' + n + '</b><span>dobrze · +' + X.xp + ' XP</span></div>' + pronStatsHtml() + '</section>' +
        '<div class="pr-btns">' + (X.guide ? '<button class="btn primary" id="prNext">Dalej w planie ' + K('Enter') + '</button>' : '<button class="btn" id="prHome">Wróć do gier ' + K('Esc') + '</button><button class="btn primary" id="prAgain">Jeszcze raz ' + K('Enter') + '</button>') + '</div>';
    } else {
      const S0 = PRON_SETS.find(s => s.id === c.p.set), lab = (c.kind === 'ear' ? 'Słuchanie · ' : 'Mówienie · ') + (c.p.mine ? 'Twoja para' + (S0 ? ' · ' + S0.name : '') : S0.name);
      const T = prWord(c, c.t), O = prWord(c, prOther(c)), gT = c.t === 'a' ? c.p.pa : c.p.pb;
      let mid = '', fb = '', ctl = '';
      if (c.kind === 'ear') {
        const opt = side => { const w = prWord(c, side), g = side === 'a' ? c.p.pa : c.p.pb, st = c.res ? (side === c.t ? ' ok' : side === c.picked ? ' no' : ' dim') : '';
          return '<button class="btn pr-opt' + st + '" data-say="' + side + '" data-pick="' + side + '"' + (c.res ? ' disabled' : '') + '><b>' + esc(w) + '</b>' + (g ? '<small>' + esc(g) + '</small>' : '') + K(side === 'a' ? '1' : '2') + '</button>'; };
        mid = '<div class="pr-q">Posłuchaj i wybierz słowo, które usłyszałeś</div><button class="btn pr-spk" id="prPlay" title="Odtwórz jeszcze raz (Spacja)">' + IC.speakerBig + '</button><div class="pr-pair">' + opt('a') + opt('b') + '</div>';
        if (c.res) fb = c.res === 'ok' ? '<div class="pr-fb ok"><b>Dobrze!</b> To było <i>' + esc(T) + '</i>' + (c.helped ? ' · z podpowiedzią' : '') + '.</div>' : '<div class="pr-fb no"><b>To było <i>' + esc(T) + '</i>.</b> Posłuchaj obu — podświetla się słowo, które właśnie mówi lektor.</div>';
        ctl = c.res ? '<button class="btn" id="prBoth">Posłuchaj obu ' + K('P') + '</button><button class="btn primary" id="prNext">Dalej ' + K('Enter') + '</button>'
          : '<button class="btn" id="prSlow">Powtórz wolniej ' + K('R') + '</button><button class="btn" id="prIdk">Nie słyszę różnicy ' + K('Alt+W') + '</button>';
      } else {
        mid = '<div class="pr-q">Powiedz słowo — nie „' + esc(O) + '”!</div><div class="pr-word">' + esc(T) + '</div><div class="pr-sub">' + (S0 ? (c.t === 'a' ? S0.sa : S0.sb) : '') + (S0 && gT ? ' · ' : '') + esc(gT || '') + '</div>' +
          '<button class="btn pr-mic' + (X.listening ? ' on' : '') + '" id="prMic" title="Mów (M albo Spacja)">' + IC.mic + '</button>' +
          (c.showBoth || c.res ? '<div class="pr-mini">' + ['a', 'b'].map(sd => '<span class="pr-chip' + (sd === c.t ? ' tgt' : '') + '" data-say="' + sd + '">' + esc(prWord(c, sd)) + '</span>').join('') + '</div>' : '') +
          '<div class="pr-heard inset" id="prHeard">' + (X.listening ? 'Słucham…' : X.heard ? 'Usłyszałem: <b>' + esc(X.heard) + '</b>' : 'Kliknij mikrofon i powiedz słowo') + '</div>';
        if (X.note === 'unclear' && !c.res) fb = '<div class="pr-fb">Nie rozpoznałem ani <i>' + esc(T) + '</i>, ani <i>' + esc(O) + '</i> — powiedz jeszcze raz, wyraźnie jedno słowo.</div>';
        else if (X.note === 'nospeech' || X.note === 'err') fb = '<div class="pr-fb">' + (X.note === 'nospeech' ? 'Nic nie usłyszałem — spróbuj jeszcze raz.' : esc(X.err || 'Mikrofon nie działa.')) + '</div>';
        else if (c.res === 'ok') fb = '<div class="pr-fb ok"><b>Dobrze!</b> Usłyszałem <i>' + esc(T) + '</i>' + (c.helped ? ' · z podpowiedzią' : '') + '.' + (X.note === 'bad' ? ' (Ostatnia próba zabrzmiała jak <i>' + esc(O) + '</i>.)' : '') + '</div>';
        else if (c.res === 'near') fb = '<div class="pr-fb mid"><b>Prawie.</b> Najbardziej prawdopodobne było co innego, <i>' + esc(T) + '</i> dopiero w dalszym odczytaniu. ' + pronTip(c) + '</div>';
        else if (c.res === 'bad') fb = '<div class="pr-fb mid"><b>Jeszcze nie.</b> ' + (pronNorm(X.heard).indexOf(O.toLowerCase()) >= 0 ? 'To zabrzmiało jak <i>' + esc(O) + '</i>. ' : '') + pronTip(c) + ' Spróbuj jeszcze raz (M).</div>';
        ctl = c.res ? '<button class="btn" id="prBoth">Posłuchaj obu ' + K('P') + '</button><button class="btn" id="prMic2">Powiedz jeszcze raz ' + K('M') + '</button><button class="btn primary" id="prNext">Dalej ' + K('Enter') + '</button>'
          : '<button class="btn" id="prBoth">Posłuchaj obu ' + K('P') + '</button><button class="btn" id="prIdk">Nie wiem ' + K('Alt+W') + '</button>';
      }
      const how = (c.res && c.res !== 'ok') || c.showHow ? pronHowHtml(c) : '';
      if (!how) ctl = '<button class="btn" id="prHow">Jak wymówić? ' + K('J') + '</button>' + ctl;
      body = '<section class="pr-card"><div class="pr-top"><span>' + lab + '</span>' + dots + '</div>' + mid + fb + how + '<div class="pr-btns in">' + ctl + '</div></section>';
    }
    app.innerHTML = '<div class="wrap narrow pr-wrap">' + head + body + '</div>';
    const finish = () => { const g = X.guide; PR = null; if (g) return guideStepDone({ total: n, correct: X.ok, xp: X.xp }); go('play'); };
    $('#back').onclick = () => { if (X.listening) Recog.stop(); if (X.guide && !X.done) { PR = null; return go('guide'); } finish(); };
    $$('[data-pick]').forEach(b => b.onclick = () => pronPick(b.dataset.pick));
    if ($('#prPlay')) $('#prPlay').onclick = () => Speech.speak(prWord(c, c.t));
    if ($('#prSlow')) $('#prSlow').onclick = pronSlow;
    if ($('#prHow')) $('#prHow').onclick = () => { if (!c.res && c.kind === 'mouth') c.helped = true; c.showHow = true; renderPron(); };
    if ($('#prIdk')) $('#prIdk').onclick = pronIdk;
    if ($('#prBoth')) $('#prBoth').onclick = pronBoth;
    if ($('#prMic')) $('#prMic').onclick = pronListen;
    if ($('#prMic2')) $('#prMic2').onclick = pronListen;
    if ($('#prNext')) $('#prNext').onclick = () => X.done ? finish() : pronNext();
    if ($('#prAgain')) $('#prAgain').onclick = () => startPron(false);
    if ($('#prHome')) $('#prHome').onclick = finish;
    /* nowy design (upd398) */
    nmod({ fn: 'pairs', sub: (X.guide ? 'Krok po kroku · ' : '') + (X.done ? 'koniec rundy' : (c.kind === 'ear' ? 'ucho' : 'usta') + ' · ' + (X.i + 1) + '/' + n) }, () => renderPron());
    keyHandler = e => {
      if (e.repeat) return;
      if (e.key === 'Escape') { e.preventDefault(); $('#back').click(); return; }
      if (X.done) { if (e.key === 'Enter') { e.preventDefault(); ($('#prNext') || $('#prAgain')).click(); } return; }
      if (e.altKey && e.code === 'KeyW' && $('#prIdk')) { e.preventDefault(); pronIdk(); return; }
      if (e.key === 'Enter' && c.res && !onButton()) { e.preventDefault(); pronNext(); return; }
      if (c.kind === 'ear') {
        if (!c.res && (e.key === '1' || e.key === '2')) { e.preventDefault(); pronPick(e.key === '1' ? 'a' : 'b'); return; }
        if (plainKey(e, 'Space')) { e.preventDefault(); Speech.speak(prWord(c, c.t)); return; }
        if (plainKey(e, 'KeyR')) { e.preventDefault(); pronSlow(); return; }
      } else if (plainKey(e, 'KeyM') || plainKey(e, 'Space')) { e.preventDefault(); pronListen(); return; }
      if (plainKey(e, 'KeyJ') && $('#prHow')) { e.preventDefault(); $('#prHow').click(); return; }
      if (plainKey(e, 'KeyP')) { e.preventDefault(); pronBoth(); }
    };
  }


  /* ================= upd344: WYMOWA — test startowy (Azure), poziom W ================= */
  const PT_SND = { th: 'th /θ ð/', ae: '/æ/ – /ʌ/', ii: '/iː/ – /ɪ/', wv: '/w/ – /v/', end: 'końcówki -s/-ed', ng: '/ŋ/' };
  const PT_SND_TIP = { th: 'koniuszek języka między zęby i dmuchnij', ae: '/æ/ szeroko jak „e” z otwartymi ustami, /ʌ/ krótkie „a”', ii: '/iː/ długie, /ɪ/ krótkie i luźne', wv: '/w/ okrągłe usta jak „ł”, /v/ górne zęby na wardze', end: 'nie połykaj końcówek: -s, -t, -d', ng: '/ŋ/ tylnym językiem, bez „g” na końcu' };
  const PT_ITEMS = [
    { part: 1, t: 'bad', pl: 'zły', ipa: '/bæd/', snd: 'ae' }, { part: 1, t: 'ship', pl: 'statek', ipa: '/ʃɪp/', snd: 'ii' },
    { part: 1, t: 'very', pl: 'bardzo', ipa: '/ˈver.i/', snd: 'wv' }, { part: 1, t: 'cup', pl: 'kubek', ipa: '/kʌp/', snd: 'ae' },
    { part: 1, t: 'sheep', pl: 'owca', ipa: '/ʃiːp/', snd: 'ii' }, { part: 1, t: 'long', pl: 'długi', ipa: '/lɒŋ/', snd: 'ng' },
    { part: 1, t: 'works', pl: 'pracuje', ipa: '/wɜːks/', snd: 'end' }, { part: 1, t: 'thirty', pl: 'trzydzieści', ipa: '/ˈθɜː.ti/', snd: 'th' },
    { part: 1, t: 'world', pl: 'świat', ipa: '/wɜːld/', snd: 'wv' }, { part: 1, t: 'watched', pl: 'oglądał', ipa: '/wɒtʃt/', snd: 'end' },
    { part: 1, t: 'weather', pl: 'pogoda', ipa: '/ˈweð.ə/', snd: 'th' }, { part: 1, t: 'singing', pl: 'śpiewanie', ipa: '/ˈsɪŋ.ɪŋ/', snd: 'ng' },
    { part: 2, w: 2, t: 'I like tea.', pl: 'Lubię herbatę.' },
    { part: 2, w: 2, t: 'She thinks it is very cold.', pl: 'Ona uważa, że jest bardzo zimno.', tags: { thinks: 'th', very: 'wv' } },
    { part: 2, w: 3, t: 'We watched a film last night.', pl: 'Wczoraj wieczorem obejrzeliśmy film.', tags: { watched: 'end', film: 'ii', we: 'wv' } },
    { part: 2, w: 3, t: 'I want to go out of here tonight.', pl: 'Chcę dziś wieczorem stąd wyjść.', tags: { want: 'wv' } },
    { part: 3, t: 'Did you see it?', pl: 'Widziałeś to? (pytanie — głos w górę)', lang: 'en-US' },
    { part: 3, t: 'I need eggs, milk and bread.', pl: 'Potrzebuję jajek, mleka i chleba. (wyliczenie)', lang: 'en-US' },
    { part: 3, t: "I didn't say that. She did!", pl: 'To nie ja powiedziałem. To ona! (podkreśl „She”)', lang: 'en-US' },
    { part: 4, t: 'Every morning I walk to the station with my neighbour. We usually talk about the weather, our work and the things we want to do at the weekend. It is a short walk, but I really enjoy it.', pl: 'Przeczytaj spokojnie, w swoim tempie.' }
  ];
  const PT_PARTS = ['Słowa', 'Zdania', 'Intonacja', 'Akapit'];
  const W_NAMES = ['', 'dźwięki', 'krótkie zdania', 'łączenie słów', 'akcent i intonacja', 'czytanie', 'mówienie swobodne'];
  let PT = null;
  const pronLab = () => (D().pronLab = D().pronLab || { tests: [] });
  function openPronHub() { PT = { mode: 'hub' }; go('pronlab'); }
  function startPronTest() { PT = { mode: 'test', i: 0, res: [], phase: 'idle', at: Date.now() }; go('pronlab'); }
  const ptScoreOf = (it, r) => !r ? null : it.part === 1 ? (r.words[0] && r.words[0].score != null ? r.words[0].score : r.accuracy) : it.part === 3 ? (r.prosody != null ? r.prosody : r.score) : r.score;
  const ptAvg = a => { const v = a.filter(x => x != null); return v.length ? Math.round(v.reduce((x, y) => x + y, 0) / v.length) : null; };
  function ptPartAvg(part, filt) { return ptAvg(PT_ITEMS.map((it, k) => it.part === part && (!filt || filt(it)) ? PT.res[k] && PT.res[k].s : null)); }
  async function ptRecord() {
    if (!PT || PT.mode !== 'test') return;
    const it = PT_ITEMS[PT.i]; PT.phase = 'prep'; PT.err = ''; renderPronLab();
    const meter = () => document.getElementById('ptLvl');
    try {
      PT.rec = Pron.record(it.part === 4 ? 40000 : it.part === 1 ? 5000 : 12000, (lv, voice) => { const m = meter(); if (m) { m.classList.toggle('voice', !!voice); [...m.children].forEach((b, k) => b.style.height = Math.max(4, Math.round(lv * (10 + 18 * Math.sin((k + 1) * 1.3 + Date.now() / 120) ** 2))) + 'px'); } },
        it.part === 4 ? 2500 : it.part === 1 ? 1100 : 1400, () => { if (PT && PT.mode === 'test' && PT.phase === 'prep') { PT.phase = 'rec'; renderPronLab(); } });
      const wav = await PT.rec; PT.rec = null;
      if (!PT || PT.mode !== 'test') return;
      PT.phase = 'busy'; renderPronLab();
      keepWav(wav); const r = await Pron.assess(wav, it.t, it.lang || 'en-GB');
      if (!PT || PT.mode !== 'test') return;
      PT.res[PT.i] = { r, s: ptScoreOf(it, r) }; PT.phase = 'show'; renderPronLab();
    } catch (e) { PT.rec = null; if (!PT || PT.mode !== 'test') return; PT.phase = 'err'; PT.err = e.message || String(e); renderPronLab(); }
  }
  function ptNext(skip) {
    if (PT.rec) { try { PT.rec.stop(); } catch (e) { } }
    if (skip) PT.res[PT.i] = { r: null, s: null, skip: true };
    let i = PT.i + 1;
    if (PT.i === 3 && ptAvg(PT.res.slice(0, 4).map(x => x && x.s)) > 85) i = 8; // bardzo dobrze — skrót do najtrudniejszych słów
    const end1 = PT_ITEMS.findIndex(x => x.part === 2), end2 = PT_ITEMS.findIndex(x => x.part === 3);
    if (i === end1 && (ptPartAvg(1) || 0) < 50) return ptFinish();
    if (i === end2 && (ptPartAvg(2) || 0) < 50) return ptFinish();
    if (i >= PT_ITEMS.length) return ptFinish();
    PT.i = i; PT.phase = 'idle'; renderPronLab(); setTimeout(() => { if (PT && PT.mode === 'test' && PT.i === i && PT.phase === 'idle') ptRecord(); }, 600);
  }
  function ptFinish() {
    const parts = [1, 2, 3, 4].map(p => ptPartAvg(p)), w2 = ptPartAvg(2, it => it.w === 2), w3 = ptPartAvg(2, it => it.w === 3);
    let level = 1; const steps = [parts[0], w2, w3, parts[2], parts[3]];
    for (let k = 0; k < steps.length; k++) { if (steps[k] != null && steps[k] >= 70) level = k + 1; else break; }
    const snd = {}; PT_ITEMS.forEach((it, k) => { const R = PT.res[k] && PT.res[k].r; if (!R) return;
      if (it.snd) (snd[it.snd] = snd[it.snd] || []).push(ptScoreOf(it, R));
      if (it.tags) R.words.forEach(w => { const tg = it.tags[String(w.w).toLowerCase().replace(/[^a-z']/g, '')]; if (tg && w.score != null) (snd[tg] = snd[tg] || []).push(w.score); }); });
    const sounds = {}; Object.keys(snd).forEach(k => sounds[k] = ptAvg(snd[k]));
    const rs = PT.res.map(x => x && x.r).filter(Boolean), sent = PT_ITEMS.map((it, k) => it.part > 1 && PT.res[k] && PT.res[k].r).filter(Boolean);
    const test = { at: Date.now(), dur: Math.round((Date.now() - PT.at) / 1000), score: ptAvg(parts), level, parts, sounds, steps,
      accuracy: ptAvg(rs.map(r => r.accuracy)), fluency: ptAvg(sent.map(r => r.fluency)), completeness: ptAvg(sent.map(r => r.completeness)), prosody: ptAvg(PT_ITEMS.map((it, k) => it.part === 3 && PT.res[k] && PT.res[k].r ? PT.res[k].r.prosody : null)),
      words: PT_ITEMS.map((it, k) => ({ t: it.t, s: PT.res[k] ? PT.res[k].s : undefined })).filter(x => x.s !== undefined) };
    pronLab().tests.push(test); pronLab().level = level; Store.save();
    PT = { mode: 'hub', fresh: true }; renderPronLab();
  }
  function pronLevelHtml(T) {
    const ring = v => '<span class="pl-ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" class="pl-r0"/><circle cx="18" cy="18" r="15" class="pl-r1" stroke-dasharray="' + (94.25 * (v || 0) / 100).toFixed(1) + ' 94.25" transform="rotate(-90 18 18)"/></svg><b>' + (v == null ? '—' : v) + '</b></span>';
    const sk = Object.keys(PT_SND).filter(k => T.sounds[k] != null).sort((a, b) => T.sounds[a] - T.sounds[b]), weak = sk[0];
    const need = [], SN = ['słowa', 'krótkie zdania', 'dłuższe zdania', 'intonacja', 'akapit'];
    if (T.steps && T.level < 5) { const v = T.steps[T.level]; need.push('<b>' + SN[T.level] + '</b> co najmniej 70 (' + (v == null ? 'część nie była oceniana' : 'masz ' + v) + ')'); } // upd346: poziom wynika z części testu
    else { if ((T.score || 0) < 80) need.push('średnia 80'); sk.filter(k => T.sounds[k] < 70).slice(0, 2).forEach(k => need.push('<b>' + esc(PT_SND[k].split(' ')[0]) + '</b> powyżej 70')); }
    const prev = pronLab().tests.length > 1 ? pronLab().tests[pronLab().tests.length - 2] : null;
    return '<div class="pl-res pl-res3">' + ring(T.score) + '<div><div class="pl-lv">Poziom W' + T.level + ' — ' + W_NAMES[T.level] + '</div><div class="pl-sub">' +
      (T.level >= 5 ? 'Czytasz płynnie. Dalej: mówienie swobodne.' : need.length ? 'Do W' + (T.level + 1) + ' brakuje: ' + need.join(' i ') + '.' : 'Do W' + (T.level + 1) + ': utrzymaj średnią 80 w ćwiczeniach.') +
      (prev ? ' Poprzedni test: <b>' + prev.score + '</b> (W' + prev.level + ').' : '') + (sk.filter(k => T.sounds[k] < 70).length ? '<br><b>Do utrwalenia:</b> ' + sk.filter(k => T.sounds[k] < 70).map(k => esc(PT_SND[k].split(' (')[0])).join(', ') + '.' : '') + '</div></div>' + pronMiniHtml() + '</div>' +
      '<div class="pl-snd">' + sk.map(k => '<span>' + esc(PT_SND[k]) + '</span><span class="pl-gr"><b style="width:' + T.sounds[k] + '%"></b></span><span class="pl-v">' + T.sounds[k] + '</span>').join('') + '</div>' +
      '<div class="pl-info">Dokładność <b>' + (T.accuracy ?? '—') + '</b> · Płynność <b>' + (T.fluency ?? '—') + '</b> · Kompletność <b>' + (T.completeness ?? '—') + '</b> · Intonacja <b>' + (T.prosody ?? '—') + '</b>' + (T.prosody == null ? ' (część pominięta)' : ' (wzór US)') +
      (weak ? '<br>Najsłabszy dźwięk: <b>' + esc(PT_SND[weak]) + '</b> — ' + esc(PT_SND_TIP[weak]) + '.' : '') + '</div>';
  }
  function renderPronLab() {
    if (!(Store.today().ty || {}).pronlab) { bumpUse('pronlab'); Store.save(); } // upd367: „dni bez” na kafelku (nowy design)
    if (!PT) PT = { mode: 'hub' };
    screen = 'pronlab';
    const X = PT, L0 = pronLab();
    if (!L0.mig347) { const hasNew = L0.tests.some(t => t.steps); if (hasNew) L0.tests = L0.tests.filter(t => t.steps); L0.mig347 = 1; const lt = L0.tests[L0.tests.length - 1]; if (lt) L0.level = Math.max(L0.level || 0, lt.level); Store.save(); } // upd347: pierwszy test (ucięte nagrania) usunięty
    const last = L0.tests[L0.tests.length - 1];
    const head = '<header class="ex-head"><button class="btn" id="back">' + IC.back + (X.mode === 'test' || X.mode === 'drill' ? ' Przerwij ' : ' Wróć ') + K('Esc') + '</button><div class="ex-title"><b>Wymowa</b><span>' + (X.mode === 'test' ? 'test startowy · ok. 5 min' : X.mode === 'drill' ? 'ćwiczenie · 3 min' : last ? 'poziom W' + (L0.level || last.level) + ' · wzór brytyjski' : 'ocena wymowy') + '</span></div><span style="width:110px"></span></header>';
    let body = '', ctl = '';
    if (X.mode === 'hub') {
      if (!Pron.on()) {
        body = '<div class="pl-tag">OCENA WYMOWY</div><div class="pl-intro">Ocena wymowy potrzebuje klucza Azure. Wpisz go w <b>Ustawieniach → Lektor i dźwięk</b>. Bez klucza możesz ćwiczyć grę „pary dźwięków” (sprawdza tylko, czy zostałeś zrozumiany).</div>';
        ctl = '<button class="btn" id="plPairs">Pary dźwięków ' + K('P') + '</button><span style="flex:1"></span><button class="btn primary" id="plSet">Ustawienia ' + K('Enter') + '</button>';
      } else if (!last) {
        body = '<div class="pl-tag">NA POCZĄTEK</div><div class="pl-intro"><b>Krótki test wymowy — około 5 minut.</b><br>4 części od najłatwiejszej: słowa → zdania → intonacja → krótki akapit. Mikrofon włącza się sam; mów normalnym głosem, po chwili ciszy przejdzie dalej. Lektora usłyszysz dopiero po swojej próbie — test mierzy Twoją wymowę, nie naśladowanie.<br><br>Wynik: Twój poziom W1–W5 i mapa dźwięków, od których zaczniemy ćwiczenia.</div>';
        ctl = '<button class="btn" id="plPairs">Pary dźwięków ' + K('P') + '</button><span style="flex:1"></span><button class="btn primary" id="plStart">Zaczynamy test ' + K('Enter') + '</button>';
      } else {
        const days = Math.floor((Date.now() - last.at) / U.DAY);
        body = '<div class="pl-tag">' + (X.fresh ? 'WYNIK TESTU' : 'TWOJA WYMOWA') + ' · ' + new Date(last.at).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' }) + (last.dur ? ' · ' + Math.floor(last.dur / 60) + ' min ' + (last.dur % 60) + ' s' : '') + '</div>' + pronLevelHtml(last);
        const dn = X.done ? '<div class="pl-done">Ćwiczenie zakończone: <b>' + (X.done.avg ?? '—') + '</b> średnio z ' + X.done.n + ' nagrań.' + (X.done.up ? ' <b>Awans na W' + L0.level + '!</b>' : '') + '</div>' : '';
        const bad = Object.keys(L0.bad || {}).filter(w => L0.bad[w].n >= 2).sort((a, b) => L0.bad[b].n - L0.bad[a].n).slice(0, 6);
        body = body.replace('<div class="pl-res pl-res3">', dn + '<div class="pl-res pl-res3">') /* upd391: wcześniej zła nazwa — napis „Ćwiczenie zakończone” się nie pokazywał */ + (bad.length ? '<div class="pl-info">Twoje trudne słowa: ' + bad.map(w => '<b lang="en">' + esc(w) + '</b>').join(', ') + ' — wracają w ćwiczeniach.</div>' : '');
        ctl = '<button class="btn" id="plStart">' + (days >= 25 ? 'Test miesięczny ' : 'Powtórz test ') + K('T') + '</button><button class="btn" id="plPairs">Pary dźwięków ' + K('P') + '</button><span style="flex:1"></span><button class="btn primary" id="plDrill">Ćwicz 3 min ' + K('Enter') + '</button>';
      }
    } else if (X.mode === 'drill') {
      const it = pdItem(), cur = X.cur, col = v => v == null ? '' : v >= 80 ? 'ok' : v >= 60 ? 'mid' : 'no';
      const dots = '<span class="pl-dots">' + X.q.map((q, k) => '<i class="' + (k < X.i ? col(X.res[k]) || 'sk' : k === X.i ? 'cur' : '') + '"></i>').join('') + '</span>';
      const lab = X.chain ? 'ŁAŃCUCH · KROK ' + (X.chain.k + 1) + ' Z ' + X.chain.steps.length : X.q[X.i].kind === 'snd' ? 'DŹWIĘK · ' + esc(PT_SND[X.q[X.i].snd] || '') : X.q[X.i].kind === 'bad' ? 'TWOJE TRUDNE SŁOWO' : X.q[X.i].kind === 'w4' ? 'INTONACJA (wzór US)' : X.q[X.i].kind === 'w5' ? 'CZYTANIE' : 'ZDANIE Z TWOICH SŁÓWEK';
      const chainHtml = X.chain ? '<div class="pd-chain">' + X.chain.steps.map((t, k) => '<span class="pd-ch' + (X.chain.ok[k] === true ? ' done' : '') + (k === X.chain.k ? ' cur' : '') + '" lang="en">' + esc(t) + (X.chain.ok[k] === true ? ' ✓' : X.chain.ok[k] ? ' ·' : '') + '</span>').join('<em>→</em>') + '</div>' : '';
      let txt;
      if (cur && cur.r) { const toks = it.t.split(' '), ws = cur.r.words.filter(w => w.err !== 'Insertion'), same = ws.length === toks.length;
        txt = '<div class="pl-sent' + (toks.length > 14 ? ' para' : toks.length === 1 ? ' one' : '') + '" lang="en">' + (same ? toks.map((t, j) => '<span class="pw ' + col(ws[j].score) + (ws[j].err === 'Omission' ? ' om' : '') + '">' + esc(t) + '</span>').join(' ') : cur.r.words.map(w => '<span class="pw ' + col(w.score) + '">' + esc(w.w) + '</span>').join(' ')) + '</div>'; }
      else txt = '<div class="pl-sent' + (it.t.split(' ').length > 14 ? ' para' : it.t.split(' ').length === 1 ? ' one' : '') + '" lang="en">' + esc(it.t) + '</div>';
      let st;
      if (X.phase === 'rec') st = '<div class="pl-micbox"><div class="pl-mic on">' + IC.mic + '</div><div class="pl-say">MÓW TERAZ</div></div><div class="pl-lvl" id="ptLvl">' + '<b></b>'.repeat(9) + '</div>';
      else if (X.phase === 'prep') st = '<div class="pl-micbox"><div class="pl-mic wait">' + IC.mic + '</div><div class="pl-say wait">CZEKAJ…</div></div><div class="pl-st">Włączam mikrofon — jeszcze nie mów.</div>';
      else if (X.phase === 'busy') st = '<div class="pl-micbox"><div class="pl-mic off">' + IC.mic + '</div><div class="pl-say wait">NAGRANO</div></div><div class="pl-st">Oceniam…</div>';
      else if (X.phase === 'err') st = '<div class="pl-st err">Nie wyszło: ' + esc(X.err) + '</div>';
      else if (X.phase === 'show') {
        const bad = cur.r.words.filter(w => w.score != null && w.score < 80 && w.err !== 'Insertion').sort((a, b) => a.score - b.score);
        st = '<div class="pd-res"><span class="pl-ring sm"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" class="pl-r0"/><circle cx="18" cy="18" r="15" class="pl-r1" stroke-dasharray="' + (94.25 * cur.s / 100).toFixed(1) + ' 94.25" transform="rotate(-90 18 18)"/></svg><b>' + cur.s + '</b></span><div><b class="pd-v">' + (cur.s >= 80 ? 'Dobrze' : cur.s >= 60 ? 'Zrozumiałe' : 'Jeszcze nie') + (bad.length ? ' — ' + bad.length + (bad.length === 1 ? ' słowo' : bad.length < 5 ? ' słowa' : ' słów') + ' do szlifu' : '') + '</b>' +
          (it.lang === 'en-US' && cur.r.prosody != null ? '<div class="pd-sub">Intonacja ' + cur.r.prosody + ' · wymowa ' + cur.r.score + '</div>' : '') +
          (cur.r.completeness != null && cur.r.completeness < 70 ? '<div class="pd-sub err">Chyba nie wszystko nagrałem — odsłuchaj nagranie (O) i powtórz (Spacja).</div>' : '') + myWavHtml(cur.r.heard) + '</div></div>' + (X.how ? pdHowHtml(cur.r) : '');
      } else st = '<div class="pl-st">Za chwilę włączę mikrofon…</div>';
      body = '<div class="pl-top"><span class="pl-tag">' + lab + '</span>' + dots + '</div>' + chainHtml + '<div class="pl-mid">' + txt + st + '</div>';
      const after = X.phase === 'show' || X.phase === 'err', low = cur && (cur.s < 70 || ((pdWorst(cur.r) || {}).score ?? 100) < 60);
      ctl = (after ? '<button class="btn" id="ptListen" style="background:#D6DEEA;color:#2C4A72">' + IC.speaker + ' Wolno ' + K('S') + '</button>' : '') +
        (X.phase === 'show' && !X.how ? '<button class="btn" id="pdHow">Jak wymówić? ' + K('J') + '</button>' : '') +
        (X.phase === 'show' && !X.chain && low ? '<button class="btn" id="pdChain">Łańcuch ' + K('L') + '</button>' : '') + '<span style="flex:1"></span>' +
        (X.phase === 'rec' || X.phase === 'prep' ? '<button class="btn" id="ptStop">Gotowe ' + K('Enter') + '</button>' : after ? '<button class="btn" id="pdAgain">Jeszcze raz ' + K('Spacja') + '</button>' + (X.phase === 'show' ? '<button class="btn primary" id="pdNext">Dalej ' + K('Enter') + '</button>' : '<button class="btn" id="pdSkip">Pomiń ' + K('Alt+K') + '</button>') : '');
    } else {
      const it = PT_ITEMS[X.i], pi = it.part, inPart = PT_ITEMS.filter(x => x.part === pi), k = inPart.indexOf(it) + 1, cur = X.res[X.i];
      const parts = '<div class="pl-parts">' + PT_PARTS.map((n, p) => '<span class="' + (p + 1 < pi ? 'done' : p + 1 === pi ? 'cur' : '') + '"><i></i>' + n + '</span>').join('<em>·</em>') + '</div>';
      const prog = '<span class="pl-gr pl-prog"><b style="width:' + Math.round(100 * X.i / PT_ITEMS.length) + '%"></b></span>';
      const col = v => v == null ? '' : v >= 80 ? 'ok' : v >= 60 ? 'mid' : 'no';
      let txt;
      if (cur && cur.r && pi > 1) { // kolory na oryginalnym tekście (Azure zwraca słowa małymi literami, bez interpunkcji)
        const toks = it.t.split(' '), ws = cur.r.words.filter(w => w.err !== 'Insertion'), same = ws.length === toks.length;
        txt = '<div class="pl-sent' + (pi === 4 ? ' para' : '') + '" lang="en">' + (same ? toks.map((t, j) => '<span class="pw ' + col(ws[j].score) + (ws[j].err === 'Omission' ? ' om' : '') + '" title="' + ws[j].score + '">' + esc(t) + '</span>').join(' ')
          : cur.r.words.map(w => '<span class="pw ' + col(w.score) + (w.err === 'Omission' ? ' om' : '') + '" title="' + w.score + '">' + esc(w.w) + '</span>').join(' ')) + '</div>';
      }
      else txt = pi === 1 ? '<div class="pl-word ' + (cur && cur.r ? 'pw ' + col(cur.s) : '') + '" lang="en">' + esc(it.t) + '</div><div class="pl-ipa">' + esc(it.ipa) + ' · ' + esc(it.pl) + '</div>'
        : '<div class="pl-sent' + (pi === 4 ? ' para' : '') + '" lang="en">' + esc(it.t) + '</div><div class="pl-ipa">' + esc(it.pl) + '</div>';
      const st = X.phase === 'rec' ? '<div class="pl-micbox"><div class="pl-mic on">' + IC.mic + '</div><div class="pl-say">MÓW TERAZ</div></div><div class="pl-lvl" id="ptLvl">' + '<b></b>'.repeat(9) + '</div><div class="pl-st">' + (pi === 4 ? 'Czytaj cały akapit. Skończę, gdy będzie 2–3 s ciszy.' : 'Powiedz ' + (pi === 1 ? 'słowo' : 'zdanie') + ' — skończę po chwili ciszy albo naciśnij Enter.') + '</div>'
        : X.phase === 'prep' ? '<div class="pl-micbox"><div class="pl-mic wait">' + IC.mic + '</div><div class="pl-say wait">CZEKAJ…</div></div><div class="pl-lvl"></div><div class="pl-st">Włączam mikrofon — jeszcze nie mów.</div>'
        : X.phase === 'busy' ? '<div class="pl-micbox"><div class="pl-mic off">' + IC.mic + '</div><div class="pl-say wait">NAGRANO</div></div><div class="pl-st">Oceniam…</div>'
        : X.phase === 'err' ? '<div class="pl-st err">Nie wyszło: ' + esc(X.err) + '</div>'
        : X.phase === 'show' ? '<div class="pl-st"><b class="pw ' + col(cur.s) + '">' + cur.s + '</b> ' + (cur.s >= 80 ? 'dobrze' : cur.s >= 60 ? 'prawie' : 'do poprawy') + (it.lang === 'en-US' && cur.r.prosody != null ? ' · intonacja ' + cur.r.prosody : '') + '</div>' +
          (cur.r.completeness != null && cur.r.completeness < 70 ? '<div class="pl-st err">Chyba nie wszystko nagrałem (kompletność ' + cur.r.completeness + ') — odsłuchaj (O) i powtórz: Spacja.</div>' : '') + myWavHtml(cur.r.heard)
        : '<div class="pl-st">Za chwilę włączę mikrofon…</div>';
      body = '<div class="pl-top"><span class="pl-tag">TEST WYMOWY · CZĘŚĆ ' + pi + ' Z 4</span><span class="pl-cnt">' + (pi === 4 ? 'akapit' : (pi === 1 ? 'słowo ' : 'zdanie ') + k + ' z ' + inPart.length) + '</span></div>' + parts + prog + '<div class="pl-mid">' + txt + st + '</div>';
      const after = X.phase === 'show' || X.phase === 'err';
      ctl = (after ? '<button class="btn" id="ptListen" style="background:#D6DEEA;color:#2C4A72">' + IC.speaker + ' Posłuchaj ' + K('S') + '</button>' : '') + '<button class="btn" id="ptSkip">Pomiń ' + K('Alt+K') + '</button><span style="flex:1"></span>' +
        (X.phase === 'rec' || X.phase === 'prep' ? '<button class="btn" id="ptStop">Gotowe ' + K('Enter') + '</button>' : after ? '<button class="btn" id="ptAgain">Jeszcze raz ' + K('Spacja') + '</button>' + (X.phase === 'show' ? '<button class="btn primary" id="ptNext">Dalej ' + K('Enter') + '</button>' : '') : '');
    }
    app.innerHTML = '<div class="wrap narrow pl-wrap">' + head + '<main class="pl-card">' + body + '<div class="pl-ctl">' + ctl + '</div></main></div>';
    const back = () => { if (PT && PT.rec) { try { PT.rec.stop(); } catch (e) { } } const was = PT && PT.mode, wasG = PT && PT.guide; PT = null; if (wasG && GUIDE) return go('guide'); if (was === 'test' || was === 'drill') { PT = { mode: 'hub' }; return renderPronLab(); } go('home'); };
    $('#back').onclick = back;
    const on2 = (id, f) => { const b = $('#' + id); if (b) b.onclick = f; };
    on2('plStart', startPronTest); on2('plPairs', () => { PT = null; startPron(); }); on2('plSet', () => go('settings'));
    on2('ptSkip', () => ptNext(true)); on2('ptNext', () => ptNext(false)); on2('ptAgain', ptRecord); on2('ptStop', () => PT.rec && PT.rec.stop());
    on2('ptListen', () => { const it = PT.mode === 'drill' ? pdItem() : PT_ITEMS[PT.i]; Speech.speak(it.t, PT.mode === 'drill' ? 0.75 : undefined); });
    on2('plDrill', startPronDrill); on2('pdNext', pdNext); on2('pdAgain', pdRecord); on2('pdChain', pdChain); on2('pdSkip', () => { PT.cur = null; PT.chain = null; pdNext(); });
    on2('pdHow', async () => {
      const X0 = PT, cur = X0.cur; PT.how = {}; if (!cur) return renderPronLab();
      const w = pdWorst(cur.r);
      if (w && w.ph.length && !w.ph.some(p => p.p) && X0.wav && !X0.usTried) { // upd351: Azure nie podaje nazw głosek dla en-GB — pobieramy je z oceny en-US tego samego nagrania
        X0.usTried = true; X0.howBusy = true; renderPronLab();
        try { const us = await Pron.assess(X0.wav, pdItem().t, 'en-US'); const a = cur.r.words.filter(x => x.err !== 'Insertion'), b = us.words.filter(x => x.err !== 'Insertion');
          if (a.length === b.length) a.forEach((x, k) => { if (b[k].ph.length) x.ph = b[k].ph.map(p => ({ p: p.p, score: p.score })); }); } catch (e) { }
        X0.howBusy = false;
      }
      if (PT === X0) { PT.how = {}; renderPronLab(); }
    });
    keyHandler = e => {
      if (e.repeat) return;
      if (e.key === 'Escape') { e.preventDefault(); back(); return; }
      if (e.altKey && e.code === 'KeyK' && $('#ptSkip')) { e.preventDefault(); ptNext(true); return; }
      if (e.altKey && e.code === 'KeyK' && $('#pdSkip')) { e.preventDefault(); $('#pdSkip').click(); return; }
      if (plainKey(e, 'Space') && $('#pdAgain')) { e.preventDefault(); pdRecord(); return; }
      if (plainKey(e, 'KeyJ') && $('#pdHow')) { e.preventDefault(); $('#pdHow').click(); return; }
      if (plainKey(e, 'KeyL') && $('#pdChain')) { e.preventDefault(); pdChain(); return; }
      if (PT && PT.how && PT.how.w && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); const n = document.querySelectorAll('.ph-chips span').length; if (n) { PT.how.sel = (PT.how.sel + (e.key === 'ArrowRight' ? 1 : n - 1)) % n; renderPronLab(); } return; }
      if (e.key === 'Enter' && !onButton()) { const b = $('#pdNext') || $('#ptNext') || $('#ptStop') || $('#plStart.primary') || $('.pl-ctl .btn.primary'); if (b) { e.preventDefault(); b.click(); } return; }
      if (plainKey(e, 'Space') && $('#ptAgain')) { e.preventDefault(); ptRecord(); return; }
      if (plainKey(e, 'KeyS') && $('#ptListen')) { e.preventDefault(); $('#ptListen').click(); return; }
      if (plainKey(e, 'KeyT') && $('#plStart')) { e.preventDefault(); startPronTest(); return; }
      if (plainKey(e, 'KeyP') && $('#plPairs')) { e.preventDefault(); $('#plPairs').click(); }
    };
    /* nowy design (upd390) */
    nmod({ fn: 'pron', mode: X.mode, sub: X.mode === 'test' ? 'test · ok. 5 min' : X.mode === 'drill' ? 'ćwiczenie · 3 min' : '' }, () => renderPronLab());
    if (X.mode === 'drill' && X.phase === 'idle' && !X.kick) { X.kick = true; setTimeout(() => { if (PT === X && X.phase === 'idle') pdRecord(); }, 700); }
    if (X.mode === 'test' && X.phase === 'idle' && !X.kick) { X.kick = true; setTimeout(() => { if (PT === X && X.phase === 'idle') ptRecord(); }, 700); }
  }


  /* ================= upd347: WYMOWA — codzienne ćwiczenia (3 min), „Jak wymówić?”, łańcuch ================= */
  const SAPI_IPA = { aa: 'ɑː', ae: 'æ', ah: 'ʌ', ao: 'ɔː', aw: 'aʊ', ax: 'ə', ay: 'aɪ', b: 'b', ch: 'tʃ', d: 'd', dh: 'ð', eh: 'e', er: 'ɜː', ey: 'eɪ', f: 'f', g: 'g', h: 'h', ih: 'ɪ', iy: 'iː', jh: 'dʒ', k: 'k', l: 'l', m: 'm', n: 'n', ng: 'ŋ', ow: 'əʊ', oy: 'ɔɪ', p: 'p', r: 'r', s: 's', sh: 'ʃ', t: 't', th: 'θ', uh: 'ʊ', uw: 'uː', v: 'v', w: 'w', y: 'j', z: 'z', zh: 'ʒ', ax_r: 'ə' };
  const phIpa = p => { const k = String(p || '').toLowerCase(); return SAPI_IPA[k] || p; };
  const PH_HOW = {
    'θ': { u: 'lekko rozchylone, rozluźnione', j: 'czubek języka między zębami (widać go!)', d: 'dmuchnij powietrze przez język i zęby — bez głosu', b: 'mówisz „f” albo „s” („fink”, „sink”)', pl: 'jak sepleniące „s”', w: ['thin', 'three'] },
    'ð': { u: 'lekko rozchylone', j: 'czubek języka między zębami', d: 'jak θ, ale z głosem — język lekko drży', b: 'mówisz „d” albo „z” („dis”, „zis”)', pl: 'dźwięczne sepleniące „z”', w: ['the', 'this'] },
    'ɜː': { u: 'rozluźnione — ani uśmiech, ani dziobek', j: 'płasko na środku ust, czubek za dolnymi zębami', d: 'długie, zamyślone „yyy…”, ale bardziej otwarte', b: '„o” i „r” („wor-ld”, „bord”) — w wymowie brytyjskiej nie ma „r”', pl: 'długie „y” z luźnymi ustami', w: ['her', 'were'] },
    'æ': { u: 'szeroko otwarte, kąciki lekko w bok', j: 'nisko, czubek za dolnymi zębami', d: 'między „a” i „e” — jak „e” przy szeroko otwartych ustach', b: 'mówisz czyste „e” („bed” zamiast „bad”)', pl: 'otwarte „e” wpadające w „a”', w: ['cat', 'bad'] },
    'ʌ': { u: 'lekko otwarte, luźne', j: 'nisko, na środku', d: 'krótkie, płaskie „a”', b: 'mówisz „o” albo „u” („cop” zamiast „cup”)', pl: 'krótkie polskie „a”', w: ['cup', 'fun'] },
    'iː': { u: 'lekki uśmiech', j: 'wysoko z przodu', d: 'długie, napięte „i”', b: 'za krótkie — „live” zamiast „leave”', pl: 'długie „ii”', w: ['see', 'sheep'] },
    'ɪ': { u: 'luźne, bez uśmiechu', j: 'trochę niżej niż przy „i”', d: 'krótkie, luźne — między „i” a „y”', b: 'za długie albo czyste „i” („sheep” zamiast „ship”)', pl: 'polskie „y” w stronę „i”', w: ['it', 'ship'] },
    'w': { u: 'mocno zaokrąglone, w dziobek', j: 'tył języka w górę', d: 'krótkie „ł”, od razu przejdź w samogłoskę', b: 'mówisz „v” („very” i „wery” się mieszają)', pl: 'polskie „ł”', w: ['we', 'well'] },
    'v': { u: 'górne zęby lekko na dolnej wardze', j: 'luźno', d: 'dźwięczne „w” jak w polskim „woda”', b: 'zamieniasz na „w” angielskie („wery”)', pl: 'polskie „w”', w: ['very', 'van'] },
    'ŋ': { u: 'lekko otwarte', j: 'tył języka dotyka miękkiego podniebienia', d: 'dźwięk przez nos, jak w polskim „bank”', b: 'dodajesz „g” albo „k” na końcu („sing-g”, „sink”)', pl: 'jak „n” w „ręka” bez „k”', w: ['sing', 'long'] },
    'r': { u: 'lekko zaokrąglone', j: 'czubek uniesiony, NIE dotyka podniebienia, nie drga', d: 'miękkie „r” bez wibracji; na końcu słowa w brytyjskim znika', b: 'polskie wibrujące „r”', pl: 'bez wibracji, prawie jak „ł”', w: ['red', 'right'] },
    'l': { u: 'luźne', j: 'czubek za górnymi zębami, tył języka w górę (na końcu słowa)', d: 'na końcu „ciemne”, głębokie „l”', b: 'za jasne, polskie „l”', pl: 'trochę jak „ł”', w: ['all', 'feel'] },
    'ə': { u: 'całkiem luźne', j: 'w spoczynku', d: 'krótkie, słabe „y/e” — bez akcentu', b: 'czytasz pełną samogłoskę jak napisano', pl: 'bardzo krótkie „y”', w: ['about', 'a'] },
    'ɒ': { u: 'zaokrąglone, otwarte', j: 'nisko z tyłu', d: 'krótkie „o” z otwartymi ustami', b: 'za długie albo zamknięte „o”', pl: 'krótkie polskie „o”', w: ['hot', 'not'] },
    'ɔː': { u: 'mocno zaokrąglone', j: 'z tyłu', d: 'długie „oo”', b: 'za krótkie albo z „r”', pl: 'długie „o”', w: ['saw', 'more'] },
    'əʊ': { u: 'najpierw luźne, potem zaokrąglone', j: 'od środka w tył', d: 'dwugłoska „eł”', b: 'czyste polskie „o” („no” zamiast „neł”)', pl: 'jak „eł”', w: ['go', 'no'] },
    'eɪ': { u: 'lekki uśmiech', j: 'od średniej do wysokiej', d: 'dwugłoska „ej”', b: 'czyste „e”', pl: 'polskie „ej”', w: ['day', 'say'] },
    'z': { u: 'jak przy „s”', j: 'czubek za górnymi zębami', d: 'dźwięczne — gardło drga, także na końcu słowa', b: 'na końcu ubezdźwięczniasz („is” jak „is” z „s”)', pl: 'polskie „z”, utrzymane do końca', w: ['zoo', 'is'] },
    'd': { u: 'luźne', j: 'czubek na wałku za zębami', d: 'krótkie, dźwięczne także na końcu słowa', b: 'na końcu zamieniasz na „t” („worlt”)', pl: 'polskie „d”, nie „t”', w: ['do', 'good'] },
    't': { u: 'luźne', j: 'czubek na wałku za zębami (nie na zębach)', d: 'z lekkim wydechem na początku słowa', b: 'za miękkie, polskie „t” na zębach', pl: 'polskie „t” z dmuchnięciem', w: ['tea', 'top'] },
    'h': { u: 'otwarte', j: 'luźno', d: 'sam wydech, jak chuchanie na szybę', b: 'twarde polskie „ch”', pl: 'ciche „h” z wydechu', w: ['hi', 'house'] },
    'uː': { u: 'mocno zaokrąglone', j: 'wysoko z tyłu', d: 'długie „uu”', b: 'za krótkie', pl: 'długie „u”', w: ['you', 'food'] },
    'ʊ': { u: 'lekko zaokrąglone, luźne', j: 'wysoko z tyłu, luźno', d: 'krótkie, luźne „u”', b: 'za długie, napięte „uu”', pl: 'krótkie „u”', w: ['book', 'good'] }
  };
  const PD_BANK = {
    th: ['think', 'three', 'thank you', 'mouth', 'both', 'this', 'weather', 'brother', 'Thursday', 'I think so.', 'Thank you very much.', 'This is my brother.', 'Both of them think so.', 'The weather is better this month.'],
    ae: ['cat', 'black', 'have', 'man', 'bag', 'cup', 'bus', 'love', 'fun', 'I have a black cat.', 'My brother loves fun.', 'Can you help that man?', 'Run for the bus!'],
    ii: ['sheep', 'ship', 'leave', 'live', 'feel', 'fill', 'seat', 'sit', 'Please sit in this seat.', 'I live here, but I leave at six.', 'Did you feel it?', 'We need a bigger ship.'],
    wv: ['very', 'well', 'west', 'vest', 'wine', 'vine', 'world', 'We went to Venice.', 'Very well, thank you.', 'Will you visit us?', 'What a wonderful view!'],
    end: ['works', 'watched', 'asked', 'likes', 'missed', 'helped', 'played', 'She works and he watched.', 'I asked and she helped.', 'He likes it but missed it.', 'They played and laughed.'],
    ng: ['sing', 'long', 'thing', 'morning', 'singing', 'wrong', 'ring', "I'm singing in the morning.", 'Something is wrong.', 'It was a long evening.', 'Bring the young king.'],
    er: ['world', 'bird', 'work', 'learn', 'first', 'girl', 'heard', 'The first girl learned it.', 'I work all over the world.', 'Have you heard the bird?']
  };
  const PD_W4 = ['Did you see it?', 'Are you coming tonight?', 'Where do you live?', 'I need eggs, milk and bread.', 'We have red, green and blue.', "I didn't say that. She did!", "It's not my car, it's yours.", 'Really? I had no idea!', 'Could you help me, please?', 'What a beautiful day!', "You're from Poland, aren't you?", 'First we eat, then we talk.'];
  const PD_W5 = ['I usually get up at seven. Then I have coffee and read the news before work.', 'Last summer we went to the seaside. The weather was perfect and the water was warm.', 'My neighbour has a small garden. In the spring it is full of flowers and birds.', 'On Sundays I like to ride my bike. Sometimes I go thirty or forty kilometres.', 'Learning a language takes time. A few minutes every day is better than hours once a week.', 'The train was late again, so I called my friend and told her to start without me.'];
  PT_SND.er = '/ɜː/ (world, bird)'; PT_SND_TIP.er = 'usta luźne, język płasko, bez „r”';
  function pronWeak() {
    const L0 = pronLab(), T = L0.tests[L0.tests.length - 1], sn = Object.assign({}, T ? T.sounds : {});
    Object.keys(L0.snd || {}).forEach(k => { const a = L0.snd[k]; if (a.length >= 3) sn[k] = Math.round(a.reduce((x, y) => x + y, 0) / a.length); });
    return Object.keys(sn).filter(k => PD_BANK[k]).sort((a, b) => sn[a] - sn[b]).map(k => ({ k, v: sn[k] }));
  }
  function startPronDrill(guide) {
    const L0 = pronLab(), T = L0.tests[L0.tests.length - 1], lvl = L0.level || (T && T.level) || 2, weak = pronWeak().filter(x => x.v < 80).slice(0, 2), q = [];
    const pick = (arr, n) => U.shuffle(arr.slice()).slice(0, n);
    (weak.length ? weak : pronWeak().slice(0, 1)).forEach(x => pick(PD_BANK[x.k], 2).forEach(t => q.push({ t, snd: x.k, kind: 'snd' })));
    const hard = Object.keys(L0.bad || {}).filter(w => L0.bad[w].n >= 2).sort((a, b) => L0.bad[b].n - L0.bad[a].n).slice(0, 1); hard.forEach(t => q.push({ t, kind: 'bad' }));
    if (lvl >= 4) pick(PD_W4, 3).forEach(t => q.push({ t, kind: 'w4', lang: 'en-US' }));
    else { const own = WORDS.list.filter(w => D().cards[w.id] && w.s && w.s.indexOf('_') >= 0).map(w => w.s.replace('_', w.answers[0])).filter(s => s.split(' ').length <= (lvl >= 3 ? 12 : 7)); pick(own.length ? own : PD_W4, 3).forEach(t => q.push({ t: t.charAt(0).toUpperCase() + t.slice(1), kind: 'own' })); }
    if (lvl >= 5) pick(PD_W5, 1).forEach(t => q.push({ t, kind: 'w5' }));
    PT = { mode: 'drill', q, i: 0, res: [], phase: 'idle', at: Date.now(), how: null, chain: null, guide: guide === true };
    go('pronlab');
  }
  const pdItem = () => PT.chain ? { t: PT.chain.steps[PT.chain.k], lang: PT.q[PT.i].lang, kind: 'chain' } : PT.q[PT.i];
  async function pdRecord() {
    if (!PT || PT.mode !== 'drill') return;
    const it = pdItem(), X = PT; X.phase = 'prep'; X.err = ''; X.how = null; renderPronLab();
    const words = it.t.split(' ').length;
    try {
      X.rec = Pron.record(words > 14 ? 30000 : words > 3 ? 12000 : 5000, (lv, voice) => { const m = document.getElementById('ptLvl'); if (m) { m.classList.toggle('voice', !!voice); [...m.children].forEach((b, k) => b.style.height = Math.max(4, Math.round(lv * (10 + 18 * Math.sin((k + 1) * 1.3 + Date.now() / 120) ** 2))) + 'px'); } },
        words > 14 ? 2500 : words > 3 ? 1400 : 1100, () => { if (PT === X && X.phase === 'prep') { X.phase = 'rec'; renderPronLab(); } });
      const wav = await X.rec; X.rec = null; if (PT !== X) return;
      X.phase = 'busy'; renderPronLab();
      const r = await Pron.assess(wav, it.t, it.lang || 'en-GB'); if (PT !== X) return;
      X.wav = wav; X.wavLang = it.lang || 'en-GB'; keepWav(wav);
      const s = it.lang === 'en-US' && r.prosody != null ? Math.round((r.score + r.prosody) / 2) : r.score;
      X.cur = { r, s };
      pdLog(it, r, s);
      if (X.chain) { if (s >= 70) X.chain.ok[X.chain.k] = true; }
      X.phase = 'show'; renderPronLab();
    } catch (e) { X.rec = null; if (PT !== X) return; X.phase = 'err'; X.err = e.message || String(e); renderPronLab(); }
  }
  function pdLog(it, r, s) {
    const L0 = pronLab(); L0.att = L0.att || []; L0.snd = L0.snd || {}; L0.bad = L0.bad || {};
    L0.att.push({ at: Date.now(), t: it.t, s, acc: r.accuracy, flu: r.fluency, comp: r.completeness, pro: r.prosody, kind: it.kind, snd: it.snd || '' });
    if (L0.att.length > 1500) L0.att.splice(0, L0.att.length - 1500);
    if (it.snd && s != null) { const a = L0.snd[it.snd] = L0.snd[it.snd] || []; a.push(s); if (a.length > 20) a.shift(); }
    r.words.forEach(w => { const k = String(w.w || '').toLowerCase(); if (!k || w.score == null) return;
      if (w.score < 60) { const b = L0.bad[k] = L0.bad[k] || { n: 0 }; b.n++; b.last = Date.now(); if (b.n >= 2) b.was = 1; if (L0.mastered) delete L0.mastered[k]; }
      else if (w.score >= 80 && L0.bad[k]) { L0.bad[k].n--; if (L0.bad[k].n <= 0) { if (L0.bad[k].was) (L0.mastered = L0.mastered || {})[k] = Date.now(); delete L0.bad[k]; } } });
    Store.save();
  }
  function pdNext() {
    const X = PT; if (X.rec) { try { X.rec.stop(); } catch (e) { } }
    if (X.chain) { const ch = X.chain; ch.tries = ch.tries || []; ch.tries[ch.k] = (ch.tries[ch.k] || 0) + 1;
      if (!ch.ok[ch.k] && ch.tries[ch.k] >= 3) ch.ok[ch.k] = 'skip'; // po 3 próbach krok zaliczony warunkowo — nie męczymy w kółko
      if (X.chain.ok[X.chain.k] && X.chain.k < X.chain.steps.length - 1) { X.chain.k++; X.cur = null; X.phase = 'idle'; renderPronLab(); return setTimeout(() => PT === X && X.phase === 'idle' && pdRecord(), 600); }
      if (X.chain.ok[X.chain.steps.length - 1]) { X.chain = null; } else { X.cur = null; X.phase = 'idle'; renderPronLab(); return setTimeout(() => PT === X && X.phase === 'idle' && pdRecord(), 600); } }
    X.res[X.i] = X.cur ? X.cur.s : null; X.cur = null; X.i++;
    if (X.i >= X.q.length || Date.now() - X.at > 3.5 * 60000) return pdFinish();
    X.phase = 'idle'; renderPronLab(); setTimeout(() => PT === X && X.phase === 'idle' && pdRecord(), 600);
  }
  function pdChain() {
    const X = PT, it = X.q[X.i], w = it.t.replace(/[.!?]$/, '').split(' ');
    let steps;
    const wst = X.cur && pdWorst(X.cur.r), wi = wst ? w.findIndex(t => t.toLowerCase().replace(/[^a-z']/g, '') === String(wst.w).toLowerCase().replace(/[^a-z']/g, '')) : -1;
    if (w.length > 2 && wst && wst.score < 60 && wi >= 0) { // zdanie z jednym słabym słowem: słowo → od niego do końca → całe zdanie
      steps = [w[wi].replace(/[.,!?]$/, '')]; for (let st0 = wi; st0 > 0; st0 -= 2) { const ch = w.slice(st0).join(' '); if (ch !== steps[steps.length - 1]) steps.push(ch); } if (steps[steps.length - 1] !== it.t) steps.push(it.t);
    } else if (w.length > 2) { steps = []; for (let n = Math.min(2, w.length); n < w.length; n += 2) steps.push(w.slice(-n).join(' ')); steps.push(it.t); } // zdanie: od końca
    else { const worst = pdWorst(X.cur.r), ph = worst && worst.ph.length ? worst.ph.slice().sort((a, b) => a.score - b.score)[0] : null, H = ph && PH_HOW[phIpa(ph.p)]; steps = (H ? H.w.slice() : []).concat([it.t]); }
    X.chain = { steps, k: 0, ok: [] }; X.cur = null; X.how = null; X.phase = 'idle'; renderPronLab(); setTimeout(() => PT === X && X.phase === 'idle' && pdRecord(), 600);
  }
  const pdWorst = r => r.words.filter(w => w.score != null && w.err !== 'Insertion').sort((a, b) => a.score - b.score)[0];
  function pdFinish() {
    const L0 = pronLab(), v = PT.res.filter(x => x != null), avg = v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null;
    // awans: średnia ≥80 z ostatnich 20 prób i żaden dźwięk <70
    const last = (L0.att || []).slice(-20), la = last.length >= 20 ? Math.round(last.reduce((a, b) => a + (b.s || 0), 0) / last.length) : 0, low = pronWeak().filter(x => x.v < 70);
    let up = false; if (la >= 80 && !low.length && (L0.level || 1) < 6 && (L0.lastUp || 0) < Date.now() - 7 * U.DAY) { L0.level = (L0.level || 1) + 1; L0.lastUp = Date.now(); up = true; }
    L0.days = L0.days || {}; L0.days[U.dayKey()] = (L0.days[U.dayKey()] || 0) + Math.round((Date.now() - PT.at) / 1000); Store.save();
    if (PT.guide && GUIDE) { const ok = v.filter(x => x >= 80).length; PT = null; if (up) setTimeout(() => toast('Awans wymowy na W' + L0.level + '!'), 300); return guideStepDone({ total: v.length, correct: ok, xp: v.length * 8 }); }
    PT = { mode: 'hub', done: { avg, n: v.length, up } }; renderPronLab();
  }
  function pdHowHtml(r) {
    const worst = pdWorst(r); if (!worst) return '';
    const ph = (worst.ph || []).map(p => ({ p: phIpa(p.p), score: p.score }));
    if (PT.how == null || PT.how.w !== worst.w) PT.how = { w: worst.w, sel: ph.length ? ph.indexOf(ph.slice().sort((a, b) => a.score - b.score)[0]) : -1 };
    const sel = ph[PT.how.sel], H = sel && PH_HOW[sel.p], col = v => v >= 80 ? 'ok' : v >= 60 ? 'mid' : 'no';
    return '<div class="ph-how"><div class="ph-top"><b class="ph-w" lang="en">' + esc(worst.w) + '</b><span class="ph-chips">' + ph.map((p, k) => '<span class="' + col(p.score) + (k === PT.how.sel ? ' sel' : '') + '">' + esc(p.p || '·') + '<small>' + p.score + '</small></span>').join('') + '</span></div>' +
      (PT.howBusy ? '<div class="ph-warn">Sprawdzam głoski…</div>' : H ? '<ol class="ph-steps"><li><b>Usta:</b> ' + H.u + '</li><li><b>Język:</b> ' + H.j + '</li><li><b>Dźwięk:</b> ' + H.d + '</li></ol><div class="ph-warn">⚠ Częsty błąd Polaków: ' + H.b + '. Po polsku: <i>' + H.pl + '</i>.</div>'
        : '<div class="ph-warn">' + (sel && sel.p ? 'Głoska <b>' + esc(sel.p) + '</b> — posłuchaj wolno (S) i powtórz łańcuchem (L).' : 'Posłuchaj wolno (S) i powtórz łańcuchem (L) — najpierw samo słowo, potem w zdaniu.') + '</div>') + '</div>';
  }


  /* ================= upd352: WYMOWA — wykresy (Statystyki → Wymowa, mały wykres 14 dni) ================= */
  function prDaily(from) { // średnie dzienne z ćwiczeń: { dayKey: {s, acc, flu, pro, n} }
    const out = {}; (pronLab().att || []).forEach(a => { if (a.at < from) return; const k = U.dayKey(a.at), o = out[k] = out[k] || { s: [], acc: [], flu: [], pro: [] };
      if (a.s != null) o.s.push(a.s); if (a.acc != null) o.acc.push(a.acc); if (a.flu != null) o.flu.push(a.flu); if (a.pro != null) o.pro.push(a.pro); });
    Object.keys(out).forEach(k => { const o = out[k]; ['s', 'acc', 'flu', 'pro'].forEach(f => o[f] = ptAvg(o[f])); });
    return out;
  }
  function prLine(days, series, o) { // days: [dayKey], series: [{v:[..|null], c, w}], o: {w,h,min,max,tests:[{i,v}],labels:bool}
    const W = o.w, H = o.h, L = o.L ?? 40, R = 14, T = 14, B = o.labels === false ? 10 : 26, n = days.length, mn = o.min, mx = o.max;
    const X = i => L + (W - L - R) * (n > 1 ? i / (n - 1) : 0.5), Y = v => T + (H - T - B) * (1 - (Math.max(mn, Math.min(mx, v)) - mn) / (mx - mn));
    let g = (o.grid || []).map(v => '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" stroke="#CFC9C1"' + (v === 80 && o.dash80 ? ' stroke-dasharray="4 4"' : '') + '/>' + (L > 20 ? '<text x="' + (L - 7) + '" y="' + (Y(v) + 4).toFixed(1) + '" font-size="11" text-anchor="end" fill="#8A8178">' + v + '</text>' : '<text x="' + (W - R) + '" y="' + (Y(v) - 4).toFixed(1) + '" font-size="10" text-anchor="end" fill="#8A8178">' + v + '</text>')).join('');
    series.forEach(s => { let seg = '', pts = ''; s.v.forEach((v, i) => { if (v == null) return; seg += (seg ? ' L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); if (s.dots) pts += '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="' + (s.dots) + '" fill="' + s.c + '"/>'; });
      if (seg) g += '<path d="' + seg + '" fill="none" stroke="' + s.c + '" stroke-width="' + (s.w || 2.5) + '" stroke-linejoin="round" stroke-linecap="round"/>' + pts; });
    (o.tests || []).forEach(t => { g += '<circle cx="' + X(t.i).toFixed(1) + '" cy="' + Y(t.v).toFixed(1) + '" r="' + (o.small ? 5.5 : 8) + '" fill="#E3DED7" stroke="#2F4F7F" stroke-width="' + (o.small ? 2.2 : 3) + '"/>' + (o.small ? '' : '<text x="' + Math.max(L + 22, Math.min(W - R - 22, X(t.i))).toFixed(1) + '" y="' + Math.max(11, Y(t.v) - 13).toFixed(1) + '" font-size="12" font-weight="700" text-anchor="middle" fill="#2F4F7F">test ' + t.v + '</text>'); });
    if (o.labels !== false) { const idx = n <= 1 ? [0] : [0, Math.round((n - 1) / 3), Math.round(2 * (n - 1) / 3), n - 1];
      g += [...new Set(idx)].map(i => '<text x="' + X(i).toFixed(1) + '" y="' + (H - 7) + '" font-size="11" text-anchor="middle" fill="#8A8178">' + new Date(days[i] + 'T12:00:00').toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' }) + '</text>').join(''); }
    if (o.ticks) g += days.map((k, i) => '<rect x="' + (X(i) - 1.5).toFixed(1) + '" y="' + (H - 6) + '" width="3" height="3" rx="1.5" fill="' + (o.ticks[i] ? '#5A84BC' : '#CFC9C1') + '"/>').join('');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" preserveAspectRatio="' + (o.fit ? 'xMidYMid meet' : 'none') + '" style="display:block;max-height:' + H + 'px">' + g + '</svg>';
  }
  function prDays(n) { const out = [], t0 = U.startOfDay(); for (let i = n - 1; i >= 0; i--) out.push(U.dayKey(U.addDays(t0, -i))); return out; }
  function pronMiniHtml() {
    const days = prDays(14), dd = prDaily(U.addDays(U.startOfDay(), -13)), vals = days.map(k => dd[k] ? dd[k].s : null), have = vals.filter(v => v != null).length;
    const L0 = pronLab(), tests = L0.tests.map(t => ({ i: days.indexOf(U.dayKey(t.at)), v: t.score })).filter(t => t.i >= 0);
    const last7 = ptAvg(vals.slice(7)), prev7 = ptAvg(vals.slice(0, 7)), d = last7 != null && prev7 != null ? last7 - prev7 : null;
    const head = '<div class="pm-h"><span>OSTATNIE 14 DNI</span>' + (last7 != null ? '<span class="pm-k">7 dni: <b>' + last7 + '</b>' + (d ? ' <b class="' + (d > 0 ? 'up' : 'dn') + '">' + (d > 0 ? '+' : '') + d + '</b>' : '') + '</span>' : '') + '</div>';
    if (have < 3) return '<div class="pm14">' + head + '<div class="pm-empty">Wykres pojawi się po 3 dniach ćwiczeń (masz ' + have + ').</div></div>';
    return '<div class="pm14">' + head + prLine(days, [{ v: vals, c: '#5A84BC', dots: 2.6 }], Object.assign({ w: 300, h: 100, min: 60, max: 100, grid: [80], dash80: true, L: 10, labels: false, tests, small: true, ticks: vals.map(v => v != null) }, uiNewOn() ? { w: 640, h: 84, fit: true } : {})) + '<div class="pm-f">○ test · kropki = dni z ćwiczeniem</div></div>';
  }
  function pronStatsHtml(mode) {
    const L0 = pronLab(), n = mode === 'all' ? Math.max(14, Math.min(365, daysBetween(L0.tests.length ? U.startOfDay(L0.tests[0].at) : U.startOfDay(), U.startOfDay()) + 1)) : mode === 'month' ? 30 : 14;
    const days = prDays(n), dd = prDaily(U.addDays(U.startOfDay(), -(n - 1))), col = f => days.map(k => dd[k] ? dd[k][f] : null);
    if (!L0.tests.length) return '<div class="prs-empty">Zrób test wymowy (Wymowa → Enter) — wtedy pojawią się tu wykresy postępów.</div>';
    const first = L0.tests[0], last = L0.tests[L0.tests.length - 1], prevT = L0.tests[L0.tests.length - 2];
    const all7 = prDaily(U.addDays(U.startOfDay(), -13)), d14 = prDays(14), s7 = ptAvg(d14.slice(7).map(k => all7[k] && all7[k].s)), p7 = ptAvg(d14.slice(0, 7).map(k => all7[k] && all7[k].s));
    const dlt = (a, b) => a != null && b != null && a !== b ? '<em class="' + (a > b ? 'up' : 'dn') + '">' + (a > b ? '+' : '') + (a - b) + '</em>' : '';
    const nAtt = (L0.att || []).length, dWith = days.filter(k => dd[k]).length;
    const kpi = '<div class="prs-kpi"><div>Poziom<b>W' + (L0.level || last.level) + '</b></div><div>Ostatnie 7 dni<b>' + (s7 ?? '—') + dlt(s7, p7) + '</b></div><div>Ostatni test<b>' + last.score + (prevT ? dlt(last.score, prevT.score) : '') + '</b></div><div>Nagrań<b>' + nAtt + '</b></div><div>Dni z wymową<b>' + dWith + ' z ' + n + '</b></div></div>';
    const tests = L0.tests.map(t => ({ i: days.indexOf(U.dayKey(t.at)), v: t.score })).filter(t => t.i >= 0);
    const main = '<div class="prs-card prs-main"><div class="prs-tag"><span>WYNIK WYMOWY · ŚREDNIA DZIENNA Z ĆWICZEŃ I TESTY</span><span>' + n + ' dni</span></div>' + kpi +
      (dWith + tests.length ? prLine(days, [{ v: col('s'), c: '#5A84BC', dots: 3, w: 3 }], { w: 640, h: 215, min: 50, max: 100, grid: [50, 60, 70, 80, 90, 100], tests }) : '<div class="prs-empty">Brak ćwiczeń w tym okresie.</div>') + '</div>';
    const cur = {}; pronWeak().forEach(x => cur[x.k] = x.v);
    const sk = Object.keys(PT_SND).filter(k => cur[k] != null).sort((a, b) => cur[a] - cur[b]);
    const snd = '<div class="prs-card"><div class="prs-tag"><span>DŹWIĘKI · TERAZ I START</span><span>| = test startowy</span></div><div class="prs-snd">' + sk.map(k => { const a = first.sounds[k], b = cur[k];
      return '<span>' + esc(PT_SND[k]) + '</span><span class="pl-gr prs-gr"><b style="width:' + b + '%"></b>' + (a != null ? '<u style="left:' + a + '%"></u>' : '') + '</span><span class="pl-v">' + b + '</span><span class="prs-d' + (a != null && b > a ? ' up' : '') + '">' + (a == null ? 'nowy' : b > a ? '+' + (b - a) : b < a ? '−' + (a - b) : '0') + '</span>'; }).join('') + '</div>' +
      (sk[0] ? '<div class="small-note">Najsłabszy: ' + esc(PT_SND[sk[0]]) + ' — na początek następnego ćwiczenia.</div>' : '') + '</div>';
    const l3 = [{ v: col('acc'), c: '#5A84BC', n: 'Dokładność' }, { v: col('flu'), c: '#9DB7DA', n: 'Płynność' }, { v: col('pro'), c: '#2F4F7F', n: 'Intonacja' }];
    const lines = '<div class="prs-card"><div class="prs-tag"><span>DOKŁADNOŚĆ · PŁYNNOŚĆ · INTONACJA</span></div>' + prLine(days, l3, { w: 300, h: 135, min: 50, max: 100, grid: [60, 80, 100], labels: false, L: 30 }) +
      '<div class="prs-leg">' + l3.map(s => { const v = s.v.filter(x => x != null); return '<span><i style="background:' + s.c + '"></i>' + s.n + ' <b>' + (v.length ? v[v.length - 1] : '—') + '</b></span>'; }).join('') + '</div></div>';
    const mins = days.map(k => Math.round((((D().days[k] || {}).secBy || {}).pron || 0) / 60)), mmax = Math.max(6, ...mins), bw = 270 / n;
    const bars = '<svg viewBox="0 0 310 150" width="100%" style="display:block">' + mins.map((m, i) => m ? '<rect x="' + (34 + i * bw).toFixed(1) + '" y="' + (130 - m / mmax * 115).toFixed(1) + '" width="' + Math.max(2, bw - 4).toFixed(1) + '" height="' + (m / mmax * 115).toFixed(1) + '" rx="3" fill="#5A84BC"/>' : '<rect x="' + (34 + i * bw).toFixed(1) + '" y="128" width="' + Math.max(2, bw - 4).toFixed(1) + '" height="2" rx="1" fill="#CFC9C1"/>').join('') +
      '<line x1="30" x2="306" y1="' + (130 - 3 / mmax * 115).toFixed(1) + '" y2="' + (130 - 3 / mmax * 115).toFixed(1) + '" stroke="#9C958C" stroke-dasharray="4 4"/><text x="26" y="' + (134 - 3 / mmax * 115).toFixed(1) + '" font-size="11" text-anchor="end" fill="#6b645d">3</text></svg>';
    const minC = '<div class="prs-card"><div class="prs-tag"><span>MINUTY WYMOWY DZIENNIE</span><span>cel 3 min</span></div>' + bars + '</div>';
    const bad = Object.keys(L0.bad || {}).filter(w => L0.bad[w].n >= 2), mst = Object.keys(L0.mastered || {}).sort((a, b) => L0.mastered[b] - L0.mastered[a]).slice(0, 12);
    const words = '<div class="prs-card prs-words"><div class="prs-tag"><span>TRUDNE SŁOWA</span></div><b>Opanowane: ' + Object.keys(L0.mastered || {}).length + '</b><div class="prs-wl">' + (mst.length ? mst.map(w => '<span class="ok" lang="en">' + esc(w) + '</span>').join('') : '<span class="none">jeszcze żadne</span>') + '</div><b>Do ćwiczenia: ' + bad.length + '</b><div class="prs-wl">' + (bad.length ? bad.slice(0, 12).map(w => '<span lang="en">' + esc(w) + '</span>').join('') : '<span class="none">brak</span>') + '</div></div>';
    return '<div class="prs"><div class="prs-top">' + main + snd + '</div><div class="prs-bot">' + lines + minC + words + '</div></div>';
  }

  /* ================= PRZEGLĄD POZIOMU (np. A1): wpisz → „Umiem” albo do nauki ================= */
  let SW = null;
  const swIn = lvl => lvl === 'pv' ? (w => isPV(w) && !w.custom) : (w => w.lvl === lvl && !w.custom);
  const swName = lvl => lvl === 'pv' ? 'phrasal verbs' : L[lvl];
  const swLearn = (X, w) => X.lvl === 'pv' ? (!w || w.lvl < levels().vocab) : X.lvl < levels().vocab;
  const sweepWords = lvl => { const sw = D().swept || {}, f = swIn(lvl); return WORDS.list.filter(w => f(w) && !D().cards[w.id] && !sw[w.id]); };
  function sweepLeft(lvl) { return sweepWords(lvl).length; }
  function startSweep(lvl, from) {
    const list = U.shuffle(sweepWords(lvl)).slice(0, 40);
    if (!list.length) { toast('Wszystkie słowa ' + swName(lvl) + ' już przejrzane.'); return; }
    S = null;
    SW = { lvl, from: from || 'play', list, i: 0, phase: 'q', res: '', ans: '', known: 0, learn: 0, total: WORDS.list.filter(swIn(lvl)).length };
    go('sweep');
  }
  function sweepMarkKnown(w) { const now = Date.now(); knownFamily(w.id).forEach(x => { D().cards[x] = Object.assign({ reps: 0, lapses: 0, added: now }, D().cards[x] || {}, { state: 'known', knownAt: now }); }); }
  /* Challenge: AI ocenia, czy odpowiedź uznana za złą też pasuje (jak challenge w tenisie); uznana → zapamiętana jako dobra */
  async function sweepChallenge() {
    const X = SW; if (!X || X.busy || X.res !== 'bad' || !X.ans) return;
    const w = X.list[X.i], i = X.i;
    X.busy = true; renderSweep();
    let ai;
    try { const r = await AI.checkAnswer(w, X.ans); ai = { ok: r.acceptable, expl: r.explanation, m: AI.lastModel() }; }
    catch (e) { ai = { ok: false, expl: 'Nie udało się sprawdzić: ' + AI.humanError(e), m: '' }; }
    if (SW !== X || X.i !== i) return;
    X.busy = false; X.ai = ai;
    if (ai.ok) { X.res = 'ok'; const ao = D().altOk = D().altOk || {}; ao[w.id] = (ao[w.id] || []).concat([X.ans.toLowerCase()]); Store.save(); Sound.play('ok'); }
    renderSweep();
  }
  function sweepDecide(known) {
    const X = SW, w = X.list[X.i];
    let undo = null;
    if (known) {
      const prev = {}; knownFamily(w.id).forEach(x => { prev[x] = D().cards[x] ? Object.assign({}, D().cards[x]) : null; });
      sweepMarkKnown(w); X.known++;
      undo = () => { // upd489: przypadkowe „Umiem” w Przeglądzie da się cofnąć — słowo wraca na ekran
        Object.keys(prev).forEach(x => { if (prev[x]) D().cards[x] = prev[x]; else delete D().cards[x]; });
        if (SW === X) { X.known = Math.max(0, X.known - 1); X.i = Math.max(0, X.i - 1); X.phase = 'q'; X.res = ''; X.ans = ''; X.ai = null; X.busy = false; }
        Store.save(); if (screen === 'sweep') renderSweep();
      };
    }
    else if (swLearn(X, w)) { playMiss(w.id); X.learn++; }
    else { (D().swept = D().swept || {})[w.id] = 1; X.learn++; } // poziom bieżący i wyższe: nieznane zostają w zwykłej kolejce nowych słów
    const t = Store.today(); if (X.res !== 'bad') { t.total++; t.correct++; } else t.total++;
    progress(); Store.save();
    X.i++; X.phase = 'q'; X.res = ''; X.ans = ''; X.ai = null; X.busy = false;
    renderSweep();
    if (undo) toast('„' + w.answers[0] + '” — oznaczone jako znane.', { label: 'Cofnij', fn: undo });
  }
  function renderSweep() {
    screen = 'sweep';
    const X = SW; if (!X) return go('home');
    const done = X.i >= X.list.length, seen = X.total - sweepLeft(X.lvl);
    const head = '<header class="ex-head"><button class="btn" id="swEnd">' + IC.back + ' Zakończ ' + K('Esc') + '</button>' +
      '<div class="ex-title"><b>Przegląd ' + swName(X.lvl) + '</b><span>przejrzane ' + seen + ' z ' + X.total + ' · ta porcja ' + Math.min(X.i + (done ? 0 : 1), X.list.length) + '/' + X.list.length + '</span></div>' +
      '<div class="combo raised">Znam: ' + X.known + '</div></header>';
    let body;
    if (done) {
      body = '<main class="ex-card raised"><h1 style="font-size:34px">Porcja przejrzana</h1><p class="muted" style="font-size:18px;margin:0">Znasz <b>' + X.known + '</b> · ' + (swLearn(X) ? 'do nauki' : 'zostaje w nowych słowach') + ' <b>' + X.learn + '</b> · zostało ' + sweepLeft(X.lvl) + ' słów ' + swName(X.lvl) + '</p>' +
        '<div class="row center" style="gap:16px">' + (sweepLeft(X.lvl) ? '<button class="btn big primary" id="swMore">Kolejna porcja ' + K('Enter') + '</button>' : '') + '<button class="btn big" id="swBack">Wróć ' + K('Esc') + '</button></div></main>';
    } else {
      const w = X.list[X.i], show = X.phase === 'show';
      const aiLine = X.ai ? '<div class="fb ' + (X.ai.ok ? 'ok' : 'bad') + ' sw-ai" role="status" style="max-width:600px">' + (X.ai.ok ? IC.check : IC.alert) + '<span><b>Challenge: ' + (X.ai.ok ? 'uznane ✓' : 'nie uznane') + '</b> ' + aiTag(X.ai.m) + '<br>' + qaFmt(X.ai.expl) + '</span></div>' : '';
      const fb = !show ? '' : X.busy ? '<div class="checking"><span class="spinner"></span>AI sprawdza Twoją odpowiedź…</div>' : (X.ai && X.ai.ok) ? aiLine : X.res === 'bad'
        ? '<div class="fb bad" role="status" style="max-width:600px">' + IC.alert + '<span>' + (X.ans ? 'Ty: <s>' + esc(X.ans) + '</s> → ' : '') + 'Poprawnie: <b>' + esc(w.answers[0]) + '</b> · ' + (swLearn(X, w) ? 'trafi do nauki' : 'zostaje w kolejce nowych słów') + '</span></div>' + aiLine
        : '<div class="fb ok" role="status" style="max-width:600px">' + IC.check + '<span><b>' + (X.res === 'typo' ? 'Prawie — literówka.' : 'Dobrze!') + '</b> ' + esc(w.answers[0]) + '</span></div>';
      const btns = !show
        ? '<div class="row center" style="gap:14px"><button class="btn" id="swIdk">Nie wiem ' + K('Alt+W') + '</button><button class="btn primary" id="swOk">Sprawdź ' + K('Enter') + '</button></div><div class="small-note">' + K('Enter') + ' przy pustym polu = nie wiem</div>'
        : X.busy ? ''
        : X.res === 'bad'
          ? '<div class="row center" style="gap:14px">' + (X.ans && !X.ai && AI.enabled() ? '<button class="btn chal-btn" id="swChal" title="Challenge — AI sprawdzi (C). Uważasz, że Twoja odpowiedź też jest dobra? AI oceni i wyjaśni." aria-label="Challenge — AI sprawdzi (C)">?!</button>' : '') + '<button class="btn primary" id="swNext">Dalej ' + K('Enter') + '</button></div>'
          : '<div class="row center" style="gap:14px"><button class="btn" id="swLearn">Jeszcze poćwiczę ' + K('N') + '</button><button class="btn primary" id="swKnow">Umiem — nie pokazuj ' + K('Enter') + '</button></div>';
      body = '<main class="ex-card raised"><div class="prompt-word race-word">' + esc(plNoLeak(w.pl, w.answers)) + '</div>' + exSentHtml(w, !show, 'ex-s race-ex') + fb +
        '<div class="answer-box"><label for="ans">Po angielsku</label><input id="ans" class="answer" autocomplete="off" spellcheck="false" autocapitalize="off"' + (show ? ' disabled value="' + esc(X.ans) + '"' : '') + '></div>' + btns + '</main>';
    }
    app.innerHTML = '<div class="wrap narrow">' + head + body + '</div>';
    const back = () => { const f = X.from; SW = null; f === 'words' ? go('words', 'rev') : go(f === 'stats' ? 'stats' : 'play'); };
    $('#swEnd').onclick = back;
    if ($('#swBack')) $('#swBack').onclick = back;
    if ($('#swMore')) $('#swMore').onclick = () => startSweep(X.lvl, X.from);
    const check = idk => {
      const w = X.list[X.i], a = idk ? '' : ($('#ans').value || '').trim();
      if (!a && !idk) idk = true;
      const m = a ? matchAnswer(w.answers, a) : 'wrong';
      const alt = a && altOkList(w).indexOf(a.toLowerCase()) >= 0;
      X.ans = a; X.res = m === 'exact' || alt ? 'ok' : m === 'typo' ? 'typo' : 'bad'; X.phase = 'show'; X.ai = null;
      if (X.res !== 'bad') Sound.play('ok');
      renderSweep();
    };
    if ($('#swOk')) $('#swOk').onclick = () => check(false);
    if ($('#swIdk')) $('#swIdk').onclick = () => check(true);
    if ($('#swNext')) $('#swNext').onclick = () => sweepDecide(false);
    if ($('#swChal')) $('#swChal').onclick = sweepChallenge;
    if ($('#swLearn')) $('#swLearn').onclick = () => sweepDecide(false);
    if ($('#swKnow')) $('#swKnow').onclick = () => sweepDecide(true);
    nmod({ fn: 'sweep' }, () => renderSweep()); // upd484: nowy design
    const inp = $('#ans'); if (inp && !inp.disabled) inp.focus();
    keyHandler = e => {
      if (e.repeat) return;
      if (e.key === 'Escape') { e.preventDefault(); back(); return; }
      if (done) { if (e.key === 'Enter' && $('#swMore')) { e.preventDefault(); $('#swMore').click(); } return; }
      if (X.phase === 'q') { if (e.altKey && e.code === 'KeyW' && $('#swIdk')) { e.preventDefault(); $('#swIdk').click(); return; } if (e.key === 'Enter') { e.preventDefault(); check(false); } return; }
      if (e.key === 'Enter') { e.preventDefault(); ($('#swKnow') || $('#swNext')).click(); return; }
      if (plainKey(e, 'KeyN') && $('#swLearn')) { e.preventDefault(); $('#swLearn').click(); }
      if (plainKey(e, 'KeyC') && $('#swChal')) { e.preventDefault(); $('#swChal').click(); }
    };
  }
  function startPlay(type) {
    const note = gameNote(type);
    if (note) { toast('Ta gra jest teraz niedostępna: ' + note + '.'); return; }
    if (type === 'race') return startRacePlay();
    if (type === 'pron') return startPron(false);
    if (type === 'pairs') return go('pairs');
    if (type === 'flight') return go('flight');
    const lm = playLimits(), lim = lm.min || lm.q ? lm : null;
    if (type === 'yg') { newSession({ play: 'yg', lim }); return go('yg'); }
    newSession({ play: type, lim, queue: buildPlayQueue(type, 15, []) });
    if (!S.queue.length) { S = null; toast('Za mało materiału do tej gry — poucz się najpierw trochę słówek.'); return; }
    go('exercise');
  }
  function startRacePlay(keep) {
    if (keep) { S = keep; S.paused = false; } else newSession({ play: 'race' });
    S.race = { left: raceSec(), sec: raceSec(), list: U.shuffle(learnedWords()), idx: 0, hits: 0, misses: [], phase: 'q' };
    go('race');
  }
  function buildPlayQueue(type, n, avoid) {
    let ids = [];
    if (type === 'text') {
      const T = (D().texts || {})[S && S.playText];
      ids = T ? textStats(T).ids.concat(textSentenceIds(T)) : [];
    } else if (type === 'error') {
      const gl = levels().grammar;
      GRAMMAR.forEach((g, gi) => {
        if (Math.abs(g.lvl - gl) > 1) return;
        for (let wi = 1; wi < g.options.length; wi++) { if (!(ERR_EXCLUDE[g.s] || []).includes(g.options[wi])) ids.push('err:' + gi + '-' + wi); }
      });
    } else if (type === 'tense') {
      ids = tenseIdsFor((S && S.playTids) || []).map(id => (Math.random() < 0.5 && D().cards['tnc:' + id] ? 'tnw:' : 'tnc:') + id);
    } else if (type === 'particle') {
      const c = D().cards, lv = levels().vocab;
      let ws = WORDS.list.filter(w => isPV(w) && c[w.id] && c[w.id].state !== 'known');
      if (ws.length < 8) ws = ws.concat(WORDS.list.filter(w => isPV(w) && !c[w.id] && w.lvl <= lv + 1));
      ids = ws.map(w => 'pv:' + w.id);
    } else {
      const pre = type === 'cloze' ? '' : PREFIX_OF[type];
      ids = learnedWords().map(w => pre + w.id);
    }
    const av = avoid || [], cc = D().cards;
    const fresh = ids.filter(id => av.indexOf(id) < 0 && !(cc[id] && cc[id].state === 'known') && !basketOf(scaleKey(itemFor(id))));
    const L2 = sentLevel(), fit = fresh.filter(id => { const d = itemDiff(itemFor(id)); return !d || d <= L2 + 1; });
    return U.shuffle(fit.length >= 6 ? fit : fresh.length ? fresh : ids.filter(id => av.indexOf(id) < 0)).slice(0, n).map(id => ({ id, isNew: false }));
  }
  function playMiss(id) {
    const c = D().cards[id], tomorrow = U.addDays(U.startOfDay(), 1);
    if (c) { if (c.state === 'review' && c.due > tomorrow) c.due = tomorrow; }
    else D().cards[id] = Object.assign(FSRS.review(null, 1), { added: Date.now() });
  }

  /* ---------- YouGlish ---------- */
  let ygP = null, ygW = null;
  function ygLoad() {
    if (window.YG && window.YG.Widget) return Promise.resolve();
    if (ygP) return ygP;
    ygP = new Promise((res, rej) => {
      window.onYouglishAPIReady = () => res();
      const sc = document.createElement('script');
      sc.src = 'https://youglish.com/public/emb/widget.js'; sc.async = true;
      sc.onerror = () => { ygP = null; rej(new Error('Nie udało się wczytać YouGlish — sprawdź połączenie z internetem.')); };
      document.head.appendChild(sc);
      setTimeout(() => { if (!(window.YG && window.YG.Widget)) { ygP = null; rej(new Error('YouGlish nie odpowiada — spróbuj później.')); } }, 15000);
    });
    return ygP;
  }
  function ygAccent() { const a = D().settings.ygAccent || 'us'; return a === 'all' ? undefined : a; }
  function openFilms(word) {
    if (!CAN_EMBED) {
      window.open('https://youglish.com/pronounce/' + encodeURIComponent(word) + '/english' + (ygAccent() ? '/' + ygAccent() : ''), '_blank', 'noopener');
      toast('Otworzyłem YouGlish w nowej karcie.');
      return;
    }
    S.ygOpen = true; renderExercise();
  }
  function ygCredits() {
    return '<span>Powered by <a href="https://youglish.com" target="_blank" rel="noopener">YouGlish.com</a> · <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">Warunki YouTube</a> · <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Prywatność Google</a></span>';
  }
  function ygPanelHtml() {
    return '<section class="yg-panel inset" aria-label="Filmy z YouGlish"><div class="row between"><b>Prawdziwe nagrania</b>' +
      '<span class="small-note">' + K('←') + ' ' + K('→') + ' inny film · ' + K('R') + ' powtórz · ' + K('V') + ' zamknij</span>' +
      '<button class="btn yg-x" id="ygX" title="Zamknij (Esc)" aria-label="Zamknij filmy">×</button></div>' +
      '<div id="ygw" class="yg-box"><div class="checking"><span class="spinner"></span>Wczytuję filmy…</div></div>' +
      '<div class="row between small-note"><span id="ygInfo"></span>' + ygCredits() + '</div></section>';
  }
  /* krótka partykuła (off, up, on…) — szukaj całego zwrotu z sąsiednim słowem ze zdania, np. „freeloaded off” (upd290) */
  function ygQuery(w) {
    const a = w.answers[0];
    if (a.indexOf(' ') >= 0 || a.length > 4 || !w.s || w.s.indexOf('_') < 0) return a;
    const [x, y] = splitSentence(w.s);
    const prev = (x.match(/([A-Za-z'’-]+)\s*$/) || [])[1], next = (y.match(/^\s*([A-Za-z'’-]+)/) || [])[1];
    if (prev && prev.length > 2) return prev + ' ' + a;
    if (next && next.length > 2) return a + ' ' + next;
    return a;
  }
  function ygMount(word, opts) {
    opts = opts || {};
    const hostId = opts.hostId || 'ygw';
    ygLoad().then(() => {
      const host = document.getElementById(hostId); if (!host) return;
      ygTeardown();
      host.innerHTML = '';
      ygW = new window.YG.Widget(hostId, {
        width: Math.max(320, host.clientWidth || 640), components: opts.components || 88, autoStart: 1,
        backgroundColor: '#DAD7D1', textColor: '#3A3835', captionColor: '#3A3835', keywordColor: '#B9456B', markerColor: '#B9456B',
        events: {
          onFetchDone: e => {
            const info = document.getElementById('ygInfo');
            if (info) info.textContent = e.totalResult ? 'Nagrań: ' + e.totalResult : 'Brak nagrań z tym słowem.';
            if (opts.onFetch) opts.onFetch(e);
          },
          onCaptionChange: e => { if (opts.onCaption) opts.onCaption(e.caption); },
          onCaptionConsumed: () => { if (opts.onConsumed) opts.onConsumed(); },
          onPlayerReady: () => { if (opts.onReady) opts.onReady(); },
          onError: e => { if (opts.onError) opts.onError(e); }
        }
      });
      ygW.fetch(word, 'english', ygAccent());
    }).catch(err => { const host = document.getElementById(hostId); if (host) host.innerHTML = '<div class="small-note" style="padding:20px">' + esc(err.message) + '</div>'; if (opts.onError) opts.onError(err); });
  }
  function ygClose() { if (!S) return; S.ygOpen = false; ygTeardown(); renderExercise(); }
  function ygCmd(c) { if (ygW && typeof ygW[c] === 'function') { try { ygW[c](); } catch (e) { } } }
  function ygTeardown() { if (ygW) { try { ygW.close(); } catch (e) { } ygW = null; } }

  /* Gra: Usłysz w filmie */
  function renderYG() {
    if (!S) return go('play');
    if (!S.yg) bumpUse('yg');
    if (!S.yg) S.yg = { list: U.shuffle(learnedWords()), idx: 0, phase: 'loading', caption: '', skips: 0, hint: false, empty: false };
    app.innerHTML =
      '<div class="wrap narrow">' +
      '<header class="ex-head"><button class="btn" id="quit">' + IC.back + ' Zakończ ' + K('Esc') + '</button>' +
      '<div class="ex-title"><b>Co on powiedział?</b><span>Graj · ' + (S.lim ? limText().replace('pytań', 'klipów') : 'prawdziwe nagrania') + '</span></div>' +
      '<div class="row" style="gap:12px"><div class="combo raised" id="combo">Combo ×' + S.combo + '</div><div class="timer inset deep" id="timer">' + limTimer() + '</div></div></header>' +
      '<main class="ex-card raised"><div class="tag inset">SŁUCHANIE · FILMY</div>' +
      '<div class="prompt-lbl">Posłuchaj fragmentu (napisy są ukryte) i wybierz zdanie, które dokładnie usłyszałeś</div>' +
      '<div id="ygGame" class="yg-box"><div class="checking"><span class="spinner"></span>Wczytuję filmy…</div></div>' +
      '<div class="row between small-note" style="width:100%"><span id="ygInfo"></span>' + ygCredits() + '</div>' +
      '<div id="ygArea" class="col" style="align-items:center;width:100%"></div>' +
      '</main></div>';
    $('#quit').onclick = () => { ygTeardown(); finishSession(true); };
    ygLoadWord();
    keyHandler = e => {
      if (e.repeat || !S || !S.yg) return;
      const Y = S.yg;
      if (e.key === 'Escape') { e.preventDefault(); ygTeardown(); finishSession(true); return; }
      if (altKey(e, 'KeyS') || (Y.phase === 'feedback' && plainKey(e, 'KeyS'))) { e.preventDefault(); ygCmd('replay'); return; }
      if (Y.phase === 'answer') {
        if (altKey(e, 'KeyW')) { e.preventDefault(); ygPick(-1); return; }
        if (altKey(e, 'KeyK')) { e.preventDefault(); ygOther(Y); return; }
        if (Y.opts && /^[1-3]$/.test(e.key) && !e.altKey && !e.ctrlKey) { e.preventDefault(); ygPick(+e.key - 1); return; }
      } else if (Y.phase === 'feedback' && e.key === 'Enter' && !onButton()) { e.preventDefault(); ygNext(); }
    };
  }
  function ygWord() { const Y = S.yg; return Y.list[Y.idx % Y.list.length]; }
  function ygLoadWord() {
    const Y = S.yg, w = ygWord();
    Y.phase = 'loading'; Y.caption = ''; Y.hint = false; Y.empty = false; Y.opts = null; Y.optErr = ''; Y.pick = null; Y.optFor = ''; Y.capLock = false; ygArea();
    ygMount(w.answers[0], {
      hostId: 'ygGame', components: 80,
      onFetch: e => {
        if (!S || S.yg !== Y) return;
        if (!e.totalResult) {
          Y.skips++;
          if (Y.skips > 12) { ygArea('Nie znalazłem nagrań dla Twoich słów. Spróbuj później albo zmień akcent w ustawieniach.'); return; }
          Y.idx++; ygLoadWord(); return;
        }
        Y.skips = 0; Y.phase = 'answer'; S.cardStart = Date.now(); ygArea(); ygFit();
      },
      onCaption: cap => { if (!S || S.yg !== Y || Y.phase === 'feedback' || Y.capLock) return; Y.capLock = true; Y.caption = cap; ygPrepOptions(Y); },
      onConsumed: () => { if (S && S.yg === Y) ygCmd('pause'); }, // tylko jedno zdanie — film staje po nim (upd308)
      onReady: () => ygFit(),
      onError: () => { if (S && S.yg === Y && Y.phase === 'loading') ygArea('Nie udało się wczytać filmu. Sprawdź połączenie z internetem.'); }
    });
  }
  function ygArea(msg) {
    const el = document.getElementById('ygArea'); if (!el || !S || !S.yg) return;
    const Y = S.yg, w = ygWord();
    if (msg) { el.innerHTML = '<div class="fb info">' + IC.alert + '<span>' + esc(msg) + '</span></div>'; return; }
    if (Y.phase === 'loading') { el.innerHTML = ''; return; }
    if (Y.phase === 'answer') {
      const o = Y.opts;
      el.innerHTML = (!AI.enabled() ? '<div class="fb info">' + IC.alert + '<span>To ćwiczenie potrzebuje AI — włącz je w ustawieniach.</span></div>'
        : Y.optErr ? '<div class="fb bad">' + IC.alert + '<span>' + esc(Y.optErr) + '</span></div>'
        : !o ? '<div class="checking"><span class="spinner"></span>' + (Y.caption ? 'Przygotowuję odpowiedzi…' : 'Posłuchaj — odpowiedzi pojawią się za chwilę…') + '</div>'
        : '<div class="yg-opts"' + (o.eng ? ' lang="en"' : '') + '>' + o.list.map((x, k) => '<button class="btn raised yg-opt" data-ygo="' + k + '"><span class="kbd">' + (k + 1) + '</span><span>' + esc(x) + '</span></button>').join('') + '</div>') +
        '<div class="row center" style="gap:14px">' +
        '<button class="btn" id="ygRe">Powtórz ' + K('Alt+S') + '</button>' +
        '<button class="btn" id="ygOther">Inny film ' + K('Alt+K') + '</button>' +
        '<button class="btn" id="ygIdk">Nie wiem ' + K('Alt+W') + '</button></div>';
      el.querySelector('#ygRe').onclick = () => ygCmd('replay');
      el.querySelector('#ygOther').onclick = () => ygOther(Y);
      el.querySelector('#ygIdk').onclick = () => ygPick(-1);
      el.querySelectorAll('[data-ygo]').forEach(bt => bt.onclick = () => ygPick(+bt.dataset.ygo));
      return;
    }
    const fb = Y.fb;
    const cap = Y.caption ? esc(Y.caption).replace(/\[\[\[(.*?)\]\]\]/g, '<mark>$1</mark>') : '';
    el.innerHTML =
      '<div class="fb ' + fb.cls + '" role="status">' + (fb.cls === 'ok' ? IC.check : fb.cls === 'bad' ? IC.alert : IC.question) + '<span><b>' + fb.title + '</b> ' + (Y.opts ? '<i lang="en">' + esc(Y.opts.correct) + '</i>' + (Y.opts.pl ? '<small>Po polsku: ' + esc(Y.opts.pl) + '</small>' : '') : '') + (fb.xp ? ' · +' + fb.xp + ' XP' : '') +
      (fb.cls === 'bad' && Y.opts && Y.pick >= 0 ? '<small>Wybrałeś: <i lang="en">' + esc(Y.opts.list[Y.pick]) + '</i>' + (Y.opts.en[Y.opts.list[Y.pick]] ? ' — to byłoby: <i lang="en">' + esc(Y.opts.en[Y.opts.list[Y.pick]]) + '</i>' : '') + '</small>' : '') +
      '<small>Słowo z Twojej nauki: <b>' + esc(w.answers[0]) + '</b> — ' + esc(w.pl) + '</small>' +
      '</span></div>' +
      (cap ? '<div class="interim inset deep sent-mark">„' + cap + '”</div>' : '') +
      '<div class="row center" style="gap:14px"><button class="btn" id="ygRe">Odtwórz jeszcze raz ' + K('S') + '</button><button class="btn primary" id="ygNext">Dalej ' + K('Enter') + '</button></div>';
    el.querySelector('#ygRe').onclick = () => ygCmd('replay');
    el.querySelector('#ygNext').onclick = ygNext;
  }
  function ygAnswer(ans, idk) {
    const Y = S.yg; if (!Y || Y.phase !== 'answer') return;
    if (!ans.trim() && !idk) { if (!Y.empty) { Y.empty = true; ygArea(); return; } idk = true; }
    const w = ygWord(), t = Store.today();
    const m = ans.trim() ? matchAnswer(w.answers, ans) : 'idk';
    const correct = m === 'exact' || m === 'typo';
    t.total++; S.total++;
    pushHist('listening', correct);
    t.sk = t.sk || {}; const a = t.sk.listening || (t.sk.listening = [0, 0]); a[1]++;
    let xp = 0;
    if (correct) {
      a[0]++; t.correct++; S.correct++;
      S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
      xp = 10 + (S.combo >= 3 ? 5 : 0); S.xp += xp; D().xp += xp; t.xp += xp;
      if (S.combo > D().bestCombo) { D().bestCombo = S.combo; D().bestComboAt = Date.now(); }
      Sound.play(m === 'typo' ? 'uns' : 'ok');
    } else {
      S.combo = 0; playMiss(w.id);
      if (!S.struggled.includes(w.id)) S.struggled.push(w.id);
      logMistake({ type: 'yg', id: w.id, w }, m, { word: w.answers[0] });
      Sound.play(m === 'idk' ? 'idk' : 'bad');
    }
    progress(); Store.save();
    Y.fb = { cls: correct ? (m === 'typo' ? 'uns' : 'ok') : m === 'idk' ? 'info' : 'bad', title: correct ? (m === 'typo' ? 'Prawie — literówka.' : 'Dobrze!') : m === 'idk' ? 'To było:' : 'Jeszcze nie.', xp };
    Y.phase = 'feedback';
    const cb = document.getElementById('combo'); if (cb) cb.textContent = 'Combo ×' + S.combo;
    ygArea();
  }
  /* gra: zasłona na napisy YouTube w trakcie zgadywania + ucięcie panelu pod filmem (upd309) */
  function ygFit() {
    const host = document.getElementById('ygGame'); if (!host || !S || !S.yg) return;
    const w = host.clientWidth || 640, vh = Math.round(w * 9 / 16);
    host.style.position = 'relative'; host.style.height = (vh + 84) + 'px'; host.style.overflow = 'hidden';
    let m = host.querySelector('.yg-mask');
    if (!m) { m = document.createElement('div'); m.className = 'yg-mask'; m.innerHTML = '<span>napisy ukryte — słuchaj</span>'; host.appendChild(m); }
    m.style.top = Math.round(vh * 0.74) + 'px'; m.style.height = Math.round(vh * 0.26) + 'px';
    m.hidden = S.yg.phase === 'feedback';
  }
  function ygOther(Y) { Y.capLock = false; Y.caption = ''; Y.opts = null; Y.optErr = ''; Y.optFor = ''; ygArea(); ygCmd('next'); }
  async function ygPrepOptions(Y) {
    if (!S || S.yg !== Y || Y.phase !== 'answer' || !Y.caption || !AI.enabled() || Y.optFor === Y.caption) return;
    const cap = Y.caption, plain = cap.replace(/\[\[\[|\]\]\]/g, '');
    Y.optFor = cap; Y.opts = null; Y.optErr = ''; ygArea();
    try {
      const r = await AI.ygOptions(plain);
      if (!S || S.yg !== Y || Y.optFor !== cap || Y.phase !== 'answer') return;
      if (!r.correct || r.wrong.length < 2) throw new Error('AI nie przygotowało odpowiedzi.');
      const nz = x => x.toLowerCase().replace(/[^a-z0-9']+/g, ' ').trim();
      if (r.wrongEn.length < 2 || new Set([plain].concat(r.wrongEn).map(nz)).size < 3) throw new Error('AI dało takie same wersje.');
      const list = U.shuffle([plain].concat(r.wrongEn)); // tylko po angielsku — liczy się, co słyszysz (upd312)
      Y.opts = { list, correct: plain, pl: r.correct, ok: list.indexOf(plain), en: {}, eng: true };
      S.cardStart = Date.now();
    } catch (e) { if (S && S.yg === Y) Y.optErr = 'Nie udało się przygotować odpowiedzi: ' + AI.humanError(e) + ' — kliknij „Inny film”.'; }
    ygArea();
  }
  function ygPick(k) {
    const Y = S && S.yg; if (!Y || Y.phase !== 'answer') return;
    if (k >= 0 && !Y.opts) return;
    const w = ygWord(), t = Store.today(), correct = !!Y.opts && k === Y.opts.ok, idk = k < 0;
    Y.pick = k;
    t.total++; S.total++;
    pushHist('listening', correct);
    t.sk = t.sk || {}; const a = t.sk.listening || (t.sk.listening = [0, 0]); a[1]++;
    let xp = 0;
    if (correct) {
      a[0]++; t.correct++; S.correct++;
      S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
      xp = 10 + (S.combo >= 3 ? 5 : 0); S.xp += xp; D().xp += xp; t.xp += xp;
      if (S.combo > D().bestCombo) { D().bestCombo = S.combo; D().bestComboAt = Date.now(); }
      Sound.play('ok');
    } else { S.combo = 0; Sound.play(idk ? 'idk' : 'bad'); }
    progress(); Store.save();
    Y.fb = { cls: correct ? 'ok' : idk ? 'info' : 'bad', title: correct ? 'Dobrze! Powiedział:' : idk ? 'Powiedział:' : 'Jeszcze nie. Powiedział:', xp };
    Y.phase = 'feedback';
    const cb = document.getElementById('combo'); if (cb) cb.textContent = 'Combo ×' + S.combo;
    ygArea(); ygFit();
  }
  function ygNext() { if (limitDone()) { ygTeardown(); return finishSession(true); } const Y = S.yg; Y.idx++; ygLoadWord(); }

  /* ---------- Dziennik błędów ---------- */
  /* ================= UPARTE BŁĘDY (upd224) =================
     Ten sam błąd w tłumaczeniu 3 razy (np. in school → at school) = karta „Uparty błąd”: codziennie jedno krótkie zdanie z tym zwrotem,
     znika po 4 różnych dniach bez błędu; powrót błędu = od nowa. Wykrywanie: porównanie odpowiedzi z poprawioną wersją (słowo po słowie). */
  const STUB_N = 3, STUB_DAYS = 4;
  const FUNC_W = /^(in|at|on|to|for|of|from|with|by|into|onto|about|the|a|an|is|are|was|were|do|does|did|have|has|had|am|be|been|will|would)$/;
  const stubs = () => (D().stub = D().stub || {});
  const stubTok = s => String(s || '').toLowerCase().replace(/[“”„"]/g, '').replace(/[.,!?;:]+/g, ' ').split(/\s+/).filter(Boolean);
  function stubDiff(ans, ref) {
    const A = stubTok(ans), B = stubTok(ref), n = A.length, m = B.length;
    if (!n || !m || n > 40 || m > 40) return [];
    const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const out = []; let i = 0, j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && A[i] === B[j]) { i++; j++; continue; }
      const i0 = i, j0 = j;
      while ((i < n || j < m) && !(i < n && j < m && A[i] === B[j])) { if (j >= m || (i < n && L[i + 1][j] >= L[i][j + 1])) i++; else j++; }
      const wa = A.slice(i0, i), wb = B.slice(j0, j);
      if (!wa.length || !wb.length || wa.length > 2 || wb.length > 2) continue;
      if (wa.length === 1 && wb.length === 1 && !FUNC_W.test(wb[0]) && wb[0].length >= 4 && U.lev(wa[0], wb[0]) <= 2) { out.push({ wrong: wa[0], right: wb[0], rule: 'pisownia: ' + wb[0] }); continue; }
      if (wa.concat(wb).some(w => FUNC_W.test(w))) {
        const nx = i < n && j < m && A[i] === B[j] ? ' ' + A[i] : '';
        out.push({ wrong: wa.join(' ') + nx, right: wb.join(' ') + nx, rule: '' });
      }
    }
    return out.slice(0, 2);
  }
  function stubCount(c, src) {
    const S0 = stubs(), k = c.wrong + '>' + c.right;
    const x = S0[k] || (S0[k] = { wrong: c.wrong, right: c.right, rule: c.rule || '', n: 0, days: [], src: [], state: 'watch' });
    x.n++; x.at = Date.now(); if (!x.rule && c.rule) x.rule = c.rule;
    if (src && src.en && !x.src.some(s => s.en === src.en)) { x.src.push(src); if (x.src.length > 6) x.src.shift(); }
    return { k, x };
  }
  /* po odpowiedzi w tłumaczeniu — zwraca tekst do oceny, gdy błąd stał się (albo jest) uparty */
  function stubDetect(it, extra) {
    if (!extra || !extra.ans || it.stub) return '';
    const ref = extra.better && U.norm(extra.better) !== U.norm(extra.ans) ? extra.better : fullSentence(it);
    let msg = '';
    stubDiff(extra.ans, ref).forEach(c => {
      const { k, x } = stubCount(c, { pl: it.pl || '', en: fullSentence(it) });
      const pair = '<s>' + esc(x.wrong) + '</s> → <b>' + esc(x.right) + '</b>';
      if (x.state === 'active') { x.days = []; msg = 'Uparty błąd: ' + pair + ' (' + x.n + '. raz) — liczę dni od nowa.'; }
      else if (x.n >= STUB_N) { x.state = 'active'; x.days = []; x.since = Date.now(); delete x.doneAt; msg = 'To już <b>' + x.n + '. raz</b>: ' + pair + '. Zakładam kartę <b>„Uparty błąd”</b> — przez kilka dni dostaniesz krótkie zdania z tym zwrotem.'; stubPrepare(k); }
    });
    Store.save();
    return msg;
  }
  /* błędy poza słowem z oceny AI (upd257) — liczone jak uparte błędy */
  function stubDetectSide(it, side) {
    let msg = '';
    side.forEach(sd => {
      const c = { wrong: stubTok(sd.wrong).join(' '), right: stubTok(sd.right).join(' '), rule: sd.why || '' };
      if (!c.wrong || !c.right || c.wrong === c.right) return;
      const { k, x } = stubCount(c, { pl: it.pl || '', en: fullSentence(it) });
      const pair = '<s>' + esc(x.wrong) + '</s> → <b>' + esc(x.right) + '</b>';
      if (x.state === 'active') { x.days = []; msg = 'Uparty błąd: ' + pair + ' (' + x.n + '. raz) — liczę dni od nowa.'; }
      else if (x.n >= STUB_N) { x.state = 'active'; x.days = []; x.since = Date.now(); delete x.doneAt; msg = 'To już <b>' + x.n + '. raz</b>: ' + pair + '. Zakładam kartę <b>„Uparty błąd”</b> — przez kilka dni dostaniesz krótkie zdania z tym zwrotem.'; stubPrepare(k); }
    });
    Store.save();
    return msg;
  }
  /* karta upartego błędu: dobra odpowiedź w nowy dzień = +1, błąd = od nowa; 4 dni = opanowany */
  /* upd482: dni, miesiące i liczby — porównanie odpowiedzi ze wzorem; inny dzień/liczba to błąd znaczeniowy */
  const FACT_SETS = [
    { why: 'inny dzień tygodnia', pl: ['poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota', 'niedziela'], w: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    { why: 'inny miesiąc', w: ['january', 'february', 'march', 'april', 'june', 'july', 'august', 'september', 'october', 'november', 'december'] },
    { why: 'inna liczba', w: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'twenty', 'thirty', 'forty', 'fifty', 'hundred', 'thousand'], num: true }
  ];
  function factMismatch(ref, ans) {
    const tok = t => String(t || '').toLowerCase().replace(/[’']s\b/g, '').match(/[a-z]+|\d+(?:[.,:]\d+)?/g) || [];
    const R = tok(ref), A = tok(ans), out = [];
    FACT_SETS.forEach(S0 => {
      const NUM = { one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10', eleven: '11', twelve: '12', twenty: '20', thirty: '30', forty: '40', fifty: '50', hundred: '100', thousand: '1000' };
      const key = x => { const b = x.replace(/s$/, ''); if (S0.num) return NUM[x] || NUM[b] || (/^\d/.test(x) ? x : null); return S0.w.indexOf(x) >= 0 ? x : S0.w.indexOf(b) >= 0 ? b : null; }; // 2 = two
      const r = R.map(key).filter(Boolean), a = A.map(key).filter(Boolean);
      const miss = r.filter(x => a.indexOf(x) < 0), extra = a.filter(x => r.indexOf(x) < 0);
      if (miss.length && extra.length) { const wa = A.find(x => key(x) === extra[0]), wr = R.find(x => key(x) === miss[0]); const cap = x => S0.num ? x : x.replace(/^./, ch => ch.toUpperCase()); out.push({ wrong: cap(wa), right: cap(wr), why: S0.why }); }
    });
    return out;
  }
  function stubProgress(it, kind, correct, extra) {
    const x = stubs()[it.stub]; if (!x) return ''; const LB = x.mine ? 'Twój problem' : 'Uparty błąd';
    const dk = U.dayKey(Date.now()); x.lastDay = dk;
    /* upd362: liczy się tylko zwrot, którego dotyczy problem — inne błędy w zdaniu (literówka, liczba mnoga…) nie zerują licznika */
    let tOk = correct && kind === 'ok', other = false;
    const aiJ = extra && typeof extra.probOk === 'boolean' && kind !== 'idk';
    if (aiJ) { other = extra.probOk && !tOk; tOk = extra.probOk; } // upd362: AI oceniło sam problem w tym zdaniu
    else if (!tOk && kind !== 'idk' && x.right && S && S.answer) {
      // różnica błąd → poprawka (np. at → on); same słowa wokół (Friday/Monday) się nie liczą
      const dif = (a, b) => { const A = stubTok(a), B = stubTok(b); return { add: B.filter(t => A.indexOf(t) < 0), del: A.filter(t => B.indexOf(t) < 0) }; };
      const pd = dif(x.wrong, x.right), ans = stubTok(S.answer);
      const hitSide = ((extra && extra.side) || []).some(sd => { const sdd = dif(sd.wrong, sd.right); return sdd.add.some(t => pd.add.indexOf(t) >= 0) || sdd.del.some(t => pd.del.indexOf(t) >= 0); });
      const byDiff = pd.add.length && pd.add.length <= 3 && pd.add.every(t => ans.indexOf(t) >= 0) && !pd.del.some(t => ans.indexOf(t) >= 0);
      if (!hitSide && (containsTarget(S.answer, [x.right]) || byDiff)) { tOk = true; other = true; }
    }
    if (tOk && !S.hint && !S.unsure) {
      if (x.days.indexOf(dk) < 0) x.days.push(dk);
      if (x.days.length >= STUB_DAYS) { x.state = 'done'; x.doneAt = Date.now(); Store.save(); return LB + ' <b>' + esc(x.right) + '</b> opanowany ✓ — ' + STUB_DAYS + ' dni bez błędu.'; }
      Store.save(); return LB + (x.right ? ' <b lang="en">' + esc(x.right) + '</b>' : '') + ': dobrze — ' + x.days.length + ' z ' + STUB_DAYS + ' dni bez błędu.' + (other ? ' Inne pomyłki w zdaniu się tu nie liczą.' : ''); // upd482: nazwa problemu, bez „licznika”
    }
    x.days = []; Store.save();
    const note = extra && extra.probNote;
    return LB + (x.right ? ' <b lang="en">' + esc(x.right) + '</b>' : '') + ': jeszcze nie — liczę od nowa (0 z ' + STUB_DAYS + ').' + (note ? ' ' + esc(note) : x.rule ? ' <b>Przypomnienie zasady:</b> ' + (x.mine ? qaFmt(x.rule) : esc(x.rule)) : '');
  }
  /* zdania do ćwiczeń i nazwa zasady od AI; bez AI — zdania, w których błąd się zdarzył */
  const STUB_BUSY = {};
  function stubPrepare(k) {
    const x = stubs()[k]; if (!x || STUB_BUSY[k] || (x.sents && x.sents.length >= 4) || !AI.enabled()) return;
    STUB_BUSY[k] = true;
    AI.stubDrill(x.wrong, x.right, x.src.map(s => s.en)).then(r => {
      if (r.rule) x.rule = r.rule;
      if (r.items.length) x.sents = r.items;
      Store.save();
    }).catch(() => { }).then(() => { delete STUB_BUSY[k]; });
  }
  function stubItem(rest) {
    const j = rest.lastIndexOf(':'), k = rest.slice(0, j), x = stubs()[k]; if (!x) return null;
    const list = (x.sents && x.sents.length ? x.sents : x.src).filter(s => s.en), s = list[+rest.slice(j + 1) % Math.max(1, list.length)];
    if (!s) return null;
    return { type: 'translate', id: 'stb:' + rest, w: { answers: [''], pl: '', s: '_' + s.en }, lvl: levels().grammar || 0, pl: s.pl || null, simple: true, stub: k, stubRight: x.right };
  }
  /* dzisiejsze karty (po jednej na każdy aktywny uparty błąd, jeśli dziś jeszcze nie było) */
  function stubQueue() {
    const dk = U.dayKey(Date.now()), S0 = stubs();
    return Object.keys(S0).filter(k => S0[k].state === 'active' && S0[k].lastDay !== dk).slice(0, 4).map(k => {
      const x = S0[k]; stubPrepare(k);
      const n = (x.sents && x.sents.length ? x.sents : x.src).length || 1;
      return { id: 'stb:' + k + ':' + ((x.n + x.days.length + new Date().getDate()) % n), isNew: false };
    }).filter(q => itemFor(q.id));
  }
  /* jednorazowo: policz uparte błędy z dotychczasowego dziennika (tłumaczenia „odpowiedź → poprawnie”) */
  function stubBackfill() {
    if (D().stubBf) return;
    D().stubBf = 1;
    (D().mistakes || []).forEach(mk => {
      if (mk.cat !== 'Tłumaczenie z polskiego' || !mk.d || mk.d.indexOf(' → ') < 0) return;
      const p = mk.d.lastIndexOf(' → '), ans = mk.d.slice(0, p), ref = mk.d.slice(p + 3);
      stubDiff(ans, ref).forEach(c => stubCount(c, { pl: (D().plCache || {})[mk.id] || '', en: ref }));
    });
    const S0 = stubs();
    Object.keys(S0).forEach(k => { if (S0[k].n >= STUB_N && S0[k].state === 'watch') { S0[k].state = 'active'; S0[k].days = []; S0[k].since = Date.now(); } });
    Store.save();
    Object.keys(S0).forEach(k => { if (S0[k].state === 'active') stubPrepare(k); });
  }
  function stubListHtml() {
    const S0 = stubs(), ks = Object.keys(S0).filter(k => S0[k].state !== 'watch').sort((a, b) => (S0[a].state === 'done') - (S0[b].state === 'done') || S0[b].n - S0[a].n);
    if (!ks.length) return '';
    const dots = x => '<span class="ub-dots">' + [0, 1, 2, 3].map(i => '<i' + (i < (x.state === 'done' ? STUB_DAYS : x.days.length) ? ' class="ok"' : '') + '></i>').join('') + '</span>';
    const act = ks.filter(k => S0[k].state === 'active');
    return '<section class="ub-box"><div class="row between"><h2>Twoje uparte błędy</h2><span class="small-note">znikają po ' + STUB_DAYS + ' dniach bez błędu</span></div>' +
      ks.slice(0, 12).map(k => { const x = S0[k];
        return '<div class="ub-row"><span>' + (x.mine ? '<b>' + esc(x.right) + '</b>' : '<s>' + esc(x.wrong) + '</s> → <b>' + esc(x.right) + '</b>') + '</span><small>' + (x.mine ? qaFmt(x.rule || '') : esc(x.rule || '')) + '</small>' + dots(x) + (x.state === 'done' ? '<span class="ub-ok">opanowany ✓</span>' : '<small>' + (x.mine ? 'Twój problem' : x.n + ' razy') + '</small>') + '</div>'; }).join('') +
      (act.length ? '<div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn small" id="ubGo">Ćwicz teraz (' + act.length + ')</button></div>' : '') + '</section>';
  }

  function logMistake(it, m, extra) {
    extra = extra || {};
    if (it.simple) return;
    const list = D().mistakes = D().mistakes || [];
    let cat = '', d = '';
    if (m === 'typo') {
      if (it.type === 'dictation' || it.type === 'speak') return;
      if (it.type === 'translate') { cat = 'Tłumaczenie z polskiego'; d = (extra.ans ? extra.ans + ' → ' : '') + (extra.better || fullSentence(it)); }
      else if (it.ts) { cat = 'Czasy: ' + TS_BY[it.ts.tid].name; d = (extra.ans ? extra.ans + ' → ' : '') + it.ts.correct[0]; }
      else { const fd = it.w && extra.ans ? formDiff(it.w.answers, extra.ans) : null; if (fd) { cat = 'Forma słowa (-s, -ed, -ing)'; d = fd.ans + ' → ' + fd.x + ' (' + fd.what + ')'; } else { cat = 'Pisownia'; d = it.w ? it.w.answers[0] : it.type === 'error' ? it.g.correct : ''; } }
    } else if (it.type === 'cloze' || it.type === 'choice') {
      const ans = U.norm(extra.ans || '');
      const other = ans && WORDS.list.find(w => w.id !== it.w.id && w.answers.some(x => U.norm(x) === ans));
      if (other) { const pair = [it.w.answers[0], other.answers[0]].sort(); cat = 'Mylisz słowa: ' + pair[0] + ' ↔ ' + pair[1]; d = extra.ans + ' → ' + it.w.answers[0] + ' (' + it.w.pl + ')'; }
      else { cat = m === 'idk' ? 'Słowa, których nie pamiętasz' : 'Słownictwo — inne słowo niż trzeba'; d = (m !== 'idk' && extra.ans ? extra.ans + ' → ' : '') + it.w.answers[0] + ' (' + it.w.pl + ')'; }
    } else if (it.type === 'error') { cat = 'Gramatyka: ' + it.g.expl.replace(/\.$/, ''); d = it.wrong + ' → ' + it.g.correct; }
    else if (it.type === 'order') { cat = 'Szyk zdania'; d = fullSentence(it); }
    else if (it.type === 'dictation') {
      cat = 'Dyktando — słuchanie';
      const df = extra.ans ? wordDiff(fullSentence(it), extra.ans) : null;
      d = df ? df.A.filter((w, k) => !df.aOk[k]).join(', ') : fullSentence(it);
    } else if (it.type === 'speak') { cat = 'Mówienie'; d = it.w.answers[0]; }
    else if (it.ts) { cat = 'Czasy: ' + TS_BY[it.ts.tid].name; d = (extra.ans ? extra.ans + ' → ' : '') + (it.type === 'tense_t' ? (extra.better || it.ts.full) : it.ts.correct[0] + ' (' + it.ts.full + ')'); }
    else if (it.type === 'particle' || it.type === 'pvwrite') { cat = 'Phrasal verbs — partykuły'; d = (extra.ans ? pvSplit(it.w).verb + ' ' + extra.ans + ' → ' : '') + it.w.answers[0] + ' (' + it.w.pl + ')'; }
    else if (it.type === 'translate') { cat = 'Tłumaczenie z polskiego'; d = (extra.ans ? extra.ans + ' → ' : '') + fullSentence(it); }
    else if (it.type === 'yg') { cat = 'Filmy — słuchanie'; d = extra.word || ''; }
    if (!cat) return;
    list.push({ at: Date.now(), id: it.id, cat, d });
    if (list.length > 600) list.splice(0, list.length - 600);
    if (S) S.mistakesN = (S.mistakesN || 0) + 1;
  }
  function mistakeGroups(days, offset) {
    const now = Date.now(), from = now - (days + offset) * U.DAY, to = now - offset * U.DAY, g = {};
    (D().mistakes || []).forEach(m => {
      if (m.at < from || m.at >= to) return;
      const x = g[m.cat] || (g[m.cat] = { cat: m.cat, n: 0, ids: [], ex: [] });
      x.n++;
      if (x.ids.indexOf(m.id) < 0) x.ids.push(m.id);
      if (m.d && x.ex.indexOf(m.d) < 0 && x.ex.length < 4) x.ex.push(m.d);
    });
    return Object.values(g).sort((a, b) => b.n - a.n);
  }
  function hardListHtml() {
    const ids = hardIds();
    if (!ids.length) return '';
    return '<section class="list-card raised"><div class="row between"><h2 style="font-size:22px">Oznaczone jako trudne <span class="small-note">(' + ids.length + ')</span></h2><button class="btn small primary" id="hardGo">Ćwicz trudne</button></div>' +
      '<p class="small-note" style="margin:0">Wracają ok. 2× częściej. Znacznik schodzi sam po 3 dobrych odpowiedziach w różne dni.</p><div class="col" style="gap:10px">' +
      ids.slice(0, 40).map(id => '<div class="list-item inset"><div style="min-width:0">' + itemLabel(id) + '</div><button class="btn small" data-unhard="' + esc(id) + '">Zdejmij</button></div>').join('') + '</div></section>';
  }
  function startCustomSession(ids, title) {
    const q = ids.filter(id => { const it = itemFor(id); return it && typeEnabled(it.type); }).slice(0, 20).map(id => ({ id, isNew: false }));
    if (!q.length) { toast('Brak elementów do ćwiczenia.'); return; }
    newSession({ custom: title, queue: U.shuffle(q) });
    go('exercise');
  }
  /* ---------- Dziennik: otwarte / opanowane ---------- */
  /* błąd jest „otwarty”, dopóki element nie dostanie dobrej odpowiedzi innego (późniejszego) dnia */
  function mistakeOpen(m) {
    const ok = (D().okAt || {})[m.id], day = U.dayKey(m.at);
    if (ok) return !(ok > m.at && U.dayKey(ok) !== day);
    const c = D().cards[m.id]; // stare wpisy (sprzed zapamiętywania dobrych odpowiedzi): powtórka innego dnia z odstępem > 1 dzień
    return !(c && c.last > m.at && U.dayKey(c.last) !== day && (c.ivl || 0) > 1 && c.state !== 'known') && !(c && c.state === 'known');
  }
  const MZ_SPECIFIC = /^(Mylisz|Gramatyka|Czasy|Phrasal)/;
  let mzTab = 'learn', mzRange = 30, mzOpenCat = null;
  function mzGroups(days, offset) {
    const now = Date.now(), from = now - (days + offset) * U.DAY, to = now - offset * U.DAY, g = {};
    (D().mistakes || []).forEach(m => {
      if (m.at < from || m.at >= to) return;
      const x = g[m.cat] || (g[m.cat] = { cat: m.cat, n: 0, items: {} });
      x.n++;
      const prev = x.items[m.id];
      if (!prev || m.at > prev.at) x.items[m.id] = m; // najnowszy błąd danego elementu
    });
    return Object.values(g).map(x => {
      const items = Object.values(x.items).sort((a, b) => b.at - a.at);
      const open = items.filter(mistakeOpen);
      return { cat: x.cat, n: x.n, items, open, openIds: open.map(m => m.id), specific: MZ_SPECIFIC.test(x.cat) };
    }).sort((a, b) => b.open.length - a.open.length || b.n - a.n);
  }
  function mzItemHtml(m) {
    const it = itemFor(m.id), typ = it && TYPES[it.type] ? TYPES[it.type].title : '';
    const d = String(m.d || ''), k = d.indexOf(' → ');
    const txt = k > 0 ? '<span class="mz-you">' + esc(d.slice(0, k)) + '</span> → <b>' + esc(d.slice(k + 3)) + '</b>' : esc(d);
    const open = mistakeOpen(m);
    return '<div class="mz-it' + (open ? '' : ' done') + '"><span class="small-note">' + new Date(m.at).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' }) + (typ ? ' · ' + esc(typ) : '') + '</span>' +
      '<span lang="en">' + txt + '</span><span class="mz-st ' + (open ? 'open' : 'ok') + '">' + (open ? 'otwarte' : 'opanowane ✓') + '</span></div>';
  }
  function renderMistakes() {
    if (!(Store.today().ty || {}).mistakes) { bumpUse('mistakes'); Store.save(); } // upd367: „dni bez” na kafelku (nowy design)
    S = null;
    screen = 'mistakes';
    const all = mzRange >= 3650;
    const cur = mzGroups(mzRange, 0), prev = all ? [] : mzGroups(mzRange, mzRange);
    const prevMap = {}; prev.forEach(g => { prevMap[g.cat] = g.n; });
    const openIds = []; cur.forEach(g => g.openIds.forEach(id => { if (openIds.indexOf(id) < 0) openIds.push(id); }));
    const closed = cur.reduce((a, g) => a + g.items.length - g.open.length, 0);
    const tips = D().mistakeTips;
    const hardN = hardIds().length;
    const exN = explainList().length, fxN = Object.keys(D().fixes || {}).length, chN = (D().aiChats || []).filter(c => c.msgs && c.msgs.length).length;
    let k = 0;
    const order = cur.filter(g => g.specific).concat(cur.filter(g => !g.specific));
    const rowHtml = g => {
      const p = prevMap[g.cat] || 0, idx = order.indexOf(g), isOpen = mzOpenCat === g.cat;
      const trend = all ? '<span></span>' : !p ? '<span class="trend new">nowe</span>' : g.n > p ? '<span class="trend up">▲ częściej</span>' : g.n < p ? '<span class="trend down">▼ rzadziej</span>' : '<span class="trend eq">bez zmian</span>';
      const keyN = g.open.length ? ++k : 0;
      return '<div class="mz-row' + (isOpen ? ' open' : '') + '" data-mzcat="' + idx + '" role="button" tabindex="0" aria-expanded="' + isOpen + '">' +
        '<b><span class="chev">' + (isOpen ? '▾' : '▸') + '</span>' + esc(g.cat) + '</b>' +
        '<span class="n" title="otwarte / wszystkie elementy">' + g.open.length + ' <small>/ ' + g.items.length + '</small></span>' + trend +
        '<div class="mini inset"><div style="width:' + Math.round(g.open.length / Math.max(1, g.items.length) * 100) + '%"></div></div>' +
        (g.open.length ? '<button class="btn small primary" data-practice="' + idx + '">Ćwicz' + (keyN <= 9 ? ' ' + K(String(keyN)) : '') + '</button>' : '<span class="small-note mz-all">wszystko ✓</span>') + '</div>' +
        (isOpen ? '<div class="mz-items">' + g.items.slice(0, 30).map(mzItemHtml).join('') + (g.items.length > 30 ? '<div class="small-note">…i ' + (g.items.length - 30) + ' więcej</div>' : '') + '</div>' : '');
    };
    const spec = order.filter(g => g.specific), area = order.filter(g => !g.specific);
    const tab = (id, label) => '<button class="btn' + (mzTab === id ? ' on' : '') + '" role="tab" aria-selected="' + (mzTab === id) + '" data-mztab="' + id + '">' + label + '</button>';
    const rng = (d, label) => '<button class="btn' + (mzRange === d ? ' on' : '') + '" data-mzr="' + d + '">' + label + '</button>';
    let body = '';
    const S0 = stubs(), learnK = Object.keys(S0).filter(q => S0[q].state === 'active').sort((a, b) => (S0[b].since || 0) - (S0[a].since || 0)), doneK = Object.keys(S0).filter(q => S0[q].state === 'done').sort((a, b) => (S0[b].doneAt || 0) - (S0[a].doneAt || 0));
    const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg>';
    const lrow = (q, done) => { const x = S0[q], nS = (x.sents && x.sents.length) || x.src.length || 0, dl = done ? STUB_DAYS : x.days.length;
      return '<div class="ml-row"><span class="ml-tx"><b>' + (x.wrong && !x.mine ? '<s>' + esc(x.wrong) + '</s> → ' : '') + esc(x.right) + '</b><small>' + (x.rule ? qaFmt(x.rule) + ' · ' : '') + nS + ' zdań · ' + (done ? 'opanowane ' + new Date(x.doneAt || Date.now()).toLocaleDateString('pl-PL') : 'od ' + new Date(x.since || x.at || Date.now()).toLocaleDateString('pl-PL')) + '</small></span>' +
        '<span class="ub-dots">' + [0, 1, 2, 3].map(i => '<i' + (i < dl ? ' class="ok"' : '') + '></i>').join('') + '</span>' +
        (done ? '<span></span>' : '<button class="btn tz-go pk raised" data-mlgo="' + esc(q) + '" aria-label="Ćwicz: ' + esc(x.right) + '">' + PLAY + '</button>') + '</div>'; };
    if (mzTab === 'learn') body = learnK.length ? '<section class="ml-box">' + learnK.map(q => lrow(q, false)).join('') + '</section><p class="small-note">Każda lekcja: krótkie wyjaśnienie i nowe zdania do tłumaczenia. 4 kropki = 4 różne dni bez błędu → „Opanowane”. Błąd = liczenie od nowa. Codziennie jedno zdanie z każdej lekcji wchodzi do sesji.</p>'
      : '<section class="note flatbox"><div class="tx"><b>Na razie pusto</b><span>Lekcje powstają z Twoich błędów: po tłumaczeniu kliknij „Ucz mnie tego” (L) przy błędzie, albo opisz problem przy „Trudne” (T). Błąd powtórzony 3 razy trafia tu sam.</span></div></section>';
    else if (mzTab === 'done') body = doneK.length ? '<section class="ml-box">' + doneK.map(q => lrow(q, true)).join('') + '</section>' : '<p class="small-note">Jeszcze nic — lekcja trafia tu po 4 dniach bez błędu.</p>';
    else if (mzTab === 'pat') {
      body = (!cur.length
        ? '<section class="note flatbox"><div class="tx"><b>' + ((D().mistakes || []).length ? 'Brak błędów w tym okresie' : 'Jeszcze pusto') + '</b><span>Błędy z sesji i gier są tu grupowane we wzorce, np. „Mylisz słowa: borrow ↔ lend” albo „Gramatyka: since / for”.</span></div></section>'
        : (spec.length ? '<div class="mz-grp">Konkretne wzorce</div><section class="mz-box">' + spec.map(rowHtml).join('') + '</section>' : '') +
          (area.length ? '<div class="mz-grp">Obszary</div><section class="mz-box">' + area.map(rowHtml).join('') + '</section>' : '') +
          '<section class="list-card raised"><div class="row between"><h2 style="font-size:20px">Wskazówki od AI</h2>' +
          (AI.enabled() ? '<button class="btn small" id="aiTips">' + (tips ? 'Odśwież' : 'Poproś AI o analizę') + ' ' + K('A') + '</button>' : '<span class="small-note">wymaga klucza API w ustawieniach</span>') + '</div>' +
          (tips ? '<div id="tipsBox" class="tips">' + qaFmt(tips.text) + '<div class="small-note" style="margin-top:8px">z dnia ' + new Date(tips.at).toLocaleDateString('pl-PL') + '</div></div>' : '<div id="tipsBox"></div>') + '</section>');
    } else if (mzTab === 'hard') body = hardListHtml() || '<p class="small-note">Nic nie jest oznaczone jako trudne. Oznaczysz przyciskiem „Trudne” (T) po odpowiedzi.</p>';
    else if (mzTab === 'ex') body = explainsHtml() || '<p class="small-note">Brak zapisanych wyjaśnień. Powstają przyciskiem „Wyjaśnij” (E) po odpowiedzi.</p>';
    else if (mzTab === 'chat') body = aiChatsHtml() || '<p class="small-note">Brak rozmów. Przycisk „AI” jest w prawym dolnym rogu ekranu (Alt+Q).</p>';
    else body = fixesHtml() || '<p class="small-note">Brak poprawionych zdań.</p>';
    app.innerHTML =
      '<div class="wrap narrow mz">' + backHeader('Moje błędy', '') +
      (mzTab === 'learn' || mzTab === 'done' ? '<section class="mz-top"><div><div class="big">' + learnK.length + ' do nauki <span>· ' + doneK.length + ' opanowanych</span></div><div class="small-note" style="font-size:15px;margin-top:4px">Twoje błędy zamienione w krótkie lekcje.</div></div>' +
        (learnK.length ? '<button class="btn primary big-cta" id="mlAll">Ćwicz wszystkie (' + learnK.length + ') ' + K('Enter') + '</button>' : '') + '</section>' :
      '<section class="mz-top"><div><div class="big">' + openIds.length + ' ' + (openIds.length === 1 ? 'otwarty' : 'otwartych') + ' <span>· ' + closed + ' opanowanych · ' + (all ? 'od początku' : 'ostatnie ' + mzRange + ' dni') + '</span></div>' +
      '<div class="small-note" style="font-size:15px;margin-top:4px">' + (openIds.length ? 'Najwięcej otwartych: <b>' + esc(cur[0].cat) + '</b><br>' : '') + 'Błąd „zamyka się” po dobrej odpowiedzi innego dnia.</div></div>' +
      (openIds.length ? '<button class="btn primary big-cta" id="mzAll">Powtórz otwarte (' + Math.min(20, openIds.length) + ') ' + K('Enter') + '</button>' : '') + '</section>') +
      '<div class="mz-tabs"><div class="seg inset" role="tablist">' + tab('learn', 'Do nauki (' + learnK.length + ')') + tab('done', 'Opanowane (' + doneK.length + ')') + tab('pat', 'Wzorce') + tab('hard', 'Trudne (' + hardN + ')') + tab('ex', 'Wyjaśnienia (' + exN + ')') + tab('fix', 'Poprawione zdania (' + fxN + ')') + (chN ? tab('chat', 'Rozmowy z AI (' + chN + ')') : '') + '</div>' +
      (mzTab === 'pat' ? '<div class="seg inset">' + rng(7, '7 dni') + rng(30, '30 dni') + rng(3650, 'wszystko') + '</div>' : '') + '</div>' +
      body + '</div>';
    $('#back').onclick = () => go('home');
    bindFixes();
    if ($('#mzAll')) $('#mzAll').onclick = () => startCustomSession(openIds, 'Otwarte błędy');
    const mlIds = q => { const x = S0[q], n = Math.max(1, (x.sents && x.sents.length) || x.src.length || 1); stubPrepare(q); return Array.from({ length: Math.min(n, 6) }, (_, i) => 'stb:' + q + ':' + i); };
    if ($('#mlAll')) $('#mlAll').onclick = () => startCustomSession(learnK.map(q => 'stb:' + q + ':' + Math.floor(Math.random() * Math.max(1, (S0[q].sents || S0[q].src).length))), 'Moje błędy');
    $$('[data-mlgo]').forEach(b => b.onclick = () => startCustomSession(mlIds(b.dataset.mlgo), 'Moje błędy: ' + S0[b.dataset.mlgo].right));
    if ($('#ubGo')) $('#ubGo').onclick = () => { const S0 = stubs(); startCustomSession(Object.keys(S0).filter(k => S0[k].state === 'active').map(k => 'stb:' + k + ':' + Math.floor(Math.random() * 6)), 'Uparte błędy'); };
    $$('[data-qacont]').forEach(b => b.onclick = () => qaOpen(b.dataset.qacont));
    $$('[data-mztab]').forEach(b => b.onclick = () => { mzTab = b.dataset.mztab; renderMistakes(); });
    $$('[data-mzr]').forEach(b => b.onclick = () => { mzRange = +b.dataset.mzr; mzOpenCat = null; renderMistakes(); });
    $$('[data-mzcat]').forEach(r => { const tog = () => { const g = order[+r.dataset.mzcat]; mzOpenCat = mzOpenCat === g.cat ? null : g.cat; renderMistakes(); }; r.onclick = e => { if (e.target.closest('button')) return; tog(); }; r.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); tog(); } }; });
    if ($('#hardGo')) $('#hardGo').onclick = () => startCustomSession(hardIds(), 'Trudne');
    $$('[data-unhard]').forEach(b => b.onclick = () => { const x = D().cards[b.dataset.unhard]; if (x) { delete x.hard; delete x.hardOk; delete x.hardDay; Store.save(); } renderMistakes(); });
    $$('[data-practice]').forEach(b => b.onclick = e => { e.stopPropagation(); const g = order[+b.dataset.practice]; startCustomSession(g.openIds, 'Ćwiczenie: ' + g.cat); });
    const askAI = async () => {
      const box = $('#tipsBox'); if (!box) return;
      box.className = 'tips'; box.innerHTML = '<div class="checking"><span class="spinner"></span>AI analizuje Twoje błędy…</div>';
      try {
        const src = order.filter(g => g.open.length).concat(order.filter(g => !g.open.length));
        const text = await AI.analyzeMistakes(src.slice(0, 8).map(g => ({ cat: g.cat, n: g.open.length || g.n, ex: g.items.slice(0, 3).map(m => m.d) })));
        D().mistakeTips = { at: Date.now(), text }; Store.save();
        if (screen === 'mistakes') renderMistakes();
      } catch (e) { box.innerHTML = '<span class="status bad">' + esc(AI.humanError(e)) + '</span>'; }
    };
    if ($('#aiTips')) $('#aiTips').onclick = askAI;
    keyHandler = e => {
      if (e.key === 'Escape') { e.preventDefault(); go('home'); return; }
      if (typingInField()) return;
      if (e.key === 'Enter' && !onButton() && !(document.activeElement && document.activeElement.closest('[data-mzcat]')) && ($('#mlAll') || $('#mzAll'))) { e.preventDefault(); ($('#mlAll') || $('#mzAll')).click(); return; }
      if (plainKey(e, 'KeyA') && $('#aiTips')) { e.preventDefault(); askAI(); return; }
      if (!e.altKey && !e.ctrlKey && /^[1-9]$/.test(e.key) && mzTab === 'pat') {
        const btns = $$('[data-practice]'); const b = btns[+e.key - 1]; if (b) { e.preventDefault(); b.click(); }
      }
    };
    if (mzTab !== 'pat' && $('.mz-top')) $('.mz-top').classList.add('hx-hid');
    const mzNote = mzTab === 'learn' ? $('.wrap.mz > .ml-box + p.small-note') : null; const mzTip = mzNote ? mzNote.textContent.trim() : ''; if (mzNote && uiNew()) mzNote.classList.add('hx-hid');
    const PLAY2 = '<path d="M8 5.5v13l10-6.5z"/>';
    nmod({ title: 'Moje błędy', tip: mzTip, wrap: '.wrap.mz', cls: 'xmz', tabs: '.mz-tabs [data-mztab]', bodyRest: true, sepActs: true, hlines: [2],
      actions: [['#mlAll', 'Ćwicz wszystkie', PLAY2, 'Enter'], ['#mzAll', 'Powtórz otwarte', PLAY2, 'Enter'], ['#hardGo', 'Ćwicz trudne', PLAY2, '']],
      info: mzTab === 'pat' ? ['.mz-top', '.mz-tabs .seg:not([role=tablist])'] : [] }, () => renderMistakes());
  }


  /* ================= ZAPYTAJ AI — pytanie w dowolnym momencie ================= */
  const QA = { open: false, chat: null, busy: false, err: '', ctxOn: false, words: null, wsel: {}, wbusy: false, wmsg: '', openedAt: 0, listening: false, draft: '', pending: null };
  function qaAllowed() { return screen !== 'welcome' && screen !== 'test'; }
  function qaFabSync() {
    let b = document.getElementById('qaFab');
    if (!b) {
      b = document.createElement('button'); b.id = 'qaFab'; b.className = 'qa-fab'; b.type = 'button';
      b.title = 'Zapytaj AI (Alt+Q)'; b.setAttribute('aria-label', 'Zapytaj AI (Alt+Q)');
      b.innerHTML = '<svg viewBox="0 0 40 36" aria-hidden="true"><path d="M8 3h24a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H17l-7 6v-6H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><text x="20" y="19.5" text-anchor="middle" font-family="Quicksand, sans-serif" font-weight="700" font-size="12" fill="currentColor">AI</text></svg>';
      b.onclick = () => qaOpen();
      document.body.appendChild(b);
    }
    b.hidden = !qaAllowed() || QA.open;
  }
  /* zdanie z bieżącego ćwiczenia — przed odpowiedzią z luką (żeby nie zdradzać odpowiedzi) */
  function qaCtx() {
    try {
      if (screen === 'trx' && TR && (TR.view === 'sent' || TR.view === 'fb')) { const T0 = D().texts[TR.id], tr0 = T0 && trData(T0), sn0 = T0 && T0.sents[tr0.list[tr0.pos]]; if (!sn0) return null;
        return { show: sn0.t, send: sn0.t + (TR.view === 'fb' && TR.fb && TR.fb.better ? ' (tłumaczenie: ' + TR.fb.better + ')' : ' (Artur jeszcze nie przetłumaczył — nie podawaj tłumaczenia, chyba że poprosi)') }; }
      if (screen !== 'exercise' || !S || !cur()) return null;
      const it = curView(cur()); if (!it) return null;
      if (S.phase === 'feedback') { const f = fullSentence(it); return f ? { show: f, send: f } : null; }
      if (it.w && it.w.s && ['cloze', 'choice', 'particle', 'pvwrite'].indexOf(it.type) >= 0) { const m = it.w.s.replace('_', '_____'); return { show: m, send: m + ' (Artur jeszcze nie odpowiedział — nie podawaj brakującego słowa wprost)' }; }
      return null;
    } catch (e) { return null; }
  }
  function qaFmt(t) {
    return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\n]+?)\*/g, '$1<i>$2</i>').replace(/\n/g, '<br>');
  }
  function qaTranscript(chat) { return (chat.msgs || []).map(m => 'ARTUR: ' + m.q + (m.ctx ? ' [zdanie: ' + m.ctx + ']' : '') + '\nNAUCZYCIEL: ' + m.a).join('\n\n'); }
  function qaOpen(chatId) {
    if (!qaAllowed()) return;
    if (chatId) { const c = (D().aiChats || []).find(x => x.id === chatId); if (c) { QA.chat = c; QA.words = null; QA.wmsg = ''; } }
    QA.open = true; QA.openedAt = Date.now(); QA.err = '';
    if (S && S.listening) stopListening();
    renderQA(); qaFabSync();
    setTimeout(() => { const i = document.getElementById('qaIn'); if (i) i.focus(); }, 30);
  }
  function qaClose(silent) {
    if (!QA.open) return;
    QA.open = false;
    if (QA.listening) { Recog.stop(); QA.listening = false; }
    if (S && S.phase === 'answer' && S.cardStart) S.cardStart += Date.now() - QA.openedAt; // czas w panelu nie liczy się do czasu odpowiedzi
    const el = document.getElementById('qaPanel'); if (el) el.remove();
    qaFabSync();
    if (!silent && screen === 'exercise' && S) { const a = document.getElementById('ans'); if (a && !a.disabled) a.focus(); }
  }
  function renderQA() {
    if (!QA.open) return;
    let el = document.getElementById('qaPanel');
    const draft = (document.getElementById('qaIn') || {}).value; if (draft != null) QA.draft = draft;
    if (!el) { el = document.createElement('aside'); el.id = 'qaPanel'; el.className = 'qa-panel'; el.setAttribute('aria-label', 'Zapytaj AI'); document.body.appendChild(el); }
    el.classList.toggle('xqa', document.documentElement.dataset.ui === 'new'); // upd400: nowy design panelu
    const msgs = QA.chat ? QA.chat.msgs : [];
    const ctx = qaCtx();
    let move = '';
    if (msgs.length) {
      if (QA.words) {
        const n = QA.words.filter((w, i) => QA.wsel[i]).length;
        move = '<div class="qa-words"><div class="small-note">Zaznacz, co dodać do Moich słówek:</div>' +
          QA.words.map((w, i) => '<label class="check qa-w"><input type="checkbox" data-qaw="' + i + '"' + (QA.wsel[i] ? ' checked' : '') + '> <span><b lang="en">' + esc(w.word) + '</b> — ' + esc(w.pl) + '<br><span class="small-note" lang="en">' + esc(w.sentence) + '</span></span></label>').join('') +
          '<div class="row" style="gap:10px;justify-content:flex-end"><button class="btn small" id="qaWCancel">Anuluj</button><button class="btn small primary" id="qaWAdd"' + (n ? '' : ' disabled') + '>Dodaj zaznaczone (' + n + ')</button></div></div>';
      } else move = '<div class="small-note">Przenieś rozmowę do nauki:</div><div class="qa-to"><button class="btn" id="qaWords"' + (QA.wbusy ? ' disabled' : '') + '>' + (QA.wbusy ? '<span class="spinner"></span> Szukam słów…' : 'Dodaj słowa do nauki') + '</button><button class="btn" id="qaTopic">Zrób z tego ćwiczenia</button></div>';
      if (QA.wmsg) move += '<div class="small-note qa-wmsg">' + esc(QA.wmsg) + '</div>';
    }
    el.innerHTML =
      '<div class="qa-head"><b>Zapytaj AI</b><div class="row" style="gap:8px">' + (msgs.length ? '<button class="btn small" id="qaNew">Nowa rozmowa</button>' : '') + '<button class="btn small" id="qaX">Zamknij ' + K('Esc') + '</button></div></div>' +
      '<div class="qa-msgs" id="qaMsgs">' +
      (!msgs.length && !QA.pending ? '<div class="small-note qa-hint">Zapytaj o cokolwiek: różnicę między słowami, jak coś powiedzieć po angielsku, gramatykę… Rozmowę możesz potem zamienić w słówka albo ćwiczenia.' + (AI.enabled() ? '' : '<br><b>Wymaga klucza API w Ustawieniach.</b>') + '</div>' : '') +
      msgs.map(m => '<div class="qa-q">' + (m.ctx ? '<span class="qa-qctx">📎 ' + esc(m.ctx.replace(/ \(Artur jeszcze.*$/, '')) + '</span>' : '') + esc(m.q) + '</div><div class="qa-a">' + qaFmt(m.a) + '<div class="qa-m">' + aiTag(m.m) + '</div></div>').join('') +
      (QA.pending ? '<div class="qa-q">' + esc(QA.pending.q) + '</div><div class="checking"><span class="spinner"></span>AI odpowiada…</div>' : '') + '</div>' +
      (QA.err ? '<div class="status bad">' + esc(QA.err) + '</div>' : '') + move +
      (ctx ? (QA.ctxOn ? '<div class="qa-chip">📎 <span>' + esc(ctx.show) + '</span><button class="btn small" id="qaCtxOff" aria-label="Odłącz zdanie">×</button></div>' : '<button class="btn small qa-ctxbtn" id="qaCtxOn">+ dołącz bieżące zdanie <span class="small-note">„' + esc(ctx.show.length > 40 ? ctx.show.slice(0, 40) + '…' : ctx.show) + '”</span></button>') : '') +
      '<textarea id="qaIn" class="txt qa-input" rows="2" placeholder="Zapytaj o cokolwiek po polsku albo angielsku…"' + (QA.busy ? ' disabled' : '') + '>' + esc(QA.draft || '') + '</textarea>' +
      '<div class="qa-in">' + (Recog.supported() ? '<button class="btn' + (QA.listening ? ' primary' : '') + '" id="qaMic">' + IC.micSm + ' ' + (QA.listening ? 'Słucham…' : 'Mów') + ' ' + K('Alt+M') + '</button>' : '') +
      '<button class="btn primary" id="qaSend"' + (QA.busy ? ' disabled' : '') + '>Wyślij ' + K('Enter') + '</button></div>';
    const on = (id, f) => { const b = document.getElementById(id); if (b) b.onclick = f; };
    on('qaX', () => qaClose());
    on('qaNew', () => { QA.chat = null; QA.words = null; QA.wmsg = ''; QA.err = ''; QA.ctxOn = false; renderQA(); });
    on('qaSend', qaSend);
    on('qaMic', qaMic);
    on('qaCtxOn', () => { QA.ctxOn = true; renderQA(); });
    on('qaCtxOff', () => { QA.ctxOn = false; renderQA(); });
    on('qaWords', qaWords);
    on('qaTopic', qaTopic);
    on('qaWCancel', () => { QA.words = null; renderQA(); });
    on('qaWAdd', qaWordsAdd);
    el.querySelectorAll('[data-qaw]').forEach(cb => cb.onchange = () => { QA.wsel[+cb.dataset.qaw] = cb.checked; renderQA(); });
    const box = document.getElementById('qaMsgs'); if (box) box.scrollTop = box.scrollHeight;
    const inp = document.getElementById('qaIn'); if (inp && !QA.busy && document.activeElement !== inp && !QA.words) inp.focus();
  }
  async function qaSend() {
    const inp = document.getElementById('qaIn'); const q = ((inp && inp.value) || '').trim();
    if (!q || QA.busy) return;
    if (!AI.enabled()) { QA.err = 'Najpierw wpisz klucz API w Ustawieniach.'; renderQA(); return; }
    if (QA.listening) { Recog.stop(); QA.listening = false; }
    if (!QA.chat) {
      QA.chat = { id: Date.now().toString(36), at: Date.now(), msgs: [] };
      const L2 = D().aiChats = D().aiChats || []; L2.push(QA.chat); if (L2.length > 50) L2.splice(0, L2.length - 50);
    }
    const c = QA.ctxOn ? qaCtx() : null, ctx = c ? c.send : '';
    QA.pending = { q }; QA.busy = true; QA.err = ''; QA.draft = ''; QA.wmsg = ''; if (inp) inp.value = '';
    renderQA();
    const chat = QA.chat;
    try {
      const a = await AI.askFree(chat.msgs, q, ctx, L[levels().vocab]);
      chat.msgs.push({ q, a, m: AI.lastModel(), ctx: c ? c.show : '' }); chat.at = Date.now(); Store.save();
      QA.ctxOn = false;
    } catch (e) { QA.err = AI.humanError(e); QA.draft = q; }
    QA.pending = null; QA.busy = false;
    renderQA();
  }
  function qaMic() {
    if (!Recog.supported() || QA.busy) return;
    if (QA.listening) { Recog.stop(); return; }
    QA.listening = true; renderQA();
    Recog.listen({
      silenceMs: 3000, lang: 'pl-PL',
      onInterim: t => { const i = document.getElementById('qaIn'); if (i) i.value = t; },
      onResult: alts => { QA.listening = false; QA.draft = alts[0] || ''; const i = document.getElementById('qaIn'); if (i) i.value = QA.draft; renderQA(); },
      onError: err => { QA.listening = false; if (err !== 'aborted') QA.err = recogMsg(err); renderQA(); }
    });
  }
  async function qaWords() {
    if (!QA.chat || QA.wbusy) return;
    QA.wbusy = true; QA.wmsg = ''; renderQA();
    try {
      const items = await AI.chatWords(qaTranscript(QA.chat), L[levels().vocab]);
      if (!items.length) QA.wmsg = 'AI nie znalazło w tej rozmowie słów do nauki.';
      else { QA.words = items; QA.wsel = {}; items.forEach((x, i) => { QA.wsel[i] = true; }); }
    } catch (e) { QA.wmsg = AI.humanError(e); }
    QA.wbusy = false; renderQA();
  }
  function qaWordsAdd() {
    if (!QA.words) return;
    let ok = 0, base = 0; const errs = [];
    QA.words.forEach((w, i) => {
      if (!QA.wsel[i]) return;
      const low = w.word.trim().toLowerCase(), bw = WORDS.list.find(x => x.answers.some(a => a.toLowerCase() === low));
      if (bw) { const k = D().cards[bw.id]; if (k && k.state === 'known') delete D().cards[bw.id]; playMiss(bw.id); base++; return; } // słowo z bazy — do najbliższej sesji
      const e = addCustom(w.word, w.pl, w.sentence, { extra: { fromChat: 1 } }); if (e) errs.push(e); else ok++;
    });
    Store.save();
    QA.words = null;
    QA.wmsg = (ok || base ? (ok ? 'Dodano do Moich słówek: ' + ok + '. ' : '') + (base ? 'Ze słownika programu do najbliższej sesji: ' + base + '.' : '') : 'Nic nie dodano.') + (errs.length ? ' ' + errs.slice(0, 2).join(' ') : '');
    renderQA();
  }
  function qaTopic() {
    if (!QA.chat || !QA.chat.msgs.length) return;
    if (!AI.enabled()) return;
    const ret = screen === 'exercise' && S ? S : null;
    if (ret) { if (S.listening) stopListening(); S.paused = true; }
    const chat = QA.chat;
    qaClose(true);
    D().topics = D().topics || {};
    TPX = { tid: null, base: 'chat:' + chat.id, ret, busy: false, err: '', ctx: { free: qaTranscript(chat), task: 'Rozmowa z AI', correct: '', sentence: '' }, word: '', wordPl: '' };
    TPX.focus = 'Temat: to, o co Artur pytał w tej rozmowie (najważniejsze słowo, zwrot albo konstrukcja). Omów to na przykładach z rozmowy.';
    TPX.tid = topicIdFor(TPX.base + '|' + chat.msgs.length);
    go('topic');
    if (!D().topics[TPX.tid]) loadTopic(TPX.tid, TPX.ctx);
  }
  window.addEventListener('keydown', e => {
    if (document.querySelector('.hk-pop') && !QA.open) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); hookClose(); return; }
      if (document.activeElement && document.activeElement.classList.contains('hk-in')) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); const b = document.querySelector('[data-hk="save"]'); if (b) b.click(); } e.stopImmediatePropagation(); return; }
    }
    if (QA.open) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); qaClose(); return; }
      if (e.altKey && e.code === 'KeyM') { e.preventDefault(); e.stopImmediatePropagation(); qaMic(); return; }
      if (e.key === 'Enter' && !e.shiftKey && document.activeElement && document.activeElement.id === 'qaIn') { e.preventDefault(); e.stopImmediatePropagation(); qaSend(); return; }
      e.stopImmediatePropagation(); // skróty programu nie działają, gdy panel jest otwarty
      return;
    }
    const q = (e.key === '?' && !e.ctrlKey && !e.altKey && !typingInField()) || (e.altKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyQ');
    if (q && !document.querySelector('.overlay') && qaAllowed()) { e.preventDefault(); e.stopImmediatePropagation(); qaOpen(); }
  }, true);
  function aiChatsHtml() {
    const L2 = (D().aiChats || []).filter(c => c.msgs && c.msgs.length).slice().sort((a, b) => b.at - a.at);
    if (!L2.length) return '';
    return '<section class="list-card raised"><h2 style="font-size:22px">Rozmowy z AI</h2><p class="small-note desc" style="margin:0">Pytania zadane przyciskiem „AI” w rogu ekranu (Alt+Q). Kliknij, żeby rozwinąć; „Kontynuuj” otwiera rozmowę w panelu.</p>' +
      L2.slice(0, 30).map(c => '<details class="exsaved inset"><summary><b>' + esc(c.msgs[0].q.length > 70 ? c.msgs[0].q.slice(0, 70) + '…' : c.msgs[0].q) + '</b> <span class="small-note">· ' + new Date(c.at).toLocaleDateString('pl-PL') + ' · ' + c.msgs.length + ' pyt.</span></summary>' +
        c.msgs.map(m => '<div class="qa-item"><div class="q">' + esc(m.q) + '</div><div class="a">' + qaFmt(m.a) + ' <span class="small-note">' + mdlTag(m.m) + '</span></div></div>').join('') +
        '<div class="row" style="justify-content:flex-end"><button class="btn small" data-qacont="' + esc(c.id) + '">Kontynuuj</button></div></details>').join('') + '</section>';
  }

  /* ---------- Moje słówka ---------- */
  function addCustom(word, pl, sentence, opts) {
    opts = opts || {};
    word = (word || '').trim(); pl = (pl || '').trim(); sentence = (sentence || '').trim().replace(/\s+/g, ' ');
    if (!word) return 'Wpisz angielskie słowo.';
    if (!pl) return 'Wpisz polskie znaczenie słowa „' + word + '”.';
    if (!sentence) return 'Wpisz zdanie ze słowem „' + word + '” albo wymyśl je z AI.';
    if (sentence.indexOf('_') >= 0) return 'Zdanie nie może zawierać znaku „_”.';
    const re = new RegExp('(^|[^A-Za-z\'])(' + escapeRe(word) + ')(?![A-Za-z])', 'i');
    const m = sentence.match(re);
    if (!m) return 'Zdanie musi zawierać „' + word + '” dokładnie w tej formie.';
    const idx = m.index + m[1].length;
    const s = sentence.slice(0, idx) + '_' + sentence.slice(idx + word.length);
    const low = word.toLowerCase();
    if (WORDS.list.some(w => w.answers.some(a => a.toLowerCase() === low))) return '„' + word + '” już jest w bazie — pojawi się w nauce.';
    let id = (opts.prefix || 'c-') + (slugify(word) || Date.now().toString(36));
    if (WORDS.byId[id]) id += '-' + Date.now().toString(36);
    D().custom = D().custom || {};
    D().custom[id] = Object.assign({ answers: [word], pl, s, lvl: opts.lvl != null ? opts.lvl : levels().vocab, added: Date.now() }, opts.extra || {});
    registerCustom(); progress(); Store.save();
    return null;
  }
  function customStatus(id) {
    const c = D().cards[id];
    if (!c) return ['nowe', ''];
    if (c.state === 'known') return ['znane', 'ok'];
    return [(c.s || 0) >= 10 ? 'opanowane' : 'w nauce', (c.s || 0) >= 10 ? 'ok' : ''];
  }
  /* ---------- Mój słownik: książka z zakładkami A–Z (wszystkie poznane słowa) ---------- */
  let wTab = 'dict';
  const BK = { letter: null, page: 0, q: '', open: null };
  const BK_PER = 30;
  function bkHead(w) { return w.answers[0].replace(/^(to|a|an|the)\s+/i, ''); }
  function bkStat(id) { const c = D().cards[id]; return !c ? null : c.state === 'known' ? 'known' : ((c.s || 0) >= 10 || c.mastered || wordLv(id) >= 5) ? 'mast' : 'learn'; }
  function bkWords() { const c = D().cards; return WORDS.list.filter(w => c[w.id]); }
  function bookHtml() {
    const all = bkWords(), by = {}, L2 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    all.forEach(w => { const ch = (bkHead(w)[0] || '').toUpperCase(); if (L2.indexOf(ch) >= 0) (by[ch] = by[ch] || []).push(w); });
    if (!BK.letter || !by[BK.letter]) BK.letter = L2.find(x => by[x]) || 'A';
    const q = BK.q.trim().toLowerCase();
    let list = q ? all.filter(w => w.answers.some(a => a.toLowerCase().indexOf(q) >= 0) || (w.pl || '').toLowerCase().indexOf(q) >= 0) : (by[BK.letter] || []);
    list = list.slice().sort((a, b) => bkHead(a).localeCompare(bkHead(b), 'en'));
    const pages = Math.max(1, Math.ceil(list.length / BK_PER)); BK.page = Math.min(BK.page, pages - 1);
    const show = list.slice(BK.page * BK_PER, BK.page * BK_PER + BK_PER), cc = D().cards;
    const COL = { mast: '#5E9670', known: '#7E98BE', learn: '#D3A35C' }, NAME = { mast: 'opanowane', known: 'znane („Umiem to”)', learn: 'w nauce' };
    const fd = t => t ? new Date(t).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric', year: '2-digit' }) : '';
    const ent = show.map(w => {
      const st = bkStat(w.id), c = cc[w.id], open = BK.open === w.id, hasS = (w.s || '').indexOf('_') >= 0, [a, b2] = hasS ? splitSentence(w.s) : ['', ''];
      const since = st === 'known' ? 'znane od ' + fd(c.knownAt) : st === 'mast' ? 'opanowane' + (c.added ? ' · w nauce od ' + fd(c.added) : '') : 'w nauce' + (c.added ? ' od ' + fd(c.added) : '');
      return '<div class="bk-e' + (open ? ' open' : '') + '"><i style="background:' + COL[st] + '" title="' + NAME[st] + '"></i>' +
        '<button class="bk-spk" data-bksay="' + esc(w.id) + '" title="Posłuchaj" aria-label="Posłuchaj ' + esc(w.answers[0]) + '">' + IC.speaker + '</button>' +
        '<button class="bk-w" data-bkopen="' + esc(w.id) + '"><b lang="en">' + esc(w.answers[0]) + '</b> <span>— ' + esc(w.pl) + '</span></button><small>' + (L[w.lvl] || '') + '</small>' +
        (open ? '<div class="bk-act"><span class="small-note">' + since + (hasS ? ' · <i lang="en">' + esc(a) + '<b>' + esc(w.answers[0]) + '</b>' + esc(b2) + '</i>' : '') + '</span>' +
          (st !== 'learn' ? '<button class="btn raised" data-bkback="' + esc(w.id) + '">Przywróć do nauki</button>' : '<span class="small-note">już w nauce</span>') + '</div>' : '') + '</div>';
    }).join('');
    const tabs = L2.map(x => { const k = (by[x] || []).length; return '<button class="bk-tab' + (!q && x === BK.letter ? ' on' : '') + (k ? '' : ' empty') + '"' + (k ? ' data-bkl="' + x + '"' : ' disabled') + ' title="' + x + ': ' + k + '">' + x + (k ? '<small>' + k + '</small>' : '') + '</button>'; }).join('');
    const pager = pages > 1 ? '<div class="bk-pg"><button class="btn raised" id="bkPrev"' + (BK.page ? '' : ' disabled') + ' aria-label="Poprzednia strona">‹</button><span>strona ' + (BK.page + 1) + ' z ' + pages + '</span><button class="btn raised" id="bkNext"' + (BK.page < pages - 1 ? '' : ' disabled') + ' aria-label="Następna strona">›</button></div>' : '';
    return '<div class="book"><div class="bk-page">' +
      (q ? '<h3 class="bk-q">„' + esc(BK.q.trim()) + '”</h3><div class="bk-sub">' + (list.length ? 'znaleziono ' + list.length : 'nic nie znaleziono — może jeszcze tego słowa nie poznałeś') + '</div>'
        : '<h3>' + BK.letter + '<span>' + BK.letter.toLowerCase() + '</span></h3><div class="bk-sub">' + list.length + ' ' + (list.length === 1 ? 'słowo' : 'słów') + ' na literę ' + BK.letter + (uiNewOn() ? '' : ' · kliknij słowo — szczegóły i „Przywróć do nauki”') + '</div>') +
      (all.length ? '<div class="bk-cols">' + ent + '</div>' : '<p class="small-note">Słownik zapełni się, gdy zaczniesz się uczyć — każde poznane słowo trafi tutaj.</p>') + pager + '</div>' +
      '<div class="bk-tabs">' + tabs + '</div></div>';
  }
  function bookTop() {
    const all = bkWords(), mon = mondayOf(Date.now()), cc = D().cards;
    const wk = all.filter(w => (cc[w.id].added || 0) >= mon || (cc[w.id].knownAt || 0) >= mon).length;
    return '<div class="bk-top"><div class="bk-big">' + fmtNum(all.length) + ' <span>' + (all.length === 1 ? 'słowo' : 'słów') + ' w Twoim słowniku' + (wk ? ' · +' + wk + ' w tym tygodniu' : '') + '</span></div>' +
      '<div class="bk-lg"><span><i style="background:#5E9670"></i>opanowane</span><span><i style="background:#7E98BE"></i>znane („Umiem to”)</span><span><i style="background:#D3A35C"></i>w nauce</span></div>' +
      '<input class="bk-search" id="bkQ" placeholder="Szukaj słowa…" autocomplete="off" spellcheck="false" value="' + esc(BK.q) + '"></div>';
  }
  function bindBook() {
    const r = () => { $('#bkBox').innerHTML = bookHtml(); bindBook(); };
    $$('[data-bkl]').forEach(b => b.onclick = () => { BK.letter = b.dataset.bkl; BK.page = 0; BK.open = null; BK.q = ''; const qi = $('#bkQ'); if (qi) qi.value = ''; r(); });
    $$('[data-bkopen]').forEach(b => b.onclick = () => { BK.open = BK.open === b.dataset.bkopen ? null : b.dataset.bkopen; r(); });
    $$('[data-bksay]').forEach(b => b.onclick = () => { const w = WORDS.byId[b.dataset.bksay]; if (w) Speech.speak(w.answers[0], D().settings.rate || 0.95); });
    $$('[data-bkback]').forEach(b => b.onclick = () => {
      const id = b.dataset.bkback, d = D(), w = WORDS.byId[id];
      if (d.cards[id] && d.cards[id].state === 'known') {
        knownFamily(id).concat([id]).forEach(x => { const c = d.cards[x]; if (!c || c.state !== 'known') return; if (!c.reps) delete d.cards[x]; else d.cards[x] = Object.assign({}, c, { state: 'review', due: Date.now() }); });
      } else if (d.cards[id]) d.cards[id] = Object.assign({}, d.cards[id], { due: Date.now() });
      progress(); Store.save(); BK.open = null; r(); toast('„' + (w ? w.answers[0] : id) + '” — wróci w najbliższej sesji.');
    });
    if ($('#bkPrev')) $('#bkPrev').onclick = () => { BK.page--; BK.open = null; r(); };
    if ($('#bkNext')) $('#bkNext').onclick = () => { BK.page++; BK.open = null; r(); };
  }
  let ownPage = 0;
  const OWN_PER = 14;
  function ownListHtml(ids) {
    const cust = D().custom || {}, pages = Math.max(1, Math.ceil(ids.length / OWN_PER)); ownPage = Math.min(ownPage, pages - 1);
    const COL = { 'nowe': '#CFC9C1', 'w nauce': '#D3A35C', 'opanowane': '#5E9670', 'znane': '#7E98BE' };
    const rows = ids.slice(ownPage * OWN_PER, ownPage * OWN_PER + OWN_PER).map(id => {
      const c = cust[id], st2 = customStatus(id);
      const tag = c.textId ? 'z tekstu: ' + esc(c.textTitle || '') : c.ai ? 'od AI' : '';
      return '<div class="bk-e own-e"><i style="background:' + COL[st2[0]] + '" title="' + st2[0] + '"></i>' +
        '<button class="bk-spk" data-ownsay="' + esc(id) + '" title="Posłuchaj">' + IC.speaker + '</button>' +
        '<div class="own-tx"><b lang="en">' + esc(c.answers[0]) + '</b> <span>— ' + esc(c.pl) + '</span>' + (tag ? ' <em class="src-tag">' + tag + '</em>' : '') +
        '<div class="own-s" lang="en">' + esc(c.s.replace('_', c.answers[0])) + '</div></div>' +
        '<span class="own-r"><small>' + (L[c.lvl] || '') + '</small><button class="own-del" data-del="' + esc(id) + '" title="Usuń" aria-label="Usuń ' + esc(c.answers[0]) + '">×</button></span></div>';
    }).join('');
    return '<div class="own-list">' + rows + '</div>' + (pages > 1 ? '<div class="bk-pg"><button class="btn raised" id="owPrev"' + (ownPage ? '' : ' disabled') + '>‹</button><span>strona ' + (ownPage + 1) + ' z ' + pages + '</span><button class="btn raised" id="owNext"' + (ownPage < pages - 1 ? '' : ' disabled') + '>›</button></div>' : '');
  }
  function basketsHtml() {
    const ws = D().wsc || {}, c = D().cards, now = U.startOfDay(), end = endOfToday();
    const words = WORDS.list.filter(w => c[w.id]);
    const grp = [[], [], [], []];
    words.forEach(w => { const b = basketOf(w.id), k = c[w.id]; grp[k.state === 'known' ? 3 : b].push(w); });
    const due = b => grp[b].filter(w => (ws[w.id] || {}).bd && ws[w.id].bd < end).length;
    const soon = b => { const t = grp[b].map(w => (ws[w.id] || {}).bd).filter(Boolean).sort((a, x) => a - x)[0]; return t ? new Date(t).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' }) : '—'; };
    const box = (b, h, sm, nx) => '<div class="bk-box bk' + b + '"><h3>' + h + '</h3><small>' + sm + '</small><div class="n">' + fmtNum(grp[b].length) + '</div><div class="nx">' + nx + '</div></div>';
    const nUm = grp[3].filter(w => c[w.id].state === 'known').length;
    const list = grp[1].concat(grp[2]).concat(grp[0].filter(w => wordLv(w.id) > 0)).sort((a, x) => (basketOf(x.id) - basketOf(a.id)) || wordLv(x.id) - wordLv(a.id)).slice(0, 60);
    return '<section class="bk-wrap2"><div class="bk-grid">' +
      box(0, '1 · Nauka', 'zbierasz 5 kropek (max 1 dziennie)', 'w nauce: ' + grp[0].length) +
      box(1, '2 · Tydzień', 'sprawdzenie po 7 dniach', 'dziś wraca: ' + due(1) + ' · najbliższe: ' + soon(1)) +
      box(2, '3 · Miesiąc', 'sprawdzenie po 30 dniach', 'dziś wraca: ' + due(2) + ' · najbliższe: ' + soon(2)) +
      box(3, 'Znam ✓', 'kontrola raz na pół roku', nUm ? 'w tym ' + fmtNum(nUm) + ' z „Umiem to”' : '&nbsp;') + '</div>' +
      '<div class="bk-list">' + list.map(w => { const b = basketOf(w.id), r = ws[w.id] || {};
        return '<div class="bk-row"><b>' + esc(w.answers[0]) + '</b><span class="small-note">' + esc(w.pl) + '</span>' + wordDots(w.id) + '<small>' + (b ? BASKET_NAME[b] + (r.bd ? ' · wraca ' + new Date(r.bd).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' }) : '') : 'nauka · ' + wordLv(w.id) + '/5') + '</small></div>'; }).join('') + '</div></section>';
  }
  /* nowy design Moich słówek (upd386) — ten sam ekran, ułożony w siatce; klasyczny bez zmian */
  function renderWords(tab) { renderWords0(tab); wordsNew(); }
  /* upd456: klik przy kliknięciu kafelka w nowym wyglądzie */
  document.addEventListener('pointerdown', e => {
    if (document.documentElement.dataset.ui !== 'new' || e.button !== 0) return;
    const el = e.target.closest && e.target.closest('.hx-px, .hn-tile, .hn-kpk, .hn-boss, .hx-pmg .game, .hx-cicw, .hx-icw2, [data-nav]');
    if (!el || el.disabled || el.getAttribute('aria-disabled') === 'true' || (el.closest('.game') && el.closest('.game').classList.contains('off'))) return;
    try { Sound.click(); } catch (er) { }
  }, true);
  function uiNewOn() { return uiNew() && !EXN_OFF && !!window.ExNew; }
  function wordsNew() {
    const T = wTab, re = () => renderWords();
    const base = { title: 'Moje słówka', wrap: '.wrap.bk-wrap', cls: 'xw xw-' + T, htabs: '.ex-head .seg [role=tab]', tabOrder: ['Mój słownik', 'Moje własne', 'Koszyki', 'Przegląd'], tabCount: ['Moje własne'], hlines: T === 'bk' ? [] : [2] };
    const cells = {
      dict: [['.bk-top', 1, 2, 1, 3, 'hx-wside'], ['#bkBox', 2, 2, 7, 3, 'hx-wbook hx-sep']],
      own: [['§Dodaj słowo', 1, 2, 3, 2, 'hx-wadd'], ['§Dodaj wiele', 1, 4, 2, 1, 'hx-wbulk hx-topl'], ['§Nowe słowa od AI', 3, 4, 1, 1, 'hx-wai hx-topl hx-sep'], ['§Twoje słowa', 4, 2, 5, 3, 'hx-wown hx-sep']],
      bk: [['.bk-box.bk0', 1, 2, 2, 1, 'hx-wb hx-wb0'], ['.bk-box.bk1', 3, 2, 2, 1, 'hx-wb hx-wb1'], ['.bk-box.bk2', 5, 2, 2, 1, 'hx-wb hx-wb2'], ['.bk-box.bk3', 7, 2, 2, 1, 'hx-wb hx-wb3'], ['.bk-list', 1, 3, 8, 2, 'hx-wbl']],
      rev: [['.st-f.vm', 1, 2, 8, 3, 'hx-wrev']]
    }[T];
    const after = r => {
      r.querySelectorAll('.hx-mbody section').forEach(s => { const d = [...s.querySelectorAll('.desc')].map(x => x.textContent.trim()).join(' '); if (d) s.title = d; });
      if (T === 'bk' && ExNew.pageList) ExNew.pageList(r.querySelector('.bk-list'), '.bk-row', 20);
      if (T === 'own') { const h = r.querySelector('.hx-wown h2'); if (h) h.insertAdjacentHTML('afterend', '<div class="hx-wlg"><span><i class="n"></i>nowe</span><span><i class="l"></i>w nauce</span><span><i class="m"></i>opanowane</span><span><i class="k"></i>znane</span></div>'); }
    };
    nmod(Object.assign(base, { cells, after }), re);
  }
  function renderWords0(tab) {
    if (!(Store.today().ty || {}).words) { bumpUse('words'); Store.save(); }
    S = null;
    if (tab) wTab = tab;
    const nOwn = Object.keys(D().custom || {}).length;
    if (wTab === 'dict') {
      app.innerHTML = '<div class="wrap bk-wrap">' +
        '<header class="ex-head"><button class="btn" id="back">' + IC.back + ' Wróć ' + K('Esc') + '</button><div class="ex-title"><b style="font-size:26px">Moje słówka</b></div>' +
        '<div class="seg inset" role="tablist"><button class="btn on" role="tab" aria-selected="true">Mój słownik (' + fmtNum(bkWords().length) + ')</button><button class="btn" role="tab" aria-selected="false" data-wtab="own">Moje własne (' + nOwn + ')</button><button class="btn" role="tab" aria-selected="false" data-wtab="rev">Przegląd</button><button class="btn" role="tab" aria-selected="false" data-wtab="bk">Koszyki</button></div></header>' +
        bookTop() + '<div id="bkBox">' + bookHtml() + '</div></div>';
      $('#back').onclick = () => go('home');
      $$('[data-wtab]').forEach(b => b.onclick = () => renderWords(b.dataset.wtab));
      const qi = $('#bkQ'); qi.oninput = () => { BK.q = qi.value; BK.page = 0; BK.open = null; $('#bkBox').innerHTML = bookHtml(); bindBook(); };
      bindBook();
      keyHandler = e => {
        if (e.key === 'Escape') { e.preventDefault(); if (BK.q) { BK.q = ''; qi.value = ''; $('#bkBox').innerHTML = bookHtml(); bindBook(); return; } go('home'); return; }
        if (document.activeElement && document.activeElement.id === 'bkQ') return;
        if (e.key === 'ArrowRight' && $('#bkNext') && !$('#bkNext').disabled) { e.preventDefault(); $('#bkNext').click(); }
        if (e.key === 'ArrowLeft' && $('#bkPrev') && !$('#bkPrev').disabled) { e.preventDefault(); $('#bkPrev').click(); }
      };
      return;
    }
    if (wTab === 'bk') {
      app.innerHTML = '<div class="wrap bk-wrap">' +
        '<header class="ex-head"><button class="btn" id="back">' + IC.back + ' Wróć ' + K('Esc') + '</button><div class="ex-title"><b style="font-size:26px">Moje słówka</b></div>' +
        '<div class="seg inset" role="tablist"><button class="btn" role="tab" aria-selected="false" data-wtab="dict">Mój słownik (' + fmtNum(bkWords().length) + ')</button><button class="btn" role="tab" aria-selected="false" data-wtab="own">Moje własne (' + nOwn + ')</button><button class="btn" role="tab" aria-selected="false" data-wtab="rev">Przegląd</button><button class="btn on" role="tab" aria-selected="true">Koszyki</button></div></header>' +
        basketsHtml() + '</div>';
      $('#back').onclick = () => go('home');
      $$('[data-wtab]').forEach(b => b.onclick = () => renderWords(b.dataset.wtab));
      keyHandler = e => { if (e.key === 'Escape') { e.preventDefault(); go('home'); } };
      return;
    }
    if (wTab === 'rev') {
      app.innerHTML = '<div class="wrap bk-wrap">' +
        '<header class="ex-head"><button class="btn" id="back">' + IC.back + ' Wróć ' + K('Esc') + '</button><div class="ex-title"><b style="font-size:26px">Moje słówka</b></div>' +
        '<div class="seg inset" role="tablist"><button class="btn" role="tab" aria-selected="false" data-wtab="dict">Mój słownik (' + fmtNum(bkWords().length) + ')</button><button class="btn" role="tab" aria-selected="false" data-wtab="own">Moje własne (' + nOwn + ')</button><button class="btn on" role="tab" aria-selected="true">Przegląd</button><button class="btn" role="tab" aria-selected="false" data-wtab="bk">Koszyki</button></div></header>' +
        '<section class="st-f vm">' + vocabMapHtml() + '</section></div>';
      $('#back').onclick = () => go('home');
      $$('[data-wtab]').forEach(b => b.onclick = () => renderWords(b.dataset.wtab));
      $$('[data-sweep]').forEach(b => b.onclick = () => startSweep(+b.dataset.sweep, 'words'));
      if ($('#pvPlay')) $('#pvPlay').onclick = () => startPlay('particle');
      if ($('#pvSweep')) $('#pvSweep').onclick = () => startSweep('pv', 'words');
      keyHandler = e => { if (e.key === 'Escape') { e.preventDefault(); go('home'); } };
      return;
    }
    const cust = D().custom || {};
    const ids = Object.keys(cust).sort((a, b) => cust[b].added - cust[a].added);
    const ai = AI.enabled();
    app.innerHTML =
      '<div class="wrap bk-wrap">' +
      '<header class="ex-head"><button class="btn" id="back">' + IC.back + ' Wróć ' + K('Esc') + '</button><div class="ex-title"><b style="font-size:26px">Moje słówka</b></div>' +
      '<div class="seg inset" role="tablist"><button class="btn" role="tab" aria-selected="false" data-wtab="dict">Mój słownik (' + fmtNum(bkWords().length) + ')</button><button class="btn on" role="tab" aria-selected="true">Moje własne (' + nOwn + ')</button><button class="btn" role="tab" aria-selected="false" data-wtab="rev">Przegląd</button><button class="btn" role="tab" aria-selected="false" data-wtab="bk">Koszyki</button></div></header>' +
      '<div class="own-col">' +
      '<section class="set-card raised"><h2>Dodaj słowo</h2>' +
      '<div class="field"><label for="cw">Po angielsku</label><div class="ctl"><input id="cw" class="txt" autocomplete="off" spellcheck="false" placeholder="np. take for granted"></div></div>' +
      '<div class="field"><label for="cp">Po polsku</label><div class="ctl"><input id="cp" class="txt" autocomplete="off" placeholder="' + (ai ? 'opcjonalnie — AI uzupełni' : 'znaczenie') + '"></div></div>' +
      '<div class="field"><label for="cs">Zdanie z tym słowem</label><div class="ctl"><input id="cs" class="txt" autocomplete="off" spellcheck="false" placeholder="' + (ai ? 'opcjonalnie — AI wymyśli' : 'np. We often take clean water for granted.') + '"></div></div>' +
      '<div class="row" style="justify-content:flex-end">' + (ai ? '<button class="btn" id="cAi">Wymyśl zdanie z AI ' + K('Alt+G') + '</button>' : '') + '<button class="btn primary" id="cAdd">Dodaj ' + K('Enter') + '</button></div>' +
      '<div id="cMsg" class="small-note"></div></section>' +
      '<section class="set-card raised"><h2>Dodaj wiele naraz</h2>' +
      (ai
        ? '<p class="small-note desc" style="margin:0">Jedno słowo w linii. Możesz dopisać znaczenie po myślniku, np. <i>deadline - termin</i>. AI doda zdania (do 25 słów naraz).</p>' +
          '<textarea id="bulk" class="txt area" rows="5" spellcheck="false" placeholder="commute&#10;get along with - dogadywać się&#10;awkward"></textarea>' +
          '<div class="row" style="justify-content:flex-end"><button class="btn primary" id="bAdd">Dodaj wszystkie</button></div><div id="bMsg" class="small-note"></div>'
        : '<p class="small-note" style="margin:0">Z kluczem API możesz wkleić całą listę słów, a AI doda do nich znaczenia i zdania.</p>') +
      '</section>' +
      (ai ? '<section class="set-card raised"><h2>Nowe słowa od AI</h2><p class="small-note" style="margin:0">Gdy na Twoim poziomie (' + L[levels().vocab] + ') zostaje mniej niż 30 nieznanych słów, program sam raz dziennie dobiera 30 nowych. Możesz to zrobić też teraz.</p>' +
        '<div class="row between"><span class="small-note">Nieznanych słów na poziomie ' + L[levels().vocab] + ': <b>' + WORDS.list.filter(w => w.lvl === levels().vocab && !D().cards[w.id]).length + '</b></span><button class="btn" id="topUp">Dobierz 30 nowych słów</button></div><div id="tuMsg"></div></section>' : '') +
      '<section class="set-card raised"><h2>Twoje słowa (' + ids.length + ')</h2>' +
      (ids.length
        ? '<p class="small-note desc" style="margin:0">Własne słowa i słowa z tekstów mają pierwszeństwo przed bazą. Słowa od AI wchodzą razem z bazą, według poziomu.</p>' + ownListHtml(ids)
        : '<p class="small-note" style="margin:0">Jeszcze nic. Dodane słowa pojawią się w sesjach i wszystkich grach.</p>') +
      '</section></div></div>';
    const msg = (t, ok) => { const el = $('#cMsg'); el.innerHTML = t ? '<span class="status ' + (ok ? 'ok' : 'bad') + '">' + esc(t) + '</span>' : ''; };
    const genAI = async () => {
      const w = $('#cw').value.trim(); if (!w) { msg('Najpierw wpisz słowo.'); $('#cw').focus(); return null; }
      msg(''); $('#cMsg').innerHTML = '<div class="checking"><span class="spinner"></span>AI wymyśla zdanie…</div>';
      try {
        let r = (await AI.makeExamples([{ word: w, pl: $('#cp').value.trim() }], L[levels().vocab]))[0];
        if (!r) throw new Error('AI nie zwróciło zdania.');
        try { const qc = await qcWordItems([r]); if (!qc.items.length) throw new Error('AI napisało słabe zdanie — kliknij jeszcze raz albo wpisz własne.'); r = qc.items[0]; } catch (e) { if (!e.status) throw e; }
        if (!$('#cp').value.trim() && r.pl) $('#cp').value = r.pl;
        if (r.sentence) $('#cs').value = r.sentence;
        msg('Gotowe — sprawdź i kliknij „Dodaj”.', true);
        return r;
      } catch (e) { msg(e.status ? AI.humanError(e) : e.message); return null; }
    };
    const add = async () => {
      if (ai && (!$('#cp').value.trim() || !$('#cs').value.trim()) && $('#cw').value.trim()) { const r = await genAI(); if (!r) return; }
      const err = addCustom($('#cw').value, $('#cp').value, $('#cs').value);
      if (err) { msg(err); return; }
      const w = $('#cw').value.trim();
      renderWords(); toast('Dodano „' + w + '”.'); const f = $('#cw'); if (f) f.focus();
    };
    $('#back').onclick = () => go('home');
    $$('[data-wtab]').forEach(b => b.onclick = () => renderWords(b.dataset.wtab));
    if ($('#owPrev')) $('#owPrev').onclick = () => { ownPage--; renderWords(); };
    if ($('#owNext')) $('#owNext').onclick = () => { ownPage++; renderWords(); };
    $$('[data-ownsay]').forEach(b => b.onclick = () => { const w = WORDS.byId[b.dataset.ownsay]; if (w) Speech.speak(w.answers[0], D().settings.rate || 0.95); });
    $('#cAdd').onclick = add;
    if ($('#topUp')) $('#topUp').onclick = async () => {
      $('#topUp').disabled = true;
      $('#tuMsg').innerHTML = '<div class="checking"><span class="spinner"></span>AI dobiera nowe słowa na poziomie ' + L[levels().vocab] + '…</div>';
      const n = await maybeTopUp(true);
      if (screen !== 'words') return;
      renderWords();
      if (!n) $('#tuMsg').innerHTML = '<span class="status bad">Nie udało się dodać nowych słów — spróbuj za chwilę.</span>';
    };
    if ($('#cAi')) $('#cAi').onclick = genAI;
    ['#cw', '#cp', '#cs'].forEach(sel => { $(sel).onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); add(); } }; });
    if ($('#bAdd')) $('#bAdd').onclick = async () => {
      const lines = $('#bulk').value.split('\n').map(l => l.trim()).filter(Boolean).slice(0, 25);
      if (!lines.length) return;
      const items = lines.map(l => { const mm = l.split(/\s+[-–—;:]\s+|\t/); return { word: mm[0].trim(), pl: (mm[1] || '').trim() }; });
      $('#bMsg').innerHTML = '<div class="checking"><span class="spinner"></span>AI przygotowuje ' + items.length + ' słów…</div>';
      try {
        let res = await AI.makeExamples(items, L[levels().vocab]), qcSt = null;
        try { const qc = await qcWordItems(res); res = qc.items; qcSt = qc.st; } catch (e) { }
        let okN = 0; const bad = [];
        items.forEach((it, i) => {
          const r = res[i] && res[i].word && res[i].word.toLowerCase() === it.word.toLowerCase() ? res[i] : res.find(x => x.word && x.word.toLowerCase() === it.word.toLowerCase());
          const err = r ? addCustom(it.word, it.pl || r.pl, r.sentence) : (qcSt ? 'AI nie napisało dobrego zdania — dodaj je ręcznie' : 'brak odpowiedzi AI');
          if (err) bad.push(it.word + ': ' + err); else okN++;
        });
        renderWords();
        toast('Dodano ' + okN + ' z ' + items.length + ' słów.' + (qcSt ? qcNote(qcSt) : ''));
        if (bad.length) { const el = $('#bMsg'); if (el) el.innerHTML = '<span class="status bad">Pominięte:<br>' + bad.map(esc).join('<br>') + '</span>'; }
      } catch (e) { $('#bMsg').innerHTML = '<span class="status bad">' + esc(e.status ? AI.humanError(e) : e.message) + '</span>'; }
    };
    $$('[data-del]').forEach(b => b.onclick = () => {
      const id = b.dataset.del, backup = D().custom[id];
      const cardsBak = {};
      [id, 'ord:' + id, 'dic:' + id, 'say:' + id].forEach(k => { if (D().cards[k]) { cardsBak[k] = D().cards[k]; delete D().cards[k]; } });
      delete D().custom[id];
      registerCustom(); progress(); Store.save(); renderWords();
      toast('Usunięto „' + backup.answers[0] + '”.', { label: 'Cofnij', fn: () => { D().custom[id] = backup; Object.assign(D().cards, cardsBak); registerCustom(); Store.save(); if (screen === 'words') renderWords(); } });
    });
    $('#cw').focus();
    keyHandler = e => {
      if (e.key === 'Escape') { e.preventDefault(); go('home'); return; }
      if (altKey(e, 'KeyG') && $('#cAi')) { e.preventDefault(); genAI(); }
    };
  }

  /* ---------- Statystyki ---------- */
  const SK_COLORS = { vocab: '#C8607F', grammar: '#5E7898', listening: '#C39046', speaking: '#789E66' };
  function aggDays(start, n) {
    const a = { sec: 0, xp: 0, correct: 0, total: 0, newCount: 0, days: 0, n };
    let t = start;
    for (let i = 0; i < n; i++) {
      const d = D().days[U.dayKey(t)];
      if (d) { a.sec += d.sec || 0; a.xp += d.xp || 0; a.correct += d.correct || 0; a.total += d.total || 0; a.newCount += d.newCount || 0; if (isStudyDay(d)) a.days++; }
      t = U.addDays(t, 1);
    }
    return a;
  }
  function aggSkill(start, n) {
    const r = { vocab: [0, 0], grammar: [0, 0], listening: [0, 0], speaking: [0, 0] };
    let t = start;
    for (let i = 0; i < n; i++) {
      const d = D().days[U.dayKey(t)];
      if (d && d.sk) Object.keys(d.sk).forEach(k => { if (r[k]) { r[k][0] += d.sk[k][0]; r[k][1] += d.sk[k][1]; } });
      t = U.addDays(t, 1);
    }
    return r;
  }
  function firstDay() {
    const ks = Object.keys(D().days).filter(k => (D().days[k].sec || 0) > 0 || (D().days[k].total || 0) > 0).sort();
    return ks.length ? new Date(ks[0] + 'T00:00:00').getTime() : U.startOfDay();
  }
  function daysBetween(a, b) { return Math.round((U.startOfDay(b) - U.startOfDay(a)) / U.DAY); }
  function pctDelta(cur, prev) { if (!prev) return cur ? null : 0; return Math.round((cur - prev) / prev * 100); }
  function statsData(mode) {
    const today = U.startOfDay(), first = firstDay();
    const metrics = a => ({ min: a.sec / 60, xp: a.xp, acc: a.total ? a.correct / a.total * 100 : null, words: a.newCount, days: a.days });
    let periods = [], cur, prev, curStart, elapsed, labels, curBars, prevBars, goal, vsLabel, rangeWord, prevName, curName;
    if (mode === 'all') {
      curStart = first; elapsed = daysBetween(first, today) + 1;
      cur = aggDays(first, elapsed); prev = null;
      const d0 = new Date(today), f = new Date(first), ms = [];
      for (let y = f.getFullYear(), m = f.getMonth(); new Date(y, m, 1).getTime() <= today; m++) ms.push(new Date(y, m, 1));
      const last = ms.slice(-12);
      labels = last.map(s => MONTHS[s.getMonth()].slice(0, 3).toLowerCase());
      curBars = last.map(s => { const st = Math.max(s.getTime(), first), len = new Date(s.getFullYear(), s.getMonth() + 1, 0).getDate(); const end = Math.min(new Date(s.getFullYear(), s.getMonth(), len).getTime(), today); return aggDays(st, daysBetween(st, end) + 1).sec / 60; });
      prevBars = last.map(() => 0);
      goal = D().settings.goalMin * 30; vsLabel = ''; rangeWord = ''; curName = 'Od początku'; prevName = '';
      const C0 = { min: cur.sec / 60, xp: cur.xp, acc: cur.total ? cur.correct / cur.total * 100 : null, words: cur.newCount, days: cur.days };
      const kpis = [
        { label: 'Czas nauki', v: C0.min, key: 'min', unit: ' min', avg: C0.min / elapsed, perDayUnit: ' min dziennie' },
        { label: 'Zdobyte XP', v: C0.xp, key: 'xp', unit: '', avg: C0.xp / elapsed, perDayUnit: ' XP dziennie' },
        { label: 'Trafność', v: C0.acc, key: 'acc', unit: '%', pts: true },
        { label: 'Nowe słowa', v: C0.words, key: 'words', unit: '', avg: C0.words / elapsed, perDayUnit: ' dziennie' }
      ];
      return { mode, cur, prev, C: C0, P: {}, kpis, labels, curBars, prevBars, goal, vsLabel, rangeWord, curName, prevName, elapsed, periods, bestPeriod: null, curStart };
    }
    if (mode === 'week') {
      curStart = mondayOf(today); elapsed = daysBetween(curStart, today) + 1;
      const prevStart = U.addDays(curStart, -7);
      cur = aggDays(curStart, elapsed); prev = aggDays(prevStart, elapsed);
      labels = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'];
      curBars = labels.map((_, i) => i < elapsed ? aggDays(U.addDays(curStart, i), 1).sec / 60 : null);
      prevBars = labels.map((_, i) => aggDays(U.addDays(prevStart, i), 1).sec / 60);
      goal = D().settings.goalMin; vsLabel = 'vs te same dni poprzedniego tygodnia'; rangeWord = 'tydzień'; curName = 'Ten tydzień'; prevName = 'Poprzedni';
      for (let s = mondayOf(first); s < curStart; s = U.addDays(s, 7)) periods.push({ start: s, a: aggDays(s, 7), n: 7 });
      // średnia wszystkich takich dni tygodnia od początku nauki (dni bez nauki = 0 min), łącznie z dzisiejszym — rośnie na bieżąco
      var avgCnt = [], avgBars = labels.map((_, i) => { let sum = 0, cnt = 0; for (let t = U.addDays(mondayOf(first), i); t <= today; t = U.addDays(t, 7)) { if (t < first) continue; const x = D().days[U.dayKey(t)]; sum += x ? (x.sec || 0) / 60 : 0; cnt++; } avgCnt[i] = cnt; return cnt ? sum / cnt : null; });
    } else {
      const d0 = new Date(today); curStart = new Date(d0.getFullYear(), d0.getMonth(), 1).getTime(); elapsed = d0.getDate();
      const prevStart = new Date(d0.getFullYear(), d0.getMonth() - 1, 1).getTime();
      const prevLen = new Date(d0.getFullYear(), d0.getMonth(), 0).getDate();
      cur = aggDays(curStart, elapsed); prev = aggDays(prevStart, Math.min(elapsed, prevLen));
      const curLen = new Date(d0.getFullYear(), d0.getMonth() + 1, 0).getDate();
      const buckets = [[1, 7], [8, 14], [15, 21], [22, 28], [29, 31]];
      labels = buckets.map((b, i) => 'Tydz. ' + (i + 1));
      curBars = buckets.map(b => b[0] > elapsed || b[0] > curLen ? null : aggDays(U.addDays(curStart, b[0] - 1), Math.min(b[1], elapsed, curLen) - b[0] + 1).sec / 60);
      prevBars = buckets.map(b => b[0] > prevLen ? 0 : aggDays(U.addDays(prevStart, b[0] - 1), Math.min(b[1], prevLen) - b[0] + 1).sec / 60);
      goal = D().settings.goalMin * 7; vsLabel = 'vs te same dni poprzedniego miesiąca'; rangeWord = 'miesiąc';
      curName = MONTHS[d0.getMonth()]; prevName = MONTHS[(d0.getMonth() + 11) % 12];
      const f = new Date(first);
      for (let y = f.getFullYear(), m = f.getMonth(); new Date(y, m, 1).getTime() < curStart; m++) {
        const s = new Date(y, m, 1).getTime(), len = new Date(y, m + 1, 0).getDate();
        periods.push({ start: s, a: aggDays(s, len), n: len });
      }
    }
    // zakresy: średnie dzienne z pełnych okresów
    const perDay = p => ({ min: p.a.sec / 60 / p.n, xp: p.a.xp / p.n, acc: p.a.total ? p.a.correct / p.a.total * 100 : null, words: p.a.newCount / p.n });
    const pd = periods.map(perDay);
    const curPD = { min: cur.sec / 60 / elapsed, xp: cur.xp / elapsed, acc: cur.total ? cur.correct / cur.total * 100 : null, words: cur.newCount / elapsed };
    const range = key => {
      const vals = pd.map(x => x[key]).filter(v => v != null && (key !== 'acc' || true));
      if (!vals.length) return null;
      return { worst: Math.min.apply(null, vals), best: Math.max.apply(null, vals), avg: vals.reduce((a, b) => a + b, 0) / vals.length, n: vals.length };
    };
    const C = metrics(cur), P = metrics(prev);
    const kpis = [
      { label: 'Czas nauki', v: C.min, p: P.min, unit: ' min', key: 'min', r: range('min'), cur: curPD.min, perDayUnit: ' min dziennie' },
      { label: 'Zdobyte XP', v: C.xp, p: P.xp, unit: '', key: 'xp', r: range('xp'), cur: curPD.xp, perDayUnit: ' XP dziennie' },
      { label: 'Trafność', v: C.acc, p: P.acc, unit: '%', key: 'acc', r: range('acc'), cur: curPD.acc, pts: true, perDayUnit: '%' },
      { label: 'Nowe słowa', v: C.words, p: P.words, unit: '', key: 'words', r: range('words'), cur: curPD.words, perDayUnit: ' dziennie' }
    ];
    // ranking i rekord okresu
    const allTotals = periods.map(p => ({ start: p.start, min: p.a.sec / 60 }));
    const bestPeriod = allTotals.reduce((b, x) => !b || x.min > b.min ? x : b, null);
    return Object.assign({ avgBars: mode === 'week' && typeof avgBars !== 'undefined' ? avgBars : null, avgCnt: mode === 'week' && typeof avgCnt !== 'undefined' ? avgCnt : null }, { mode, cur, prev, C, P, kpis, labels, curBars, prevBars, goal, vsLabel, rangeWord, curName, prevName, elapsed, periods, bestPeriod, curStart });
  }
  function insightText(sd) {
    const parts = [];
    if (sd.mode === 'all') {
      if (!sd.C.min) return 'Statystyki zapełnią się po pierwszych sesjach. Każdy dzień nauki dokłada tu nowe dane.';
      const nd = sd.cur.days || 0;
      parts.push('Od ' + new Date(sd.curStart).toLocaleDateString('pl-PL') + ' uczyłeś się łącznie ' + fmtDur(sd.C.min * 60) + ' — ' + nd + ' ' + (nd === 1 ? 'dzień' : 'dni') + ' nauki na ' + sd.elapsed + ' ' + (sd.elapsed === 1 ? 'dzień' : 'dni') + ' z programem.');
      const st = streak(); if (st >= 2) parts.push('Seria: ' + st + ' dni.');
      return parts.join(' ');
    }
    const dm = pctDelta(sd.C.min, sd.P.min);
    const unit = sd.mode === 'week' ? 'tygodnia' : 'miesiąca';
    if (!sd.C.min && !sd.P.min) return 'Statystyki zapełnią się po pierwszych sesjach. Każdy dzień nauki dokłada tu nowe dane.';
    if (dm == null) parts.push('Uczysz się w tym ' + (sd.mode === 'week' ? 'tygodniu' : 'miesiącu') + ' więcej niż w tych samych dniach poprzedniego ' + unit + ' — wtedy nie było nauki.');
    else if (dm > 0) parts.push('W tym ' + (sd.mode === 'week' ? 'tygodniu' : 'miesiącu') + ' uczysz się o ' + dm + '% dłużej niż w tych samych dniach poprzedniego ' + unit + '.');
    else if (dm < 0) parts.push('W tym ' + (sd.mode === 'week' ? 'tygodniu' : 'miesiącu') + ' uczysz się o ' + Math.abs(dm) + '% krócej niż w tych samych dniach poprzedniego ' + unit + '.');
    else parts.push('Uczysz się tyle samo co w tych samych dniach poprzedniego ' + unit + '.');
    if (sd.bestPeriod && sd.bestPeriod.min > 0) {
      const curMin = sd.C.min;
      parts.push(curMin >= sd.bestPeriod.min ? 'To już Twój najlepszy ' + sd.rangeWord + '!' : 'Do rekordu (' + fmtHM(sd.bestPeriod.min) + ') brakuje ' + fmtHM(Math.ceil(sd.bestPeriod.min - curMin)) + '.');
    }
    const st = streak(); if (st >= 2) parts.push('Seria: ' + st + ' dni.');
    return parts.join(' ');
  }
  /* czas: do 60 min w minutach, potem „5 h 20 min”, od 100 h same godziny */
  function fmtDur(sec) {
    const m = Math.round((sec || 0) / 60);
    if (m < 60) return m + ' min';
    const h = Math.floor(m / 60), r = m % 60;
    return h >= 100 ? fmtNum(h) + ' h' : h + ' h' + (r ? ' ' + r + ' min' : '');
  }
  const TIME_NAME = { ex: 'Ćwiczenia i gry', path: 'Ścieżka zdań', pairs: 'Pary', flight: 'Flight', pron: 'Wymowa', talk: 'Rozmowa', listen: 'Audycja', texts: 'Moje teksty', tenses: 'Lekcje czasów', test: 'Testy', old: 'Wcześniej (bez podziału)' };
  function timeHtml() {
    const days = D().days, ks = Object.keys(days);
    let all = 0, nDays = 0; ks.forEach(k => { all += days[k].sec || 0; if (isStudyDay(days[k])) nDays++; });
    const sumFrom = t0 => ks.filter(k => new Date(k + 'T00:00:00').getTime() >= t0).reduce((a, k) => a + (days[k].sec || 0), 0);
    const week = sumFrom(mondayOf(Date.now())), now = new Date(), month = sumFrom(new Date(now.getFullYear(), now.getMonth(), 1).getTime());
    const by = {}; let byAll = 0;
    for (let i = 0; i < 30; i++) {
      const x = days[U.dayKey(U.addDays(U.startOfDay(), -i))]; if (!x) continue;
      let known = 0; Object.keys(x.secBy || {}).forEach(m => { by[m] = (by[m] || 0) + x.secBy[m]; known += x.secBy[m]; });
      if ((x.sec || 0) > known) by.old = (by.old || 0) + (x.sec - known);
      byAll += x.sec || 0;
    }
    const h = all / 3600, lvlH = [[180, 'A2'], [350, 'B1'], [500, 'B2'], [700, 'C1']].find(x => h < x[0]) || [800, 'C1'];
    const tiles = [['Razem od początku', fmtDur(all)], ['Ten tydzień', fmtDur(week)], ['Ten miesiąc', fmtDur(month)], ['Średnio na dzień nauki', nDays ? fmtDur(all / nDays) : '—']]
      .map(x => '<div class="tm-tile inset"><span>' + x[0] + '</span><b>' + x[1] + '</b></div>').join('');
    const mods = Object.keys(by).filter(m => by[m] >= 30).sort((a, b) => (a === 'old') - (b === 'old') || by[b] - by[a]);
    const max = mods.filter(m => m !== 'old').reduce((a, m) => Math.max(a, by[m]), 1);
    return '<h2>Czas nauki</h2><div class="tm-tiles">' + tiles + '</div>' +
      '<div class="small-note">Dla porównania: wg Cambridge na poziom ' + lvlH[1] + ' potrzeba łącznie ok. ' + ({ A2: '180–200', B1: '350–400', B2: '500–600', C1: '700–800' })[lvlH[1]] + ' h nauki z nauczycielem — to tylko orientacyjnie.</div>' +
      (mods.length ? '<h3 class="tm-sub">Na co poszedł czas — ostatnie 30 dni</h3><div class="tm-rows">' + mods.map(m => '<div class="tm-row' + (m === 'old' ? ' old' : '') + '"><span>' + TIME_NAME[m] + '</span><div class="tm-bar"><div style="width:' + (m === 'old' ? 100 : by[m] / max * 100).toFixed(1) + '%"></div></div><b>' + fmtDur(by[m]) + '</b></div>').join('') + '</div>' : '');
  }
  function kpiHtml(k, sd) {
    const v = k.v, p = k.p;
    const has = v != null;
    const val = !has ? '—' : k.key === 'acc' ? Math.round(v) + '%' : k.key === 'min' ? fmtDur(v * 60) : fmtNum(v) + k.unit;
    if (sd.mode === 'all') {
      const sub = k.key === 'acc' ? 'ze wszystkich odpowiedzi' : 'średnio ' + (k.key === 'min' && k.avg >= 60 ? fmtHM(k.avg) + ' dziennie' : (k.avg < 10 ? (k.avg || 0).toFixed(1).replace('.', ',') : fmtNum(Math.round(k.avg))) + k.perDayUnit);
      return '<div class="kpi raised"><div class="small-note" style="font-size:15px">' + k.label + '</div>' +
        '<div class="row" style="gap:10px;align-items:baseline"><span class="kpi-val" style="white-space:nowrap' + (val.length > 7 ? ';font-size:34px' : '') + '">' + val + '</span></div>' +
        '<div class="small-note" style="font-size:13px">od ' + new Date(sd.curStart).toLocaleDateString('pl-PL') + ' · ' + sub + '</div></div>';
    }
    let delta = '';
    if (has && p != null) {
      const diff = k.pts ? Math.round(v - p) : pctDelta(v, p);
      if (diff == null) delta = '<span class="delta up" title="w poprzednim okresie było 0">▲ +' + val + '</span>';
      else delta = '<span class="delta ' + (diff >= 0 ? 'up' : 'down') + '">' + (diff >= 0 ? '▲ ' : '▼ ') + Math.abs(diff) + (k.pts ? ' pkt' : '%') + '</span>';
    }
    const prevTxt = p == null ? '—' : k.key === 'acc' ? Math.round(p) + '%' : k.key === 'min' ? fmtDur(p * 60) : fmtNum(p) + k.unit;
    let rangeHtml;
    if (k.r && k.cur != null && k.r.best > k.r.worst) {
      const pos = x => Math.max(0, Math.min(100, (x - k.r.worst) / (k.r.best - k.r.worst) * 100));
      const f = x => k.key === 'acc' ? Math.round(x) + '%' : (x < 10 ? x.toFixed(1).replace('.', ',') : fmtNum(x));
      rangeHtml = '<div class="range" title="Średnio dziennie teraz: ' + f(k.cur) + ' · średnia: ' + f(k.r.avg) + '"><div class="track inset"></div><div class="avg" style="left:calc(' + pos(k.r.avg) + '% - 1px)"></div><div class="dot" style="left:calc(' + pos(k.cur) + '% - 9px)"></div></div>' +
        '<div class="range-lbl"><span>najgorszy: ' + f(k.r.worst) + '</span><span>najlepszy: ' + f(k.r.best) + '</span></div>' +
        '<div class="small-note" style="font-size:12px">' + (k.key === 'acc' ? 'Trafność teraz: <b>' + f(k.cur) + '</b>' : 'Teraz <b>' + f(k.cur) + '</b>' + k.perDayUnit) + ' · kreska = średnia (' + f(k.r.avg) + ') · na tle Twoich ' + (sd.mode === 'week' ? 'tygodni' : 'miesięcy') + '</div>';
    } else {
      rangeHtml = '<div class="small-note" style="font-size:12px">Porównanie z najlepszym i najgorszym ' + (sd.mode === 'week' ? 'tygodniem' : 'miesiącem') + ' pojawi się po pierwszym pełnym ' + (sd.mode === 'week' ? 'tygodniu' : 'miesiącu') + '.</div>';
    }
    return '<div class="kpi raised"><div class="small-note" style="font-size:15px">' + k.label + '</div>' +
      '<div class="row" style="gap:10px;align-items:baseline"><span class="kpi-val">' + val + '</span>' + delta + '</div>' +
      '<div class="small-note" style="font-size:13px">' + sd.vsLabel + ': ' + prevTxt + '</div>' + rangeHtml + '</div>';
  }
  function barsHtml(sd) {
    const vals = sd.curBars.concat(sd.prevBars, sd.avgBars || []).filter(v => v != null);
    const maxV = Math.max(sd.goal * 1.25, Math.max.apply(null, vals.concat([1])));
    const step = maxV <= 30 ? 10 : maxV <= 60 ? 15 : maxV <= 120 ? 30 : maxV <= 240 ? 60 : 120;
    const top = Math.ceil(maxV / step) * step, H = sd.h || 220;
    let grid = '';
    for (let v = 0; v <= top; v += step) grid += '<div class="gl' + (v === 0 ? ' base' : '') + '" style="top:' + (H - v / top * H) + 'px"><span>' + v + '</span></div>';
    const goalTop = H - sd.goal / top * H;
    const bars = sd.labels.map((lab, i) => {
      const c = sd.curBars[i], p = sd.prevBars[i] || 0;
      const hc = c == null ? 0 : Math.max(c > 0 ? 4 : 0, c / top * H), hp = Math.max(p > 0 ? 4 : 0, p / top * H);
      const tip = lab + ': ' + (c == null ? '—' : fmtDur(c * 60)) + (sd.mode === 'all' ? '' : ' · ' + sd.prevName.toLowerCase() + ': ' + fmtHM(p));
      const av = sd.avgBars ? sd.avgBars[i] : null, ha = av == null ? 0 : Math.max(av > 0 ? 4 : 0, av / top * H);
      return '<div class="bcol' + (sd.avgBars ? ' b3' : '') + '" tabindex="0" title="' + esc(tip + (av != null ? ' · średnio ' + fmtHM(av) + ' (z ' + sd.avgCnt[i] + ' ' + (sd.avgCnt[i] === 1 ? 'dnia' : 'dni') + ')' : '')) + '"><div class="bp" style="height:' + hp + 'px"></div><div class="bc" style="height:' + hc + 'px;' + (c == null ? 'opacity:0' : '') + '"></div>' + (sd.avgBars ? '<div class="ba" style="height:' + ha + 'px"></div>' : '') + '<div class="btip raised-sm">' + esc(tip) + '</div></div>';
    }).join('');
    return '<div class="chart-bars" style="height:' + H + 'px">' + grid + '<div class="goal" style="top:' + goalTop + 'px"></div><div class="bcols">' + bars + '</div></div>' +
      '<div class="blabels">' + sd.labels.map((l, i) => '<span' + (sd.curBars[i] == null ? ' style="opacity:.55"' : '') + '>' + l + '</span>').join('') + '</div>';
  }
  function linesHtml(mode, compact) {
    const today = U.startOfDay();
    const pts = [];
    if (mode === 'week') { const m0 = mondayOf(today); for (let i = 7; i >= 0; i--) { const s = U.addDays(m0, -7 * i); pts.push({ lab: U.dayKey(s).slice(5).split('-').reverse().join('.'), r: aggSkill(s, 7) }); } }
    else if (mode === 'all') { const f = new Date(firstDay()), ms = []; for (let y = f.getFullYear(), m = f.getMonth(); new Date(y, m, 1).getTime() <= today; m++) ms.push(new Date(y, m, 1)); ms.slice(-12).forEach(s => { const len = new Date(s.getFullYear(), s.getMonth() + 1, 0).getDate(); pts.push({ lab: MONTHS[s.getMonth()].slice(0, 3).toLowerCase(), r: aggSkill(s.getTime(), len) }); }); }
    else { const d0 = new Date(today); for (let i = 5; i >= 0; i--) { const s = new Date(d0.getFullYear(), d0.getMonth() - i, 1); const len = new Date(s.getFullYear(), s.getMonth() + 1, 0).getDate(); pts.push({ lab: MONTHS[s.getMonth()].slice(0, 3).toLowerCase(), r: aggSkill(s.getTime(), len) }); } }
    const keys = ['vocab', 'grammar', 'listening', 'speaking'];
    const any = pts.some(p => keys.some(k => p.r[k][1] >= 3));
    if (!any) return '<div class="small-note" style="padding:30px 0;text-align:center">Wykres pojawi się, gdy zbierze się trochę odpowiedzi. Trafność każdej umiejętności zapisuje się od dziś.</div>';
    const W = compact ? 420 : 660, X0 = 40, X1 = compact ? 410 : 540, Y = compact ? (v => 206 - v / 100 * 194) : (v => 200 - v / 100 * 180);
    const xs = i => X0 + (pts.length === 1 ? 0 : i / (pts.length - 1) * (X1 - X0));
    let svg = '<svg viewBox="0 0 ' + W + ' ' + (compact ? 230 : 240) + '" role="img" aria-label="Trafność według umiejętności" class="lines">';
    [100, 75, 50, 25, 0].forEach(v => { svg += '<line x1="' + X0 + '" x2="' + X1 + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="' + (v === 0 ? '#B5AFA7' : '#CFCAC2') + '"/><text x="' + (X0 - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end" font-size="12" fill="#5F5B55">' + v + '%</text>'; });
    pts.forEach((p, i) => { if (i === 0 || i === pts.length - 1 || pts.length <= 6) svg += '<text x="' + xs(i) + '" y="' + (compact ? 226 : 224) + '" text-anchor="middle" font-size="12" fill="#5F5B55">' + p.lab + '</text>'; });
    const ends = [];
    keys.forEach(k => {
      let d = '', last = null;
      pts.forEach((p, i) => {
        const r = p.r[k]; if (r[1] < 3) return;
        const v = r[0] / r[1] * 100;
        d += (d ? ' L' : 'M') + xs(i).toFixed(1) + ' ' + Y(v).toFixed(1);
        svg += '<circle cx="' + xs(i).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="4" fill="' + SK_COLORS[k] + '" stroke="#E3E0DC" stroke-width="2"><title>' + SKILL_NAME[k] + ' · ' + p.lab + ': ' + Math.round(r[0] / r[1] * 100) + '% (' + r[1] + ' odp.)</title></circle>';
        last = { x: xs(i), y: Y(v), v: Math.round(r[0] / r[1] * 100) };
      });
      if (d) svg += '<path d="' + d + '" fill="none" stroke="' + SK_COLORS[k] + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
      if (last) ends.push({ k, y: last.y, v: last.v });
    });
    ends.sort((a, b) => a.y - b.y);
    for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 16) ends[i].y = ends[i - 1].y + 16;
    if (!compact) ends.forEach(e => { svg += '<text x="' + (X1 + 12) + '" y="' + (e.y + 4) + '" font-size="13" fill="#3A3835">' + SKILL_NAME[e.k] + ' ' + e.v + '%</text>'; });
    svg += '</svg>';
    return svg;
  }
  /* aktywność: od pierwszego tygodnia nauki, narastająco; po roku — ostatnie 12 miesięcy albo wybrany rok */
  let heatYear = null;
  function heatRange() {
    const today = U.startOfDay(), first = mondayOf(firstDay()), last = mondayOf(today);
    if (heatYear) {
      const y0 = new Date(heatYear, 0, 1).getTime(), y1 = new Date(heatYear, 11, 31).getTime();
      return { start: Math.max(first, mondayOf(y0)), end: Math.min(last, mondayOf(y1)) };
    }
    const weeks = Math.round((last - first) / (7 * U.DAY)) + 1;
    return { start: weeks > 53 ? U.addDays(last, -7 * 52) : first, end: last };
  }
  function heatHtml() {
    const ramp = ['transparent', '#D0DFF0', '#A2C0E2', '#6E97CB', '#3F6597'];
    const lvl = m => m <= 0 ? 0 : m < 6 ? 1 : m < 15 ? 2 : m < 30 ? 3 : 4;
    const today = U.startOfDay(), R = heatRange();
    const W = Math.round((R.end - R.start) / (7 * U.DAY)) + 1;
    const cols = '30px repeat(' + W + ', minmax(0, 26px))', gap = W > 30 ? 3 : W > 18 ? 4 : 5;
    let mon = '<div></div>', prevM = -1;
    for (let w = 0; w < W; w++) {
      const d = new Date(U.addDays(R.start, w * 7)), m = d.getMonth();
      mon += '<div class="hm">' + (m !== prevM ? MONTHS[m].slice(0, 3).toLowerCase() : '') + '</div>'; prevM = m;
    }
    let h = '';
    const rows = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', '<b>So</b>', '<b>Nd</b>'];
    for (let r = 0; r < 7; r++) {
      h += '<div class="hl">' + rows[r] + '</div>';
      for (let w = 0; w < W; w++) {
        const t = U.addDays(R.start, w * 7 + r);
        const mo = x => new Date(x).getMonth();
        const wk = (w > 0 && mo(t - 7 * U.DAY) !== mo(t) ? ' ml' : '') + (r > 0 && mo(t - U.DAY) !== mo(t) ? ' mt' : '');
        if (t > today) { h += '<div class="cell fut"></div>'; continue; }
        const d = D().days[U.dayKey(t)], m = d ? Math.round((d.sec || 0) / 60) : 0;
        h += '<div class="cell' + wk + (m ? '' : ' empty') + '" style="background:' + ramp[lvl(m)] + '" title="' + new Date(t).toLocaleDateString('pl-PL') + ': ' + (m ? fmtHM(m) : 'bez nauki') + '"></div>';
      }
    }
    return '<div class="heat-wrap" style="--hw:' + W + '"><div class="heat heat-m" style="grid-template-columns:' + cols + ';column-gap:' + gap + 'px">' + mon + '</div>' +
      '<div class="heat heat-g" style="grid-template-columns:' + cols + ';gap:' + gap + 'px;--hg:' + gap + 'px">' + h + '</div></div>' +
      '<div class="heat-legend"><span>mniej</span>' + ramp.map((c, i) => '<span class="sw' + (i ? '' : ' empty') + '" style="background:' + c + '"></span>').join('') + '<span>więcej</span></div>';
  }
  /* Aktywność: cały rok kalendarzowy w 2 rzędach (sty–cze, lip–gru), strzałki do zmiany roku (upd210) */
  let actYear = new Date().getFullYear();
  function heatYearTitle() {
    const y0 = new Date(firstDay()).getFullYear(), y1 = new Date().getFullYear();
    actYear = Math.min(y1, Math.max(y0, actYear));
    const CH = d => '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
    return '<div class="row between"><h3>Aktywność w roku</h3><div class="hy-nav"><button class="btn" data-hyy="-1" aria-label="Poprzedni rok"' + (actYear <= y0 ? ' disabled' : '') + '>' + CH('M15 5l-7 7 7 7') + '</button><b>' + actYear + '</b><button class="btn" data-hyy="1" aria-label="Następny rok"' + (actYear >= y1 ? ' disabled' : '') + '>' + CH('M9 5l7 7-7 7') + '</button></div></div>';
  }
  function heatYearHtml() {
    const ramp = ['transparent', '#D0DFF0', '#A2C0E2', '#6E97CB', '#3F6597'], lvl = m => m <= 0 ? 0 : m < 6 ? 1 : m < 15 ? 2 : m < 30 ? 3 : 4;
    const Y = actYear, today = U.startOfDay(), MN = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'], LB = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', '<b>So</b>', '<b>Nd</b>'];
    let html = '<div class="hy-wrap">';
    [0, 1].forEach(h => {
      const a = new Date(Y, h * 6, 1).getTime(), z = new Date(Y, h * 6 + 6, 0).getTime(), st = mondayOf(a), W = Math.round((mondayOf(z) - st) / (7 * U.DAY)) + 1;
      let g = '<div></div>';
      for (let w = 0; w < W; w++) { let lab = ''; for (let k = 0; k < 7; k++) { const t = U.addDays(st, w * 7 + k), d = new Date(t); if (t >= a && t <= z && d.getDate() === 1) lab = MN[d.getMonth()]; } g += '<div class="m">' + lab + '</div>'; }
      for (let r = 0; r < 7; r++) {
        g += '<div class="l">' + LB[r] + '</div>';
        for (let w = 0; w < W; w++) {
          const t = U.addDays(st, w * 7 + r);
          if (t < a || t > z) { g += '<i class="x"></i>'; continue; }
          if (t > today) { g += '<i class="f"></i>'; continue; }
          const d = D().days[U.dayKey(t)], m = d ? Math.round((d.sec || 0) / 60) : 0;
          g += '<i style="background:' + ramp[lvl(m)] + '" title="' + new Date(t).toLocaleDateString('pl-PL') + ': ' + (m ? fmtHM(m) : 'bez nauki') + '"></i>';
        }
      }
      html += '<div class="hy-half" style="--w:' + W + '">' + g + '</div>';
    });
    return html + '<div class="hy-leg"><span>mniej</span>' + ramp.map(c => '<span class="s" style="background:' + c + '"></span>').join('') + '<span>więcej</span></div></div>';
  }
  function heatTitle() {
    const first = firstDay(), y0 = new Date(first).getFullYear(), y1 = new Date().getFullYear();
    const R = heatRange(), W = Math.round((R.end - R.start) / (7 * U.DAY)) + 1;
    const lbl = heatYear ? 'rok ' + heatYear : R.start > mondayOf(first) ? 'ostatnie 12 miesięcy' : 'od ' + new Date(first).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' }) + ' (' + W + ' ' + (W === 1 ? 'tydzień' : W < 5 ? 'tygodnie' : 'tygodni') + ')';
    let yrs = '';
    if (y1 > y0 || heatYear) { yrs = '<div class="row" style="gap:6px"><button class="btn pill small' + (!heatYear ? ' pressed' : '') + '" data-hy="">12 mies.</button>'; for (let y = y0; y <= y1; y++) yrs += '<button class="btn pill small' + (heatYear === y ? ' pressed' : '') + '" data-hy="' + y + '">' + y + '</button>'; yrs += '</div>'; }
    return '<div class="row between"><h2>Aktywność — ' + lbl + '</h2>' + yrs + '</div>';
  }
  function recordsHtml() {
    const days = D().days;
    let bestDay = null;
    Object.keys(days).forEach(k => { if (!bestDay || (days[k].sec || 0) > bestDay.sec) bestDay = { k, sec: days[k].sec || 0 }; });
    const ks = Object.keys(days).filter(k => isStudyDay(days[k])).sort();
    let best = { n: 0 }, run = 0, runStart = null, prev = null;
    ks.forEach(k => {
      const t = new Date(k + 'T00:00:00').getTime();
      if (prev != null && U.dayKey(U.addDays(prev, 1)) === k) run++; else { run = 1; runStart = k; }
      if (run > best.n) best = { n: run, from: runStart, to: k };
      prev = t;
    });
    let bw = null;
    for (let s = mondayOf(firstDay()); s <= U.startOfDay(); s = U.addDays(s, 7)) { const a = aggDays(s, 7); if (!bw || a.sec > bw.sec) bw = { s, sec: a.sec }; }
    const dt = k => k ? new Date(k + 'T00:00:00').toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' }) : '';
    const ts = t => t ? new Date(t).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' }) : '';
    const rec = [
      ['Najlepszy dzień', bestDay && bestDay.sec ? dt(bestDay.k) : '—', bestDay && bestDay.sec ? fmtDur(bestDay.sec) : '—'],
      ['Najdłuższa seria', best.n ? dt(best.from) + '–' + dt(best.to) : '—', best.n ? best.n + ' ' + (best.n === 1 ? 'dzień' : 'dni') : '—'],
      ['Najlepszy tydzień', bw && bw.sec ? 'od ' + ts(bw.s) : '—', bw && bw.sec ? fmtDur(bw.sec) : '—'],
      ['Rekord rozgrzewki', ts(D().raceBestAt), D().raceBest ? D().raceBest + ' trafień' : '—'],
      ['Najlepsze combo', ts(D().bestComboAt), D().bestCombo ? '×' + D().bestCombo : '—']
    ];
    return rec.map(r => '<div class="rec inset"><div><div class="small-note">' + r[0] + '</div><div class="small-note" style="font-size:12px">' + r[1] + '</div></div><b>' + r[2] + '</b></div>').join('');
  }
  function forecastHtml() {
    const c = D().cards, today = U.startOfDay(), n = [0, 0, 0, 0, 0, 0, 0];
    Object.keys(c).forEach(id => {
      const x = c[id]; if (x.state !== 'review') return;
      const it = itemFor(id); if (!it || !typeEnabled(it.type)) return;
      const d = Math.max(0, daysBetween(today, x.due)); if (d < 7) n[d]++;
    });
    const max = Math.max(1, Math.max.apply(null, n));
    const names = ['dziś', 'jutro'];
    for (let i = 2; i < 7; i++) names.push(['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So'][new Date(U.addDays(today, i)).getDay()]);
    return '<div class="fc">' + n.map((v, i) => '<div class="fcol" title="' + names[i] + ': ' + v + ' powtórek"><span class="fv">' + v + '</span><div class="fb2" style="height:' + Math.max(v ? 4 : 0, v / max * 110) + 'px"></div><span class="fl">' + names[i] + '</span></div>').join('') + '</div>';
  }
  /* ---------- Statystyki: elementy płaskie (przebudowa 12.11) ---------- */
  let stRepAll = false, stBdAll = false, stAccLines = false;
  function kpiFlat(k, sd) {
    const v = k.v, p = k.p, has = v != null;
    const fv = (x, kk) => kk === 'acc' ? Math.round(x) + '%' : kk === 'min' ? fmtDur(x * 60) : fmtNum(Math.round(x)) + k.unit;
    const val = has ? fv(v, k.key) : '—';
    if (sd.mode === 'all') {
      const sub = k.key === 'acc' ? 'ze wszystkich odpowiedzi' : 'średnio ' + (k.key === 'min' && k.avg >= 60 ? fmtHM(k.avg) + ' dziennie' : (k.avg < 10 ? (k.avg || 0).toFixed(1).replace('.', ',') : fmtNum(Math.round(k.avg))) + k.perDayUnit);
      return '<div class="sk"><span>' + k.label + '</span><b>' + val + '</b><small>' + sub + '</small></div>';
    }
    let delta = '';
    if (has && p != null) {
      const diff = k.pts ? Math.round(v - p) : pctDelta(v, p);
      if (diff == null) delta = '<em class="up" title="w poprzednim okresie było 0">▲ +' + val + '</em>';
      else if (diff === 0) delta = '<em class="eq">=</em>';
      else delta = '<em class="' + (diff > 0 ? 'up' : 'dn') + '">' + (diff > 0 ? '▲ ' : '▼ ') + Math.abs(diff) + (k.pts ? ' pkt' : '%') + '</em>';
    }
    return '<div class="sk"><span>' + k.label + '</span><b>' + val + delta + '</b><small>poprzednio ' + (p == null ? '—' : fv(p, k.key)) + '</small></div>';
  }
  function kpiTotal(sd) {
    const days = D().days, ks = Object.keys(days);
    let all = 0, nDays = 0; ks.forEach(k => { all += days[k].sec || 0; if (isStudyDay(days[k])) nDays++; });
    if (sd.mode === 'all') return '<div class="sk"><span>Dni nauki</span><b>' + nDays + '</b><small>na ' + sd.elapsed + ' ' + (sd.elapsed === 1 ? 'dzień' : 'dni') + ' z programem</small></div>';
    return '<div class="sk"><span>Razem od początku</span><b>' + fmtDur(all) + '</b><small>' + (nDays ? fmtDur(all / nDays) + ' na dzień nauki' : '—') + '</small></div>';
  }
  function skillAccHtml(sd) {
    const r = aggSkill(sd.curStart, sd.elapsed), keys = ['vocab', 'listening', 'speaking', 'grammar'];
    const f0 = firstDay(), all = aggSkill(f0, daysBetween(f0, U.startOfDay()) + 1), showAvg = sd.mode !== 'all';
    const rows = keys.filter(k => r[k][1] > 0);
    if (!rows.length) return '<h3>Trafność według umiejętności</h3><div class="small-note">Trafność pojawi się po pierwszych odpowiedziach w tym okresie.</div>';
    return '<h3>Trafność według umiejętności</h3><div class="sa-rows">' + rows.map(k => { const pc = Math.round(r[k][0] / r[k][1] * 100);
      return '<div class="sa-row" title="' + esc(SKILL_NAME[k] + ': ' + r[k][0] + ' z ' + r[k][1] + ' poprawnie') + '"><span>' + SKILL_NAME[k] + '</span><div class="sa-bar">' + '<i style="width:' + pc + '%;background:' + SK_COLORS[k] + '"></i>' + (showAvg && all[k][1] ? '<u style="left:' + Math.round(all[k][0] / all[k][1] * 100) + '%" title="średnia od początku ' + Math.round(all[k][0] / all[k][1] * 100) + '%"></u>' : '') + '</div><b>' + pc + '%</b></div>'; }).join('') + '</div>' +
      '<div class="small-note" style="display:flex;gap:14px;flex-wrap:wrap">' + (sd.mode === 'all' ? 'ze wszystkich odpowiedzi' : '<span>' + (sd.mode === 'week' ? 'ten tydzień' : 'ten miesiąc') + '</span><span><i class="sa-leg"></i> średnia od początku</span>') + '</div>';
  }
  function forecastLine() {
    const c = D().cards, today = U.startOfDay(), n = [0, 0, 0, 0, 0, 0, 0];
    Object.keys(c).forEach(id => {
      const x = c[id]; if (x.state !== 'review') return;
      const it = itemFor(id); if (!it || !typeEnabled(it.type)) return;
      const d = Math.max(0, daysBetween(today, x.due)); if (d < 7) n[d]++;
    });
    if (!n.some(Boolean)) return '<span>brak powtórek w najbliższym tygodniu</span>';
    const names = ['dziś', 'jutro'];
    for (let i = 2; i < 7; i++) names.push(['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So'][new Date(U.addDays(today, i)).getDay()]);
    return n.map((v, i) => '<span class="fl1">' + names[i] + ' <b>' + v + '</b></span>').join('<span class="fsep">·</span>');
  }
  function recordsFlat() {
    const days = D().days;
    let bestDay = null;
    Object.keys(days).forEach(k => { if (!bestDay || (days[k].sec || 0) > bestDay.sec) bestDay = { k, sec: days[k].sec || 0 }; });
    const ks = Object.keys(days).filter(k => isStudyDay(days[k])).sort();
    let best = { n: 0 }, run = 0, runStart = null, prev = null;
    ks.forEach(k => {
      const t = new Date(k + 'T00:00:00').getTime();
      if (prev != null && U.dayKey(U.addDays(prev, 1)) === k) run++; else { run = 1; runStart = k; }
      if (run > best.n) best = { n: run, from: runStart, to: k };
      prev = t;
    });
    let bw = null;
    for (let s = mondayOf(firstDay()); s <= U.startOfDay(); s = U.addDays(s, 7)) { const a = aggDays(s, 7); if (!bw || a.sec > bw.sec) bw = { s, sec: a.sec }; }
    const dt = k => new Date(k + 'T00:00:00').toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' });
    const ts = t => t ? ' · ' + new Date(t).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' }) : '';
    const rec = [];
    if (bestDay && bestDay.sec) rec.push(['Najlepszy dzień · ' + dt(bestDay.k), fmtDur(bestDay.sec)]);
    if (best.n > 1) rec.push(['Najdłuższa seria · ' + dt(best.from) + '–' + dt(best.to), best.n + ' dni']);
    if (bw && bw.sec) rec.push(['Najlepszy tydzień · od ' + new Date(bw.s).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' }), fmtDur(bw.sec)]);
    if (D().raceBest) rec.push(['Rekord rozgrzewki' + ts(D().raceBestAt), D().raceBest + ' trafień']);
    if (D().bestCombo) rec.push(['Najlepsze combo' + ts(D().bestComboAt), '×' + D().bestCombo]);
    if (!rec.length) return '<div class="small-note">Rekordy pojawią się po pierwszych sesjach.</div>';
    return '<div class="rec2">' + rec.map(r => '<span>' + r[0] + '</span><b>' + r[1] + '</b>').join('') + '</div>';
  }
  function reportsTable() {
    const thisMon = mondayOf(Date.now()), first = mondayOf(firstDay()), rows = [];
    for (let s = thisMon; s >= first && rows.length < 52; s = U.addDays(s, -7)) {
      const a = aggDays(s, 7), p = aggDays(U.addDays(s, -7), 7);
      rows.push({ s, min: a.sec / 60, d: pctDelta(a.sec, p.sec), cur: s === thisMon });
    }
    if (!rows.length) return { html: '<div class="small-note">Raporty pojawią się po pierwszym tygodniu nauki.</div>', n: 0 };
    const show = stRepAll ? rows : rows.slice(0, 4);
    return { n: rows.length, html: '<div class="rep2">' + show.map(r =>
      '<button class="rep2-row" data-rep="' + U.dayKey(r.s) + '" title="Otwórz raport tygodnia"><span>' + weekRangeLabel(r.s) + (r.cur ? ' <small>· w toku</small>' : '') + '</span><b>' + fmtHM(r.min) + '</b>' +
      (r.d == null || r.cur || r.d === 0 ? '<em></em>' : '<em class="' + (r.d > 0 ? 'up' : 'dn') + '">' + (r.d > 0 ? '▲ ' : '▼ ') + Math.abs(r.d) + '%</em>') + '</button>').join('') + '</div>' };
  }
  function badgeProg(id) {
    const d = D(), m = {
      streak3: [maxStreak(), 3, ' dni'], streak7: [maxStreak(), 7, ' dni'], streak30: [maxStreak(), 30, ' dni'], goal7: [goalDays(), 7, ''],
      words50: [wordsLearned(), 50, ''], words100: [wordsLearned(), 100, ''], words250: [wordsLearned(), 250, ''],
      combo10: [d.bestCombo || 0, 10, ''], combo25: [d.bestCombo || 0, 25, ''], race15: [d.raceBest || 0, 15, ''], race25: [d.raceBest || 0, 25, ''],
      custom5: [Object.keys(d.custom || {}).length, 5, ''], xp1000: [d.xp, 1000, ''], xp5000: [d.xp, 5000, ''],
      listen10: [(d.audio || []).length, 10, ''], talkGoal5: [(d.convos || []).filter(c => c.goal).length, 5, '']
    }[id];
    return m ? { cur: Math.min(m[0], m[1]), max: m[1], txt: fmtNum(Math.min(m[0], m[1])) + ' / ' + fmtNum(m[1]) + m[2] } : null;
  }
  function badgeChip(b, on) {
    const at = (D().badges || {})[b.id], pr = on ? null : badgeProg(b.id);
    const sub = on ? (at ? new Date(at).toLocaleDateString('pl-PL') : '') : pr ? pr.txt : b.desc;
    return '<div class="bd2' + (on ? ' on' : '') + '" title="' + esc(b.desc) + '"><i>' + (on ? '★' : '') + '</i><div><b>' + esc(b.name) + '</b><small>' + esc(sub) + '</small>' +
      (pr ? '<span class="bd2-p"><span style="width:' + Math.round(pr.cur / pr.max * 100) + '%"></span></span>' : '') + '</div></div>';
  }
  function badgesFlat() {
    const got = D().badges || {}, on = BADGES.filter(b => got[b.id]), off = BADGES.filter(b => !got[b.id]);
    const ranked = off.map(b => ({ b, p: badgeProg(b.id) })).sort((x, y) => (y.p ? y.p.cur / y.p.max : -1) - (x.p ? x.p.cur / x.p.max : -1));
    const next = stBdAll ? ranked : ranked.slice(0, 3);
    return '<div class="row between"><h3>Odznaki <span class="small-note">' + on.length + ' z ' + BADGES.length + '</span></h3>' + (off.length > 3 ? '<button class="lnk2" id="bdAll">' + (stBdAll ? 'zwiń' : 'wszystkie') + '</button>' : '') + '</div>' +
      (on.length ? '<div class="bd2-grid">' + on.map(b => badgeChip(b, true)).join('') + '</div>' : '<div class="small-note">Pierwsza odznaka po pierwszej sesji.</div>') +
      (next.length ? '<div class="st-lbl">' + (stBdAll ? 'Do zdobycia' : 'Następne do zdobycia') + '</div><div class="bd2-grid">' + next.map(x => badgeChip(x.b, false)).join('') + '</div>' : '');
  }
  /* Statystyki — zakładki (upd194) */
  function minSideHtml(sd) {
    const st = D().settings, start = sd.curStart, today = U.startOfDay(), n = Math.max(1, daysBetween(start, today) + 1);
    let goalD = 0, best = null;
    for (let i = 0; i < n; i++) { const t = U.addDays(start, i), x = D().days[U.dayKey(t)], m = x ? (x.sec || 0) / 60 : 0; if (m >= st.goalMin) goalD++; if (!best || m > best.m) best = { t, m }; }
    const cur = sd.cur, per = cur.days ? Math.round(cur.sec / 60 / cur.days) : 0;
    const wd = t => new Date(t).toLocaleDateString('pl-PL', sd.mode === 'week' ? { weekday: 'long' } : { day: 'numeric', month: 'numeric' });
    const kv = (a, b) => '<div class="st-kv"><span>' + a + '</span><b>' + b + '</b></div>';
    return kv(sd.mode === 'week' ? 'Razem w tym tygodniu' : sd.mode === 'month' ? 'Razem w tym miesiącu' : 'Razem od początku', fmtDur(cur.sec)) +
      kv('Średnio na dzień nauki', fmtHM(per)) + kv('Dni z zaliczonym celem', goalD + ' z ' + n) +
      (best && best.m ? kv('Najlepszy dzień', wd(best.t) + ' · ' + fmtHM(best.m)) : '');
  }
  function forecastBars() {
    const c = D().cards, today = U.startOfDay(), n = [0, 0, 0, 0, 0, 0, 0];
    Object.keys(c).forEach(id => { const x = c[id]; if (x.state !== 'review') return; const it = itemFor(id); if (!it || !typeEnabled(it.type)) return; const d = Math.max(0, daysBetween(today, x.due)); if (d < 7) n[d]++; });
    if (!n.some(Boolean)) return '<div class="small-note">brak powtórek w najbliższym tygodniu</div>';
    const names = ['dziś', 'jutro']; for (let i = 2; i < 7; i++) names.push(['nd', 'pn', 'wt', 'śr', 'cz', 'pt', 'so'][new Date(U.addDays(today, i)).getDay()]);
    const mx = Math.max.apply(null, n);
    return '<div class="st-fc">' + n.map((v, i) => '<div title="' + names[i] + ': ' + v + '"><i style="height:' + Math.round(v / mx * 56) + 'px"></i><span>' + names[i] + '</span><small>' + v + '</small></div>').join('') + '</div>';
  }
  function reportsBars() {
    const thisMon = mondayOf(Date.now()), first = mondayOf(firstDay()), rows = [];
    for (let s = thisMon; s >= first && rows.length < 52; s = U.addDays(s, -7)) { const a = aggDays(s, 7), p = aggDays(U.addDays(s, -7), 7); rows.push({ s, a, min: a.sec / 60, d: pctDelta(a.sec, p.sec), cur: s === thisMon }); }
    if (!rows.length) return '<div class="small-note">Raporty pojawią się po pierwszym tygodniu nauki.</div>';
    const mx = Math.max.apply(null, rows.map(r => r.min).concat([1]));
    return '<div class="st-rep">' + rows.map(r => '<button class="st-rp" data-rep="' + U.dayKey(r.s) + '" title="Otwórz raport tygodnia"><span>' + weekRangeLabel(r.s) + (r.cur ? ' <small>· w toku</small>' : '') + '</span>' +
      '<span class="st-rpb"><i style="width:' + Math.round(r.min / mx * 100) + '%"></i></span><b>' + fmtHM(r.min) + '</b>' +
      (r.d == null || r.cur || r.d === 0 ? '<em></em>' : '<em class="' + (r.d > 0 ? 'up' : 'dn') + '">' + (r.d > 0 ? '▲ ' : '▼ ') + Math.abs(r.d) + '%</em>') +
      '<span class="st-rpn">' + r.a.newCount + ' nowych' + (r.a.total ? ' · ' + Math.round(r.a.correct / r.a.total * 100) + '%' : '') + '</span></button>').join('') + '</div>';
  }
  /* Statystyki — 8 zakładek w 3 grupach (upd196) */
  function lastPeriodsHtml(mode) {
    const out = [], today = U.startOfDay();
    if (mode === 'week') { const m0 = mondayOf(today); for (let i = 3; i >= 0; i--) { const s = U.addDays(m0, -7 * i); out.push({ l: new Date(s).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' }), m: aggDays(s, 7).sec / 60, cur: !i }); } }
    else { const d = new Date(today); for (let i = 3; i >= 0; i--) { const a = new Date(d.getFullYear(), d.getMonth() - i, 1), b = new Date(d.getFullYear(), d.getMonth() - i + 1, 1); out.push({ l: MONTHS[a.getMonth()].slice(0, 3).toLowerCase(), m: aggDays(a.getTime(), Math.round((b - a) / U.DAY)).sec / 60, cur: !i }); } }
    const mx = Math.max.apply(null, out.map(o => o.m).concat([1]));
    return '<div class="st-fbox"><div class="st-lbl">' + (mode === 'week' ? 'Ostatnie 4 tygodnie' : 'Ostatnie 4 miesiące') + '</div><div class="st-fc st-l4">' + out.map(o => '<div title="' + o.l + ': ' + fmtHM(o.m) + '"><small>' + Math.round(o.m) + '</small><i style="height:' + Math.round(o.m / mx * 56) + 'px;background:' + (o.cur ? 'linear-gradient(180deg,#7BA3D6,#43699C)' : '#B9B2A8') + '"></i><span>' + o.l + '</span></div>').join('') + '</div></div>';
  }
  function recordsKv() {
    const h = recordsFlat(); if (h.indexOf('rec2') < 0) return h;
    const m = h.match(/<span>(.*?)<\/span><b>(.*?)<\/b>/g) || [];
    return m.map(x => x.replace(/<span>(.*?)<\/span><b>(.*?)<\/b>/, '<div class="st-kv"><span>$1</span><b>$2</b></div>')).join('');
  }
  function badgeTiles() {
    const got = D().badges || {}, on = BADGES.filter(b => got[b.id]);
    const off = BADGES.filter(b => !got[b.id]).map(b => ({ b, p: badgeProg(b.id) })).sort((x, y) => (y.p ? y.p.cur / y.p.max : -1) - (x.p ? x.p.cur / x.p.max : -1));
    const tile = (b, isOn, p) => '<div class="st-bt' + (isOn ? ' on' : '') + '" title="' + esc(b.name + ' — ' + b.desc + (p ? ' (' + p.txt + ')' : '')) + '"><i>' + (isOn ? '★' : '') + '</i><b>' + esc(b.name) + '</b><small>' +
      (isOn ? (got[b.id] ? new Date(got[b.id]).toLocaleDateString('pl-PL') : '') : p ? Math.round(p.cur / p.max * 100) + '%' : esc(b.desc)) + '</small>' + (p ? '<span class="bp"><span style="width:' + Math.round(p.cur / p.max * 100) + '%"></span></span>' : '') + '</div>';
    return '<div class="st-bgrid">' + on.map(b => tile(b, true)).join('') + off.map(x => tile(x.b, false, x.p)).join('') + '</div>';
  }
  function renderStats(mode) {
    S = null;
    mode = mode === 'month' || mode === 'all' ? mode : 'week';
    if (checkBadges().length) Store.save();
    const sd = statsData(mode);
    const skLegend = '<div class="legend">' + Object.keys(SK_COLORS).map(k => '<span><i style="background:' + SK_COLORS[k] + ';height:3px"></i>' + SKILL_NAME[k] + '</span>').join('') + '</div>';
    const TABS = [['min', 'Minuty'], ['sk', 'Umiejętności'], ['pr', 'Wymowa'], ['act', 'Aktywność i rekordy'], ['gm', 'Wyniki gier'], ['ps', 'Wyniki ścieżki'], null, ['vm', 'Mapa słownictwa'], ['mi', 'Kamienie milowe'], null, ['rep', 'Raporty'], ['pl', 'Poziom gracza'], ['bd', 'Odznaki']];
    const TL = TABS.filter(Boolean);
    let tab = D().settings.stTab; if (tab === 'acc' || tab === 'lvl') tab = 'sk'; if (!TL.some(t => t[0] === tab)) tab = 'min';
    const ph = (h, right) => '<div class="row between st-ph"><h3>' + h + '</h3>' + (right || '') + '</div>';
    const kv = (a, b) => '<div class="st-kv"><span>' + a + '</span><b>' + b + '</b></div>';
    const tabBody = () => {
      if (tab === 'min') {
        const legendHtml = '<div class="legend">' + (mode === 'all' ? '<span><i style="background:#5A84BC"></i>miesiąc</span>' : '<span><i style="background:#5A84BC"></i>' + sd.curName.toLowerCase() + '</span><span><i style="background:rgba(110,100,90,.2)"></i>' + sd.prevName.toLowerCase() + '</span>') + (sd.avgBars ? '<span><i class="avgi"></i>średnia tego dnia</span>' : '') + '<span><i class="dash"></i>cel ' + (mode === 'all' ? fmtDur(sd.goal * 60) : sd.goal + ' min') + '</span></div>';
        return ph(mode === 'all' ? 'Minuty w kolejnych miesiącach' : mode === 'week' ? 'Minuty dzień po dniu' : 'Minuty tydzień po tygodniu', legendHtml) +
          '<div class="st-21 st-min"><div class="st-minchart">' + barsHtml(Object.assign({}, sd, { h: 300 })) + '</div><div class="st-side"><div class="st-fbox st-kvbox">' + minSideHtml(sd) + '</div>' + lastPeriodsHtml(mode) + '<div class="st-fbox"><div class="st-lbl">Powtórki w najbliższych dniach</div>' + forecastBars() + '</div></div></div>';
      }
      if (tab === 'sk' && ST_ARCH) return ph('Archiwum testów', '<button class="btn small" id="sArch">Wróć do umiejętności</button>') + testArchHtml() +
        '<div class="row" style="gap:8px;margin-top:12px"><button class="btn small" id="sTest">Zrób test</button></div>';
      if (tab === 'sk') {
        const due = monthTestDue();
        return ph('Umiejętności', skLegend) +
          '<div class="st-11"><div class="st-skl"><div class="st-lbl">Trafność ' + (mode === 'week' ? 'w tym tygodniu' : mode === 'month' ? 'w tym miesiącu' : 'od początku') + '</div>' + skillAccHtml(sd).replace(/^<h3>.*?<\/h3>/, '') +
          '<div class="small-note">gramatyka — etapy Ścieżki zdań; słuchanie i mówienie — trafność ≥ 85% — <button class="lnk2" id="sWhy">skąd ten poziom?</button></div>' + (levelHist().some(e => e.kind === 'test' && e.test) ? '<button class="btn small" id="sArch">Archiwum testów</button>' : '') + '</div>' +
          '<div class="st-side"><div class="st-lbl">Poziom w czasie</div>' + levelsChartHtml() + kv('Trudność zdań w ćwiczeniach', sentLevel() + ' / 5') +
          '<div class="st-kv"><span>' + (due ? 'Test miesiąca czeka na Ciebie' : 'Następny test miesiąca · ' + new Date(nextTestAt()).toLocaleDateString('pl-PL')) + '</span><span class="row" style="gap:8px">' + '<button class="btn small' + (due ? ' primary' : '') + '" id="sTest">Zrób test</button></span></div></div></div>';
      }
      if (tab === 'pr') return pronStatsHtml(mode);
      if (tab === 'vm') return '<div class="vm vm-view">' + vocabMapHtml(true) + '</div>';
      if (tab === 'mi') return '<div class="mi-st">' + milesHtml() + '</div>';
      if (tab === 'pl') {
        const li = levelInfo(D().xp), lv = plLevel(), gated = li.level > lv, pld = playerLevelDates();
        const full = playerLevelHtml(), left = full.slice(0, full.indexOf('<div class="pl-two">'));
        const aw = Object.keys(pld).map(Number).filter(l => l <= lv && l > 1).sort((x, y) => y - x).slice(0, 3);
        const toMax = Math.max(0, xpForLevel(PL_MAX) - D().xp);
        return ph('Poziom gracza', '<span class="small-note">punkty za pracę — nie poziom angielskiego</span>') +
          '<div class="st-11 st-pl"><div>' + left + '</div><div class="st-side">' +
          (gated ? '<div class="pl-gate">Do rangi <b>' + PL_RANKS[Math.min(5, Math.floor(lv / 10)) + 1] + '</b> potrzebny wyższy poziom angielskiego — zrób test miesiąca. XP zbiera się dalej: czeka już ' + plPoz(li.level - lv) + '.</div>'
            : '<div class="st-lbl">Do poziomu ' + (lv + 1) + '</div><div class="bar thin inset"><div style="width:' + Math.round(li.into / li.need * 100) + '%"></div></div>' + kv('Brakuje', fmtNum(li.need - li.into) + ' XP')) +
          kv('Za Tobą', fmtNum(D().xp) + ' XP · ' + plPoz(Math.min(lv, PL_MAX))) +
          kv('Do rangi ' + PL_RANKS[5], toMax ? '~' + fmtNum(Math.round(toMax / 100) * 100) + ' XP · ' + plPoz(PL_MAX - lv) : '✓ osiągnięty') +
          (aw.length ? '<div class="st-lbl">Ostatnie awanse</div>' + aw.map(l => kv('Poziom ' + l, new Date(pld[l]).toLocaleDateString('pl-PL'))).join('') : '') +
          '<div class="small-note st-foot">Za dobrą odpowiedź 10–18 XP zależnie od poziomu materiału; z podpowiedzią mniej.</div></div></div>';
      }
      if (tab === 'gm') return gamesStatsHtml(); // upd473: Flight i Pary
      if (tab === 'ps') return pathStatsHtml(); // upd511
      if (tab === 'act') {
        const ks = Object.keys(D().days), sd2 = ks.filter(k => isStudyDay(D().days[k])).length, all = Math.max(1, daysBetween(firstDay(), U.startOfDay()) + 1);
        return '<div class="st-ph" id="heatHead">' + heatYearTitle() + '</div><div class="st-21 st-act"><div id="heatBox">' + heatYearHtml() + '</div><div class="st-side"><div class="st-lbl">Rekordy</div>' + recordsKv() +
          kv('Obecna seria', streak() + ' ' + (streak() === 1 ? 'dzień' : 'dni')) + kv('Dni z nauką', sd2 + ' z ' + all) + '</div></div>';
      }
      if (tab === 'rep') return ph('Raporty tygodniowe', '<span class="small-note">kliknij tydzień — otworzy pełny raport</span>') + reportsBars();
      const n = BADGES.filter(b => (D().badges || {})[b.id]).length;
      return ph('Odznaki <span class="small-note">' + n + ' z ' + BADGES.length + '</span>', '<span class="small-note">zdobyte w kolorze · reszta z postępem</span>') + badgeTiles();
    };
    app.innerHTML =
      '<div class="wrap stats-flat st2 st3">' +
      '<header class="ex-head"><button class="btn" id="back">' + IC.back + ' Wróć ' + K('Esc') + '</button>' +
      '<div class="ex-title"><b style="font-size:26px">Statystyki</b></div>' +
      '<div class="seg inset" role="tablist" aria-label="Zakres"><button class="btn' + (mode === 'week' ? ' on' : '') + '" role="tab" aria-selected="' + (mode === 'week') + '" data-mode="week">Tydzień ' + K('1') + '</button><button class="btn' + (mode === 'month' ? ' on' : '') + '" role="tab" aria-selected="' + (mode === 'month') + '" data-mode="month">Miesiąc ' + K('2') + '</button><button class="btn' + (mode === 'all' ? ' on' : '') + '" role="tab" aria-selected="' + (mode === 'all') + '" data-mode="all">Od początku ' + K('3') + '</button></div></header>' +
      '<div class="st-tabs" role="tablist">' + TABS.map(t => t ? '<button class="st-tab' + (t[0] === tab ? ' on' : '') + '" role="tab" aria-selected="' + (t[0] === tab) + '" data-stt="' + t[0] + '">' + t[1] + '</button>' : '<span class="st-gap"></span>').join('') + '</div>' +
      '<section class="st-page st-t-' + tab + '">' + tabBody() + '</section>' +
      '<section class="st-f"><p class="st-ins">' + esc(insightText(sd)) + '</p><div class="st-kp">' + sd.kpis.map(k => kpiFlat(k, sd)).join('') + kpiTotal(sd) + '</div></section>' +
      '</div>';
    $('#back').onclick = () => go('home');
    /* Minuty: wykres dzień po dniu tej samej wysokości co 3 moduły po prawej (upd230) */
    if (tab === 'min') { const side = $('.st-min .st-side'), ch = $('.st-min .st-minchart'); if (side && ch) { const lb = ch.querySelector('.blabels'), lh = lb ? lb.offsetHeight + 26 : 48; ch.innerHTML = barsHtml(Object.assign({}, sd, { h: Math.max(220, side.offsetHeight - lh) })); } }
    $$('[data-mode]').forEach(b => b.onclick = () => renderStats(b.dataset.mode));
    const setTab = t => { D().settings.stTab = t; Store.save(); renderStats(mode); };
    $$('[data-stt]').forEach(b => b.onclick = () => setTab(b.dataset.stt));
    if ($('#sTest')) $('#sTest').onclick = () => startTest(true);
    $$('[data-tst]').forEach(b => b.onclick = () => showTestAt(+b.dataset.tst)); // upd466
    $$('[data-trt]').forEach(b => b.onclick = () => startRetake(+b.dataset.trt)); // upd467
    if ($('#sArch')) $('#sArch').onclick = () => { ST_ARCH = !ST_ARCH; ST_ARCH_PG = 0; renderStats(mode); };
    if ($('#arNew')) $('#arNew').onclick = () => { ST_ARCH_PG = Math.max(0, ST_ARCH_PG - 1); renderStats(mode); };
    if ($('#arOld')) $('#arOld').onclick = () => { ST_ARCH_PG++; renderStats(mode); };
    if ($('#sWhy')) $('#sWhy').onclick = () => {
      lwhyOpen = true;
      modal('<h2 style="margin:0 0 6px">Skąd ten poziom?</h2><div class="st-why">' + levelWhyHtml() + '</div><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn primary" id="whyX" data-esc>Zamknij ' + K('Esc') + '</button></div>', (ov, close) => {
        ov.querySelector('#whyX').onclick = close;
        ov.querySelectorAll('[data-setlv]').forEach(b => b.onclick = () => {
          const [k, v] = b.dataset.setlv.split(':'); const lv = levels();
          if (lv[k] === +v) return;
          lv[k] = +v; hist()[k] = []; recordLevels('manual', { skill: k });
          progress(); Store.save(); close(); renderStats(mode);
          toast(SKILL_NAME[k] + ': ustawiono ' + L[+v] + '.');
        });
      });
    };
    if ($('#vmGo')) $('#vmGo').onclick = e => { e.preventDefault(); go('words', 'rev'); };
    const bindHeat = () => $$('[data-hyy]').forEach(b => b.onclick = () => { actYear += +b.dataset.hyy; $('#heatHead').innerHTML = heatYearTitle(); $('#heatBox').innerHTML = heatYearHtml(); bindHeat(); });
    bindHeat();
    bindHeat();
    $$('[data-gs]').forEach(b => b.onclick = () => startPlay(b.dataset.gs)); // upd473
    $$('[data-rep]').forEach(b => b.onclick = () => go('report', { week: b.dataset.rep, from: 'stats' }));
    keyHandler = e => {
      if (e.key === 'Escape') { e.preventDefault(); go('home'); return; }
      if (e.key === '1') renderStats('week'); else if (e.key === '2') renderStats('month'); else if (e.key === '3') renderStats('all');
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const k = TL.findIndex(t => t[0] === tab), nk = (k + (e.key === 'ArrowRight' ? 1 : TL.length - 1)) % TL.length; setTab(TL[nk][0]); }
    };
    /* nowy design — Statystyki: plansza działów + otwarty dział, podgląd ?ui=new (upd375); błąd → klasyczne */
    HN = false; document.documentElement.dataset.ui = '';
    if (uiNew() && !EXN_OFF && window.ExNew && ExNew.stats) {
      try {
        HN = true;
        const step = d => { const k = TL.findIndex(t => t[0] === tab); setTab(TL[(k + d + TL.length) % TL.length][0]); };
        ExNew.stats({ ver: APP_VER, board: ST_BOARD, tab, mode, arch: tab === 'sk' && ST_ARCH, min: tab === 'min' && !ST_BOARD ? stMinNew(sd, mode) : null, chips: { sync: syncChipHtml(), ai: aiChipHtml(), g: gChipHtml(), pron: pronChipHtml() },
          nav: k => k === 'ai' ? qaOpen() : go(k), home: () => go('home'), toBoard: () => { ST_BOARD = true; renderStats(mode); },
          setTab: t => { ST_BOARD = false; setTab(t); }, setMode: m => renderStats(m), step });
        document.documentElement.dataset.ui = 'new';
        const kh = keyHandler;
        keyHandler = e => {
          if (e.key === 'Escape' && !ST_BOARD && ST_ARCH) { e.preventDefault(); ST_ARCH = false; renderStats(mode); return; }
          if (e.key === 'Escape' && !ST_BOARD) { e.preventDefault(); ST_BOARD = true; renderStats(mode); return; }
          if (ST_BOARD && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) return;
          kh(e);
        };
      } catch (er) { HN = false; EXN_OFF = true; uiNewFail(er); return renderStats(mode); }
    }
  }
  function accBoxHtml(mode, sd, skLegend) {
    return '<div class="row between"><h3>Trafność według umiejętności</h3><button class="lnk2" id="accToggle">' + (stAccLines ? 'teraz' : 'w czasie') + '</button></div>' +
      (stAccLines ? skLegend + linesHtml(mode) : skillAccHtml(sd) + '<div class="small-note" style="margin-top:10px">' + (mode === 'all' ? 'ze wszystkich odpowiedzi' : 'w wybranym okresie') + '</div>');
  }


  /* ================= ETAP 4 — MOJE TEKSTY ================= */
  const ABBR = /\b(Mr|Mrs|Ms|Dr|Prof|St|Jr|Sr|vs|etc|e\.g|i\.e|U\.S|U\.K|a\.m|p\.m)\./g;
  function cleanTranscript(raw) {
    const out = cleanLines(raw);
    const paras = []; let cur = [];
    out.forEach(l => { if (!l) { if (cur.length) { paras.push(cur.join(' ')); cur = []; } } else cur.push(l); });
    if (cur.length) paras.push(cur.join(' '));
    return paras.map(p => p.replace(/\s+/g, ' ').trim()).filter(Boolean);
  }
  /* YouTube przy kopiowaniu skleja znacznik czasu z polskim opisem i tekstem: „get 0:099 sekundyou guys” → „get you guys” (upd277) */
  function stripYtTimes(str) {
    const re = /\(?\d{1,2}:\d{2}(?::\d{2})?\)?/g, PL = { sekund: 1, minut: 1, godzin: 1 };
    let out = '', last = 0, m;
    while ((m = re.exec(str))) {
      let p = m.index + m[0].length, got = 0;
      for (;;) {
        const d = /^\s*(\d+)\s*(sekund|minut|godzin|second|minute|hour)/i.exec(str.slice(p)); if (!d) break;
        const n = +d[1], st = d[2].toLowerCase(); let q = p + d[0].length;
        if (PL[st]) { const suf = n === 1 ? 'a' : (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)) ? 'y' : ''; if (suf && str.slice(q, q + 1).toLowerCase() === suf) q++; }
        else if (n !== 1 && str.slice(q, q + 1).toLowerCase() === 's') q++;
        p = q; got++;
        const sep = /^\s*(,|\bi\b|\band\b)?/.exec(str.slice(p)); if (sep && sep[1]) p += sep[0].length; else break;
      }
      if (got) { out += str.slice(last, m.index).replace(/\s+$/, '') + ' '; last = p; re.lastIndex = p; }
    }
    return (out + str.slice(last)).replace(/ {2,}/g, ' ');
  }
  function cleanLines(raw) {
    const out = [];
    String(raw || '').replace(/\r/g, '').replace(/_/g, ' ').split('\n').forEach(line => {
      let l = stripYtTimes(line).trim();
      if (!l) { if (out.length && out[out.length - 1] !== '') out.push(''); return; }
      if (/^WEBVTT/i.test(l) || /^NOTE\b/.test(l) || /^(Kind|Language):/i.test(l)) return;
      if (/^\d+$/.test(l)) return;                                  // numery napisów .srt
      if (/-->/.test(l)) return;                                    // znaczniki czasu .srt/.vtt
      if (/^\(?\d{1,2}:\d{2}(:\d{2})?\)?$/.test(l)) return;         // YouTube: „0:01”
      // YouTube (polski interfejs): „5 sekund”, „1 minuta, 5 sekund”, „2 godziny, 3 minuty i 4 sekundy”; ang.: „1 minute, 5 seconds” (upd276)
      if (/^(\d+\s*(sekund[ay]?|sekundy|minut[ay]?|minuty|godzin[ay]?|godziny|seconds?|minutes?|hours?)[,\s]*(i|and)?\s*)+$/i.test(l)) return;
      if (/^(rozdział|chapter)\s*\d*\s*[:.]?\s*$/i.test(l)) return;
      l = l.replace(/^\(?\d{1,2}:\d{2}(:\d{2})?\)?\s+/, '');        // YouTube: „0:01 tekst”
      l = l.replace(/\s+\(?\d{1,2}:\d{2}(:\d{2})?\)?$/, '');        // znacznik na końcu linii
      l = l.replace(/^(\d+\s*(sekund[ay]?|sekundy|minut[ay]?|minuty|godzin[ay]?|godziny|seconds?|minutes?|hours?)[,\s]*(i|and)?\s*)+(?=[A-Za-z])/i, ''); // „5 sekund Hello” w jednej linii
      l = l.replace(/<[^>]+>/g, '').replace(/\[(music|muzyka|applause|laughter|brawa|śmiech|silence)\]/gi, '').trim();
      if (!l) return;
      if (out.length && out[out.length - 1] === l) return;          // powtórzenia z auto-napisów
      out.push(l);
    });
    return out;
  }
  function splitSentences(paras) {
    const out = [];
    paras.forEach((p, pi) => {
      const prot = p.replace(ABBR, m => m.replace(/\./g, '§'));
      const parts = prot.match(/[^.!?…]+(?:[.!?…]+["'”’)\]]*|$)/g) || [prot];
      parts.map(s => s.replace(/§/g, '.').trim()).filter(Boolean).forEach(s => {
        const w = s.split(' ');
        if (w.length > 40) { for (let i = 0; i < w.length; i += 18) out.push({ t: w.slice(i, i + 18).join(' '), p: pi }); }
        else out.push({ t: s, p: pi });
      });
    });
    return out;
  }
  function needsPunctuation(paras) {
    const all = paras.join(' ');
    const words = all.split(/\s+/).filter(Boolean).length;
    const ends = (all.match(/[.!?…]/g) || []).length;
    return words > 60 && words / Math.max(1, ends) > 35;
  }
  const TOKS = {};
  function tokenize(sentence) {
    const toks = [], re = /[A-Za-z0-9À-ž]+(?:['’\-][A-Za-z0-9À-ž]+)*/g;
    let m;
    while ((m = re.exec(sentence))) toks.push({ w: m[0], a: m.index, b: m.index + m[0].length });
    return toks;
  }
  function textToks(T) { if (!TOKS[T.id] || TOKS[T.id].length !== T.sents.length) TOKS[T.id] = T.sents.map(s => tokenize(s.t)); return TOKS[T.id]; }
  function markStatus(id) {
    const c = D().cards[id];
    if (!c) return 'new';
    return c.state === 'known' || (c.s || 0) >= 10 ? 'done' : 'learn';
  }
  function textStats(T) {
    const ids = [...new Set(Object.values(T.marks || {}).map(m => m.id))].filter(id => WORDS.byId[id]);
    const st = ids.map(markStatus);
    const words = textToks(T).reduce((a, t) => a + t.length, 0);
    return { words, sents: T.sents.length, marked: ids.length, done: st.filter(x => x === 'done').length, learn: st.filter(x => x === 'learn').length, ids };
  }
  function phraseOf(T, sel) { const tk = textToks(T)[sel.s]; return T.sents[sel.s].t.slice(tk[sel.a].a, tk[sel.b].b); }
  function selKey(sel) { return sel.s + ':' + sel.a + '-' + sel.b; }
  function contextOf(T, i) { return [T.sents[i - 1], T.sents[i + 1]].filter(Boolean).map(x => x.t).join(' '); }
  function markAt(T, s, k) { return Object.values(T.marks || {}).find(m => m.s === s && k >= m.a && k <= m.b); }

  /* ================= TŁUMACZ Z AI — tekst zdanie po zdaniu ================= */
  const TR_PART = 30;
  const TR_STOP = new Set('a an the and or but if so as at by for from in into of off on onto out over to up with about after before than then that this these those there here what which who whom whose when where why how all any some no not only own same such too very can could will would shall should may might must do does did done be is am are was were been being have has had having i me my mine you your yours he him his she her hers it its we us our ours they them their theirs myself yourself itself one two three just also more most much many each other again once both few further under until while because through during against between'.split(' '));
  let TR = null;
  function trData(T) { T.tr = T.tr || { pos: 0, part: 0, done: {} }; T.tr.done = T.tr.done || {}; return T.tr; }
  function trNorm(t) { return String(t || '').toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  /* nieznane słowa: lista AI z wprowadzenia (bez tych, które już masz w nauce/znanych) */
  function trUnknownSet(T) {
    const tr = trData(T), c = D().cards, set = new Set();
    ((tr.intro && tr.intro.unknown) || []).forEach(u => {
      const low = u.toLowerCase().trim(); if (!low) return;
      const base = WORDS.list.find(w => w.answers.some(a => a.toLowerCase() === low));
      if (base && c[base.id]) return;
      if (Object.values(T.marks || {}).some(m => m.phrase.toLowerCase() === low && c[m.id])) return;
      set.add(low);
    });
    return set;
  }
  function trSentUnknown(T, i, set) {
    const t = ' ' + T.sents[i].t.toLowerCase().replace(/[^a-z0-9' ]+/g, ' ') + ' ';
    let n = 0; set.forEach(u => { if (t.indexOf(' ' + u + ' ') >= 0) n++; });
    return n;
  }
  /* kandydaci do wprowadzenia AI: słowa z bazy powyżej Twojego poziomu bez karty + długie słowa spoza bazy */
  function trCandidates(T) {
    const lv = levels().vocab, c = D().cards, out = new Set();
    T.sents.forEach(s => tokenize(s.t).forEach(tk => {
      const low = tk.w.toLowerCase(); if (TR_STOP.has(low) || low.length < 4 || /\d/.test(low)) return;
      const forms = [low, low.replace(/s$/, ''), low.replace(/es$/, ''), low.replace(/ed$/, ''), low.replace(/d$/, ''), low.replace(/ing$/, ''), low.replace(/ing$/, 'e'), low.replace(/ies$/, 'y'), low.replace(/ied$/, 'y'), low.replace(/ly$/, '')];
      const base = WORDS.list.find(w => forms.indexOf(w.answers[0].toLowerCase()) >= 0);
      if (base) { if (!c[base.id] && base.lvl >= lv) out.add(tk.w); }
      else if (low.length >= 7 && tk.w[0] === low[0]) out.add(tk.w);
    }));
    return [...out].slice(0, 80);
  }
  function trPartRange(T, part) { const a = part * TR_PART; return [a, Math.min(T.sents.length, a + TR_PART)]; }
  function trParts(T) { return Math.max(1, Math.ceil(T.sents.length / TR_PART)); }
  function trBuildList(T) {
    const tr = trData(T), [a, b] = trPartRange(T, tr.part || 0), set = trUnknownSet(T), hard = new Set((tr.intro && tr.intro.hard) || []), list = [];
    for (let i = a; i < b; i++) if (tr.mode !== 'hard' || hard.has(i) || trSentUnknown(T, i, set) > 0) list.push(i);
    if (!list.length) for (let i = a; i < b; i++) list.push(i);
    tr.list = list;
  }
  function trBackDue(T) {
    const tr = T.tr; if (!tr) return [];
    const today = U.startOfDay();
    return Object.keys(tr.done).map(Number).filter(i => { const d = tr.done[i]; return d.better && !d.back && d.at < today; }).slice(0, 5);
  }
  function startTrx(id, view) {
    const T = D().texts[id]; if (!T) return;
    stopReading();
    const tr = trData(T); bumpUse('texts'); Store.save(); // praca z tekstem liczy się do „Moje teksty” (upd281)
    TR = { id, view: view || (tr.list && tr.pos < tr.list.length ? 'sent' : tr.list && tr.list.length && tr.pos >= tr.list.length ? 'done' : 'intro'), marks: {}, ans: '', think: '', busy: false, err: '', fb: null, qa: [], banner: false };
    if (view === 'back') { TR.backList = trBackDue(T); TR.bi = 0; TR.bAns = ''; TR.bRes = null; TR.bOk = 0; }
    go('trx', id);
  }
  function renderTrx() {
    screen = 'trx';
    if (!TR) return go('texts');
    const T = D().texts[TR.id]; if (!T) return go('texts');
    const tr = trData(T), ai = AI.enabled();
    const head = (sub, right) => '<header class="ex-head"><button class="btn" id="back">' + IC.back + ' Wróć ' + K('Esc') + '</button><div class="ex-title"><b>Tłumacz z AI</b><span>' + sub + '</span></div><div class="tr-right">' + (right || '') + '</div></header>';
    let html = '';
    if (!ai) {
      html = head(esc(T.title)) + '<section class="tr-f"><p style="margin:0">Tłumacz z AI potrzebuje klucza API — ustaw go w Ustawieniach.</p></section>';
    } else if (TR.view === 'intro') {
      const it = tr.intro;
      if (!it) {
        html = head(esc(T.title)) + '<section class="tr-f">' + (TR.err ? '<div class="fb bad">' + IC.alert + '<span>' + esc(TR.err) + '</span></div><div class="row"><button class="btn primary" id="trRetry">Spróbuj jeszcze raz</button></div>' : '<div class="checking"><span class="spinner"></span>AI czyta cały tekst i przygotowuje wprowadzenie…</div>') + '</section>';
      } else {
        const set = trUnknownSet(T), [a, b] = trPartRange(T, tr.part || 0), hard = new Set(it.hard || []);
        let nh = 0; for (let i = a; i < b; i++) if (hard.has(i) || trSentUnknown(T, i, set) > 0) nh++;
        const n = b - a, parts = trParts(T);
        html = head(esc(T.title) + (parts > 1 ? ' · część ' + ((tr.part || 0) + 1) + ' z ' + parts : '')) +
          '<section class="tr-f"><div class="row between"><h2>O czym jest ten tekst</h2>' + aiTag(it.m) + '</div><p class="tr-sum">' + qaFmt(it.summary) + '</p>' +
          '<div class="tr-kv"><div><b>' + esc(it.level || '—') + '</b><span>poziom tekstu</span></div><div><b>' + n + '</b><span>' + (parts > 1 ? 'zdań w tej części' : 'zdań') + '</span></div><div><b>' + nh + '</b><span>trudnych dla Ciebie</span></div><div><b>' + set.size + '</b><span>słów spoza Twojego słownika</span></div></div>' +
          (it.keywords && it.keywords.length ? '<div><div class="small-note" style="margin-bottom:6px">Warto znać przed lekturą</div><div class="tr-chips">' + it.keywords.map(k => '<span class="tr-chip"><b lang="en">' + esc(k.w) + '</b> <small>' + esc(k.pl) + '</small></span>').join('') + '</div></div>' : '') + '</section>' +
          '<h2 class="tr-h2">Jak chcesz pracować? <span class="small-note">kliknij, żeby zacząć</span></h2>' +
          '<div class="tr-modes"><button class="btn tr-mode" data-trmode="hard"><b class="pink">Tylko trudne zdania (' + nh + ')</b><span>Łatwe przeczytasz na końcu z lektorem — ok. ' + Math.max(2, Math.round(nh * 1.3)) + ' min</span>' + K('1') + '</button>' +
          '<button class="btn tr-mode" data-trmode="all"><b>Wszystkie zdania (' + n + ')</b><span>Dokładnie, zdanie po zdaniu — ok. ' + Math.max(3, Math.round(n * 1.1)) + ' min</span>' + K('2') + '</button></div>';
      }
    } else if (TR.view === 'sent' || TR.view === 'fb') {
      const si = tr.list[tr.pos], sn = T.sents[si], toks = tokenize(sn.t), set = trUnknownSet(T), hardSet = new Set((tr.intro && tr.intro.hard) || []);
      const okN = Object.values(tr.done).filter(d => d.v === 'ok').length, wN = tr.words || 0;
      const right = '<button class="btn small" id="trWords" title="Wszystko, co dodałeś do nauki z tego tekstu">Słowa z tego tekstu <b class="pink">' + textWordList(T).length + '</b> ' + K('W') + '</button>';
      const [pa, pb] = trPartRange(T, tr.part || 0), inList = new Set(tr.list);
      let prog = ''; for (let i = pa; i < pb; i++) prog += '<i class="' + (i === si ? 'c' : tr.done[i] ? 'd' : !inList.has(i) ? 'e' : (hardSet.has(i) || trSentUnknown(T, i, set)) ? 'h' : '') + '"' + (inList.has(i) && i !== si ? ' data-trgo="' + i + '" title="zdanie ' + (i - pa + 1) + (tr.done[i] ? ' · przetłumaczone' : '') + '"' : '') + '></i>';
      const isHard = hardSet.has(si) || trSentUnknown(T, si, set) > 0;
      const sub = 'zdanie ' + (si - pa + 1) + ' z ' + (pb - pa) + (isHard ? ' · trudne' : '') + (trParts(T) > 1 ? ' · część ' + ((tr.part || 0) + 1) + '/' + trParts(T) : '');
      const dup = TR.view === 'sent' && (() => { const k = trNorm(sn.t); const j = Object.keys(tr.done).map(Number).find(x => x !== si && tr.done[x].v === 'ok' && trNorm(T.sents[x].t) === k); return j == null ? null : tr.done[j]; })();
      const sentHtml = (clickable) => { let out = '', last = 0; toks.forEach((tk, k) => { out += esc(sn.t.slice(last, tk.a)); const m = TR.marks[k]; out += '<span class="tr-w' + (m === 'r' ? ' r' : m === 'y' ? ' y' : '') + '"' + (clickable ? ' data-trk="' + k + '"' : '') + ' lang="en">' + esc(tk.w) + '</span>'; last = tk.b; }); return out + esc(sn.t.slice(last)); };
      html = head(sub, right) + '<div class="tr-prog">' + prog + '</div>';
      if (dup) {
        html += '<section class="tr-f tr-card"><div class="tr-sent tr-dup" lang="en">' + esc(sn.t) + '</div><div class="small-note" style="text-align:center">To zdanie już było i przetłumaczyłeś je dobrze:</div><div class="tr-dupt">' + esc(dup.ans || dup.better) + '</div></section>' +
          '<div class="tr-under"><button class="btn primary" id="trDupNext">Dalej ' + K('Enter') + '</button></div>';
        TR.dup = true;
      } else if (TR.view === 'sent') {
        TR.dup = false;
        const prev = si > 0 ? T.sents[si - 1].t : '';
        html += '<section class="tr-f tr-card">' + (prev ? '<div class="small-note tr-prev" lang="en">' + esc(prev.length > 140 ? '…' + prev.slice(-140) : prev) + ' <i>(poprzednie zdanie)</i></div>' : '') +
          '<div class="tr-sent">' + sentHtml(true) + '</div>' +
          '<div class="row center"><button class="btn small" id="trSay">' + IC.speaker + ' Posłuchaj ' + K('S') + '</button></div>' +
          '<div class="tr-hint">Kliknij słowo: raz <b class="r">nie znam</b> · drugi raz <b class="y">domyślam się</b> · trzeci raz — znam (domyślnie wszystkie są znane)</div>' +
          '<div class="tr-lbl"><b>Twoje tłumaczenie</b><span>pisz albo dyktuj po polsku · Enter — sprawdź, Shift+Enter — nowa linia</span></div>' +
          '<div class="tr-ta"><textarea id="trAns" rows="2" class="tr-in" placeholder="Jak brzmi to zdanie po polsku?">' + esc(TR.ans) + '</textarea>' + (Recog.supported() ? '<button class="btn tr-mic' + (TR.mic === 'trAns' ? ' on' : '') + '" data-trmic="trAns" title="Dyktuj po polsku" aria-label="Dyktuj tłumaczenie">' + IC.mic + '</button>' : '') + '</div>' +
          '<div class="tr-lbl"><b>Jak to zrozumiałeś? <span>(opcjonalnie — swobodnie, co myślałeś, czego nie byłeś pewien)</span></b></div>' +
          '<div class="tr-ta"><textarea id="trThink" rows="2" class="tr-in" placeholder="np. nie znałem tego słowa, z kontekstu wyszło mi, że…">' + esc(TR.think) + '</textarea>' + (Recog.supported() ? '<button class="btn tr-mic' + (TR.mic === 'trThink' ? ' on' : '') + '" data-trmic="trThink" title="Dyktuj po polsku" aria-label="Dyktuj">' + IC.mic + '</button>' : '') + '</div>' +
          (TR.busy ? '<div class="checking"><span class="spinner"></span>AI czyta Twoje tłumaczenie…</div>' : TR.err ? '<div class="fb bad">' + IC.alert + '<span>' + esc(TR.err) + '</span></div>' : '') +
          '</section>' +
          '<div class="tr-under between"><button class="btn" id="trHead"' + (TR.busy ? ' disabled' : '') + '>Tłumaczę w głowie — pokaż ' + K('Alt+G') + '</button><button class="btn primary" id="trCheck"' + (TR.busy ? ' disabled' : '') + '>Sprawdź ' + K('Enter') + '</button></div>';
      } else {
        const f = TR.fb, d = tr.done[si] || {};
        const vMap = { ok: ['ok', IC.check, 'Dobrze'], almost: ['unsure', IC.alert, 'Prawie'], wrong: ['bad', IC.alert, 'Nie całkiem'], self: ['unsure', IC.check, 'Tłumaczenie'] };
        const v = vMap[f.verdict] || vMap.self;
        const KIC = { grammar: '⏱', word: '📈', usage: '🔗' };
        const ADDI = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
        const mkSet = {}; Object.values(T.marks || {}).forEach(m => { if (m.s === si) for (let q = m.a; q <= m.b; q++) mkSet[q] = 1; });
        const fbSent = (() => { let out = '', last = 0; toks.forEach((tk, k) => { out += esc(sn.t.slice(last, tk.a)); const sel = TR.wsel && k >= TR.wsel.a && k <= TR.wsel.b; out += '<span class="tr-w tr-pk' + (mkSet[k] ? ' mk' : '') + (sel ? ' sel' : '') + '" data-trw="' + k + '">' + esc(tk.w) + '</span>'; last = tk.b; }); return out + esc(sn.t.slice(last)); })();
        const wp = TR.wpop;
        const popHtml = wp ? '<div class="tr-wpop"><b lang="en">' + esc(wp.phrase) + '</b>' + (wp.busy ? ' <span class="spinner"></span>' : wp.err ? ' <span class="status bad">' + esc(wp.err) + '</span>' : wp.r ? ' — ' + esc(wp.r.pl) + '<div class="small-note">' + qaFmt(wp.r.explanation || '') + '</div>' : '') +
          '<div class="row" style="gap:8px;margin-top:8px">' + (wp.r ? '<button class="btn small primary" id="trWAdd">Do nauki ' + K('D') + '</button>' : '') + '<button class="btn small" id="trWClose">Zamknij</button></div></div>' : '';
        html += '<section class="tr-f tr-card"><div class="tr-sent tr-small" lang="en">' + fbSent + '</div>' + popHtml +
          '<div class="small-note" style="text-align:center;margin:-4px 0 4px">Kliknij słowo (Shift — kilka słów), żeby dodać je do nauki</div>' +
          '<div class="fb ' + v[0] + '" role="status">' + v[1] + '<span><b>' + v[2] + (f.verdict === 'self' ? '' : ' — ') + '</b>' + (f.verdict === 'self' ? '' : qaFmt(f.headline)) + '</span></div>' +

          '<div class="tr-cmp">' + (TR.lastAns ? '<span>Twoje</span><div>' + esc(TR.lastAns) + '</div>' : '') + '<span>' + (TR.lastAns ? 'Lepiej' : 'Tłumaczenie') + '</span><div class="tr-better">' + esc(f.better) + '</div></div>' +
          '<div class="row between"><b class="tr-h3">Komentarz</b>' + aiTag(f.m) + '</div><div class="tr-aic">' + qaFmt(f.comment) + '</div>' +
          (f.learn && f.learn.length ? '<div class="tr-learn"><b class="tr-h3">Warto zapamiętać</b>' + f.learn.map((l, li) => '<div><span>' + (KIC[l.kind] || '•') + '</span><span>' + qaFmt(l.text) + '</span>' +
            (l.added ? '<span class="tr-ok" title="w Moich błędach → Do nauki">✓</span>' : '<button class="btn tz-go pk raised" data-trlearn="' + li + '" title="Do nauki (lekcja w Moich błędach)' + (li === f.learn.findIndex(x => !x.added) ? ' — L' : '') + '" aria-label="Do nauki">' + ADDI + '</button>') + '</div>').join('') + '</div>' : '') +
          (f.words && f.words.length ? '<div><b class="tr-h3">Słowa z tego zdania</b>' + f.words.map((w, k) => '<div class="tr-wrow"><i class="' + (w.kind === 'red' ? 'r' : w.kind === 'yellow' ? 'y' : 'm') + '"></i><span><b lang="en">' + esc(w.phrase || w.surface) + '</b> — ' + esc(w.pl) + (w.note ? ' <span class="small-note">· ' + qaFmt(w.note) + '</span>' : '') + '</span>' +
            (w.added ? '<span class="tr-ok" title="dodane do nauki">✓</span>' : '<button class="btn tz-go pk raised" data-trwa="' + k + '" title="Do nauki" aria-label="Do nauki: ' + esc(w.phrase || w.surface) + '">' + ADDI + '</button>') + '</div>').join('') + '</div>' : '') +
          (TR.qa.length ? '<div class="tr-qa">' + TR.qa.map(q => '<div class="tr-q">' + esc(q.q) + '</div><div class="tr-a">' + (q.a ? qaFmt(q.a) : '<span class="spinner"></span>') + '</div>').join('') + '</div>' : '') +
          (TR.ask ? '<div class="tr-ta"><input id="trAsk" class="tr-in" placeholder="Zapytaj o to zdanie… (Enter)" autocomplete="off"></div>' : '') +
          '</section>' +
          '<div class="tr-under"><button class="btn primary" id="trNext">Dalej ' + K('Enter') + '</button></div>';
        if (TR.banner) {
          const rest = tr.list.slice(tr.pos + 1), hs = new Set((tr.intro && tr.intro.hard) || []), hrest = rest.filter(i => hs.has(i));
          html += '<div class="tr-banner"><span><b>Do końca ' + (trParts(T) > 1 ? 'tej części' : 'tekstu') + ' nie ma już słów spoza Twojego słownika.</b> ' + (hrest.length ? 'Zostały ' + hrest.length + ' trudniejsze zdania (gramatyka). ' : '') + 'Resztę możesz przeczytać swobodnie z lektorem.</span><span class="row" style="gap:14px;flex:none">' +
            (hrest.length ? '<button class="btn" id="trOnlyHard">Tylko ' + hrest.length + ' trudne</button>' : '<button class="btn" id="trKeep">Tłumacz dalej</button>') + '<button class="btn" id="trRestRead">Czytaj resztę</button></span></div>';
        }
      }
    } else if (TR.view === 'done') {
      const [pa, pb] = trPartRange(T, tr.part || 0), ds = []; for (let i = pa; i < pb; i++) if (tr.done[i]) ds.push(tr.done[i]);
      const c = v => ds.filter(d => d.v === v).length, learn = [];
      ds.forEach(d => (d.learn || []).forEach(l => { if (l.kind === 'grammar' && learn.length < 5 && learn.indexOf(l.text) < 0) learn.push(l.text); }));
      const parts = trParts(T), more = (tr.part || 0) < parts - 1;
      html = head(esc(T.title) + (parts > 1 ? ' · część ' + ((tr.part || 0) + 1) + ' z ' + parts : '')) +
        '<section class="tr-f"><h2>' + (more ? 'Część zrobiona' : 'Tekst zrobiony') + '</h2>' +
        '<div class="tr-kv"><div><b>' + ds.length + '</b><span>zdań przetłumaczonych</span></div><div><b class="ok2">' + (c('ok') + ds.filter(d => d.v === 'self' && d.self).length) + '</b><span>dobrze</span></div><div><b>' + (c('almost')) + '</b><span>prawie</span></div><div><b>' + (tr.partWords || 0) + '</b><span>nowych słów do nauki</span></div></div>' +
        (learn.length ? '<div class="tr-learn"><b class="tr-h3">Gramatyka, która się pojawiła</b>' + learn.map(t => '<div><span>⏱</span><span>' + qaFmt(t) + '</span></div>').join('') + '</div>' : '') +
        '<div class="small-note">Na koniec dwie krótkie rzeczy, które najbardziej utrwalają: przeczytaj całość płynnie z lektorem i powiedz albo napisz po angielsku, o czym był tekst.</div></section>' +
        '<div class="tr-under"><button class="btn" id="trReadAll">' + IC.speaker + ' Przeczytaj całość z lektorem ' + K('L') + '</button><button class="btn" id="trRetell">Streszczenie po angielsku ' + K('R') + '</button>' +
        (more ? '<button class="btn primary" id="trNextPart">Następna część ' + K('Enter') + '</button>' : '<button class="btn primary" id="trFinish">Zakończ ' + K('Enter') + '</button>') + '</div>';
    } else if (TR.view === 'retell') {
      const r = TR.ret;
      html = head(esc(T.title) + ' · streszczenie') +
        '<section class="tr-f"><h2>O czym był tekst? <span class="small-note">3–5 zdań po angielsku — powiedz albo napisz</span></h2>' +
        '<div class="tr-ta"><textarea id="trRet" rows="5" class="tr-in" placeholder="This text is about…">' + esc(TR.retAns || '') + '</textarea>' + (Recog.supported() ? '<button class="btn tr-mic' + (TR.mic === 'trRet' ? ' on' : '') + '" data-trmic="trRet" data-lang="en-US" title="Mów po angielsku" aria-label="Dyktuj po angielsku">' + IC.mic + '</button>' : '') + '</div>' +
        (TR.busy ? '<div class="checking"><span class="spinner"></span>AI czyta Twoje streszczenie…</div>' : TR.err ? '<div class="fb bad">' + IC.alert + '<span>' + esc(TR.err) + '</span></div>' : '') +
        (r ? '<div class="row between"><b class="tr-h3">Poprawione</b>' + aiTag(r.m) + '</div><div class="tr-better" lang="en">' + esc(r.corrected) + '</div><div class="tr-aic">' + qaFmt(r.comment) + '</div>' +
          (r.phrases && r.phrases.length ? '<div class="tr-learn"><b class="tr-h3">Zwroty z tekstu, których mogłeś użyć</b>' + r.phrases.map(p => '<div><span>🔗</span><span>' + qaFmt(p) + '</span></div>').join('') + '</div>' : '') : '') + '</section>' +
        '<div class="tr-under"><button class="btn" id="trRetBack">Wróć do podsumowania</button>' + (r ? '' : '<button class="btn primary" id="trRetCheck"' + (TR.busy ? ' disabled' : '') + '>Sprawdź ' + K('Enter') + '</button>') + (r ? '<button class="btn primary" id="trFinish">Zakończ ' + K('Enter') + '</button>' : '') + '</div>';
    } else if (TR.view === 'back') {
      const L2 = TR.backList || [], i = L2[TR.bi];
      if (i == null) {
        html = head(esc(T.title) + ' · tłumaczenie wsteczne') + '<section class="tr-f"><h2>Gotowe</h2><p style="margin:0">Przetłumaczyłeś z powrotem ' + L2.length + ' ' + (L2.length === 1 ? 'zdanie' : 'zdań') + ' — dobrze: <b>' + TR.bOk + '</b>.</p></section><div class="tr-under"><button class="btn primary" id="trFinish">Zakończ ' + K('Enter') + '</button></div>';
      } else {
        const d = tr.done[i], r = TR.bRes;
        html = head(esc(T.title) + ' · tłumaczenie wsteczne ' + (TR.bi + 1) + ' z ' + L2.length) +
          '<section class="tr-f tr-card"><div class="small-note" style="text-align:center">Wczoraj tłumaczyłeś to zdanie z angielskiego. Napisz je teraz z powrotem po angielsku:</div><div class="tr-sent tr-small">' + esc(d.better) + '</div>' +
          '<div class="tr-ta"><textarea id="trBack" rows="2" class="tr-in" placeholder="In English…"' + (r ? ' disabled' : '') + '>' + esc(TR.bAns) + '</textarea>' + (Recog.supported() && !r ? '<button class="btn tr-mic' + (TR.mic === 'trBack' ? ' on' : '') + '" data-trmic="trBack" data-lang="en-US" aria-label="Dyktuj po angielsku">' + IC.mic + '</button>' : '') + '</div>' +
          (TR.busy ? '<div class="checking"><span class="spinner"></span>AI porównuje z oryginałem…</div>' : TR.err ? '<div class="fb bad">' + IC.alert + '<span>' + esc(TR.err) + '</span></div>' : '') +
          (r ? '<div class="fb ' + (r.ok ? 'ok' : 'unsure') + '">' + (r.ok ? IC.check : IC.alert) + '<span><b>' + (r.ok ? 'Dobrze' : 'Inaczej niż w oryginale') + '</b></span></div><div class="tr-cmp"><span>Oryginał</span><div class="tr-better" lang="en">' + esc(T.sents[i].t) + '</div></div><div class="tr-aic">' + qaFmt(r.comment) + '</div>' : '') + '</section>' +
          '<div class="tr-under">' + (r ? '<button class="btn primary" id="trBNext">Dalej ' + K('Enter') + '</button>' : '<button class="btn" id="trBSkip">Pomiń</button><button class="btn primary" id="trBCheck"' + (TR.busy ? ' disabled' : '') + '>Sprawdź ' + K('Enter') + '</button>') + '</div>';
      }
    }
    app.innerHTML = '<div class="wrap tr-wrap">' + html + '</div>';
    bindTrx(T);
    nmod({ fn: 'trx' }, () => renderTrx()); // upd406: nowy design
  }
  async function trLoadIntro(T) {
    const tr = trData(T); if (tr.intro || TR.loading) return;
    TR.loading = true; TR.err = '';
    try {
      const words = []; let n = 0;
      const lines = T.sents.map((s, i) => i + '. ' + s.t).filter(l => { n += l.split(' ').length; return n < 5000; });
      const it = await AI.trIntro(T.title, lines.join('\n'), trCandidates(T), L[levels().vocab]);
      it.m = AI.lastModel(); tr.intro = it; Store.save();
    } catch (e) { TR.err = AI.humanError(e); }
    TR.loading = false;
    if (screen === 'trx' && TR && TR.view === 'intro') renderTrx();
  }
  function trAddWord(T, si, w) {
    const sent = T.sents[si].t, phrase = (w.phrase || w.surface || '').trim(), surface = (w.surface || phrase).trim(); if (!surface) return;
    const lowP = phrase.toLowerCase(), lowS = surface.toLowerCase();
    const base = WORDS.list.find(x => x.answers.some(a => a.toLowerCase() === lowP || a.toLowerCase() === lowS));
    let id;
    if (base) { id = base.id; playMiss(id); }
    else {
      const k = sent.toLowerCase().indexOf(lowS);
      id = 't-' + (slugify(surface) || Date.now().toString(36));
      if (WORDS.byId[id] && !(D().custom || {})[id]) id += '-' + Date.now().toString(36);
      if (!(D().custom || {})[id]) {
        D().custom = D().custom || {};
        const s = k >= 0 ? clozeFromText(sent, k, k + surface.length) : '_ — ' + sent;
        D().custom[id] = { answers: [k >= 0 ? sent.slice(k, k + surface.length) : surface], pl: w.pl + (lowP !== lowS ? ' (' + phrase + ')' : ''), s, lvl: levels().vocab, added: Date.now(), textId: T.id, textTitle: T.title };
        registerCustom();
      }
    }
    const toks = tokenize(sent), parts = lowS.split(/\s+/);
    const a = toks.findIndex((tk, j) => parts.every((p, q) => toks[j + q] && toks[j + q].w.toLowerCase() === p.replace(/[^a-z0-9'’-]/g, '')));
    if (a >= 0) { const sel = { s: si, a, b: a + parts.length - 1 }; T.marks = T.marks || {}; T.marks[selKey(sel)] = { s: si, a: sel.a, b: sel.b, phrase: surface, pl: w.pl, id, at: Date.now() }; }
    const tr = trData(T); tr.words = (tr.words || 0) + 1; tr.partWords = (tr.partWords || 0) + 1;
    setTimeout(fixTextSentences, 500);
  }
  async function trCheck(T, inHead) {
    if (TR.busy) return;
    const tr = trData(T), si = tr.list[tr.pos], sn = T.sents[si];
    const ans = inHead ? '' : ($('#trAns').value || '').trim(), think = ($('#trThink').value || '').trim();
    if (!inHead && !ans) { TR.err = 'Wpisz albo powiedz tłumaczenie — albo kliknij „Tłumaczę w głowie”.'; renderTrx(); return; }
    if (TR.mic) Recog.stop();
    TR.ans = ans; TR.think = think; TR.busy = true; TR.err = ''; renderTrx();
    const toks = tokenize(sn.t), red = [], yellow = [];
    Object.keys(TR.marks).forEach(k => { (TR.marks[k] === 'r' ? red : yellow).push(toks[+k].w); });
    try {
      const f = await AI.trJudge({ level: L[levels().vocab], summary: (tr.intro && tr.intro.summary) || T.title, prev: si > 0 ? T.sents[si - 1].t : '', next: T.sents[si + 1] ? T.sents[si + 1].t : '', sentence: sn.t, translation: ans, think, red, yellow });
      f.m = AI.lastModel(); if (inHead) f.verdict = 'self';
      (f.words || []).forEach(w => { if (w.kind === 'red') { trAddWord(T, si, w); w.added = true; } });
      bumpUse('texts'); tr.done[si] = { v: f.verdict, ans, think, better: f.better, learn: f.learn || [], at: Date.now(), back: false, fb: f };
      TR.fb = f; TR.lastAns = ans; TR.view = 'fb'; TR.qa = []; TR.ask = false;
      const set = trUnknownSet(T), rest = tr.list.slice(tr.pos + 1), [pa, pb] = trPartRange(T, tr.part || 0), after = []; for (let i = si + 1; i < pb; i++) after.push(i);
      TR.banner = tr.mode === 'all' && rest.length >= 3 && !tr.bannerSeen && after.every(i => trSentUnknown(T, i, set) === 0);
      Store.save(); Sound.play(f.verdict === 'ok' ? 'ok' : 'uns');
    } catch (e) { TR.err = AI.humanError(e); }
    TR.busy = false; if (screen === 'trx') renderTrx();
  }
  function trNext(T) {
    const tr = trData(T);
    tr.pos++; while (tr.pos < tr.list.length && tr.done[tr.list[tr.pos]] && TR.view === 'fb' && TR.jumped) tr.pos++; // po powrocie wstecz: dalej = następne nieprzetłumaczone (upd279)
    TR.jumped = false; TR.wsel = null; TR.wpop = null;
    TR.marks = {}; TR.ans = ''; TR.think = ''; TR.fb = null; TR.err = ''; TR.banner = false; TR.view = tr.pos >= tr.list.length ? 'done' : 'sent';
    Store.save(); renderTrx();
  }
  /* powrót do dowolnego zdania; zdanie przetłumaczone pokazuje zapisaną ocenę (upd279) */
  function trGoto(T, si, step) {
    const tr = trData(T); const p = tr.list.indexOf(si); if (p < 0) return;
    tr.pos = p; const d = tr.done[si];
    Object.assign(TR, { marks: {}, ans: '', think: '', err: '', banner: false, qa: [], ask: false, wsel: null, wpop: null, jumped: true });
    if (d) { if (!d.fb) d.fb = { verdict: d.v, headline: '', better: d.better, comment: '', learn: d.learn || [], words: [] }; TR.fb = d.fb; TR.lastAns = d.ans; TR.view = 'fb'; }
    else { TR.fb = null; TR.view = 'sent'; }
    Store.save(); renderTrx();
  }
  /* zaznaczanie słów w przetłumaczonym zdaniu → znaczenie od AI → Do nauki (upd279) */
  async function trWordPick(T, k, ext) {
    const tr = trData(T), si = tr.list[tr.pos];
    TR.wsel = ext && TR.wsel ? { a: Math.min(TR.wsel.a, k), b: Math.max(TR.wsel.b, k) } : { a: k, b: k };
    const toks = tokenize(T.sents[si].t), ph = T.sents[si].t.slice(toks[TR.wsel.a].a, toks[TR.wsel.b].b), key = 'trw:' + si + ':' + TR.wsel.a + '-' + TR.wsel.b;
    T.cache = T.cache || {};
    TR.wpop = { phrase: ph, key, r: T.cache[key] || null, busy: !T.cache[key] }; renderTrx();
    if (T.cache[key]) return;
    try { const r = await AI.explainPhrase(ph, T.sents[si].t, contextOf(T, si)); T.cache[key] = r; Store.save(); if (TR.wpop && TR.wpop.key === key) { TR.wpop.r = r; TR.wpop.busy = false; } }
    catch (e) { if (TR.wpop && TR.wpop.key === key) { TR.wpop.busy = false; TR.wpop.err = AI.humanError(e); } }
    if (screen === 'trx') renderTrx();
  }
  function trWordAdd(T) {
    const w = TR.wpop; if (!w || !w.r) return;
    const tr = trData(T), si = tr.list[tr.pos];
    trAddWord(T, si, { surface: w.phrase, phrase: w.r.base || w.phrase, pl: w.r.pl });
    progress(); Store.save(); toast('„' + w.phrase + '” — do nauki.'); TR.wsel = null; TR.wpop = null; renderTrx();
  }
  /* lista słów i zwrotów dodanych z tego tekstu (upd279) */
  function textWordList(T) {
    const out = [];
    Object.keys(T.marks || {}).forEach(mk => { const m = T.marks[mk]; out.push({ mk, kind: 'w', phrase: m.phrase, pl: m.pl, s: m.s, at: m.at || 0, id: m.id }); });
    const sentSet = new Set((T.sents || []).map(x => x.t)), S0 = stubs();
    Object.keys(S0).forEach(q => { const x = S0[q]; if (x.state === 'watch' || !x.mine) return; if ((x.src || []).some(z => sentSet.has(z.en))) { const s0 = T.sents.findIndex(sn => (x.src || []).some(z => z.en === sn.t)); out.push({ kind: 'l', key: q, phrase: x.right, pl: (x.rule || '').replace(/\*\*/g, ''), s: s0, at: x.since || 0, x }); } });
    return out.sort((a, b) => b.at - a.at);
  }
  function textWordsModal(T, onGo) {
    const list = textWordList(T);
    const row = (e, i) => { const when = e.at ? new Date(e.at).toLocaleDateString('pl-PL') : '';
      const dots = e.kind === 'w' ? wordDots(e.id, true) : '<span class="ub-dots">' + [0, 1, 2, 3].map(j => '<i' + (j < (e.x.state === 'done' ? STUB_DAYS : e.x.days.length) ? ' class="ok"' : '') + '></i>').join('') + '</span>';
      return '<div class="tw-row"><button class="tw-go" data-twgo="' + i + '"' + (onGo ? '' : ' disabled') + '><b lang="en">' + esc(e.phrase) + '</b><span class="tw-tag">zd. ' + (e.s + 1) + (e.kind === 'l' ? ' · Moje błędy' : '') + '</span><small>' + esc(String(e.pl || '').slice(0, 90)) + (when ? ' · ' + when : '') + '</small></button>' + dots +
        '<button class="btn small tw-x" data-twx="' + i + '" title="' + (e.kind === 'w' ? 'Usuń z nauki — słowo zostanie jako znane' : 'Usuń lekcję z Moich błędów') + '" aria-label="Usuń">✕</button></div>'; };
    const close = modal('<div class="tw-mod"><h2>Słowa z tego tekstu (' + list.length + ')</h2><p class="small-note" style="margin:0 0 8px">' + esc(T.title) + (onGo ? ' · kliknij, żeby przejść do zdania' : '') + '</p>' +
      (list.length ? '<div class="tw-list">' + list.map(row).join('') + '</div>' : '<p>Nic jeszcze nie dodałeś z tego tekstu.</p>') +
      '<div class="row center" style="margin-top:12px"><button class="btn" id="twClose" data-esc>Zamknij ' + K('Esc') + '</button></div></div>', (ov, cl) => {
        ov.querySelector('#twClose').onclick = cl;
        ov.querySelectorAll('[data-twgo]').forEach(b => b.onclick = () => { const e = list[+b.dataset.twgo]; cl(); if (onGo) onGo(e.s); });
        ov.querySelectorAll('[data-twx]').forEach(b => b.onclick = () => { const e = list[+b.dataset.twx];
          if (e.kind === 'w') { delete T.marks[e.mk]; if (e.id) { const fam = [e.id].concat(knownFamily(e.id).filter(x => x !== e.id)); fam.forEach(x => { D().cards[x] = Object.assign({ reps: 0, lapses: 0, added: Date.now() }, D().cards[x] || {}, { state: 'known', knownAt: Date.now() }); }); } }
          else { delete stubs()[e.key]; }
          progress(); Store.save(); cl(); textWordsModal(T, onGo); if (screen === 'trx') renderTrx(); });
      });
    return close;
  }
  /* „Warto zapamiętać” → lekcja w Moje błędy → Do nauki (upd278) */
  function trLearnAdd(T, li) {
    const l = TR.fb && TR.fb.learn && TR.fb.learn[li]; if (!l || l.added) return;
    const tr = trData(T), si = tr.list[tr.pos], sn = T.sents[si];
    let ph = String(l.phrase || '').trim(); if (!ph) { const m = /\*\*([^*]+)\*\*/.exec(l.text || ''); ph = m ? m[1].trim() : ''; }
    if (!ph) ph = (l.text || '').replace(/\*/g, '').split(/[—:;.]/)[0].slice(0, 40).trim();
    const S0 = stubs(), k = 'lrn:' + ph.toLowerCase();
    const x = S0[k] || (S0[k] = { wrong: '', right: ph, rule: '', n: 1, days: [], src: [] });
    x.rule = (l.text || '').replace(/\s+/g, ' ').trim(); x.mine = 1; x.fromLearn = 1; x.state = 'active'; x.days = []; x.since = x.since || Date.now(); delete x.doneAt;
    if (sn && !x.src.some(q => q.en === sn.t)) x.src.push({ pl: (TR.fb && TR.fb.better) || '', en: sn.t });
    l.added = true; Store.save(); stubPrepare(k); renderTrx();
    toast('Dodane do „Moje błędy → Do nauki”: ' + ph + '.');
  }
  function trMic(id, lang) {
    if (TR.mic) { Recog.stop(); return; }
    const el = document.getElementById(id); if (!el) return;
    const before = el.value ? el.value.trim() + ' ' : '';
    TR.mic = id; const keep = () => { const e2 = document.getElementById(id); if (e2) { if (id === 'trAns') TR.ans = e2.value; else if (id === 'trThink') TR.think = e2.value; else if (id === 'trRet') TR.retAns = e2.value; else if (id === 'trBack') TR.bAns = e2.value; } };
    keep(); renderTrx();
    Recog.listen({
      silenceMs: 3500, lang: lang || 'pl-PL',
      onInterim: t => { const e2 = document.getElementById(id); if (e2) e2.value = before + t; },
      onResult: alts => { TR.mic = null; const e2 = document.getElementById(id); if (e2) e2.value = before + (alts[0] || ''); keep(); renderTrx(); },
      onError: err => { TR.mic = null; if (err !== 'aborted') TR.err = recogMsg(err); renderTrx(); }
    });
  }
  function bindTrx(T) {
    const tr = trData(T), on = (sel, fn) => { const el = $(sel); if (el) el.onclick = fn; };
    const leave = () => { if (TR && TR.mic) Recog.stop(); TR = null; go('texts'); };
    on('#back', leave);
    if (TR.view === 'intro' && !tr.intro && !TR.err && AI.enabled()) trLoadIntro(T);
    on('#trRetry', () => { TR.err = ''; renderTrx(); });
    const startMode = m => { tr.mode = m; tr.pos = 0; trBuildList(T); tr.partWords = 0; TR.view = 'sent'; Store.save(); renderTrx(); };
    $$('[data-trmode]').forEach(b => b.onclick = () => startMode(b.dataset.trmode));
    $$('[data-trk]').forEach(b => b.onclick = () => { const k = b.dataset.trk, m = TR.marks[k]; TR.ans = ($('#trAns') || {}).value || TR.ans; TR.think = ($('#trThink') || {}).value || TR.think; if (!m) TR.marks[k] = 'r'; else if (m === 'r') TR.marks[k] = 'y'; else delete TR.marks[k]; b.className = 'tr-w' + (TR.marks[k] === 'r' ? ' r' : TR.marks[k] === 'y' ? ' y' : ''); });
    on('#trSay', () => Speech.speak(T.sents[tr.list[tr.pos]].t, D().settings.rate || 0.95));
    $$('[data-trmic]').forEach(b => b.onclick = () => trMic(b.dataset.trmic, b.dataset.lang));
    ['#trAns', '#trThink'].forEach(sel => { const el = $(sel); if (el) el.oninput = () => { if (sel === '#trAns') TR.ans = el.value; else TR.think = el.value; }; });
    on('#trCheck', () => trCheck(T, false));
    on('#trHead', () => trCheck(T, true));
    on('#trDupNext', () => { const si = tr.list[tr.pos], k = trNorm(T.sents[si].t), j = Object.keys(tr.done).map(Number).find(x => tr.done[x].v === 'ok' && trNorm(T.sents[x].t) === k); if (j != null) tr.done[si] = Object.assign({}, tr.done[j], { at: Date.now(), back: true }); trNext(T); });
    $$('[data-trlearn]').forEach(b => b.onclick = () => trLearnAdd(T, +b.dataset.trlearn));
    $$('[data-trgo]').forEach(b => b.onclick = () => trGoto(T, +b.dataset.trgo));
    $$('[data-trw]').forEach(b => b.onclick = e => trWordPick(T, +b.dataset.trw, e.shiftKey));
    on('#trWAdd', () => trWordAdd(T));
    on('#trWClose', () => { TR.wsel = null; TR.wpop = null; renderTrx(); });
    on('#trWords', () => textWordsModal(T, si => trGoto(T, si)));
    $$('[data-trself]').forEach(b => b.onclick = () => { const d = tr.done[tr.list[tr.pos]]; d.self = b.dataset.trself === '1'; Store.save(); renderTrx(); });
    $$('[data-trwa]').forEach(b => b.onclick = () => { const w = TR.fb.words[+b.dataset.trwa]; trAddWord(T, tr.list[tr.pos], w); w.added = true; progress(); Store.save(); renderTrx(); });
    $$('[data-trwk]').forEach(b => b.onclick = () => { TR.fb.words[+b.dataset.trwk].known = true; renderTrx(); });
    on('#trMore', () => { TR.ask = true; renderTrx(); const i = $('#trAsk'); if (i) i.focus(); });
    const ask = $('#trAsk');
    if (ask) ask.onkeydown = async e => {
      if (e.key !== 'Enter' || !ask.value.trim()) return; e.preventDefault();
      const q = { q: ask.value.trim(), a: '' }; TR.qa.push(q); TR.ask = false; renderTrx();
      const si = tr.list[tr.pos];
      try { q.a = await AI.askAboutText(q.q, '', T.sents[si].t, contextOf(T, si), TR.qa.slice(0, -1).filter(x => x.a)); } catch (er) { q.a = AI.humanError(er); }
      if (screen === 'trx' && TR && TR.view === 'fb') renderTrx();
    };
    on('#trNext', () => trNext(T));
    on('#trKeep', () => { tr.bannerSeen = true; TR.banner = false; renderTrx(); });
    on('#trOnlyHard', () => { const hs = new Set((tr.intro && tr.intro.hard) || []); tr.bannerSeen = true; tr.list = tr.list.slice(0, tr.pos + 1).concat(tr.list.slice(tr.pos + 1).filter(i => hs.has(i))); trNext(T); });
    on('#trRestRead', () => { tr.bannerSeen = true; tr.list = tr.list.slice(0, tr.pos + 1); trNext(T); });
    on('#trReadAll', () => { const id = T.id; TR = null; go('reader', id); setTimeout(() => { const b = document.getElementById('rPlay'); if (b) b.click(); }, 400); });
    on('#trRetell', () => { TR.view = 'retell'; TR.ret = null; TR.err = ''; renderTrx(); const t = $('#trRet'); if (t) t.focus(); });
    on('#trRetBack', () => { TR.view = 'done'; renderTrx(); });
    const ret = $('#trRet'); if (ret) ret.oninput = () => { TR.retAns = ret.value; };
    on('#trRetCheck', async () => {
      const v = ($('#trRet').value || '').trim(); if (!v) { TR.err = 'Napisz albo powiedz kilka zdań po angielsku.'; renderTrx(); return; }
      if (TR.mic) Recog.stop();
      TR.retAns = v; TR.busy = true; TR.err = ''; renderTrx();
      const [pa, pb] = trPartRange(T, tr.part || 0);
      try { const r = await AI.trRetell({ level: L[levels().vocab], text: T.sents.slice(pa, pb).map(s => s.t).join(' '), retell: v }); r.m = AI.lastModel(); TR.ret = r; tr.retell = (tr.retell || 0) + 1; Store.save(); }
      catch (e) { TR.err = AI.humanError(e); }
      TR.busy = false; if (screen === 'trx') renderTrx();
    });
    on('#trNextPart', () => { tr.part = (tr.part || 0) + 1; tr.pos = 0; tr.list = null; tr.bannerSeen = false; TR.view = 'intro'; Store.save(); renderTrx(); });
    on('#trFinish', leave);
    const bk = $('#trBack'); if (bk) bk.oninput = () => { TR.bAns = bk.value; };
    on('#trBSkip', () => { TR.bi++; TR.bAns = ''; TR.bRes = null; TR.err = ''; renderTrx(); });
    on('#trBCheck', async () => {
      const v = ($('#trBack').value || '').trim(); if (!v) { TR.err = 'Napisz zdanie po angielsku.'; renderTrx(); return; }
      if (TR.mic) Recog.stop();
      const i = TR.backList[TR.bi], d = tr.done[i];
      TR.bAns = v; TR.busy = true; TR.err = ''; renderTrx();
      try {
        const same = trNorm(v) === trNorm(T.sents[i].t);
        const r = same ? { ok: true, comment: 'Dokładnie jak w oryginale.' } : await AI.trBack({ pl: d.better, original: T.sents[i].t, answer: v });
        TR.bRes = r; if (r.ok) TR.bOk++; d.back = true; d.backOk = !!r.ok; Store.save(); Sound.play(r.ok ? 'ok' : 'uns');
      } catch (e) { TR.err = AI.humanError(e); }
      TR.busy = false; if (screen === 'trx') renderTrx();
    });
    on('#trBNext', () => { TR.bi++; TR.bAns = ''; TR.bRes = null; renderTrx(); const t = $('#trBack'); if (t) t.focus(); });
    const fa = $('#trAns'); if (fa && TR.view === 'sent' && !TR.busy) fa.focus();
    const fb2 = $('#trBack'); if (fb2 && !fb2.disabled) fb2.focus();
    keyHandler = e => {
      if (e.key === 'Escape') { e.preventDefault(); if (TR.mic) { Recog.stop(); return; } leave(); return; }
      const inField = typingInField();
      if ((TR.view === 'sent' || TR.view === 'fb') && !TR.busy) { // nawigacja po zdaniach i słowa z tekstu (upd279)
        const trd = trData(T);
        if (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { const np = trd.pos + (e.key === 'ArrowLeft' ? -1 : 1); if (np >= 0 && np < trd.list.length) { e.preventDefault(); trGoto(T, trd.list[np]); } return; }
        if (!inField && plainKey(e, 'KeyW') && $('#trWords')) { e.preventDefault(); $('#trWords').click(); return; }
        if (TR.view === 'fb' && !inField && plainKey(e, 'KeyD') && TR.wpop && TR.wpop.r) { e.preventDefault(); trWordAdd(T); return; }
        if (TR.view === 'fb' && e.key === 'Escape' && TR.wpop) { e.preventDefault(); TR.wsel = null; TR.wpop = null; renderTrx(); return; }
      }
      if (TR.view === 'intro' && !inField) { if (e.key === '1' && $('[data-trmode="hard"]')) { e.preventDefault(); startMode('hard'); } if (e.key === '2' && $('[data-trmode="all"]')) { e.preventDefault(); startMode('all'); } return; }
      if (TR.view === 'sent') {
        if (TR.dup && e.key === 'Enter') { e.preventDefault(); $('#trDupNext').click(); return; }
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); trCheck(T, false); return; }
        if (altKey(e, 'KeyG')) { e.preventDefault(); trCheck(T, true); return; }
        if (!inField && plainKey(e, 'KeyS')) { e.preventDefault(); $('#trSay').click(); }
        return;
      }
      if (TR.view === 'fb') {
        if (document.activeElement && document.activeElement.id === 'trAsk') return;
        if (e.key === 'Enter') { e.preventDefault(); trNext(T); return; }
        if (altKey(e, 'KeyE')) { e.preventDefault(); qaOpen(); return; } // pytania o zdanie → asystent AI (zna bieżące zdanie)
        if (!inField && plainKey(e, 'KeyL') && TR.fb && TR.fb.learn) { const li = TR.fb.learn.findIndex(x => !x.added); if (li >= 0) { e.preventDefault(); trLearnAdd(T, li); return; } }
        if (!inField && (e.key === '1' || e.key === '2') && $('[data-trself="1"]')) { e.preventDefault(); $('[data-trself="' + (e.key === '1' ? '1' : '0') + '"]').click(); }
        return;
      }
      if (TR.view === 'done' && !inField) {
        if (e.key === 'Enter') { e.preventDefault(); ($('#trNextPart') || $('#trFinish')).click(); }
        if (plainKey(e, 'KeyL')) { e.preventDefault(); $('#trReadAll').click(); }
        if (plainKey(e, 'KeyR')) { e.preventDefault(); $('#trRetell').click(); }
        return;
      }
      if (TR.view === 'retell' && e.key === 'Enter' && !e.shiftKey) { if ($('#trRetCheck')) { e.preventDefault(); $('#trRetCheck').click(); } else if ($('#trFinish') && !inField) { e.preventDefault(); $('#trFinish').click(); } return; }
      if (TR.view === 'back' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ($('#trBCheck') || $('#trBNext') || $('#trFinish')).click(); }
    };
  }

  /* ---------- Lista tekstów i dodawanie ---------- */
  const TXO = { open: null, add: false, edit: null };
  function autoTitle(sents) {
    const t = (sents[0] && sents[0].t || '').replace(/\s+/g, ' ').trim();
    const w = t.split(' '); const out = [];
    for (let i = 0; i < w.length && i < 6; i++) { out.push(w[i]); if (/[.,;:!?…]$/.test(w[i])) break; }
    const cut = out.length < w.length;
    if (cut) while (out.length > 2 && /^(a|an|the|and|or|but|of|to|in|on|at|for|with|is|are|was|were|be|my|your|his|her|its|our|their|this|that)$/i.test(out[out.length - 1])) out.pop();
    let r = out.join(' ').replace(/[.,;:!?…"”]+$/, '');
    return r + (cut ? '…' : '');
  }
  const PEN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"></path></svg>';
  const BIN = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M8 6V4h8v2"></path><path d="M19 6l-1 14H6L5 6"></path><path d="M10 11v6M14 11v6"></path></svg>';
  function renderTexts() {
    S = null; stopReading();
    const texts = Object.values(D().texts || {}).sort((a, b) => b.added - a.added);
    const ai = AI.enabled();
    if (!texts.length) TXO.add = true;
    if (TXO.open && !D().texts[TXO.open]) TXO.open = null;
    const NEWUI = uiNewOn(); // upd402: w nowym wyglądzie zawsze jest otwarty tekst (pierwszy), Esc wraca na stronę główną
    if (NEWUI && !TXO.add && !TXO.open && texts.length) TXO.open = texts[0].id;
    const trInfo = T => {
      const st = textStats(T), tr = T.tr;
      const trDone = tr ? Object.keys(tr.done || {}).length : 0, trOk = tr ? Object.values(tr.done || {}).filter(d => d.v === 'ok' || d.self).length : 0;
      const pct = trDone ? Math.round(trDone / st.sents * 100) : st.marked ? Math.round(st.done / st.marked * 100) : 0;
      const grad = trDone ? '#5A84BC' : '#5D9A6E';
      return { st, tr, trDone, trOk, pct, grad };
    };
    const rowHtml = (T, i) => {
      const { st, pct, grad } = trInfo(T);
      return '<button class="trow raised" data-topen="' + T.id + '"><span class="t">' + esc(T.title) + '</span><span class="m">' + st.words + ' słów · ' + new Date(T.added).toLocaleDateString('pl-PL') + '</span>' +
        '<span class="mini inset"><span style="width:' + pct + '%;background:' + grad + '"></span></span>' + (i < 9 ? K(String(i + 1)) : '') + '<span class="chev">▼</span></button>';
    };
    const openHtml = (T, i) => {
      const { st, tr, trDone, trOk, pct, grad } = trInfo(T);
      const trIn = tr && tr.list && tr.pos < tr.list.length, back = trBackDue(T).length;
      const trLabel = trIn ? 'Tłumacz z AI — dalej od zdania ' + (tr.list[tr.pos] + 1) : 'Tłumacz z AI';
      const ttl = TXO.edit === T.id
        ? '<input id="tEdit" class="txt tedit" value="' + esc(T.title) + '" maxlength="80" autocomplete="off" aria-label="Tytuł tekstu"><button class="btn small" id="tEditOk">Zapisz ' + K('Enter') + '</button>'
        : '<button class="tt-name" data-topen="' + T.id + '" title="Zwiń">' + esc(T.title) + '</button><button class="pen raised-sm" data-tedit="' + T.id + '" title="Zmień tytuł" aria-label="Zmień tytuł">' + PEN + '</button><button class="chev" data-topen="' + T.id + '" title="Zwiń" aria-label="Zwiń">▲</button>';
      return '<div class="tblock" data-tid="' + T.id + '"><div class="topen"><div class="tt-row">' + ttl + '</div>' +
        '<div class="small-note">' + st.words + ' słów · ' + st.sents + ' zdań · dodano ' + new Date(T.added).toLocaleDateString('pl-PL') + (trDone ? ' · Tłumacz z AI: <b>' + trDone + ' z ' + st.sents + ' zdań</b> (dobrze ' + trOk + ')' : '') + ' · zaznaczone do nauki: <b>' + st.marked + '</b> · w nauce: <b>' + st.learn + '</b> · opanowane: <b>' + st.done + '</b></div>' +
        '<div class="bar thin inset"><div style="width:' + pct + '%;background:' + grad + '"></div></div></div>' +
        '<div class="tbtns">' + (ai ? '<button class="btn small primary" data-ttr="' + T.id + '">' + trLabel + ' ' + K('T') + '</button>' : '') +
        (back ? '<button class="btn small" data-tback="' + T.id + '" title="Wczoraj tłumaczone zdania — napisz je z powrotem po angielsku">Tłumaczenie wsteczne (' + back + ')</button>' : '') +
        '<button class="btn small" data-tread="' + T.id + '">Czytaj ' + K('C') + '</button>' +
        (textWordList(T).length ? '<button class="btn small" data-twl="' + T.id + '">Słowa z tekstu (' + textWordList(T).length + ')</button>' : '') +
        '<button class="btn small tdel" data-tdel="' + T.id + '" title="Usuń tekst" aria-label="Usuń tekst">' + BIN + '</button></div></div>';
    };
    app.innerHTML =
      '<div class="wrap narrow">' +
      '<header class="ex-head"><button class="btn" id="back">' + IC.back + ' Wróć ' + K('Esc') + '</button>' +
      '<div class="ex-title"><b>Moje teksty</b><span>czytaj, tłumacz z AI, ucz się z własnych materiałów</span></div>' +
      (TXO.add && texts.length ? '<button class="btn" id="tAddToggle">Anuluj</button>' : TXO.add ? '<div style="width:110px"></div>' : '<button class="btn primary" id="tAddToggle">+ Dodaj tekst ' + K('N') + '</button>') + '</header>' +
      (TXO.add ? '<div class="tblock"><section class="list-card tadd"><h2 style="font-size:20px">Nowy tekst</h2>' +
      '<p class="small-note desc" style="margin:0">Wklej artykuł, fragment książki albo transkrypcję z YouTube. <b>Transkrypcja z YouTube:</b> pod filmem kliknij „…więcej” → „Pokaż transkrypcję”, zaznacz cały tekst, skopiuj i wklej tutaj — znaczniki czasu usunę sam. Możesz też wczytać plik napisów <b>.srt</b>, <b>.vtt</b> albo <b>.txt</b>.</p>' +
      '<textarea id="tBody" class="txt area" rows="8" spellcheck="false" placeholder="Wklej tutaj tekst po angielsku… (tytuł nadam sam — poprawisz go ołówkiem)"></textarea>' +
      '<div id="tPunct" hidden><label class="check"><input type="checkbox" id="tPunctCb"' + (ai ? ' checked' : ' disabled') + '> Tekst nie ma kropek ani przecinków — popraw interpunkcję z AI' + (ai ? '' : ' (wymaga klucza API)') + '</label></div>' +
      '</section><div class="tbtns"><label class="btn small" for="tFile" style="cursor:pointer">Wczytaj plik…</label><input type="file" id="tFile" accept=".txt,.srt,.vtt,text/plain" hidden><span class="small-note" id="tInfo" style="align-self:center"></span>' +
      '<button class="btn small primary" id="tAdd" style="margin-left:auto">Dodaj tekst</button></div><div id="tMsg"></div></div>' : '') +
      (texts.length ? '<div class="tsec">Twoje teksty · ' + texts.length + '</div><section class="col tlist">' + texts.map((T, i) => TXO.open === T.id ? openHtml(T, i) : rowHtml(T, i)).join('') + '</section>' : '') +
      '</div>';
    if (TXO.edit && $('#tEdit')) {
      const inp = $('#tEdit'); inp.focus(); inp.select();
      const save = () => { const v = inp.value.trim(); const T = D().texts[TXO.edit]; if (T && v) { T.title = v; Store.save(); } TXO.edit = null; renderTexts(); };
      $('#tEditOk').onclick = save;
      inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); save(); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); TXO.edit = null; renderTexts(); } };
    }
    $$('[data-topen]').forEach(b => b.onclick = () => { const id = b.dataset.topen; TXO.open = TXO.open === id ? null : id; TXO.edit = null; renderTexts(); });
    $$('[data-tedit]').forEach(b => b.onclick = () => { TXO.edit = b.dataset.tedit; renderTexts(); });
    if ($('#tAddToggle')) $('#tAddToggle').onclick = () => { TXO.add = !TXO.add; renderTexts(); if (TXO.add && $('#tBody')) $('#tBody').focus(); };
    if (TXO.add) bindTextAdd(ai);
    $$('[data-twl]').forEach(b => b.onclick = () => { const T = D().texts[b.dataset.twl]; if (!T) return; const tr = T.tr; textWordsModal(T, tr && tr.list && tr.list.length ? si => { startTrx(T.id); if (tr.list.indexOf(si) >= 0) trGoto(T, si); } : null); });
    $$('[data-tread]').forEach(b => b.onclick = () => go('reader', b.dataset.tread));
    $$('[data-ttr]').forEach(b => b.onclick = () => startTrx(b.dataset.ttr));
    $$('[data-tback]').forEach(b => b.onclick = () => startTrx(b.dataset.tback, 'back'));
    $$('[data-tdel]').forEach(b => b.onclick = () => deleteText(b.dataset.tdel));
    $('#back').onclick = () => go('home');
    keyHandler = e => {
      if (typingInField()) { if (e.key === 'Escape') { e.preventDefault(); document.activeElement.blur(); } return; }
      if (e.key === 'Escape') { e.preventDefault(); if (TXO.add && texts.length) { TXO.add = false; renderTexts(); } else if (TXO.open) { TXO.open = null; renderTexts(); } else go('home'); return; }
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (/^[1-9]$/.test(e.key) && texts[+e.key - 1]) { e.preventDefault(); const id = texts[+e.key - 1].id; TXO.open = TXO.open === id ? null : id; TXO.edit = null; renderTexts(); return; }
      if (plainKey(e, 'KeyN') && texts.length && !TXO.add) { e.preventDefault(); $('#tAddToggle').click(); return; }
      const O = TXO.open && D().texts[TXO.open]; if (!O) return;
      if (plainKey(e, 'KeyT') && ai) { e.preventDefault(); startTrx(O.id); }
      else if (plainKey(e, 'KeyC')) { e.preventDefault(); go('reader', O.id); }
    };
    if (NEWUI) {
      const kh = keyHandler;
      keyHandler = e => {
        if (!typingInField() && e.key === 'Escape' && !(TXO.add && texts.length)) { e.preventDefault(); go('home'); return; }
        if (!typingInField() && !e.altKey && !e.ctrlKey && !e.metaKey && /^[1-9]$/.test(e.key)) { const x = texts[(TXO.page || 0) * 9 + (+e.key - 1)]; if (x) { e.preventDefault(); TXO.add = false; TXO.open = x.id; TXO.edit = null; renderTexts(); } return; }
        kh(e);
      };
      /* niedokończony wklejony tekst zostaje do powrotu w tryb dodawania */
      const tb = $('#tBody'); if (tb) { if (TXO.draft && !tb.value) tb.value = TXO.draft; tb.addEventListener('input', () => { TXO.draft = tb.value; }); }
      const ta = $('#tAdd'); if (ta) ta.addEventListener('click', () => { setTimeout(() => { if (!TXO.add) TXO.draft = ''; }, 0); });
      const list = texts.map(T => { const { st, pct } = trInfo(T); return { id: T.id, title: T.title, meta: st.words + ' słów · ' + new Date(T.added).toLocaleDateString('pl-PL'), pct, open: !TXO.add && TXO.open === T.id }; });
      let open = null; const OT = !TXO.add && TXO.open && D().texts[TXO.open];
      if (OT) { const { st, tr, trDone, trOk, pct } = trInfo(OT), trIn = tr && tr.list && tr.pos < tr.list.length, back = trBackDue(OT).length, wl = textWordList(OT).length;
        open = { title: OT.title, pct, trSub: trIn ? 'dalej od zdania ' + (tr.list[tr.pos] + 1) : '', backSub: back ? back + ' ' + (back === 1 ? 'zdanie' : back < 5 ? 'zdania' : 'zdań') + ' z wczoraj' : '', wordsSub: wl ? String(wl) : '',
          nums: [[st.sents, 'zdań'], [trDone + ' z ' + st.sents, 'zdań w Tłumaczu z AI'], [trOk, 'dobrze'], [st.marked, 'zaznaczone do nauki'], [st.learn, 'w nauce'], [st.done, 'opanowane']] }; }
      nmod({ fn: 'texts', add: !!TXO.add, has: texts.length > 0, list, open, page: TXO.page || 0, setPage: p => { TXO.page = p; }, openText: id => { TXO.add = false; TXO.open = id; TXO.edit = null; renderTexts(); } }, () => renderTexts());
    }
  }
  function bindTextAdd(ai) {
    let fileTitle = '';
    const body = $('#tBody');
    const updInfo = () => {
      const paras = cleanTranscript(body.value);
      const words = paras.join(' ').split(/\s+/).filter(Boolean).length;
      $('#tInfo').textContent = words ? words + ' słów' : '';
      const ls = cleanLines(body.value).filter(Boolean), lw = ls.join(' ').split(/\s+/).filter(Boolean).length;
      const versyBez = ls.length >= 4 && lw / ls.length <= 14 && ls.filter(l => /[.!?…,;]["'”’)]*$/.test(l)).length < ls.length * 0.3;
      $('#tPunct').hidden = !(needsPunctuation(paras) || versyBez);
    };
    body.oninput = updInfo;
    $('#tFile').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { body.value = rd.result; fileTitle = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '); updInfo(); };
      rd.readAsText(f);
    };
    $('#tAdd').onclick = async () => {
      const btn = $('#tAdd'), msg = $('#tMsg');
      let paras = cleanTranscript(body.value);
      if (!paras.length) { msg.innerHTML = '<span class="status bad">Najpierw wklej tekst albo wczytaj plik.</span>'; body.focus(); return; }
      btn.disabled = true;
      const lns = cleanLines(body.value), txtL = lns.filter(Boolean);
      const versy = txtL.length >= 4 && txtL.join(' ').split(/\s+/).length / txtL.length <= 14;
      if (!$('#tPunct').hidden && $('#tPunctCb').checked && AI.enabled() && versy) {
        // tekst w wersach (piosenka, napisy): AI podaje tylko zakończenie każdej linii — tekstu nie przepisuje
        const idx = []; lns.forEach((l, i) => { if (l) idx.push(i); });
        const parts = []; for (let i = 0; i < idx.length; i += 120) parts.push(idx.slice(i, i + 120));
        let failed = '';
        for (let pi = 0; pi < parts.length; pi++) {
          msg.innerHTML = '<div class="checking"><span class="spinner"></span>AI poprawia interpunkcję' + (parts.length > 1 ? ': część ' + (pi + 1) + ' z ' + parts.length : '') + '…</div>';
          try {
            const r = await AI.punctLines(parts[pi].map(i => lns[i]));
            r.forEach(o => {
              const li = parts[pi][(o.n | 0) - 1]; if (li == null) return;
              let l = lns[li];
              if (o.lower && /^[A-Z][a-z]/.test(l) && !/^I(\b|')/.test(l)) l = l[0].toLowerCase() + l.slice(1);
              if (o.end && !/[.,;:!?…]["'”’)]*$/.test(l)) l += o.end;
              lns[li] = l;
            });
            // wielka litera na początku zdania
            for (let k = 0; k < parts[pi].length; k++) { const li = parts[pi][k], prev = k ? lns[parts[pi][k - 1]] : '.'; if (/[.!?…]["'”’)]*$/.test(prev) && /^[a-z]/.test(lns[li])) lns[li] = lns[li][0].toUpperCase() + lns[li].slice(1); }
          } catch (e) { failed = AI.humanError(e); }
        }
        if (failed) msg.innerHTML = '<span class="status bad">' + esc(failed) + ' — część tekstu bez poprawionej interpunkcji.</span>';
        paras = cleanTranscript(lns.join('\n'));
      } else if (!$('#tPunct').hidden && $('#tPunctCb').checked && AI.enabled()) {
        const chunks = []; let curC = '';
        paras.forEach(p => { if ((curC + ' ' + p).length > 2500 && curC) { chunks.push(curC); curC = p; } else curC = curC ? curC + '\n\n' + p : p; });
        if (curC) chunks.push(curC);
        const fixed = [];
        for (let i = 0; i < chunks.length; i++) {
          msg.innerHTML = '<div class="checking"><span class="spinner"></span>AI poprawia interpunkcję: część ' + (i + 1) + ' z ' + chunks.length + '…</div>';
          try {
            const out = await AI.punctuate(chunks[i]);
            const a = chunks[i].split(/\s+/).length, b = out.split(/\s+/).length;
            if (Math.abs(a - b) / a < 0.12) fixed.push(out); else { fixed.push(chunks[i]); msg.innerHTML = '<span class="status bad">AI nie poprawiło interpunkcji w części ' + (i + 1) + ' — zostawiam ją bez zmian.</span>'; }
          } catch (e) { fixed.push(chunks[i]); msg.innerHTML = '<span class="status bad">' + esc(AI.humanError(e)) + ' — zostawiam tekst bez zmian.</span>'; }
        }
        paras = cleanTranscript(fixed.join('\n\n'));
      }
      const sents = splitSentences(paras);
      const id = 'x' + Date.now().toString(36);
      const title = fileTitle || autoTitle(sents);
      D().texts = D().texts || {};
      D().texts[id] = { id, title, added: Date.now(), sents, marks: {}, cache: {}, qa: [], pos: 0 }; bumpUse('texts');
      progress();
      if (!Store.save()) { delete D().texts[id]; btn.disabled = false; msg.innerHTML = '<span class="status bad">Brakuje miejsca w pamięci przeglądarki — usuń jakiś stary tekst i spróbuj ponownie.</span>'; return; }
      TXO.add = false; TXO.open = id; TXO.edit = null;
      renderTexts();
      const blk = document.querySelector('.tblock[data-tid="' + id + '"]'); if (blk) { blk.classList.add('tnew'); blk.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      toast('Dodano „' + title + '”. Tytuł zmienisz ołówkiem.', 4000);
    };
  }
  function deleteText(id) {
    const T = D().texts[id]; if (!T) return;
    const backup = JSON.parse(JSON.stringify(T));
    const cardsBak = {}, custBak = {};
    Object.keys(D().cards).forEach(k => { if (['tord:', 'tdic:', 'ttr:'].some(pre => k.indexOf(pre + id + ':') === 0)) { cardsBak[k] = D().cards[k]; delete D().cards[k]; } });
    Object.keys(D().custom || {}).forEach(k => { const c = D().custom[k]; if (c.textId === id && !D().cards[k]) { custBak[k] = c; delete D().custom[k]; } });
    delete D().texts[id]; delete TOKS[id];
    registerCustom(); progress(); Store.save(); renderTexts();
    toast('Usunięto tekst „' + backup.title + '”. Słowa, których już się uczysz, zostają.', {
      label: 'Cofnij', fn: () => { D().texts[id] = backup; Object.assign(D().cards, cardsBak); Object.assign(D().custom, custBak); registerCustom(); Store.save(); if (screen === 'texts') renderTexts(); }
    });
  }

  /* ---------- Czytnik ---------- */
  let RD = null;
  function stopReading() { if (RD && RD.playing) { RD.playing = false; if (window.speechSynthesis) speechSynthesis.cancel(); const el = app.querySelector('.sent.reading'); if (el) el.classList.remove('reading'); const b = document.getElementById('rPlay'); if (b) b.innerHTML = IC.speaker + ' Czytaj na głos ' + K('Spacja'); } }
  function sentHtml(T, i) {
    const s = T.sents[i].t, tk = textToks(T)[i];
    let h = '', pos = 0;
    tk.forEach((t, k) => {
      h += esc(s.slice(pos, t.a));
      const m = markAt(T, i, k);
      h += '<span class="w' + (m ? ' m-' + markStatus(m.id) : '') + '" data-s="' + i + '" data-k="' + k + '">' + esc(t.w) + '</span>';
      pos = t.b;
    });
    return h + esc(s.slice(pos));
  }
  function textHtml(T) {
    let h = '', curP = -1;
    T.sents.forEach((sn, i) => {
      if (sn.p !== curP) { if (curP >= 0) h += '</p>'; h += '<p>'; curP = sn.p; }
      h += '<span class="sent" data-sent="' + i + '">' + sentHtml(T, i) + '</span> ';
    });
    return h + '</p>';
  }
  function refreshSentence(T, i) { const el = app.querySelector('.sent[data-sent="' + i + '"]'); if (el) el.innerHTML = sentHtml(T, i); paintSel(); }
  function paintSel() {
    app.querySelectorAll('.w.sel, .w.cur').forEach(el => el.classList.remove('sel', 'cur'));
    const r = RD.pending || RD.sel;
    if (r) for (let k = r.a; k <= r.b; k++) { const el = app.querySelector('.w[data-s="' + r.s + '"][data-k="' + k + '"]'); if (el) el.classList.add('sel'); }
    if (RD.cur) { const el = app.querySelector('.w[data-s="' + RD.cur.s + '"][data-k="' + RD.cur.k + '"]'); if (el) el.classList.add('cur'); }
  }
  function renderReader(id) {
    const T = (D().texts || {})[id];
    if (!T) return go('texts');
    S = null;
    if (!RD || RD.id !== id) { bumpUse('texts'); Store.save(); }
    if (!RD || RD.id !== id) RD = { id, cur: { s: Math.min(T.pos || 0, T.sents.length - 1), k: 0 }, sel: null, pending: null, anchor: null, playing: false, busy: {}, err: {} };
    const st = textStats(T);
    app.innerHTML =
      '<div class="wrap reader-wrap">' +
      '<header class="ex-head"><button class="btn" id="back">' + IC.back + ' Teksty ' + K('Esc') + '</button>' +
      '<div class="ex-title" style="min-width:0"><b>' + esc(T.title) + '</b><span id="rSub">' + readerSub(T) + '</span></div>' +
      '<div class="row" style="gap:12px"><button class="btn" id="rPlay">' + IC.speaker + ' Czytaj na głos ' + K('Spacja') + '</button></div></header>' +
      '<div class="legend reader-legend"><span><i class="ul m-new"></i>do nauki</span><span><i class="ul m-learn"></i>w nauce</span><span><i class="ul m-done"></i>opanowane</span>' +
      '<span class="small-note hint-line">Kliknij słowo albo przeciągnij myszą po zwrocie · skróty klawiszowe w panelu obok</span></div>' +
      '<div class="reader"><article class="rtext raised" id="rtext" lang="en">' + textHtml(T) + '</article>' +
      '<aside class="rpanel raised" id="rpanel" aria-live="polite"></aside></div></div>';
    paintSel(); renderPanel();
    const cs = app.querySelector('.sent[data-sent="' + RD.cur.s + '"]');
    if (cs && RD.cur.s > 0) cs.scrollIntoView({ block: 'center' });
    $('#back').onclick = () => go('texts');
    $('#rPlay').onclick = togglePlay;
    const rt = $('#rtext');
    rt.addEventListener('click', e => {
      const w = e.target.closest('.w'); if (!w) return;
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed) return;
      const s = +w.dataset.s, k = +w.dataset.k;
      if (e.shiftKey && RD.sel && RD.sel.s === s) setSel({ s, a: Math.min(RD.sel.a, k), b: Math.max(RD.sel.b, k) });
      else setSel({ s, a: k, b: k });
    });
    rt.addEventListener('mouseup', () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) return;
      const spans = Array.from(rt.querySelectorAll('.w')).filter(el => sel.containsNode(el, true));
      sel.removeAllRanges();
      if (!spans.length) return;
      const s = +spans[0].dataset.s;
      const ks = spans.filter(el => +el.dataset.s === s).map(el => +el.dataset.k);
      if (spans.some(el => +el.dataset.s !== s)) toast('Zaznaczam tylko fragment z pierwszego zdania.');
      setSel({ s, a: Math.min.apply(null, ks), b: Math.max.apply(null, ks) });
    });
    keyHandler = readerKeys;
    nmod({ fn: 'reader', title: T.title, tip: readerSub(T) }, () => renderReader(id)); // upd405: nowy design
  }
  function readerSub(T) { const st = textStats(T); return st.words + ' słów · do nauki: ' + st.marked + ' · opanowane: ' + st.done; }
  function flatMove(dir) {
    const T = D().texts[RD.id], toks = textToks(T);
    let { s, k } = RD.cur;
    k += dir;
    while (s >= 0 && s < toks.length && (k < 0 || k >= toks[s].length)) {
      s += dir;
      if (s < 0 || s >= toks.length) return RD.cur;
      k = dir > 0 ? 0 : toks[s].length - 1;
    }
    return { s, k };
  }
  function readerKeys(e) {
    if (!RD) return;
    const T = D().texts[RD.id]; if (!T) return;
    if (typingInField()) { if (e.key === 'Escape') { e.preventDefault(); document.activeElement.blur(); } return; }
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const scrollToCur = () => { const el = app.querySelector('.w.cur'); if (el) el.scrollIntoView({ block: 'nearest' }); };
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      if (e.shiftKey) {
        if (!RD.anchor) RD.anchor = { s: RD.cur.s, k: RD.cur.k };
        const toks = textToks(T)[RD.anchor.s];
        const nk = Math.max(0, Math.min(toks.length - 1, RD.cur.k + dir));
        RD.cur = { s: RD.anchor.s, k: nk };
        RD.pending = { s: RD.anchor.s, a: Math.min(RD.anchor.k, nk), b: Math.max(RD.anchor.k, nk) };
      } else { RD.anchor = null; RD.pending = null; RD.cur = flatMove(dir); }
      paintSel(); scrollToCur(); return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const ns = Math.max(0, Math.min(T.sents.length - 1, RD.cur.s + (e.key === 'ArrowDown' ? 1 : -1)));
      RD.cur = { s: ns, k: 0 }; RD.anchor = null; RD.pending = null; T.pos = ns;
      paintSel(); scrollToCur(); return;
    }
    if (e.key === 'Enter') { e.preventDefault(); const r = RD.pending || { s: RD.cur.s, a: RD.cur.k, b: RD.cur.k }; RD.pending = null; RD.anchor = null; setSel(r); return; }
    if (e.key === 'Escape') { e.preventDefault(); if (RD.sel || RD.pending) { RD.sel = null; RD.pending = null; RD.anchor = null; paintSel(); renderPanel(); } else go('texts'); return; }
    if (e.code === 'Space') { e.preventDefault(); togglePlay(); return; }
    if (!RD.sel) return;
    if (e.code === 'KeyD') { e.preventDefault(); toggleMark(); return; }
    if (e.code === 'KeyT') { e.preventDefault(); translateSel(); return; }
    if (e.code === 'KeyS') { e.preventDefault(); Speech.speak(phraseOf(T, RD.sel)); return; }
    if (e.code === 'KeyQ' || e.key === '/') { e.preventDefault(); const q = $('#rQ'); if (q) q.focus(); }
  }
  function setSel(sel) {
    const T = D().texts[RD.id];
    RD.sel = sel; RD.pending = null; RD.anchor = null; RD.cur = { s: sel.s, k: sel.b };
    T.pos = sel.s;
    paintSel(); renderPanel();
    if (AI.enabled() && !T.cache[selKey(sel)]) explainSel();
  }
  async function explainSel() {
    const T = D().texts[RD.id], sel = RD.sel; if (!sel) return;
    const key = selKey(sel);
    if (RD.busy[key]) return;
    RD.busy[key] = true; RD.err[key] = ''; renderPanel();
    try { T.cache[key] = await AI.explainPhrase(phraseOf(T, sel), T.sents[sel.s].t, contextOf(T, sel.s)); Store.save(); }
    catch (e) { RD.err[key] = AI.humanError(e); }
    RD.busy[key] = false;
    if (screen === 'reader' && RD.sel && selKey(RD.sel) === key) renderPanel();
  }
  async function translateSel() {
    const T = D().texts[RD.id], sel = RD.sel; if (!sel) return;
    if (!AI.enabled()) { toast('Tłumaczenie wymaga klucza API w ustawieniach.'); return; }
    const key = 't:' + sel.s;
    if (T.cache[key] || RD.busy[key]) return;
    RD.busy[key] = true; renderPanel();
    try { T.cache[key] = { text: await AI.translateSentence(T.sents[sel.s].t, contextOf(T, sel.s)) }; Store.save(); }
    catch (e) { RD.err[key] = AI.humanError(e); }
    RD.busy[key] = false;
    if (screen === 'reader') renderPanel();
  }
  async function askSel(q) {
    const T = D().texts[RD.id], sel = RD.sel; if (!sel || !q.trim()) return;
    if (!AI.enabled()) { toast('Pytania do AI wymagają klucza API w ustawieniach.'); return; }
    const key = 'q:' + sel.s;
    RD.busy[key] = true; renderPanel();
    try {
      const hist = (T.qa || []).filter(x => x.s === sel.s);
      const a = await AI.askAboutText(q.trim(), phraseOf(T, sel), T.sents[sel.s].t, contextOf(T, sel.s), hist);
      T.qa = T.qa || []; T.qa.push({ s: sel.s, phrase: phraseOf(T, sel), q: q.trim(), a, at: Date.now() });
      if (T.qa.length > 150) T.qa.splice(0, T.qa.length - 150);
      Store.save();
    } catch (e) { RD.err[key] = AI.humanError(e); }
    RD.busy[key] = false;
    if (screen === 'reader') { renderPanel(); const pnl = document.getElementById('rpanel'), last = pnl && pnl.querySelector('.qa-item:last-child'); if (last) last.scrollIntoView({ block: 'start', behavior: 'smooth' }); const q2 = document.getElementById('rQ'); if (q2) q2.focus({ preventScroll: true }); }
  }
  function clozeFromText(sentence, a, b) {
    let s = sentence.slice(0, a) + '_' + sentence.slice(b);
    const w = s.split(' ');
    if (w.length > 24) {
      const i = w.findIndex(x => x.indexOf('_') >= 0);
      const from = Math.max(0, i - 10), to = Math.min(w.length, i + 11);
      s = (from > 0 ? '… ' : '') + w.slice(from, to).join(' ') + (to < w.length ? ' …' : '');
    }
    return s;
  }
  function toggleMark() {
    const T = D().texts[RD.id], sel = RD.sel; if (!sel) return;
    const existing = Object.keys(T.marks).find(k => { const m = T.marks[k]; return m.s === sel.s && m.a === sel.a && m.b === sel.b; });
    if (existing) {
      const m = T.marks[existing];
      delete T.marks[existing];
      const c = D().custom && D().custom[m.id];
      const stillUsed = Object.values(D().texts).some(t => Object.values(t.marks || {}).some(x => x.id === m.id));
      if (c && c.textId && !D().cards[m.id] && !stillUsed) { delete D().custom[m.id]; registerCustom(); }
      progress(); Store.save(); refreshSentence(T, sel.s); renderPanel(); { const rs = document.getElementById('rSub'); if (rs) rs.textContent = readerSub(T); }
      toast('Usunięto „' + m.phrase + '” z nauki.');
      return;
    }
    const inp = $('#rPl');
    const pl = (inp && inp.value.trim()) || ((T.cache[selKey(sel)] || {}).pl || '');
    if (!pl) { toast('Wpisz polskie znaczenie, żeby dodać do nauki.'); if (inp) inp.focus(); return; }
    const tk = textToks(T)[sel.s];
    let phrase = phraseOf(T, sel);
    if (sel.a === 0 && /^[A-Z][a-z]/.test(phrase) && !PROPER.has(tk[0].w)) phrase = phrase.charAt(0).toLowerCase() + phrase.slice(1);
    const low = phrase.toLowerCase();
    const base = WORDS.list.find(w => w.answers.some(x => x.toLowerCase() === low));
    let id;
    if (base) id = base.id;
    else {
      id = 't-' + (slugify(phrase) || Date.now().toString(36));
      if (WORDS.byId[id] && !(D().custom || {})[id]) id += '-' + Date.now().toString(36);
      if (!(D().custom || {})[id]) {
        D().custom = D().custom || {};
        D().custom[id] = { answers: [phrase], pl, s: clozeFromText(T.sents[sel.s].t, tk[sel.a].a, tk[sel.b].b), lvl: levels().vocab, added: Date.now(), textId: T.id, textTitle: T.title };
        registerCustom();
      }
    }
    T.marks[selKey(sel)] = { s: sel.s, a: sel.a, b: sel.b, phrase, pl, id, at: Date.now() };
    progress(); Store.save(); refreshSentence(T, sel.s); renderPanel(); { const rs = document.getElementById('rSub'); if (rs) rs.textContent = readerSub(T); }
    Sound.play('ok');
    toast('Dodano „' + phrase + '” do nauki' + (base ? ' (jest w bazie programu)' : '') + '.');
  }
  function renderPanel() {
    const el = document.getElementById('rpanel'); if (!el || !RD) return;
    const T = D().texts[RD.id], ai = AI.enabled();
    if (!RD.sel) {
      const st = textStats(T);
      const marks = Object.values(T.marks || {}).sort((a, b) => a.s - b.s || a.a - b.a);
      el.innerHTML = '<h2>Jak czytać</h2>' +
        '<p class="small-note" style="margin:0">Kliknij słowo, którego nie rozumiesz, albo przeciągnij myszą po całym zwrocie. ' + (ai ? 'AI od razu wyjaśni, co znaczy w tym zdaniu.' : 'Z kluczem API AI wyjaśni znaczenie w kontekście.') + '</p>' +
        '<div class="kbd-help small-note">' + K('←') + K('→') + ' słowo · ' + K('↑') + K('↓') + ' zdanie · ' + K('Shift') + '+' + K('→') + ' zwrot · ' + K('Enter') + ' wybierz · ' + K('D') + ' do nauki · ' + K('T') + ' tłumacz zdanie · ' + K('S') + ' odsłuchaj · ' + K('Q') + ' pytanie · ' + K('Spacja') + ' czytaj</div>' +
        '<div class="rstats"><div><b>' + st.marked + '</b><span>do nauki</span></div><div><b>' + st.learn + '</b><span>w nauce</span></div><div><b>' + st.done + '</b><span>opanowane</span></div></div>' +
        (marks.length ? '<h2 style="font-size:17px">Zaznaczone w tym tekście</h2><div class="chips">' + marks.map(m => '<button class="btn small chipbtn m-' + markStatus(m.id) + '" data-goto="' + m.s + ':' + m.a + ':' + m.b + '">' + esc(m.phrase) + '</button>').join('') + '</div>' : '');
      el.querySelectorAll('[data-goto]').forEach(b => b.onclick = () => { const [s, a, bb] = b.dataset.goto.split(':').map(Number); setSel({ s, a, b: bb }); const w = app.querySelector('.w[data-s="' + s + '"][data-k="' + a + '"]'); if (w) w.scrollIntoView({ block: 'center' }); });
      return;
    }
    const sel = RD.sel, key = selKey(sel), phrase = phraseOf(T, sel), tk = textToks(T)[sel.s], sent = T.sents[sel.s].t;
    const ex = T.cache[key], tr = T.cache['t:' + sel.s];
    const marked = Object.values(T.marks).find(m => m.s === sel.s && m.a === sel.a && m.b === sel.b);
    const sentMarked = esc(sent.slice(0, tk[sel.a].a)) + '<mark>' + esc(phrase) + '</mark>' + esc(sent.slice(tk[sel.b].b));
    const qa = (T.qa || []).filter(x => x.s === sel.s);
    el.innerHTML =
      '<div class="row between" style="align-items:flex-start"><div class="phrase" lang="en">' + esc(phrase) + '</div><button class="btn small" id="rClose" aria-label="Zamknij (Esc)">' + K('Esc') + '</button></div>' +
      '<div class="rsent sent-mark" lang="en">' + sentMarked + '</div>' +
      '<div class="row" style="gap:10px">' +
      '<button class="btn small" id="rSay">' + IC.speaker + ' Odsłuchaj ' + K('S') + '</button>' +
      '<button class="btn small" id="rSaySent">Całe zdanie</button>' +
      '<button class="btn small" id="rTr">Tłumacz zdanie ' + K('T') + '</button></div>' +
      (RD.busy['t:' + sel.s] ? '<div class="checking"><span class="spinner"></span>Tłumaczę zdanie…</div>' : tr ? '<div class="ai-box"><span class="ai-tag">AI</span>' + esc(tr.text) + '</div>' : RD.err['t:' + sel.s] ? '<div class="status bad">' + esc(RD.err['t:' + sel.s]) + '</div>' : '') +
      '<div class="ai-box">' +
      (!ai ? '<span class="small-note">Z kluczem API zobaczysz tu znaczenie w tym zdaniu, formę podstawową i przykład.</span>'
        : RD.busy[key] ? '<div class="checking"><span class="spinner"></span>AI sprawdza znaczenie w tym zdaniu…</div>'
        : ex ? '<div class="ex-pl"><span class="ai-tag">AI</span><b>' + esc(ex.pl) + '</b>' + (ex.base && ex.base.toLowerCase() !== phrase.toLowerCase() ? ' <span class="small-note">(forma podstawowa: ' + esc(ex.base) + ')</span>' : '') + '</div>' +
            '<div>' + qaFmt(ex.explanation) + '</div>' + (ex.example ? '<div class="small-note" lang="en">np. ' + esc(ex.example) + '</div>' : '')
        : RD.err[key] ? '<div class="status bad">' + esc(RD.err[key]) + '</div><button class="btn small" id="rRetry">Spróbuj ponownie</button>'
        : '<button class="btn small" id="rRetry">Wyjaśnij z AI</button>') +
      '</div>' +
      (marked
        ? '<div class="fb ok">' + IC.check + '<span><b>W nauce:</b> ' + esc(marked.pl) + '<small>' + ({ new: 'Pojawi się w najbliższej sesji.', learn: 'Powtarzasz to słowo.', done: 'Opanowane!' })[markStatus(marked.id)] + '</small></span></div>' +
          '<button class="btn small" id="rMark">Usuń z nauki ' + K('D') + '</button>'
        : '<div class="field" style="gap:8px"><label for="rPl" style="flex-basis:100%">Znaczenie po polsku</label><div class="ctl"><input id="rPl" class="txt" autocomplete="off" value="' + esc((ex && ex.pl) || '') + '" placeholder="' + (ai ? 'AI uzupełni po chwili' : 'wpisz znaczenie') + '"></div></div>' +
          '<button class="btn primary" id="rMark">Dodaj do nauki ' + K('D') + '</button>') +
      '<div class="qa">' + qa.map(x => '<div class="qa-item"><div class="q">' + esc(x.q) + '</div><div class="a">' + qaFmt(x.a) + '</div></div>').join('') +
      (RD.busy['q:' + sel.s] ? '<div class="checking"><span class="spinner"></span>AI odpowiada…</div>' : '') +
      (RD.err['q:' + sel.s] ? '<div class="status bad">' + esc(RD.err['q:' + sel.s]) + '</div>' : '') + '</div>' +
      '<div class="field" style="gap:8px"><label for="rQ" style="flex-basis:100%">Zapytaj AI o to zdanie ' + K('Q') + '</label><div class="ctl"><input id="rQ" class="txt" autocomplete="off" placeholder="' + (ai ? 'np. dlaczego tu jest „had been”?' : 'wymaga klucza API') + '"' + (ai ? '' : ' disabled') + '><button class="btn small" id="rAsk"' + (ai ? '' : ' disabled') + '>Zapytaj</button></div></div>';
    const on = (id2, fn) => { const b = el.querySelector(id2); if (b) b.onclick = fn; };
    on('#rClose', () => { RD.sel = null; paintSel(); renderPanel(); });
    on('#rSay', () => Speech.speak(phrase));
    on('#rSaySent', () => Speech.speak(sent));
    on('#rTr', translateSel);
    on('#rRetry', explainSel);
    on('#rMark', toggleMark);
    const q = el.querySelector('#rQ');
    on('#rAsk', () => { const v = q.value; q.value = ''; askSel(v); });
    if (q) q.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); const v = q.value; q.value = ''; askSel(v); } };
    const pl = el.querySelector('#rPl');
    if (pl) pl.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); toggleMark(); } };
  }
  function togglePlay() {
    if (!RD) return;
    if (RD.playing) { stopReading(); return; }
    const T = D().texts[RD.id];
    RD.playing = true;
    const b = document.getElementById('rPlay'); if (b) b.innerHTML = IC.speaker + ' Zatrzymaj ' + K('Spacja');
    const play = i => {
      if (!RD || !RD.playing || screen !== 'reader') return;
      if (i >= T.sents.length) { stopReading(); return; }
      app.querySelectorAll('.sent.reading').forEach(x => x.classList.remove('reading'));
      const el = app.querySelector('.sent[data-sent="' + i + '"]');
      if (el) { el.classList.add('reading'); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      T.pos = i; RD.cur = { s: i, k: 0 };
      Speech.speakOne(T.sents[i].t, null, () => play(i + 1));
    };
    play(RD.sel ? RD.sel.s : RD.cur.s);
  }

  /* ---------- Nauka z tekstu ---------- */
  function textSentenceIds(T) {
    const toks = textToks(T), out = [];
    const withMarks = new Set(Object.values(T.marks || {}).map(m => m.s));
    const order = T.sents.map((_, i) => i).sort((a, b) => (withMarks.has(b) - withMarks.has(a)) || a - b);
    order.forEach(i => {
      const n = toks[i].length;
      if (n >= 5 && n <= 16) out.push('tord:' + T.id + ':' + i);
      if (n >= 4 && n <= 22) out.push('tdic:' + T.id + ':' + i);
      if (n >= 4 && n <= 14 && AI.enabled()) out.push('ttr:' + T.id + ':' + i);
    });
    return out;
  }
  function startTextSession(T) {
    if (!T) return;
    stopReading();
    const c = D().cards, end = endOfToday();
    const markIds = textStats(T).ids;
    const sentIds = textSentenceIds(T);
    const due = markIds.concat(sentIds.filter(id => c[id])).filter(id => c[id] && c[id].state === 'review' && c[id].due < end);
    const freshM = markIds.filter(id => !c[id]).slice(0, 12).map(id => ({ id, isNew: true, newKind: 'vocab' }));
    const freshS = roundRobin(['tord:', 'ttr:', 'tdic:'].map(pre => sortByDiff(sentIds.filter(id => id.indexOf(pre) === 0 && !c[id]), false))).slice(0, 6).map(id => ({ id, isNew: true, newKind: 'extra' }));
    let queue = roundRobin([due.map(id => ({ id, isNew: false })), freshM, freshS]);
    if (queue.length) {
      newSession({ custom: 'Tekst: ' + T.title, queue, textId: T.id });
      go('exercise');
      return;
    }
    // wszystko na dziś powtórzone → swobodne granie na tym tekście (bez wpływu na plan powtórek)
    const pool = U.shuffle(markIds.concat(sentIds).filter(id => !(c[id] && c[id].state === 'known'))).slice(0, 15).map(id => ({ id, isNew: false }));
    if (!pool.length) { toast('Zaznacz w tekście kilka słów, żeby się z niego uczyć.'); return; }
    toast('Na dziś wszystko z tego tekstu powtórzone — możesz poćwiczyć bez wpływu na powtórki.');
    newSession({ play: 'text', playText: T.id, textId: T.id, custom: 'Tekst: ' + T.title, queue: pool });
    go('exercise');
  }

  /* ---------- Kontrola jakości zdań od AI (drugie sprawdzenie przed dodaniem) ---------- */
  function hasPhrase(sent, word) { return new RegExp('(^|[^A-Za-z])' + escapeRe(String(word).trim()) + '([^A-Za-z]|$)', 'i').test(sent || ''); }
  async function qcWordItems(items) {
    const st = { fixed: 0, dropped: 0 };
    const list = items.filter(x => x && x.word && x.sentence);
    if (!list.length) return { items: [], st };
    const res = await AI.checkSentences(list.map(x => ({ s: x.sentence, word: x.word, pl: x.pl })));
    const out = [];
    list.forEach((x, i) => {
      const r = res[i];
      if (r && r.ok) out.push(x);
      else if (r && r.fixed && hasPhrase(r.fixed, x.word)) { out.push(Object.assign({}, x, { sentence: r.fixed, qcFixed: r.problem })); st.fixed++; }
      else st.dropped++;
    });
    return { items: out, st };
  }
  function qcNote(st) { return st.fixed || st.dropped ? ' Kontrola AI: poprawiono ' + st.fixed + ', odrzucono ' + st.dropped + '.' : ''; }

  /* ---------- Automatyczne dobieranie słów przez AI ---------- */
  let topUpRunning = false;
  async function maybeTopUp(force) {
    if (!AI.enabled() || topUpRunning) return 0;
    const lv = levels().vocab;
    const unseen = WORDS.list.filter(w => w.lvl === lv && !D().cards[w.id]).length;
    if (!force && (unseen >= 30 || D().topUpDay === U.dayKey())) return 0;
    topUpRunning = true;
    D().topUpDay = U.dayKey(); Store.save();
    try {
      const avoid = WORDS.list.filter(w => Math.abs(w.lvl - lv) <= 1).map(w => w.answers[0]).slice(0, 700);
      const raw = await AI.newWords(L[lv], avoid, 30);
      const qc = await qcWordItems(raw);
      let n = 0;
      qc.items.forEach(it => { if (it && it.word && !addCustom(it.word, it.pl, it.sentence, { prefix: 'a-', lvl: lv, extra: { ai: true, qc: 1 } })) n++; });
      if (n) toast('Dobrano ' + n + ' nowych słów na poziomie ' + L[lv] + ' (AI).' + qcNote(qc.st));
      return n;
    } catch (e) { if (force) toast(AI.humanError(e)); return 0; }
    finally { topUpRunning = false; }
  }


  /* ================= ETAP 5 ================= */
  /* ---------- Przetłumacz: polskie wersje zdań (paczkami, zapamiętywane) ---------- */
  const PL_ERR = {}, plBusy = {};
  function plSource(id) { const it = itemFor(id); return it && it.w !== undefined || (it && it.ts) ? fullSentence(it) : null; }
  function ensurePL(ids) {
    const cache = D().plCache = D().plCache || {};
    const need = ids.filter(id => !cache[id] && !plBusy[id] && !PL_ERR[id] && plSource(id));
    const waits = ids.map(id => plBusy[id]).filter(Boolean);
    if (need.length && !AI.enabled()) need.forEach(id => { PL_ERR[id] = 'to ćwiczenie wymaga klucza API.'; });
    else if (need.length) {
      const batch = need.slice(0, 20);
      const pr = AI.translateBatch(batch.map(plSource)).then(out => {
        batch.forEach((id, i) => { if (out[i]) cache[id] = out[i]; else PL_ERR[id] = 'AI nie zwróciło tłumaczenia.'; });
        Store.save();
      }).catch(e => { batch.forEach(id => { PL_ERR[id] = AI.humanError(e); }); })
        .then(() => { batch.forEach(id => { delete plBusy[id]; }); });
      batch.forEach(id => { plBusy[id] = pr; });
      waits.push(pr);
    }
    return Promise.all(waits);
  }
  function prefetchPL(ids) {
    const cache = D().plCache || {};
    const tr = ids.filter(id => /^t?tr:/.test(id) && !cache[id] && !PL_ERR[id] && !plBusy[id]);
    if (tr.length && AI.enabled()) ensurePL(tr);
  }
  function toggleDictate() {
    if (!S || S.phase !== 'answer') return;
    if (S.listening) { Recog.stop(); return; }
    const sess = S, c = cur();
    const inp = $('#ans'); if (inp) S.answer = inp.value;
    if (window.speechSynthesis) speechSynthesis.cancel();
    S.recogErr = ''; S.listening = true;
    renderExercise();
    Recog.listen({
      silenceMs: 3000,
      onInterim: t => { if (S !== sess || cur() !== c) return; const el = $('#ans'); if (el) el.value = t; },
      onResult: alts => { if (S !== sess || cur() !== c) return; S.listening = false; S.answer = alts[0] || ''; S.spoken = true; renderExercise(); },
      onError: err => { if (S !== sess || cur() !== c) return; S.listening = false; if (err !== 'aborted') S.recogErr = recogMsg(err); renderExercise(); }
    });
  }

  /* ---------- Audycja: ok. minuty słuchania + 4 pytania ---------- */
  const LISTEN_TOPICS = [
    { name: 'Technika', prompt: 'technika i nowe technologie (gadżety, komputery, AI, wynalazki)' },
    { name: 'Nauka', prompt: 'nauka i ciekawe odkrycia (fizyka, biologia, chemia, medycyna)' },
    { name: 'Kosmos', prompt: 'kosmos, astronomia i loty kosmiczne' },
    { name: 'Codzienność', prompt: 'codzienne życie: zakupy, podróże, jedzenie, zdrowie, dom' },
    { name: 'Praca', prompt: 'praca, biuro, rozmowy w pracy, kariera' },
    { name: 'Losowy', prompt: null }
  ];
  let LS = null;
  const LISTEN_RATE = [0.8, 0.9, 1, 1.05, 1.1];
  function listenRate(X, slow) { return (D().settings.rate || 0.95) * (LISTEN_RATE[X.lvl] || 1) * (slow ? 0.75 : 1); }
  function stopListen() { if (LS) { LS.playing = false; LS.playId = (LS.playId || 0) + 1; } if (window.speechSynthesis) speechSynthesis.cancel(); }
  /* czas w Audycji liczy wspólny licznik (TIME_MOD) */
  function renderListen() {
    S = null; stopReading();
    if (!LS || LS.phase === 'pick') return renderListenPick();
    if (LS.phase === 'loading') return renderListenLoading();
    if (LS.phase === 'listen' || LS.phase === 'quiz') return renderListenMain();
    return renderListenDone();
  }
  function renderListenPick() {
    const ai = AI.enabled();
    if (!LS) LS = { phase: 'pick', lvl: levels().listening };
    const hist2 = (D().audio || []).slice(-8).reverse();
    const avg = hist2.length ? Math.round(hist2.reduce((a, x) => a + x.score / x.n, 0) / hist2.length * 100) : null;
    app.innerHTML =
      '<div class="wrap narrow">' + backHeader('Audycja', 'posłuchaj ok. minuty i odpowiedz na 4 pytania') +
      (!ai ? '<section class="note raised"><div class="ic inset">' + IC.lock + '</div><div class="tx"><b>Audycja wymaga klucza API</b><span>AI pisze dla Ciebie nowy tekst do słuchania i pytania. Dodaj klucz w ustawieniach.</span></div><button class="btn primary" id="toSet">Ustawienia</button></section>' : '') +
      '<section class="set-card raised"><div class="row between"><h2>Wybierz temat</h2>' +
      '<div class="lvl-pills" role="group" aria-label="Poziom">' + L.map((l, i) => '<button class="btn pill small' + (LS.lvl === i ? ' pressed' : '') + '" data-lv="' + i + '"' + (ai ? '' : ' disabled') + '>' + l + '</button>').join('') + '</div></div>' +
      '<p class="small-note" style="margin:0">Poziom ' + L[LS.lvl] + ' · tempo lektora ' + String(LISTEN_RATE[LS.lvl]).replace('.', ',') + '×' + (LS.lvl === levels().listening ? ' — Twój poziom słuchania.' : ' — wybrany ręcznie (Twój: ' + L[levels().listening] + ').') + ' Pytania ' + (LS.lvl <= 1 ? 'po polsku' : 'po angielsku') + '. Tekst zobaczysz dopiero na końcu.</p>' +
      '<div class="topics">' + LISTEN_TOPICS.map((t, i) => '<button class="btn topic raised" data-topic="' + i + '"' + (ai ? '' : ' disabled') + '><span class="num-key">' + (i + 1) + '</span><b>' + t.name + '</b></button>').join('') + '</div>' +
      '<div class="field"><label for="lTopic">Albo własny temat</label><div class="ctl"><input id="lTopic" class="txt" autocomplete="off" placeholder="np. jak działają baterie litowe"' + (ai ? '' : ' disabled') + '><button class="btn primary" id="lGo"' + (ai ? '' : ' disabled') + '>Słuchaj ' + K('Enter') + '</button></div></div>' +
      (LS.err ? '<div class="status bad">' + esc(LS.err) + '</div>' : '') + '</section>' +
      (hist2.length ? '<section class="set-card raised"><div class="row between"><h2>Ostatnie audycje</h2><span class="small-note">średnio <b>' + avg + '%</b> poprawnych</span></div><div class="col" style="gap:10px">' +
        hist2.map(x => '<div class="list-item inset"><div style="min-width:0"><span class="w" style="font-size:17px">' + esc(x.title) + '</span><div class="small-note">' + new Date(x.at).toLocaleDateString('pl-PL') + ' · ' + esc(x.topic) + ' · ' + L[x.lvl] + '</div></div>' +
          '<div class="row" style="gap:10px"><div class="qdots">' + Array.from({ length: x.n }, (_, k) => '<i class="' + (k < x.score ? 'ok' : '') + '"></i>').join('') + '</div><b>' + x.score + '/' + x.n + '</b></div></div>').join('') + '</div></section>' : '') +
      '</div>';
    $('#back').onclick = () => { LS = null; go('home'); };
    if ($('#toSet')) $('#toSet').onclick = () => go('settings');
    $$('[data-lv]').forEach(b => b.onclick = () => { LS.lvl = +b.dataset.lv; renderListenPick(); });
    $$('[data-topic]').forEach(b => b.onclick = () => startListen(LISTEN_TOPICS[+b.dataset.topic]));
    const custom = () => { const v = $('#lTopic').value.trim(); if (!v) { shake($('#lTopic')); $('#lTopic').focus(); return; } startListen({ name: v, prompt: v }); };
    $('#lGo').onclick = custom;
    $('#lTopic').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); custom(); } };
    keyHandler = e => {
      if (e.key === 'Escape') { e.preventDefault(); if (typingInField()) document.activeElement.blur(); else { LS = null; go('home'); } return; }
      if (!ai || typingInField() || e.altKey || e.ctrlKey || e.metaKey) return;
      if (/^[1-6]$/.test(e.key)) { e.preventDefault(); startListen(LISTEN_TOPICS[+e.key - 1]); }
      else if (e.key === 'Enter') { e.preventDefault(); $('#lTopic').focus(); }
    };
    nmod({ fn: 'listen', mode: 'pick' }, () => renderListenPick()); // upd409
  }
  async function startListen(topic) {
    if (!AI.enabled()) return;
    const lvl = LS ? LS.lvl : levels().listening;
    let t = topic;
    if (!t.prompt) { const pool = LISTEN_TOPICS.filter(x => x.prompt); t = pool[Math.floor(Math.random() * pool.length)]; }
    const myLS = LS = { phase: 'loading', lvl, topic: t.name };
    renderListenLoading();
    try {
      const avoid = (D().audio || []).slice(-12).map(x => x.title);
      /* ten sam temat w ostatnich 14 dniach — inny podtemat i inne fakty, żeby nie odpowiadać z pamięci (upd240) */
      const same = (D().audio || []).filter(x => x.topic === t.name && Date.now() - x.at < 14 * U.DAY).slice(-4);
      const tp = same.length ? t.prompt + '. WAŻNE: Artur słuchał już audycji na ten temat (' + same.map(x => '„' + x.title + '”' + (x.qs ? ' — pytania: ' + x.qs.join(' / ') : '')).join('; ') + '). Wybierz zupełnie inny podtemat, inne fakty, inne nazwy i liczby; pytania nie mogą dotyczyć tych samych informacji.' : t.prompt;
      const data = await AI.makeListening(L[lvl], tp, avoid, lvl <= 1);
      if (LS !== myLS) return;
      data.questions.forEach(q => {
        const opts = q.options.map((o, i) => ({ o, ok: i === q.answer }));
        const sh = U.shuffle(opts);
        q.options = sh.map(x => x.o); q.answer = sh.findIndex(x => x.ok);
      });
      Object.assign(LS, { phase: 'listen', data, sents: splitSentences(cleanTranscript(data.text)).map(x => x.t), plays: 0, slow: false, qi: 0, picks: [], playing: false, cur: -1, preview: false, playId: 0 });
    } catch (e) {
      if (LS !== myLS) return;
      LS = { phase: 'pick', lvl, err: AI.humanError(e) };
    }
    if (screen === 'listen') renderListen();
  }
  function renderListenLoading() {
    app.innerHTML = '<div class="wrap narrow">' + backHeader('Audycja', LS.topic + ' · ' + L[LS.lvl]) +
      '<main class="ex-card raised"><div class="tag inset">SŁUCHANIE · ' + L[LS.lvl] + '</div><div class="checking"><span class="spinner"></span>AI przygotowuje audycję: ' + esc(LS.topic) + '…</div><p class="small-note">To trwa zwykle kilka–kilkanaście sekund.</p></main></div>';
    $('#back').onclick = () => { LS = { phase: 'pick', lvl: LS.lvl }; renderListen(); };
    keyHandler = e => { if (e.key === 'Escape') { e.preventDefault(); $('#back').click(); } };
    HN = false; document.documentElement.dataset.ui = ''; // upd409: ekran ładowania w klasycznym wyglądzie (chwilowy)
  }
  function playListen(fromIdx) {
    if (!LS || !LS.sents) return;
    if (LS.playing) { stopListen(); renderListenMain(); return; }
    const id = ++LS.playId;
    LS.playing = true;
    const rate = listenRate(LS, LS.slow);
    const step = i => {
      if (!LS || LS.playId !== id || screen !== 'listen') return;
      if (i >= LS.sents.length) { LS.playing = false; LS.plays++; LS.cur = -1; renderListenMain(); return; }
      LS.cur = i; paintListenDots();
      Speech.speakOne(LS.sents[i], rate, () => setTimeout(() => step(i + 1), 120));
    };
    renderListenMain();
    step(fromIdx || 0);
  }
  function paintListenDots() {
    const el = document.getElementById('ldots'); if (!el || !LS) return;
    el.querySelectorAll('i').forEach((d, k) => { d.className = k < LS.cur ? 'done' : k === LS.cur ? 'now' : ''; });
  }
  function renderListenMain() {
    const X = LS, q = X.phase === 'quiz' ? X.data.questions[X.qi] : null, pick = q ? X.picks[X.qi] : null, answered = pick != null;
    const n = X.data.questions.length;
    const playBtn = '<button class="btn ' + (X.phase === 'listen' ? 'play-big primary' : 'pill') + '" id="lPlay" aria-label="' + (X.playing ? 'Zatrzymaj' : 'Odtwórz') + '">' + (X.phase === 'listen' ? (X.playing ? IC.pause : IC.speakerBig) : IC.speaker + (X.playing ? ' Zatrzymaj ' : ' Odsłuchaj jeszcze raz ') + K('Alt+S')) + '</button>';
    let body;
    if (X.phase === 'listen') {
      body = '<div class="prompt-lbl">Posłuchaj audycji. Tekst zobaczysz na końcu.</div>' + playBtn +
        '<div class="ldots" id="ldots" aria-hidden="true">' + X.sents.map(() => '<i></i>').join('') + '</div>' +
        '<div class="row center" style="gap:12px"><span class="small-note">' + K('Spacja') + (X.playing ? ' zatrzymaj' : ' odtwórz') + ' · odsłuchano: ' + X.plays + '×</span>' +
        '<button class="btn small' + (X.slow ? ' pressed' : '') + '" id="lSlow" aria-pressed="' + X.slow + '">Wolniej ' + K('W') + '</button>' +
        '<button class="btn small' + (X.preview ? ' pressed' : '') + '" id="lPrev" aria-pressed="' + X.preview + '">Pokaż pytania ' + K('P') + '</button></div>' +
        (X.preview ? '<ol class="qprev">' + X.data.questions.map(x => '<li>' + esc(x.q) + '</li>').join('') + '</ol>' : '') +
        '<div class="row center"><button class="btn primary" id="lQuiz"' + (X.plays || X.playing ? '' : ' disabled') + '>Przejdź do pytań ' + K('Enter') + '</button></div>';
    } else {
      body = '<div class="prompt-lbl">Pytanie ' + (X.qi + 1) + ' z ' + n + '</div>' +
        '<div class="qtext">' + esc(q.q) + '</div>' +
        '<div class="options lopts">' + q.options.map((o, i) => {
          const cls = !answered ? '' : i === q.answer ? ' ok' : i === pick ? ' bad' : ' dim';
          return '<button class="btn' + cls + '" data-opt="' + i + '"' + (answered ? ' tabindex="-1"' : '') + '><span class="k">' + (i + 1) + '</span>' + esc(o) + '</button>';
        }).join('') + '</div>' +
        (answered ? '<div class="fb ' + (pick === q.answer ? 'ok' : 'bad') + '" role="status">' + (pick === q.answer ? IC.check : IC.alert) + '<span><b>' + (pick === q.answer ? 'Dobrze!' : pick === -1 ? 'Poprawna odpowiedź jest zaznaczona.' : 'Jeszcze nie.') + '</b>' +
          (q.quote ? '<small lang="en">W nagraniu: „' + esc(q.quote) + '”</small>' : '') + '</span></div>' +
          '<div class="row center"><button class="btn primary" id="lNext">' + (X.qi + 1 < n ? 'Następne pytanie ' : 'Wynik ') + K('Enter') + '</button></div>'
          : '<div class="row center" style="gap:14px">' + playBtn + '<button class="btn" id="lIdk">Nie wiem ' + K('Alt+W') + '</button></div>');
    }
    app.innerHTML =
      '<div class="wrap narrow">' +
      '<header class="ex-head"><button class="btn" id="back">' + IC.back + ' Przerwij ' + K('Esc') + '</button>' +
      '<div class="ex-title"><b>Audycja</b><span>' + esc(X.topic) + ' · ' + L[X.lvl] + '</span></div>' +
      '<div class="qdots big">' + X.data.questions.map((x, k) => '<i class="' + (X.picks[k] == null ? (X.phase === 'quiz' && k === X.qi ? 'now' : '') : X.picks[k] === x.answer ? 'ok' : 'bad') + '"></i>').join('') + '</div></header>' +
      '<main class="ex-card raised"><div class="tag inset">SŁUCHANIE · ' + L[X.lvl] + '</div>' + body + '</main></div>';
    paintListenDots();
    const on = (sel, fn) => { const el = $(sel); if (el) el.onclick = fn; };
    on('#back', () => { stopListen(); LS = { phase: 'pick', lvl: X.lvl }; renderListen(); });
    on('#lPlay', () => playListen(0));
    on('#lSlow', () => { X.slow = !X.slow; if (X.playing) { stopListen(); } renderListenMain(); });
    on('#lPrev', () => { X.preview = !X.preview; renderListenMain(); });
    on('#lQuiz', () => { stopListen(); X.phase = 'quiz'; X.qi = 0; renderListenMain(); });
    on('#lIdk', () => answerListen(-1));
    on('#lNext', nextListenQ);
    $$('[data-opt]').forEach(b => b.onclick = () => answerListen(+b.dataset.opt));
    keyHandler = e => {
      if (e.repeat) return;
      if (e.key === 'Escape') { e.preventDefault(); $('#back').click(); return; }
      if (altKey(e, 'KeyS')) { e.preventDefault(); playListen(0); return; }
      if (altKey(e, 'KeyW') && X.phase === 'quiz' && !answered) { e.preventDefault(); answerListen(-1); return; }
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (X.phase === 'listen') {
        if (e.code === 'Space') { e.preventDefault(); playListen(0); return; }
        if (e.code === 'KeyW') { e.preventDefault(); $('#lSlow').click(); return; }
        if (e.code === 'KeyP') { e.preventDefault(); $('#lPrev').click(); return; }
        if (e.key === 'Enter' && !$('#lQuiz').disabled) { e.preventDefault(); $('#lQuiz').click(); }
        return;
      }
      if (!answered && /^[1-4]$/.test(e.key)) { e.preventDefault(); answerListen(+e.key - 1); return; }
      if (!answered && e.code === 'KeyS') { e.preventDefault(); playListen(0); return; }
      if (answered && e.key === 'Enter') { e.preventDefault(); nextListenQ(); }
    };
    nmod({ fn: 'listen', mode: 'main' }, () => renderListenMain()); // upd409
  }
  function answerListen(i) {
    const X = LS; if (!X || X.phase !== 'quiz' || X.picks[X.qi] != null) return;
    stopListen();
    X.picks[X.qi] = i;
    const ok = i === X.data.questions[X.qi].answer;
    Sound.play(ok ? 'ok' : i === -1 ? 'idk' : 'bad');
    renderListenMain();
  }
  function nextListenQ() {
    const X = LS; if (!X || X.picks[X.qi] == null) return;
    if (X.qi + 1 < X.data.questions.length) { X.qi++; renderListenMain(); return; }
    finishListen();
  }
  function finishListen() {
    const X = LS; stopListen();
    bumpUse('listen');
    const qs = X.data.questions, n = qs.length, score = qs.filter((q, k) => X.picks[k] === q.answer).length;
    const t = Store.today();
    const xp = score * 10 + (score === n ? 10 : 0);
    D().xp += xp; t.xp += xp; t.total += n; t.correct += score;
    t.sk = t.sk || {}; const ska = t.sk.listening || (t.sk.listening = [0, 0]); ska[0] += score; ska[1] += n;
    qs.forEach((q, k) => pushHist('listening', X.picks[k] === q.answer));
    D().audio = D().audio || [];
    D().audio.push({ at: Date.now(), title: X.data.title, topic: X.topic, lvl: X.lvl, score, n, plays: X.plays, qs: qs.map(q => String(q.q || '').slice(0, 90)) });
    if (D().audio.length > 200) D().audio.splice(0, D().audio.length - 200);
    D().typesPlayed = D().typesPlayed || {}; D().typesPlayed.listen = 1;
    // awans słuchania tak jak po sesji
    const lv = levels(), h = hist().listening || [];
    let promo = '';
    if (promoteReady('listening')) { lv.listening++; hist().listening = []; promo = 'Słuchanie: poziom ' + L[lv.listening] + '.'; recordLevels('promo'); }
    progress();
    const nb = checkBadges();
    Store.save(); syncAfterSession();
    Object.assign(X, { phase: 'done', score, xp, promo, newBadges: nb });
    Sound.play(score === n ? 'combo' : 'block');
    renderListenDone();
  }
  function renderListenDone() {
    const X = LS, qs = X.data.questions, n = qs.length;
    // tekst z zaznaczonymi miejscami odpowiedzi
    let html = esc(X.data.text);
    qs.forEach((q, k) => {
      if (!q.quote) return;
      const re = new RegExp(escapeRe(esc(q.quote.trim().replace(/[.,!?]+$/, ''))).replace(/\s+/g, '\\s+'), 'i');
      html = html.replace(re, m => '<mark title="Pytanie ' + (k + 1) + '">' + m + '<sup>' + (k + 1) + '</sup></mark>');
    });
    app.innerHTML =
      '<div class="wrap narrow">' +
      '<header style="text-align:center"><h1 style="font-size:38px">' + (X.score === n ? 'Wszystko dobrze!' : X.score >= n - 1 ? 'Bardzo dobrze' : 'Audycja zakończona') + '</h1>' +
      '<p class="muted" style="font-size:18px;margin:6px 0 0"><b>' + X.score + ' z ' + n + '</b> poprawnych · +' + X.xp + ' XP · odsłuchano ' + X.plays + '×<br><span class="small-note">Poziom ' + L[X.lvl] + ' · ' + X.data.text.split(/\s+/).length + ' słów' + (X.data.avgWords ? ' · zdania średnio po ' + Math.round(X.data.avgWords) + ' słów' : '') + '</span>' + (X.promo ? '<br><b class="pink">' + esc(X.promo) + '</b>' : '') + '</p></header>' +
      (X.newBadges && X.newBadges.length ? '<section class="note raised"><div class="ic inset">' + IC.trophy + '</div><div class="tx"><b>Nowa odznaka</b><span>' + X.newBadges.map(b => esc(b.name || b.title || '')).join(', ') + '</span></div></section>' : '') +
      '<section class="set-card raised"><h2>' + esc(X.data.title) + (X.data.titlePl ? ' <span class="small-note">— ' + esc(X.data.titlePl) + '</span>' : '') + '</h2>' +
      '<div class="ltext" lang="en">' + html + '</div>' +
      '<div class="row" style="gap:12px"><button class="btn small" id="lAgain">' + IC.speaker + ' Odsłuchaj z tekstem ' + K('S') + '</button>' +
      '<button class="btn small' + (X.textId ? ' done-state' : '') + '" id="lText">' + (X.textId ? 'Otwórz w Moich tekstach ' : 'Dodaj do Moich tekstów ') + K('T') + '</button></div></section>' +
      '<section class="set-card raised"><h2>Pytania</h2><div class="col" style="gap:12px">' + qs.map((q, k) => {
        const p = X.picks[k], ok = p === q.answer;
        return '<div class="list-item inset lq"><div style="min-width:0"><div><b>' + (k + 1) + '. ' + esc(q.q) + '</b></div>' +
          '<div class="small-note">' + (ok ? 'Twoja odpowiedź: ' + esc(q.options[p]) : (p >= 0 ? 'Ty: <s>' + esc(q.options[p]) + '</s> · ' : 'Nie wiem · ') + 'poprawnie: <b>' + esc(q.options[q.answer]) + '</b>') + '</div></div>' +
          '<span class="chip ' + (ok ? 'okchip' : 'inset') + '">' + (ok ? '✓' : '✗') + '</span></div>';
      }).join('') + '</div></section>' +
      '<div class="row center" style="gap:20px"><button class="btn big" id="lHome">Wróć ' + K('Esc') + '</button><button class="btn big primary" id="lNew">Nowa audycja ' + K('Enter') + '</button></div></div>';
    const addText = () => {
      if (X.textId && D().texts[X.textId]) return go('reader', X.textId);
      const id = 'x' + Date.now().toString(36);
      D().texts = D().texts || {};
      D().texts[id] = { id, title: 'Audycja: ' + X.data.title, added: Date.now(), sents: splitSentences(cleanTranscript(X.data.text)), marks: {}, cache: {}, qa: [], pos: 0 };
      X.textId = id; progress(); Store.save();
      toast('Dodano do Moich tekstów — możesz tam zaznaczać słowa i uczyć się z tego tekstu.');
      renderListenDone();
    };
    $('#lText').onclick = addText;
    $('#lAgain').onclick = () => { if (window.speechSynthesis && speechSynthesis.speaking) { stopListen(); return; } Speech.speak(X.data.text, listenRate(X, false)); };
    $('#lHome').onclick = () => { stopListen(); LS = null; if (guideIn('listen')) return guideStepDone({ total: n, correct: X.score, xp: X.xp }); go('home'); };
    $('#lNew').onclick = () => { stopListen(); if (guideIn('listen')) { LS = null; return guideStepDone({ total: n, correct: X.score, xp: X.xp }); } LS = { phase: 'pick', lvl: X.lvl }; renderListen(); };
    if (guideIn('listen')) $('#lNew').innerHTML = 'Dalej w planie ' + K('Enter');
    keyHandler = e => {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'Escape') { e.preventDefault(); $('#lHome').click(); return; }
      if (e.key === 'Enter' && !onButton()) { e.preventDefault(); $('#lNew').click(); return; }
      if (e.code === 'KeyT') { e.preventDefault(); addText(); return; }
      if (e.code === 'KeyS') { e.preventDefault(); $('#lAgain').click(); }
    };
    nmod({ fn: 'listen', mode: 'done' }, () => renderListenDone()); // upd409
  }

  /* ================= KROK PO KROKU — program układa plan i prowadzi ================= */
  let GUIDE = null;
  /* plan „Krok po kroku” zapisany na cały dzień (upd197): po zamknięciu programu wracasz do tego samego kroku, nowy plan następnego dnia */
  function guideLoad() {
    const tk = U.dayKey(Date.now());
    if (GUIDE && GUIDE.day !== tk) GUIDE = null;
    if (!GUIDE && D().guide && D().guide.day === tk) { GUIDE = D().guide; GUIDE.aiBusy = false; (GUIDE.steps || []).forEach(x => { if (x.title === 'Twoje błędy') x.title = 'Wracające błędy'; }); } // upd486: stara nazwa w zapisanym planie
    if (D().guide && D().guide.day !== tk) { delete D().guide; Store.save(); }
    return GUIDE;
  }
  function guideSave() { if (GUIDE) { D().guide = GUIDE; Store.save(); } }
  function guideHomeBtn(pct, goalMin, sec) {
    const g = GUIDE, n = g ? g.steps.length : 0, p = Math.max(0, Math.min(100, pct || 0));
    const tip = g && g.i < n ? 'Wróć do planu — krok ' + (g.i + 1) + ' z ' + n : g ? 'Plan zrobiony — kliknij, a program ułoży kolejne kroki' : 'Program układa plan i prowadzi Cię krok po kroku';
    const C = 2 * Math.PI * 87;
    return '<div class="kring" title="Cel dzienny ' + fmtHM(goalMin) + ' — dziś ' + fmtHM(Math.floor((sec || 0) / 60)) + ' (' + p + '%)"><span class="grv"></span><span class="mid"></span>' +
      ringProgress(p, sec, goalMin) + // upd350: jasnoniebieski do zaliczenia dnia (5 min), potem cały niebieski; początek równo na 12; pełny pierścień przy celu
      ringTicks() + ringMark(goalMin) + '<div class="kin" title="Dziś ' + fmtHM(Math.floor((sec || 0) / 60)) + ' z ' + fmtHM(goalMin) + ' · ' + ((sec || 0) >= DAY_MIN_SEC ? 'dzień zaliczony ✓' : 'do zaliczenia dnia: ' + Math.ceil((DAY_MIN_SEC - (sec || 0)) / 60) + ' min') + '"><div class="ktm"><small id="kDay">' + kDay() + '</small><b id="kClock">' + kClock() + '</b></div><i class="kh"></i><div class="kmn' + ((sec || 0) < DAY_MIN_SEC ? ' pre' : '') + '"><b>' + Math.floor((sec || 0) / 60) + '</b><span>z ' + goalMin + ' min</span></div></div></div>';
  }
  /* zegar i dzień w kółku celu (upd314) */
  const DOW = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
  function kDay() { return DOW[new Date().getDay()]; }
  function kClock() { const d = new Date(); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); }
  setInterval(() => { const c = document.getElementById('kClock'); if (c) { c.textContent = kClock(); const dd = document.getElementById('kDay'); if (dd) dd.textContent = kDay(); } }, 15000);
  function ringProgress(p, sec, goalMin) {
    if (p <= 0) return '';
    const C = 2 * Math.PI * 87, col = (sec || 0) >= DAY_MIN_SEC ? '#5A84BC' : '#DC766F'; // upd358: do 5 min czerwony
    if (p >= 100) return '<svg class="prg" viewBox="0 0 188 188" aria-hidden="true"><circle cx="94" cy="94" r="87" fill="none" stroke="' + col + '" stroke-width="14"/></svg>';
    const cap = 7, len = Math.max(0.01, C * p / 100 - 2 * cap);
    return '<svg class="prg" viewBox="0 0 188 188" aria-hidden="true"><circle cx="94" cy="94" r="87" fill="none" stroke="' + col + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + len.toFixed(2) + ' ' + (2 * C).toFixed(1) + '" stroke-dashoffset="' + (-cap) + '"/></svg>';
  }
  function ringMark(goalMin) { // upd358: niebieska kropka „dzień zaliczony” w miejscu 5 min z celu dziennego
    const f = DAY_MIN_SEC / 60 / (goalMin || 15); if (f >= 1) return '';
    const a = f * 2 * Math.PI, r = 71;
    return '<svg class="kticks kmark" viewBox="0 0 188 188" aria-hidden="true"><circle cx="' + (94 + r * Math.sin(a)).toFixed(2) + '" cy="' + (94 - r * Math.cos(a)).toFixed(2) + '" r="4.2"/></svg>';
  }

  function ringTicks() {
    let t = ''; for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, L = i % 5 ? 4 : 7, r1 = 77, r2 = r1 - L; t += '<line x1="' + (94 + r1 * Math.sin(a)).toFixed(2) + '" y1="' + (94 - r1 * Math.cos(a)).toFixed(2) + '" x2="' + (94 + r2 * Math.sin(a)).toFixed(2) + '" y2="' + (94 - r2 * Math.cos(a)).toFixed(2) + '" stroke-width="' + (i % 5 ? 0.8 : 1.2) + '"/>'; }
    return '<svg class="kticks" viewBox="0 0 188 188" aria-hidden="true">' + t + '</svg>';
  }
  function guideBtnHtml() {
    const g = GUIDE, n = g ? g.steps.length : 0;
    const tip = g && g.i < n ? 'Wróć do planu — krok ' + (g.i + 1) + ' z ' + n : g ? 'Plan zrobiony — kliknij, a program ułoży kolejne kroki' : 'Program układa plan i prowadzi Cię krok po kroku';
    return '<button class="btn t2-kpk" id="guide" title="' + esc(tip) + '">Krok po kroku' + K('L') + '</button>';
  }
  /* „Dokończ tekst” — ostatni niedokończony tekst z Tłumacza z AI; bez niego „Wyścig z czasem” (upd296) */
  function contText() {
    let best = null, bt = -1;
    Object.values(D().texts || {}).forEach(T => {
      const tr = T && T.tr; if (!tr || !tr.list || !tr.list.length || (tr.pos || 0) >= tr.list.length) return;
      const at = Math.max(T.at || 0, ...Object.values(tr.done || {}).map(d => d.at || 0));
      if (at > bt) { bt = at; best = T; }
    });
    return best;
  }
  function contBtnHtml() {
    const T = contText();
    if (!T) return '<button class="btn raised t2-cont" id="cont" data-race="1" title="Ile słów zdążysz w 60 s"><span><b>Wyścig z czasem</b><small>60 s · rozgrzewka</small></span>' + K('F') + '</button>';
    const tr = T.tr, n = tr.list.length, k = Math.min(n, (tr.pos || 0) + 1), pc = Math.round((tr.pos || 0) / n * 100);
    return '<button class="btn raised t2-cont" id="cont" title="Wróć do tłumaczenia: ' + esc(T.title || '') + '"><span><b>Dokończ tekst</b><small class="cx"><span class="tt">' + esc(T.title || 'tekst') + '</span><span>&nbsp;· ' + k + '/' + n + '</span></small><span class="prog"><i style="width:' + pc + '%"></i></span></span>' + K('F') + '</button>';
  }
  const GUIDE_TYPES = { grammar: ['error', 'order', 'translate'], listening: ['dictation'], speaking: ['speak'], vocab: ['cloze', 'particle'] };
  const GUIDE_BLOCK = ['order', 'dictation', 'speak', 'error', 'translate', 'particle', 'cloze'];
  /* upd461: kropki całego planu Krok po kroku — wszystkie słowa ze wszystkich ćwiczeń, grupami wg kroków */
  function guideDotsHtml() {
    const g = GUIDE; if (!g || !S || !S.guide) return '';
    const ci = gIdx(g); let tot = 0, dn = 0, h = '';
    g.steps.forEach((x, k) => {
      const n = x.queue ? x.queue.length : 0; if (!n || k !== ci) return; // upd462: tylko bieżące ćwiczenie
      let d = k === ci ? Math.min(n, (x.done || []).length) : k < g.i && x.res && !x.res.skip ? n : 0;
      let grp = ''; for (let j = 0; j < n; j++) grp += '<i class="' + (j < d ? 'd' : k === ci && j === d ? 'c' : '') + '"></i>';
      h += '<span class="gdg' + (k === ci ? ' cur' : '') + '" title="' + esc(x.title) + ': ' + d + ' z ' + n + '">' + grp + '</span>';
      tot += n; dn += d;
    });
    if (!tot) return '';
    return '<div class="hx-lbl">Postęp · ' + dn + ' z ' + tot + '</div><div class="gdots' + (tot > 36 ? ' sm' : '') + '">' + h + '</div>';
  }
  function gIdx(g) { return g && g.redo != null && g.steps[g.redo] ? g.redo : g ? g.i : -1; } // upd461: powrót do zrobionego kroku bez przestawiania kolejności
  function guideIn(mode) { const s = GUIDE && GUIDE.steps[gIdx(GUIDE)]; return !!s && s.mode === mode; }
  function guideBlock(type, n) {
    if (!typeEnabled(type) || gameNote(type)) return null;
    const q = buildPlayQueue(type, n, []);
    return q.length >= 3 ? q : null;
  }
  function buildGuide() {
    const st = D().settings, steps = [], used = {};
    const per = 8, maxSteps = Math.max(3, Math.min(6, Math.round(st.goalMin / 3)));
    const add = x => { if (x && steps.length < maxSteps && !used[x.type]) { steps.push(x); used[x.type] = 1; } };
    const sq = stubQueue();
    if (sq.length) add({ type: 'stub', title: 'Moje błędy', mode: 'srs', why: 'Lekcje z Twoich błędów: ' + sq.map(q => itemFor(q.id).stubRight).join(', ') + ' — po jednym krótkim zdaniu.', queue: sq });
    const due = dueIds().slice(0, Math.min(15, reviewCap()));
    if (due.length) add({ type: 'due', title: 'Powtórki', mode: 'srs', why: due.length + ' do powtórki — to dziś najważniejsze dla pamięci.', queue: due.map(id => ({ id, isNew: false })) });
    { const dset = new Set(due), tq = trQueue(8).filter(q => !dset.has(q.id)); if (tq.length) add({ type: 'trw', title: 'Zdania', mode: 'srs', why: 'Zdania z polskiego na angielski — od kafelków do pisania z pamięci.', queue: tq }); }
    const nW = newPool().slice(0, Math.min(5, newLeftToday())).map(id => ({ id, isNew: true, newKind: 'vocab' }));
    const nX = newExtraPool().slice(0, Math.min(3, newExtraLeftToday())).map(id => ({ id, isNew: true, newKind: 'extra' }));
    if (nW.length + nX.length) add({ type: 'new', title: 'Nowe słowa', mode: 'srs', why: 'Porcja nowych słów i ćwiczeń na dziś.', queue: U.shuffle(nW.concat(nX)) });
    // najsłabsza umiejętność
    // upd500: gramatyka = porcja Ścieżki zdań (zamiast Znajdź błąd / Ułóż zdanie / Przetłumacz)
    if (D().gramPath) { const n = ptTodayCount(); if (n) add({ type: 'path', title: 'Ścieżka zdań', mode: 'path', why: 'Gramatyka krok po kroku: ' + n + ' zdań na dziś (' + ptGramInfo().lv + ' · etap ' + ptGramInfo().k + ').' }); used.order = used.error = used.translate = 1; }
    const sks = Object.keys(GUIDE_TYPES).filter(k => !(k === 'grammar' && D().gramPath)).map(sk => ({ sk, a: accuracy(sk), types: GUIDE_TYPES[sk].filter(t => typeEnabled(t) && !gameNote(t)) })).filter(x => x.types.length);
    sks.sort((x, y) => (x.a == null ? 60 : x.a) - (y.a == null ? 60 : y.a));
    for (const w of sks) {
      const t = w.types.slice().sort((a, b) => usage(useKey(a)) - usage(useKey(b)))[0], q = guideBlock(t, per);
      if (q) { add({ type: t, title: USE_NAME[t], mode: 'play', why: 'Najsłabsza teraz umiejętność: ' + SKILL_NAME[w.sk].toLowerCase() + (w.a != null ? ' (trafność ' + w.a + '%)' : '') + '.', queue: q }); break; }
    }
    // oznaczone przez Artura jako trudne
    const hd = hardIds();
    if (hd.length >= 3) add({ type: 'hard', title: 'Trudne', mode: 'play', why: 'Oznaczyłeś je jako trudne (' + hd.length + ') — powtórka.', queue: U.shuffle(hd).slice(0, per).map(id => ({ id, isNew: false })) });
    // najczęstszy błąd
    const okId = id => { const it = itemFor(id); return it && typeEnabled(it.type); };
    const mg = mistakeGroups(14, 0).find(g => g.ids.filter(okId).length >= 3);
    if (mg) add({ type: 'mistakes', title: 'Wracające błędy', mode: 'play', why: 'Najczęściej wraca: ' + mg.cat + '.', queue: U.shuffle(mg.ids.filter(okId)).slice(0, per).map(id => ({ id, isNew: false })) });
    // upd352: Wymowa 3 min (Azure) — gdy jest klucz i test, a dziś jeszcze nie było ćwiczenia wymowy
    { const L0 = pronLab(), wk = L0.tests.length ? pronWeak()[0] : null; if (Pron.on() && L0.tests.length && !((L0.days || {})[U.dayKey()] >= 60)) { add({ type: 'pronaz', title: 'Wymowa 3 min', mode: 'pronaz', why: 'Codziennie 3 minuty wymowy' + (wk ? ' — najpierw ' + PT_SND[wk.k] + ' (' + wk.v + ').' : '.') }); used.pron = 1; } }
    // wymowa — gdy w „Powiedz to” zebrały się pary mylonych słów
    { const pm = pronMine(); if (pm.length >= 2 && Recog.supported()) add({ type: 'pron', title: 'Wymowa', mode: 'pron', why: 'Pary, które mylisz w „Powiedz to”: ' + pm.slice(0, 3).map(p => p.a + ' – ' + p.b).join(', ') + '.' }); }
    // audycja z AI, jeśli nie było jej od 2 dni (temat dobierze AI)
    if (AI.enabled()) { const dl = daysSinceUse('listen'); if (dl == null || dl >= 2) add({ type: 'listen', title: 'Audycja', mode: 'listen', why: 'Słuchanie dłuższego tekstu — ' + (dl == null ? 'dawno albo wcale' : 'ostatnio ' + dl + ' dni temu') + '.' }); }
    // dawno nie było
    staleList(2).forEach(x => {
      const ago = x.d == null ? 'dawno albo wcale' : 'ostatnio ' + fmtDays(x.d) + ' temu';
      if (x.k === 'listen' && AI.enabled()) add({ type: 'listen', title: 'Audycja', mode: 'listen', why: 'Słuchanie dłuższego tekstu — ' + ago + '.' });
      else if (GUIDE_BLOCK.includes(x.k)) { const q = guideBlock(x.k, per); if (q) add({ type: x.k, title: USE_NAME[x.k], mode: 'play', why: 'Dawno nie było — ' + ago + '.', queue: q }); }
    });
    // codziennie choć trochę słuchania i mówienia
    [['dictation', 'Słuchanie'], ['speak', 'Mówienie']].forEach(([t, nm]) => { if (!used[t]) { const q = guideBlock(t, 6); if (q) add({ type: t, title: USE_NAME[t], mode: 'play', why: nm + ' — choć trochę każdego dnia.', queue: q }); } });
    // dopełnienie najrzadziej używanym
    GUIDE_BLOCK.slice().sort((a, b) => usage(useKey(a)) - usage(useKey(b))).forEach(t => { if (steps.length < 3 && !used[t]) { const q = guideBlock(t, per); if (q) add({ type: t, title: USE_NAME[t], mode: 'play', why: 'Najrzadziej ćwiczone ostatnio.', queue: q }); } });
    // kolejność: powtórki i nowe na początku, audycja na końcu, reszta przemieszana rodzajem
    const head = steps.filter(x => x.mode === 'srs'), tail = steps.filter(x => x.mode === 'listen'), mid = steps.filter(x => x.mode === 'play' || x.mode === 'pron' || x.mode === 'pronaz' || x.mode === 'path');
    return head.slice(0, 1).concat(mid.slice(0, 1), head.slice(1), mid.slice(1), tail);
  }
  function startGuide() {
    const steps = buildGuide();
    if (!steps.length) { toast('Za mało materiału na plan — poucz się najpierw trochę słówek.'); return; }
    const td = Store.today();
    GUIDE = { steps, i: 0, xp: 0, sec0: td.sec || 0, n0: (td.newCount || 0) + (td.newExtra || 0), r0: td.reviews || 0, day: U.dayKey(Date.now()), at: Date.now() };
    guideSave();
    go('guide');
    if (AI.enabled()) guideAI(GUIDE);
  }
  const keyTag = () => { const k = (Store.data.settings.apiKey || '').trim(); return k ? k.length + ':' + k.slice(-6) : ''; }
  async function guideAI(g) {
    g.aiBusy = true; g.aiErr = ''; g.aiKey = keyTag(); // upd485: zapamiętaj, z jakim kluczem próbowano
    try {
      const sk = ['vocab', 'grammar', 'listening', 'speaking'].map(k => SKILL_NAME[k] + ' ' + L[levels()[k]] + (accuracy(k) != null ? ' (trafność ' + accuracy(k) + '%)' : '')).join(', ');
      const mg = mistakeGroups(14, 0).slice(0, 3).map(x => x.cat + ' ×' + x.n + (x.ex.length ? ' (np. ' + x.ex.slice(0, 2).join('; ') + ')' : '')).join('\n');
      const words = learnedWords().slice(-12).map(w => w.answers[0]).join(', ');
      const ctx = 'Poziomy: ' + sk + '\nNajczęstsze błędy z 2 tygodni:\n' + (mg || 'brak') + '\nOstatnio ćwiczone słowa: ' + (words || 'brak');
      const r = await AI.guidePlan(g.steps, ctx);
      if (GUIDE !== g) return;
      g.steps.forEach((x, k) => { if (r.why[k]) x.aiWhy = r.why[k]; });
      if (r.topic) { g.topic = r.topic; g.topicName = r.topicName || 'Temat dnia'; }
    } catch (e) { g.aiErr = AI.humanError(e); }
    g.aiBusy = false;
    if (GUIDE === g) guideSave();
    if (GUIDE === g && screen === 'guide') renderGuide();
  }
  function runGuideStep() {
    const g = GUIDE, x = g && g.steps[gIdx(g)]; if (!x) return;
    if (x.mode === 'pron') return startPron(true);
    if (x.mode === 'pronaz') return startPronDrill(true);
    if (x.mode === 'path') { const q = ptBuild(); if (!q.length) return guideStepDone({ total: 0, correct: 0, xp: 0, skip: true }); PTS = { q, i: 0, res: [], t0: Date.now(), guide: true }; return go('pathx'); }
    if (x.mode === 'listen') {
      LS = { phase: 'pick', lvl: levels().listening };
      go('listen');
      if (g.topic) startListen({ name: g.topicName, prompt: g.topic });
      return;
    }
    const left = x.queue.filter(q => !(x.done || []).includes(q.id)); // upd447: bez zadań zrobionych przed odświeżeniem
    if (!left.length) return guideStepDone({ total: (x.done || []).length, correct: 0, xp: 0, resumed: true });
    newSession({ guide: true, guideMax: left.length * 2, queue: left.map(q => Object.assign({}, q)), play: x.mode === 'play' ? (x.type === 'mistakes' || x.type === 'hard' ? 'mix' : x.type) : null });
    go('exercise');
  }
  function guideStepDone(r) {
    const g = GUIDE; if (!g) return go('home');
    if (g.redo != null) { const y = g.steps[g.redo]; delete g.redo; if (y) { if (!r.resumed) y.res = r; g.xp += r.xp || 0; } guideSave(); if (r.promos && r.promos.length) setTimeout(() => toast('Awans! ' + r.promos.join(' ')), 300); return go('guide'); }
    const x = g.steps[g.i]; if (x) x.res = r;
    g.xp += r.xp || 0; g.i++; guideSave();
    if (r.promos && r.promos.length) setTimeout(() => toast('Awans! ' + r.promos.join(' ')), 300);
    go('guide');
  }
  function guideSummary(g, mins) {
    const td = Store.today(), tot = g.steps.reduce((a, x) => a + (x.res && x.res.total || 0), 0), ok = g.steps.reduce((a, x) => a + (x.res && x.res.correct || 0), 0);
    const nw = Math.max(0, (td.newCount || 0) + (td.newExtra || 0) - (g.n0 || 0)), rv = Math.max(0, (td.reviews || 0) - (g.r0 || 0));
    const kp = (v, l) => '<div><b>' + v + '</b><span>' + l + '</span></div>';
    const rows = g.steps.map(x => { const r = x.res || {}, sk = !x.res || r.skip || !r.total;
      return '<div class="gs-row"><i class="' + (sk ? 'sk' : '') + '">' + (sk ? '–' : '✓') + '</i><span>' + esc(x.title) + '</span><small>' + (sk ? 'pominięte' : r.correct + '/' + r.total + ' dobrze') + '</small><b>' + (r.xp ? '+' + r.xp + ' XP' : '—') + '</b></div>'; }).join('');
    const today = U.startOfDay(); let tm = 0;
    Object.keys(D().cards).forEach(id => { const x = D().cards[id]; if (x.state !== 'review') return; const it = itemFor(id); if (!it || !typeEnabled(it.type)) return; if (daysBetween(today, x.due) <= 1) tm++; });
    const lw = D().days[U.dayKey(U.addDays(today, -7))], lwm = lw ? Math.round((lw.sec || 0) / 60) : 0, tdm = Math.round((td.sec || 0) / 60), wd = new Date(today).toLocaleDateString('pl-PL', { weekday: 'long' });
    const cmp = lwm ? (tdm >= lwm ? ' · więcej niż ' + (wd === 'niedziela' || wd === 'środa' || wd === 'sobota' ? 'zeszła ' : 'zeszły ') + wd + ' (+' + fmtHM(tdm - lwm) + ')' : ' · zeszły tydzień tego dnia: ' + fmtHM(lwm)) : '';
    return '<div class="gs-kp">' + kp(fmtHM(mins), 'nauki') + kp('+' + fmtNum(g.xp), 'XP') + kp(tot ? Math.round(ok / tot * 100) + '%' : '—', 'trafność') + kp(nw, nw === 1 ? 'nowe słowo' : 'nowych słów') + kp(rv, rv === 1 ? 'powtórka' : 'powtórek') + '</div>' +
      '<div class="gs-list">' + rows + '</div><div class="gs-next">Jutro czeka: <b>' + tm + ' ' + (tm === 1 ? 'powtórka' : tm % 10 >= 2 && tm % 10 <= 4 && (tm % 100 < 12 || tm % 100 > 14) ? 'powtórki' : 'powtórek') + '</b>' + cmp + '</div>';
  }
  function plLit(n) { const d = n % 10, t = n % 100; return n === 1 ? 'literę' : d >= 2 && d <= 4 && (t < 12 || t > 14) ? 'litery' : 'liter'; }
  function plKart(n) { const d = n % 10, t = n % 100; return n === 1 ? 'karta' : d >= 2 && d <= 4 && (t < 12 || t > 14) ? 'karty' : 'kart'; }
  function renderGuide() {
    { const g = GUIDE; if (g && g.aiErr && !g.aiBusy && AI.enabled() && g.aiKey !== keyTag()) guideAI(g); } // upd485: nowy klucz po błędzie → spróbuj jeszcze raz zamiast pokazywać stary komunikat
    screen = 'guide';
    const g = GUIDE; if (!g) return go('home');
    if (g.redo != null) { delete g.redo; guideSave(); }
    const n = g.steps.length, done = g.i >= n, cur = g.steps[g.i];
    const mins = Math.max(0, Math.round((Store.today().sec - g.sec0) / 60));
    const res = x => x.res ? (x.res.total ? x.res.correct + '/' + x.res.total + ' dobrze' : 'pominięte') + (x.res.xp ? ' · +' + x.res.xp + ' XP' : '') : '';
    const RE = '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7"></path><path d="M21 4v5h-5"></path></svg>';
    const gIc = x => ({ due: RE, trw: GAME_IC.translate, new: IC.book, hard: IC.flame, mistakes: IC.list, stub: IC.list, listen: IC.headphones, speak: IC.mic, dictation: IC.headphones, path: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h5a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h5"/></svg>' })[x.type] || (x.mode === 'listen' ? IC.headphones : IC.gamepad);
    const steps = '<section class="gd-steps">' + g.steps.map((x, k) => '<div class="gd-st' + (k === g.i ? ' cur' : '') + (k < g.i ? ' done redo' : '') + '"' + (k < g.i ? ' data-gback="' + k + '" role="button" tabindex="0" title="Kliknij, aby ' + (x.res && x.res.skip ? 'zrobić ten krok teraz' : 'zrobić ten krok jeszcze raz') + '"' : '') + '><span class="gd-dot">' + (k < g.i ? '✓' : k + 1) + '</span><b>' + esc(x.title) + '</b>' + (k < g.i && res(x) ? '<small>' + esc(res(x)) + '</small>' : '') + '</div>').join('') + '</section>';
    const meta = cur && cur.queue && cur.queue.length ? '<div class="gd-meta">' + cur.queue.length + ' ' + plKart(cur.queue.length) + '</div>' : '';
    app.innerHTML =
      '<div class="wrap narrow gd-wrap">' +
      '<header class="ex-head"><button class="btn" id="gEnd" title="' + (done ? '' : 'Plan zostaje zapisany — wrócisz do tego kroku') + '">' + IC.back + ' Wróć ' + K('Esc') + '</button>' +
      '<div class="ex-title"><b>Krok po kroku</b><span>' + fmtHM(mins) + ' · +' + g.xp + ' XP</span></div><div style="width:150px"></div></header>' +
      (done
        ? '<div class="gd-blk"><section class="gd-frame"><div class="gd-ic inset" style="color:#5E9670">' + IC.check + '</div><div class="gd-tx gs-tx"><div class="gd-now">Gotowe · ' + g.steps.filter(x => x.res && !x.res.skip && x.res.total !== 0).length + ' z ' + n + ' ' + (n === 1 ? 'kroku' : 'kroków') + ' · ' + new Date(g.at).toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'numeric' }) + '</div><h1>Plan na dziś zrobiony!</h1>' + guideSummary(g, mins) + '</div></section>' +
          '<div class="gd-btns"><button class="btn primary gd-go" id="gHome">Wróć na stronę główną ' + K('Enter') + '</button></div></div>'
        : '<div class="gd-blk"><section class="gd-frame"><div class="gd-ic inset">' + gIc(cur) + '</div><div class="gd-tx"><div class="gd-now">Teraz · krok ' + (g.i + 1) + ' z ' + n + '</div><h1>' + esc(cur.title) + '</h1><p>' + esc(cur.aiWhy || cur.why) + '</p>' +
          (cur.mode === 'listen' && g.topic ? '<p class="small-note" style="margin:0">Temat audycji od AI: <b>' + esc(g.topicName) + '</b> — ' + esc(g.topic) + '</p>' : '') + meta +
          (g.aiBusy ? '<div class="checking"><span class="spinner"></span>AI dopasowuje plan do Twoich danych…</div>' : g.aiErr ? '<div class="small-note">AI niedostępne (' + esc(g.aiErr) + ') — plan i tak działa.</div>' : '') + '</div></section>' +
          '<div class="gd-btns"><button class="btn" id="gSkip"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6l7 6-7 6M13 6l7 6-7 6"/></svg> Pomiń ' + K('P') + '</button><button class="btn primary gd-go" id="gGo">' + IC.play + ' ' + (g.i ? 'Dalej' : 'Zaczynamy') + ' ' + K('Enter') + '</button></div></div>') +
      (done ? '' : steps) + '</div>';
    $('#gEnd').onclick = () => go('home');
    if ($('#gHome')) $('#gHome').onclick = () => go('home');
    if ($('#gGo')) $('#gGo').onclick = runGuideStep;
    if ($('#gSkip')) $('#gSkip').onclick = () => { cur.res = { total: 0, correct: 0, xp: 0, skip: true }; g.i++; guideSave(); renderGuide(); };
    /* pominięty przez pomyłkę krok: wraca jako następny (upd236) */
    /* kliknięcie zrobionego albo pominiętego kroku na osi: od razu go uruchamia (wraca jako bieżący) (upd237) */
    $$('[data-gback]').forEach(b => { const go2 = () => { const k = +b.dataset.gback; g.redo = k; delete g.steps[k].done; guideSave(); runGuideStep(); }; b.onclick = go2; b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go2(); } }; });
    keyHandler = e => {
      if (e.repeat) return;
      if (e.key === 'Escape') { e.preventDefault(); $('#gEnd').click(); return; }
      if (e.key === 'Enter' && !onButton()) { e.preventDefault(); ($('#gGo') || $('#gHome')).click(); return; }
      if (plainKey(e, 'KeyP') && $('#gSkip')) { e.preventDefault(); $('#gSkip').click(); }
    };
    /* nowy design (upd389): bieżący krok 8×2, oś kroków r4 c1–6, Pomiń c7, Dalej c8 */
    nmod({ title: 'Krok po kroku', sub: fmtHM(mins) + ' · +' + g.xp + ' XP', wrap: '.wrap.gd-wrap', back: '#gEnd', cls: 'xg' + (done ? ' xg-done' : ''), hlines: [], // upd434: biały pas — bez kresek przy kolorowym polu
     
      cells: [['.gd-frame', 1, 2, done ? 6 : 8, done ? 3 : 2, 'hx-gframe'], ['.gd-steps', 1, 4, 6, 1, 'hx-gsteps'], ['#gSkip', 7, 4, 1, 1, 'hx-gskip hx-sep'], ['#gGo', 8, 4, 1, 1, 'hx-ggo'], ['#gHome', 7, 4, 2, 1, 'hx-ggo']],
      after: r => { const s = r.querySelector('.gd-steps'); if (s) s.style.setProperty('--n', g.steps.length); } }, () => renderGuide());
  }

  /* ---------- Historia poziomów i test miesiąca ---------- */
  function levelHist() {
    const h = D().levelHist = D().levelHist || [];
    if (!h.length && D().profile.placementDone && D().profile.levels) h.push({ at: D().profile.createdAt || Date.now(), kind: 'start', levels: Object.assign({}, levels()) });
    return h;
  }
  function recordLevels(kind, extra) {
    const h = levelHist();
    h.push(Object.assign({ at: Date.now(), kind, levels: Object.assign({}, levels()) }, extra || {}));
    if (h.length > 300) h.splice(1, h.length - 300);
  }
  function lastTestAt() {
    const h = levelHist();
    for (let i = h.length - 1; i >= 0; i--) if (h[i].kind === 'test' || h[i].kind === 'placement') return h[i].at;
    return D().profile.createdAt || (h[0] && h[0].at) || Date.now();
  }
  function nextTestAt() { return lastTestAt() + 30 * U.DAY; }
  function monthTestDue() { return !!D().profile.placementDone && Date.now() >= nextTestAt(); }
  function monthTestNoteHtml() {
    if (!monthTestDue()) return '';
    return '<section class="note raised mt-note"><div class="ic inset">' + IC.chart + '</div><div class="tx" title="Sprawdzisz, ile urosłeś — wynik trafi na wykres poziomu w Statystykach."><b>Test miesiąca</b><span>ok. 10 minut</span></div>' +
      '<button class="btn primary" id="mTest">Zrób test ' + K('P') + '</button></section>';
  }
  function finishMonthly() {
    if (T.retake) return finishRetake();
    const keys = ['vocab', 'grammar', 'listening'];
    const res = {}, acc = {};
    keys.forEach(k => { res[k] = estimate(T.log[k]); const a = T.log[k]; acc[k] = a.length ? Math.round(a.filter(x => x.correct).length / a.length * 100) : 0; });
    const rep = []; keys.forEach(k => T.log[k].forEach(x => { if (x.r) rep.push(x.r); }));
    T = null;
    const lv = levels(), before = Object.assign({}, lv), up = [], down = [];
    keys.forEach(k => { if (res[k] > lv[k]) { lv[k] = res[k]; hist()[k] = []; up.push(k); } else if (res[k] < lv[k]) down.push(k); });
    recordLevels('test', { test: res, before, acc, rep });
    progress(); Store.save(); syncAfterSession();
    renderMonthlyResult({ res, before, up, down, acc, lowered: [], rep, hi: levelHist().length - 1 });
  }
  function renderMonthlyResult(r) {
    screen = 'testResult';
    const lv = levels();
    const rt = r.retake;
    const row = k => {
      if (rt) return '<div class="list-item inset"><div><span class="w" style="font-size:18px">' + SKILL_NAME[k] + '</span><div class="small-note">' + (r.acc && r.acc[k] != null ? r.acc[k] + '% poprawnych' : 'brak pytań') + '</div></div></div>';
      const st = r.up.includes(k) ? '<span class="chip okchip">podniesiono do ' + L[lv[k]] + '</span>'
        : r.lowered.includes(k) ? '<span class="chip inset">obniżono do ' + L[lv[k]] + '</span>'
        : r.down.includes(k) ? '<button class="btn small" data-down="' + k + '">Obniż do ' + L[r.res[k]] + '</button>'
        : '<span class="chip inset">bez zmian</span>';
      return '<div class="list-item inset"><div><span class="w" style="font-size:18px">' + SKILL_NAME[k] + '</span><div class="small-note">było ' + L[r.before[k]] + ' · w teście ' + L[r.res[k]] + (r.acc && r.acc[k] != null ? ' · ' + r.acc[k] + '% poprawnych' : '') + '</div></div>' + st + '</div>';
    };
    const msg = rt ? 'Powtórka testu z ' + new Date(rt.date).toLocaleDateString('pl-PL') + ': ' + rt.pct + '%' + (rt.was != null ? ' (w teście ' + rt.was + '%, ' + (rt.pct - rt.was >= 0 ? '+' : '') + (rt.pct - rt.was) + ' pkt)' : '') + (rt.best != null && rt.pct > rt.best ? ' — nowy najlepszy wynik!' : rt.best != null ? ' · najlepsza powtórka ' + rt.best + '%' : '') + '. Poziom bez zmian — to ćwiczenie.'
      : r.up.length ? 'Brawo — poziom poszedł w górę: ' + r.up.map(k => SKILL_NAME[k].toLowerCase()).join(', ') + '.'
      : r.down.length ? 'Test wypadł niżej niż obecny poziom. To może być gorszy dzień — możesz zostawić poziom bez zmian.' : 'Poziom się potwierdził.';
    app.innerHTML =
      '<div class="wrap narrow">' +
      '<header style="text-align:center"><h1 style="font-size:38px">' + (rt ? 'Powtórka testu' : 'Test miesiąca') + '</h1>' + (r.at ? '<p class="small-note" style="margin:4px 0 0">z dnia ' + new Date(r.at).toLocaleDateString('pl-PL') + '</p>' : '') + '<p class="muted" style="font-size:18px;margin:6px 0 0">' + esc(msg) + '</p></header>' +
      '<section class="set-card raised"><h2>Wynik</h2><div class="col" style="gap:12px">' + ['vocab', 'grammar', 'listening'].map(row).join('') + '</div>' +
      '<p class="small-note" style="margin:0">Test niczego nie kasuje — Twoje powtórki zostają. Mówienie zmienia się samo po dobrych sesjach.</p></section>' +
      testRepHtml(r) +
      '<section class="panel raised"><h2>Poziom w czasie</h2>' + levelsChartHtml() + '</section>' +
      '<div class="row center"><button class="btn big primary" id="go">Gotowe ' + K('Enter') + '</button></div></div>';
    $$('[data-down]').forEach(b => b.onclick = () => {
      const k = b.dataset.down; levels()[k] = r.res[k]; hist()[k] = [];
      const h = levelHist(); h[h.length - 1].levels = Object.assign({}, levels());
      r.down = r.down.filter(x => x !== k); r.lowered.push(k);
      progress(); Store.save(); renderMonthlyResult(r);
    });
    testRepWire(r);
    const back = r.from || 'home';
    $('#go').onclick = () => go(back);
    const shownAt = Date.now();
    keyHandler = e => { if (e.repeat || Date.now() - shownAt < 600) return; if ((e.key === 'Enter' && !onButton()) || e.key === 'Escape') { e.preventDefault(); go(back); } };    nmod({ fn: 'test', mode: 'res' }, () => renderMonthlyResult(r)); // upd413
  }
  /* upd465: sprawozdanie z testu miesiąca — co dobrze, co źle; propozycje słów do nauki (zaznaczam sam) */
  function testRepHtml(r) {
    const rep = r.rep; if (!rep || !rep.length) return '';
    const hEnt = r.hi >= 0 ? levelHist()[r.hi] : null, added = (hEnt && hEnt.addIds) || [];
    const NM = { vocab: 'Słownictwo', grammar: 'Gramatyka', listening: 'Słuchanie' };
    const sent = x => { const i = x.s.indexOf('_'); return i < 0 ? esc(x.s) : esc(x.s.slice(0, i)) + '<u>' + esc(x.a) + '</u>' + esc(x.s.slice(i + 1)); };
    const canLearn = x => x.id && WORDS.byId[x.id] && !D().cards[x.id];
    const item = x => '<div class="mt-q' + (x.c === 1 ? ' ok' : x.c ? ' pr' : '') + '"><span class="mt-x">' + (x.c === 1 ? '✓' : x.c ? '~' : '✕') + '</span><div class="mt-b"><div class="mt-s">' + sent(x) + '</div>' +
      (x.c === 1 ? '' : '<div class="mt-y">Ty: ' + (x.y ? '<s>' + esc(x.y) + '</s>' : '<i>nie wiem</i>') + ' · poprawnie: <b>' + esc(x.a) + '</b>' + (x.pl ? ' — ' + esc(x.pl) : '') + (x.c ? ' · literówka, zaliczone' : '') + '</div>') + '</div>' +
      (x.c < 1 && x.id && WORDS.byId[x.id] ? (added.indexOf(x.id) >= 0 || D().cards[x.id] ? '<span class="mt-in">w nauce</span>' : canLearn(x) ? '<label class="mt-ck" title="Dodaj to słowo do nauki"><input type="checkbox" data-mtid="' + esc(x.id) + '"><span>do nauki</span></label>' : '') : '') + '</div>';
    let tabs = '', lists = '';
    ['vocab', 'grammar', 'listening'].forEach((k, i) => {
      const a = rep.filter(x => x.k === k); if (!a.length) return;
      const bad = a.filter(x => x.c < 1), good = a.filter(x => x.c === 1);
      tabs += '<button type="button" class="mt-tab' + (tabs ? '' : ' on') + '" data-mtk="' + k + '">' + NM[k] + (bad.length ? '<em>' + bad.length + '</em>' : '<em class="z">✓</em>') + '</button>';
      lists += '<div class="mt-list' + (lists ? ' hid' : '') + '" data-mtl="' + k + '">' + (bad.length ? bad.map(item).join('') : '<p class="small-note">Wszystko dobrze w tej części.</p>') +
        (good.length ? '<button type="button" class="mt-okl" data-mtg="' + k + '">✓ ' + good.length + ' dobrze <span>— pokaż</span></button><div class="mt-good hid">' + good.map(item).join('') + '</div>' : '') + '</div>';
    });
    const nLearn = rep.filter(x => x.c < 1 && canLearn(x) && added.indexOf(x.id) < 0).length;
    return '<section class="panel raised mt-rep"><h2>Twoje odpowiedzi</h2><div class="mt-tabs">' + tabs + '</div>' + lists +
      (nLearn ? '<div class="row mt-addrow"><span class="small-note">Zaznacz słowa, które chcesz dodać do nauki — wejdą jako najbliższe nowe słowa.</span><button class="btn" id="mtAdd" disabled>Dodaj do nauki</button></div>' : '') + '</section>';
  }
  function testRepWire(r) {
    const box = $('.mt-rep'); if (!box) return;
    box.querySelectorAll('[data-mtk]').forEach(b => b.onclick = () => { box.querySelectorAll('[data-mtk]').forEach(x => x.classList.toggle('on', x === b)); box.querySelectorAll('[data-mtl]').forEach(l => l.classList.toggle('hid', l.dataset.mtl !== b.dataset.mtk)); });
    box.querySelectorAll('[data-mtg]').forEach(b => b.onclick = () => { const g = b.nextElementSibling, h = g.classList.toggle('hid'); b.querySelector('span').textContent = h ? '— pokaż' : '— schowaj'; });
    const add = $('#mtAdd'); if (!add) return;
    const sel = () => [...document.querySelectorAll('[data-mtid]')].filter(c => c.checked).map(c => c.dataset.mtid);
    const upd = () => { const n = sel().length; add.disabled = !n; add.textContent = n ? 'Dodaj do nauki (' + n + ')' : 'Dodaj do nauki'; document.dispatchEvent(new CustomEvent('mtsel', { detail: n })); };
    document.querySelectorAll('[data-mtid]').forEach(c => c.onchange = upd);
    add.onclick = () => {
      const ids = sel(); if (!ids.length) return;
      const pq = D().prioNew = (D().prioNew || []).filter(id => !D().cards[id]); ids.forEach(id => { if (pq.indexOf(id) < 0) pq.push(id); });
      const h = r.hi >= 0 ? levelHist()[r.hi] : null; if (h) h.addIds = (h.addIds || []).concat(ids);
      Store.save(); toast('Dodano do nauki: ' + ids.length + ' ' + (ids.length === 1 ? 'słowo' : ids.length < 5 ? 'słowa' : 'słów') + ' — pojawią się jako najbliższe nowe słowa.');
      renderMonthlyResult(r);
    };
  }
  /* upd467: archiwum testów — 5 na stronę, powtórka bez zmiany poziomu (zapisuje najlepszy wynik) */
  function testPct(acc) { const sk = ['vocab', 'grammar', 'listening'].filter(k => acc && acc[k] != null); return sk.length ? Math.round(sk.reduce((a, k) => a + acc[k], 0) / sk.length) : null; }
  function testArchHtml() {
    const h = levelHist(), all = []; h.forEach((e, i) => { if (e.kind === 'test' && e.test) all.push(i); }); all.reverse();
    const pgN = Math.max(1, Math.ceil(all.length / 5)); if (ST_ARCH_PG > pgN - 1) ST_ARCH_PG = pgN - 1;
    const rows = all.slice(ST_ARCH_PG * 5, ST_ARCH_PG * 5 + 5), sk = ['vocab', 'grammar', 'listening'], SH = { vocab: 'Sł', grammar: 'Gr', listening: 'Słu' };
    const dt = t => new Date(t).toLocaleDateString('pl-PL'), dd = t => { const d = new Date(t); return d.getDate() + '.' + (d.getMonth() + 1); };
    return '<div class="tst-arch"><div class="ta-hd"><span>Data</span><span>Poziom w teście</span><span>Wynik</span><span>Najlepsza powtórka</span><span></span><span></span></div>' + rows.map(i => {
      const e = h[i], bf = e.before || e.levels, p = testPct(e.acc), b = e.best;
      return '<div class="ta-row"><span class="ta-d">' + dt(e.at) + '</span><span class="ta-l">' + sk.map(k => { const up = (e.levels[k] || 0) > (bf[k] || 0); return '<i>' + SH[k] + ' <b' + (up ? ' class="up"' : '') + '>' + L[e.test[k]] + (up ? ' ↑' : '') + '</b></i>'; }).join('') + '</span>' +
        '<span class="ta-p">' + (p != null ? p + '%' : '—') + '</span>' +
        '<span class="ta-b">' + (b ? '<b>' + b.pct + '%</b> · ' + dd(b.at) + (p != null ? ' · ' + (b.pct - p >= 0 ? '+' : '') + (b.pct - p) + ' pkt' : '') + (e.tries > 1 ? ' · ' + e.tries + '× powtarzany' : '') : e.rep ? '— jeszcze nie powtarzany' : '<span class="ta-no">bez zapisanych pytań</span>') + '</span>' +
        '<button type="button" class="ta-btn" data-tst="' + i + '">Zobacz wynik</button>' + (e.rep ? '<button type="button" class="ta-btn g" data-trt="' + i + '">↻ Powtórz</button>' : '<span></span>') + '</div>';
    }).join('') + '</div><div class="ta-ft"><span class="ta-note">Powtórka to ćwiczenie na tych samych pytaniach — nie zmienia poziomu, zapisuje najlepszy wynik.</span>' +
      '<span class="ta-pg">' + (all.length ? (ST_ARCH_PG * 5 + 1) + '–' + Math.min(all.length, ST_ARCH_PG * 5 + 5) + ' z ' + all.length : '') + '</span>' +
      '<button class="btn small" id="arNew"' + (ST_ARCH_PG ? '' : ' disabled') + '>Nowsze</button><button class="btn small" id="arOld"' + (ST_ARCH_PG < pgN - 1 ? '' : ' disabled') + '>Starsze</button></div>';
  }
  function startRetake(i) {
    const e = levelHist()[i]; if (!e || !e.rep || !e.rep.length) return;
    const items = { vocab: [], grammar: [], listening: [] };
    e.rep.forEach(x => {
      if (x.k === 'grammar') { const g = GRAMMAR.find(y => y.s === x.s); if (g) items.grammar.push({ g, options: U.shuffle(g.options) }); }
      else { const w = WORDS.byId[x.id]; if (w && items[x.k]) items[x.k].push({ w }); }
    });
    const NM = { vocab: 'Słownictwo', grammar: 'Gramatyka', listening: 'Słuchanie' };
    const sections = ['vocab', 'grammar', 'listening'].filter(k => items[k].length).map(k => ({ key: k, name: NM[k], n: items[k].length }));
    if (!sections.length) return toast('Nie da się odtworzyć pytań tego testu.');
    T = { monthly: true, retake: { hi: i, items }, section: 0, q: 0, lvl: 0, used: new Set(), sections, log: { vocab: [], grammar: [], listening: [] }, current: null };
    nextTestQ();
  }
  function finishRetake() {
    const keys = ['vocab', 'grammar', 'listening'], acc = {}, rep = [], hi = T.retake.hi;
    keys.forEach(k => { const a = T.log[k]; if (a.length) acc[k] = Math.round(a.filter(x => x.correct).length / a.length * 100); a.forEach(x => { if (x.r) rep.push(x.r); }); });
    T = null;
    const e = levelHist()[hi], pct = testPct(acc), was = e ? testPct(e.acc) : null, prevBest = e && e.best ? e.best.pct : null;
    if (e) { e.tries = (e.tries || 0) + 1; if (pct != null && (prevBest == null || pct > prevBest)) e.best = { pct, at: Date.now(), acc }; }
    Store.save(); syncAfterSession();
    const lv = levels();
    renderMonthlyResult({ at: Date.now(), from: 'stats', res: lv, before: lv, acc, up: [], down: [], lowered: [], rep, hi,
      retake: { pct, was, best: prevBest, date: e ? e.at : null } });
  }
  /* upd466: lista zrobionych testów miesiąca — klik otwiera pełny wynik (ze sprawozdaniem, jeśli zapisane) */
  function testListHtml() {
    const h = levelHist(), rows = [];
    h.forEach((e, i) => { if (e.kind === 'test' && e.test) rows.push(i); });
    if (!rows.length) return '';
    const sk = ['vocab', 'grammar', 'listening'], SH = { vocab: 'Sł', grammar: 'Gr', listening: 'Słu' };
    return '<div class="st-lbl tst-lbl">Twoje testy</div><div class="tst-list">' + rows.reverse().map(i => {
      const e = h[i], bf = e.before || e.levels, ac = e.acc ? Math.round(sk.reduce((a, k) => a + (e.acc[k] || 0), 0) / 3) : null;
      return '<button type="button" class="tst-row" data-tst="' + i + '" title="Pokaż wynik' + (e.rep ? ' i sprawozdanie' : '') + '"><span class="tst-d">' + new Date(e.at).toLocaleDateString('pl-PL') + '</span>' +
        '<span class="tst-l">' + sk.map(k => '<i>' + SH[k] + ' <b' + ((e.levels[k] || 0) > (bf[k] || 0) ? ' class="up"' : '') + '>' + L[e.test[k]] + ((e.levels[k] || 0) > (bf[k] || 0) ? ' ↑' : '') + '</b></i>').join('') + '</span>' +
        '<span class="tst-p">' + (ac != null ? ac + '%' : '') + '</span><span class="tst-r">' + (e.rep ? 'sprawozdanie' : '') + '</span></button>';
    }).join('') + '</div>';
  }
  function showTestAt(i) {
    const h = levelHist(), e = h[i]; if (!e) return;
    const before = e.before || e.levels, keys = ['vocab', 'grammar', 'listening'], lv = levels(), last = !h.slice(i + 1).some(x => x.kind === 'test');
    renderMonthlyResult({ at: e.at, from: 'stats', res: e.test, before, acc: e.acc || null, lowered: [], rep: e.rep || null, hi: i,
      up: keys.filter(k => (e.levels[k] || 0) > (before[k] || 0)),
      down: last && i === h.length - 1 ? keys.filter(k => e.test[k] < lv[k]) : [] });
  }
  /* ponowne pokazanie wyniku ostatniego testu miesiąca (z historii poziomów) */
  function lastTestEntry() { const h = levelHist(); for (let i = h.length - 1; i >= 0; i--) if (h[i].kind === 'test' && h[i].test) return { e: h[i], last: i === h.length - 1 }; return null; }
  function showLastTest() {
    const t = lastTestEntry(); if (!t) return;
    const e = t.e, before = e.before || e.levels, keys = ['vocab', 'grammar', 'listening'], lv = levels();
    renderMonthlyResult({ at: e.at, from: 'stats', res: e.test, before, acc: e.acc || null, lowered: [], rep: e.rep || null, hi: levelHist().indexOf(e),
      up: keys.filter(k => (e.levels[k] || 0) > (before[k] || 0)),
      down: t.last ? keys.filter(k => e.test[k] < lv[k]) : [] });
  }
  let lwhyOpen = false;
  /* „Skąd ten poziom?” — tylko pokazuje dane, niczego nie zmienia */
  function levelWhyHtml() {
    const lv = levels(), h = levelHist(), lg = D().skLog || {};
    const dfmt = t => new Date(t).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric', year: '2-digit' });
    const KN = { start: 'start', placement: 'test startowy', test: 'test miesiąca', promo: 'awans w trakcie nauki', manual: 'ustawione ręcznie' };
    const pct = (a, b) => b ? Math.round(a / b * 100) + '%' : '—';
    const row = k => {
      const ev = []; let prev = null;
      h.forEach((e, i) => {
        const v = e.levels && e.levels[k] != null ? e.levels[k] : (k === 'speaking' && e.levels ? e.levels.listening : null);
        if (v == null) return;
        const tst = e.test && e.test[k] != null ? ' (w teście ' + L[e.test[k]] + ')' : '';
        if (i === 0 || v !== prev || e.kind === 'test') ev.push(dfmt(e.at) + ' ' + (KN[e.kind] || e.kind) + ': <b>' + L[v] + '</b>' + tst);
        prev = v;
      });
      const parts = ['<div class="small-note">' + (ev.length ? ev.join(' → ') : 'brak historii') + '</div>'];
      if (k === 'vocab') {
        const items = WORDS.list.filter(w => w.lvl === lv.vocab), c = D().cards;
        let kn = 0, lr = 0; items.forEach(w => { const x = c[w.id]; if (!x) return; if (x.state === 'known') kn++; else if ((x.s || 0) >= 10) lr++; });
        parts.push('<div class="small-note">Awans przy 80% opanowanych słów poziomu ' + L[lv.vocab] + ': teraz <b>' + pct(kn + lr, items.length) + '</b> (' + (kn + lr) + ' z ' + items.length + ') — w tym <b>' + kn + '</b> z „Umiem to” i <b>' + lr + '</b> wyuczonych w powtórkach.</div>');
      } else if (k === 'grammar' && D().gramPath) {
        const gi = ptGramInfo();
        parts.push('<div class="small-note">Gramatyka liczy się ze <b>Ścieżki zdań</b> (od ' + esc(D().gramPath) + '): ' + gi.lv + ' · etap ' + gi.k + ' z ' + gi.of + '. Etap zalicza 80% wzorów z 3 kropkami. Do trafności liczy się tylko pierwsza odpowiedź dnia dla wzoru (zaliczona = 80% lub więcej). Ćwiczenia ze zdaniami liczą się teraz do słownictwa.</div>');
      } else {
        const ps = promoteStatus(k);
        parts.push('<div class="small-note">Do awansu: ' + PROMO_N + ' uczciwych odp. z ≥85% dobrze, z ' + PROMO_DAYS + ' różnych dni, min. ' + PROMO_GAP + ' dni od ostatniej zmiany. Teraz: <b>' + ps.n + '/' + PROMO_N + '</b> odp. · <b>' + (ps.acc == null ? '—' : Math.round(ps.acc * 100) + '%') + '</b> · dni: <b>' + Math.min(ps.days, PROMO_DAYS) + '/' + PROMO_DAYS + '</b>' + (ps.wait ? ' · jeszcze ' + ps.wait + ' dni przerwy' : '') + (lv[k] >= 4 ? ' (to już najwyższy poziom)' : '') + '</div>');
      }
      const a = (lg[k] || []).slice(-30);
      if (a.length) {
        const n = a.length, e = a.filter(x => x.e).length, r = a.filter(x => x.r).length, hn = a.filter(x => x.h).length;
        const fair = a.filter(x => !x.e && !x.h), fairOk = fair.filter(x => x.ok).length;
        const lvd = a.filter(x => x.l != null), atLv = lvd.filter(x => x.l >= lv[k]).length;
        parts.push('<div class="small-note">Ostatnie ' + n + ' zapisanych odp.: łatwe wersje <b>' + pct(e, n) + '</b> · powtórki znanych <b>' + pct(r, n) + '</b> · z podpowiedzią/niepewne <b>' + pct(hn, n) + '</b>' +
          (lvd.length ? ' · z poziomu ' + L[lv[k]] + ' lub wyżej <b>' + pct(atLv, lvd.length) + '</b>' : '') +
          '<br>Trafność bez łatwych i bez podpowiedzi: <b>' + (fair.length ? pct(fairOk, fair.length) : '—') + '</b> (' + fair.length + ' odp.)</div>');
      } else parts.push('<div class="small-note">Szczegóły odpowiedzi zbierają się od 03.11 — pojawią się po kolejnych ćwiczeniach.</div>');
      const setBtns = '<div class="row" style="gap:6px;margin-top:8px;align-items:center"><span class="small-note">Ustaw ręcznie:</span>' + L.map((nm, v) => '<button class="btn small' + (v === lv[k] ? ' primary' : '') + '" data-setlv="' + k + ':' + v + '"' + (v === lv[k] ? ' aria-pressed="true"' : '') + '>' + nm + '</button>').join('') + '</div>';
      return '<div class="list-item inset" style="display:block"><div class="row between"><span class="w" style="font-size:18px">' + SKILL_NAME[k] + '</span><b style="font-size:20px">' + L[lv[k]] + '</b></div>' + parts.join('') + setBtns + '</div>';
    };
    return '<details class="lwhy" style="margin-top:14px"' + (lwhyOpen ? ' open' : '') + '><summary style="cursor:pointer"><b style="font-size:18px">Skąd ten poziom?</b> <span class="small-note">— kliknij, żeby zobaczyć, na czym opiera się każdy poziom</span></summary>' +
      '<div class="col" style="gap:12px;margin-top:14px">' + ['vocab', 'grammar', 'listening', 'speaking'].map(row).join('') + '</div></details>';
  }
  function levelsChartHtml() {
    const h = levelHist();
    if (!h.length) return '<div class="small-note" style="padding:20px 0;text-align:center">Wykres pojawi się po teście poziomu.</div>';
    const keys = ['vocab', 'grammar', 'listening', 'speaking'];
    const t0 = h[0].at, t1 = Math.max(Date.now(), t0 + 14 * U.DAY);
    const W = 660, X0 = 44, X1 = 520, Yv = v => 196 - v * 40;
    const x = t => X0 + (t - t0) / (t1 - t0) * (X1 - X0);
    let svg = '<svg viewBox="0 0 ' + W + ' 236" role="img" aria-label="Poziom umiejętności w czasie" class="lines">';
    for (let v = 0; v <= 4; v++) svg += '<line x1="' + X0 + '" x2="' + X1 + '" y1="' + Yv(v) + '" y2="' + Yv(v) + '" stroke="' + (v === 0 ? '#B5AFA7' : '#CFCAC2') + '"/><text x="' + (X0 - 8) + '" y="' + (Yv(v) + 4) + '" text-anchor="end" font-size="12" fill="#5F5B55">' + L[v] + '</text>';
    const dfmt = t => new Date(t).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' });
    const span = t1 - t0, ticks2 = [t0];
    if (span > 45 * U.DAY) { const d = new Date(t0); for (let m = 1; m < 60; m++) { const s = new Date(d.getFullYear(), d.getMonth() + m, 1).getTime(); if (s >= t1 - 10 * U.DAY) break; ticks2.push(s); } }
    ticks2.push(t1);
    ticks2.forEach((t, i) => { svg += '<text x="' + x(t).toFixed(1) + '" y="226" text-anchor="' + (i === 0 ? 'start' : i === ticks2.length - 1 ? 'end' : 'middle') + '" font-size="12" fill="#5F5B55">' + (i === ticks2.length - 1 && t1 >= Date.now() - U.DAY ? 'dziś' : dfmt(t)) + '</text>'; });
    h.forEach(e => {
      if (e.kind !== 'test' && e.kind !== 'placement') return;
      svg += '<line x1="' + x(e.at).toFixed(1) + '" x2="' + x(e.at).toFixed(1) + '" y1="20" y2="' + Yv(0) + '" stroke="#ADA79F" stroke-dasharray="3 4"/><text x="' + x(e.at).toFixed(1) + '" y="14" text-anchor="middle" font-size="11" fill="#5F5B55">' + (e.kind === 'test' ? 'test' : 'start') + '</text>';
    });
    const ends = [];
    keys.forEach((k, ki) => {
      const off = (ki - 1.5) * 3;
      let v = h[0].levels[k] != null ? h[0].levels[k] : h[0].levels.listening;
      let d = 'M' + x(t0).toFixed(1) + ' ' + (Yv(v) + off).toFixed(1);
      h.slice(1).forEach(e => { const nv = e.levels[k] != null ? e.levels[k] : v; if (nv !== v) { d += ' H' + x(e.at).toFixed(1) + ' V' + (Yv(nv) + off).toFixed(1); v = nv; } });
      d += ' H' + x(t1).toFixed(1);
      svg += '<path d="' + d + '" fill="none" stroke="' + SK_COLORS[k] + '" stroke-width="2.5" stroke-linejoin="round"><title>' + SKILL_NAME[k] + ': teraz ' + L[v] + '</title></path>';
      ends.push({ k, y: Yv(v) + off, v });
    });
    ends.sort((a, b) => a.y - b.y);
    for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 15) ends[i].y = ends[i - 1].y + 15;
    ends.forEach(e => { svg += '<text x="' + (X1 + 10) + '" y="' + (e.y + 4) + '" font-size="13" fill="#3A3835">' + SKILL_NAME[e.k] + ' ' + L[e.v] + '</text>'; });
    return svg + '</svg>';
  }

  /* ---------- Raport tygodnia ---------- */
  function maybeWeeklyReport() {
    if (!D().profile.placementDone) return false;
    const wk = weekKey();
    if (D().lastReportWeek === wk) return false;
    D().lastReportWeek = wk; Store.save();
    const prevS = U.addDays(mondayOf(Date.now()), -7);
    if (aggDays(prevS, 7).sec < 60) return false;
    go('report', { week: U.dayKey(prevS), from: 'home' });
    return true;
  }
  function buildReport(ws) {
    const we = U.addDays(ws, 7), ps = U.addDays(ws, -7);
    const a = aggDays(ws, 7), p = aggDays(ps, 7);
    const days = [], pdays = [];
    let reviews = 0;
    for (let i = 0; i < 7; i++) {
      days.push(aggDays(U.addDays(ws, i), 1).sec / 60); pdays.push(aggDays(U.addDays(ps, i), 1).sec / 60);
      const dd = D().days[U.dayKey(U.addDays(ws, i))]; if (dd) reviews += dd.reviews || 0;
    }
    let best = null;
    for (let s = mondayOf(firstDay()); s < ws; s = U.addDays(s, 7)) { const x = aggDays(s, 7); if (!best || x.sec > best.sec) best = { s, sec: x.sec }; }
    const inWeek = t => t >= ws && t < we;
    const mg = {};
    (D().mistakes || []).forEach(m => { if (inWeek(m.at)) mg[m.cat] = (mg[m.cat] || 0) + 1; });
    const hard = Object.keys(mg).map(c => ({ cat: c, n: mg[c] })).sort((x, y) => y.n - x.n).slice(0, 3);
    const audio = (D().audio || []).filter(x => inWeek(x.at));
    const bi = days.indexOf(Math.max.apply(null, days));
    return {
      ws, we, a, p, days, pdays, reviews, best,
      sk: aggSkill(ws, 7), psk: aggSkill(ps, 7),
      bestDay: days[bi] > 0 ? { i: bi, min: days[bi] } : null,
      hard, audio,
      badges: BADGES.filter(b => inWeek((D().badges || {})[b.id] || 0)),
      boss: (D().boss || {})[U.dayKey(ws)],
      promos: levelHist().filter(e => inWeek(e.at) && (e.kind === 'promo' || e.kind === 'test')),
      known: Object.values(D().cards).filter(c => c.knownAt && inWeek(c.knownAt)).length
    };
  }
  function weekRangeLabel(ws) {
    const a = new Date(ws), b = new Date(U.addDays(ws, 6));
    const mn = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
    return a.getMonth() === b.getMonth() ? a.getDate() + '–' + b.getDate() + ' ' + mn[b.getMonth()] : a.getDate() + ' ' + mn[a.getMonth()] + ' – ' + b.getDate() + ' ' + mn[b.getMonth()];
  }
  function renderReport(arg) {
    S = null;
    arg = arg || {};
    const thisMon = mondayOf(Date.now());
    let ws = arg.week ? new Date(arg.week + 'T00:00:00').getTime() : U.addDays(thisMon, -7);
    const from = arg.from || 'stats';
    const R = buildReport(ws), cur2 = ws >= thisMon;
    const minC = R.a.sec / 60, minP = R.p.sec / 60, accC = R.a.total ? R.a.correct / R.a.total * 100 : null, accP = R.p.total ? R.p.correct / R.p.total * 100 : null;
    const dm = pctDelta(minC, minP);
    const bestMin = R.best ? R.best.sec / 60 : 0;
    let insight;
    if (!minC) insight = cur2 ? 'Ten tydzień dopiero się zaczyna — raport zapełni się po pierwszych sesjach.' : 'W tym tygodniu nie było nauki.';
    else {
      insight = (cur2 ? 'Do tej pory w tym tygodniu: ' : 'W tym tygodniu: ') + fmtHM(minC) + ' nauki' +
        (dm == null ? ' — w poprzednim nie było nauki.' : dm > 0 ? ' — o ' + dm + '% więcej niż tydzień wcześniej.' : dm < 0 ? ' — o ' + Math.abs(dm) + '% mniej niż tydzień wcześniej.' : ' — tyle samo co tydzień wcześniej.');
      if (bestMin > 0) insight += minC > bestMin ? ' To Twój najlepszy tydzień!' : ' To ' + Math.round(minC / bestMin * 100) + '% Twojego rekordu (' + fmtHM(bestMin) + ', od ' + new Date(R.best.s).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' }) + ').';
      else insight += ' To Twój pierwszy pełny tydzień — kolejne będą miały z czym się porównać.';
    }
    const delta = (c, p, pts, unit) => {
      if (c == null || p == null) return '';
      const d = pts ? Math.round(c - p) : pctDelta(c, p);
      if (d == null) return '<span class="delta up" title="tydzień wcześniej było 0">▲ +' + fmtNum(Math.round(c)) + (unit || '') + '</span>';
      return '<span class="delta ' + (d >= 0 ? 'up' : 'down') + '">' + (d >= 0 ? '▲ ' : '▼ ') + Math.abs(d) + (pts ? ' pkt' : '%') + '</span>';
    };
    const kpi = (label, val, d, sub) => '<div class="kpi raised"><div class="small-note" style="font-size:15px">' + label + '</div><div class="row" style="gap:10px;align-items:baseline"><span class="kpi-val">' + val + '</span>' + d + '</div><div class="small-note" style="font-size:13px">' + sub + '</div></div>';
    const bestBar = bestMin > 0 && minC > 0
      ? '<div class="bar thin inset" title="Ten tydzień na tle rekordu"><div style="width:' + Math.min(100, minC / Math.max(bestMin, minC) * 100) + '%"></div></div><div class="small-note" style="font-size:12px">' + (minC > bestMin ? 'nowy rekord tygodnia' : 'rekord: ' + fmtHM(bestMin)) + '</div>' : '';
    const kpis =
      '<div class="kpi raised"><div class="small-note" style="font-size:15px">Minuty nauki</div><div class="row" style="gap:10px;align-items:baseline"><span class="kpi-val">' + fmtHM(minC) + '</span>' + delta(minC, minP, false, ' min') + '</div><div class="small-note" style="font-size:13px">tydzień wcześniej: ' + Math.round(minP) + ' min</div>' + bestBar + '</div>' +
      kpi('Dni nauki', R.a.days + '/7', delta(R.a.days, R.p.days, true).replace(' pkt', ''), 'tydzień wcześniej: ' + R.p.days + '/7') +
      kpi('Trafność', accC == null ? '—' : Math.round(accC) + '%', delta(accC, accP, true), 'tydzień wcześniej: ' + (accP == null ? '—' : Math.round(accP) + '%')) +
      kpi('Nowe słowa', fmtNum(R.a.newCount), delta(R.a.newCount, R.p.newCount), 'powtórek: ' + fmtNum(R.reviews) + ' · XP: ' + fmtNum(R.a.xp));
    const sd = { labels: ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'], curBars: R.days.map((v, i) => cur2 && U.addDays(ws, i) > U.startOfDay() ? null : v), prevBars: R.pdays, goal: D().settings.goalMin, prevName: 'Tydzień wcześniej' };
    const skRows = ['vocab', 'grammar', 'listening', 'speaking'].map(k => {
      const c = R.sk[k], pp = R.psk[k];
      const ca = c[1] ? c[0] / c[1] * 100 : null, pa = pp[1] ? pp[0] / pp[1] * 100 : null;
      return '<div class="skrow"><div class="row between"><span>' + SKILL_NAME[k] + '</span><span>' + (ca == null ? '<span class="small-note">brak odpowiedzi</span>' : '<b>' + Math.round(ca) + '%</b> ' + delta(ca, pa, true)) + '</span></div>' +
        '<div class="bar thin inset"><div style="width:' + (ca || 0) + '%;background:' + SK_COLORS[k] + '"></div></div><div class="small-note" style="font-size:12px">' + (c[1] ? c[1] + ' odpowiedzi' : '') + (pa != null ? (c[1] ? ' · ' : '') + 'tydzień wcześniej ' + Math.round(pa) + '%' : '') + '</div></div>';
    }).join('');
    const hi = [];
    if (R.bestDay) hi.push(['Najlepszy dzień', WEEKDAYS[(R.bestDay.i + 1) % 7] + ' — ' + fmtHM(R.bestDay.min)]);
    if (R.boss) hi.push(['Boss tygodnia', R.boss.won ? (R.boss.clean ? 'pokonany bez błędu' : 'pokonany') : 'nie tym razem (' + (R.boss.hits || 0) + '/' + (R.boss.max || '?') + ')']);
    if (R.audio.length) hi.push(['Audycje', R.audio.length + ' · średnio ' + Math.round(R.audio.reduce((s2, x) => s2 + x.score / x.n, 0) / R.audio.length * 100) + '% poprawnych']);
    if (R.known) hi.push(['Oznaczone „Umiem to”', String(R.known)]);
    R.promos.forEach(e => hi.push([e.kind === 'test' ? 'Test miesiąca' : 'Awans', ['vocab', 'grammar', 'listening', 'speaking'].map(k => SKILL_NAME[k] + ' ' + L[e.levels[k] != null ? e.levels[k] : 0]).join(' · ')]));
    R.badges.forEach(b => hi.push(['Odznaka', b.name || b.title || '']));
    const canNext = U.addDays(ws, 7) <= thisMon, canPrev = U.addDays(ws, -7) >= mondayOf(firstDay()) - 7 * U.DAY;
    app.innerHTML =
      '<div class="wrap">' +
      '<header class="ex-head"><button class="btn" id="back">' + IC.back + (from === 'home' ? ' Dalej ' : ' Wróć ') + K('Esc') + '</button>' +
      '<div class="ex-title"><b style="font-size:26px">Raport tygodnia</b><span>' + weekRangeLabel(ws) + (cur2 ? ' · w toku' : '') + '</span></div>' +
      '<div class="row" style="gap:10px"><button class="btn" id="rPrev"' + (canPrev ? '' : ' disabled') + ' aria-label="Poprzedni tydzień">' + K('←') + '</button><button class="btn" id="rNext"' + (canNext ? '' : ' disabled') + ' aria-label="Następny tydzień">' + K('→') + '</button></div></header>' +
      '<section class="note raised"><div class="ic inset" style="color:#B9456B">' + IC.chart + '</div><div class="tx" style="font-size:18px;line-height:1.45">' + esc(insight) + '</div></section>' +
      '<section class="kpis">' + kpis + '</section>' +
      '<section class="lower"><div class="panel raised grow"><div class="row between"><h2>Minuty dzień po dniu</h2>' +
      '<div class="legend"><span><i style="background:#5A84BC"></i>Ten tydzień</span><span><i style="background:rgba(110,100,90,.2)"></i>Tydzień wcześniej</span><span><i class="dash"></i>Cel ' + sd.goal + ' min</span></div></div>' + barsHtml(sd) + '</div>' +
      '<div class="panel raised side"><h2>Umiejętności</h2>' + skRows + '</div></section>' +
      '<section class="lower"><div class="panel raised grow"><h2>Wyróżnienia</h2>' + (hi.length ? hi.map(x => '<div class="rec inset"><div class="small-note">' + esc(x[0]) + '</div><b>' + esc(x[1]) + '</b></div>').join('') : '<div class="small-note">W tym tygodniu bez wyróżnień — następny będzie lepszy.</div>') + '</div>' +
      '<div class="panel raised side"><h2>Szło najtrudniej</h2>' + (R.hard.length ? R.hard.map(x => '<div class="rec inset"><div class="small-note" style="min-width:0">' + esc(x.cat) + '</div><b>' + x.n + '×</b></div>').join('') + '<button class="btn small" id="toMist">Otwórz dziennik błędów ' + K('D') + '</button>' : '<div class="small-note">Brak zapisanych błędów w tym tygodniu.</div>') + '</div></section>' +
      '</div>';
    const back = () => go(from === 'home' ? 'home' : 'stats');
    $('#back').onclick = back;
    if ($('#toMist')) $('#toMist').onclick = () => go('mistakes');
    $('#rPrev').onclick = () => { if (canPrev) renderReport({ week: U.dayKey(U.addDays(ws, -7)), from }); };
    $('#rNext').onclick = () => { if (canNext) renderReport({ week: U.dayKey(U.addDays(ws, 7)), from }); };
    keyHandler = e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'Escape' || (e.key === 'Enter' && !onButton())) { e.preventDefault(); back(); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); $('#rPrev').click(); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); $('#rNext').click(); return; }
      if (e.code === 'KeyD' && $('#toMist')) { e.preventDefault(); go('mistakes'); }
    };
    nmod({ fn: 'report' }, () => renderReport(arg)); // upd412
  }
  function reportsArchiveHtml() {
    const thisMon = mondayOf(Date.now()), first = mondayOf(firstDay());
    const rows = [];
    for (let s = thisMon; s >= first && rows.length < 12; s = U.addDays(s, -7)) {
      const a = aggDays(s, 7), p = aggDays(U.addDays(s, -7), 7);
      rows.push({ s, min: a.sec / 60, d: pctDelta(a.sec, p.sec), cur: s === thisMon });
    }
    if (!rows.length) return '<div class="small-note">Raporty pojawią się po pierwszym tygodniu nauki.</div>';
    const max = Math.max(1, Math.max.apply(null, rows.map(r => r.min)));
    return '<div class="col" style="gap:8px">' + rows.map(r =>
      '<button class="btn rep-row inset" data-rep="' + U.dayKey(r.s) + '"><span class="rr-l">' + weekRangeLabel(r.s) + (r.cur ? ' <span class="small-note">· w toku</span>' : '') + '</span>' +
      '<span class="rr-bar"><i style="width:' + (r.min / max * 100) + '%"></i></span><b>' + fmtHM(r.min) + '</b>' +
      (r.d == null || r.cur ? '<span class="delta"></span>' : '<span class="delta ' + (r.d >= 0 ? 'up' : 'down') + '">' + (r.d >= 0 ? '▲ ' : '▼ ') + Math.abs(r.d) + '%</span>') + '</button>').join('') + '</div>';
  }


  /* ================= CZASY ================= */
  const TS_BY = {};
  (window.TENSES || []).forEach(t => { TS_BY[t.id] = t; });
  const TPAIR_BY = {};
  (window.TENSE_PAIRS || []).forEach(p => { TPAIR_BY[p.id] = p; });
  let TS_ITEMS = null;
  function parseTenseLine(tid, n, line) {
    const p = line.split('|');
    const m = line.match(/\[([^\]=]+)=([^\]]+)\]/); if (!m) return null;
    const rest = line.replace(m[0], '\u0000').split('|');
    if (rest.length < 2) return null;
    const sent = rest[0], i = sent.indexOf('\u0000');
    const inner = m[2].split('|');
    const correct = inner[0].split('/').map(x => x.trim());
    return { id: tid + '-' + n, tid, base: m[1].trim(), correct, opts: [correct[0]].concat(inner.slice(1).map(x => x.trim())), before: sent.slice(0, i), after: sent.slice(i + 1), pl: (rest[1] || '').trim(), signal: (rest[2] || '').trim(), why: (rest[3] || '').trim(), lvl: TS_BY[tid] ? TS_BY[tid].lvl : 2 };
  }
  let TS_DATA = null;
  function tenseItems() {
    if (TS_ITEMS && TS_DATA === D()) return TS_ITEMS;
    TS_DATA = D();
    const list = [], byId = {}, byT = {};
    const add = it => { if (!it || byId[it.id]) return; it = tenseFix(it); it.full = it.before + it.correct[0] + it.after; list.push(it); byId[it.id] = it; (byT[it.tid] = byT[it.tid] || []).push(it); };
    (window.TENSES || []).forEach(t => {
      (window.TENSE_RAW[t.id] || '').trim().split('\n').forEach((line, n) => { if (line.trim()) add(parseTenseLine(t.id, n, line.trim())); });
      ((D().tenseExtra || {})[t.id] || []).forEach((x, k) => add({ id: t.id + '-x' + k, tid: t.id, base: x.base, correct: [x.answer], opts: [x.answer].concat(x.wrong.slice(0, 3)), before: x.before.replace(/\s*$/, ' ').replace(/^ $/, ''), after: (/^[\s.,!?;:]/.test(x.after) ? '' : ' ') + x.after, pl: x.pl, signal: x.signal || '', why: x.why, lvl: t.lvl, ai: true }));
    });
    TS_ITEMS = { list, byId, byT };
    return TS_ITEMS;
  }
  function tenseIdsFor(tids) { const T = tenseItems(); return tids.reduce((a, t) => a.concat((T.byT[t] || []).map(x => x.id)), []); }
  /* nowe karty: najpierw „wybierz”, po 2 powtórkach „odmień”, potem (z AI) „przetłumacz” */
  function tensePool(tids) {
    const c = D().cards, out = { c: [], w: [], t: [] };
    tenseIdsFor(tids).forEach(id => {
      const a = c['tnc:' + id], b = c['tnw:' + id];
      if (!a) out.c.push('tnc:' + id);
      else if (!b && ((a.reps || 0) >= 2 || a.state === 'known')) out.w.push('tnw:' + id);
      else if (b && AI.enabled() && !c['tnt:' + id] && ((b.reps || 0) >= 2 || b.state === 'known')) out.t.push('tnt:' + id);
    });
    return roundRobin([out.c, out.w, out.t]);
  }
  function tenseStatus(tid) {
    const c = D().cards, items = (tenseItems().byT[tid] || []);
    let done = 0, learn = 0;
    items.forEach(it => {
      const ks = ['tnc:', 'tnw:', 'tnt:'].map(p => c[p + it.id]).filter(Boolean);
      if (!ks.length) return;
      if (ks.some(k => k.state === 'known' || (k.s || 0) >= 10) || ks.length >= 2 && ks.every(k => (k.reps || 0) >= 3)) done++; else learn++;
    });
    const h = (D().tenseHist || {})[tid] || [];
    const acc = h.length >= 5 ? Math.round(h.slice(-20).reduce((a, b) => a + b, 0) / Math.min(20, h.length) * 100) : null;
    return { total: items.length, done, learn, fresh: items.length - done - learn, acc, n: h.length };
  }
  function pushTenseHist(tid, ok) {
    const h = D().tenseHist = D().tenseHist || {};
    (h[tid] = h[tid] || []).push(ok ? 1 : 0);
    if (h[tid].length > 60) h[tid].splice(0, h[tid].length - 60);
  }
  function contractions(s) {
    return U.norm(s).replace(/won't/g, 'will not').replace(/can't/g, 'can not').replace(/n't/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/'d\b/g, ' had').replace(/\s+/g, ' ').trim();
  }
  function tenseSentenceHtml(ts, fill, mark) {
    const sig = ts.signal;
    const hi = txt => {
      let h = esc(txt);
      if (mark && sig) { const re = new RegExp('(' + escapeRe(esc(sig)) + ')', 'i'); h = h.replace(re, '<mark class="sig">$1</mark>'); }
      return h;
    };
    return '<div class="sentence tsent"><span>' + hi(ts.before) + '</span><span class="gap inset deep' + (fill ? '' : ' dots') + '">' + (fill ? esc(fill) : '_____') + '</span>' + (fill ? '' : '<span class="tbase">(' + esc(ts.base) + ')</span>') + '<span>' + hi(ts.after) + '</span></div>';
  }
  function tenseExerciseBody(it, ph, fbFull, unsureBtn, emptyNote, knownBtn, idkBtn, checkBtn) {
    const ts = it.ts, T = TS_BY[ts.tid];
    let body = '', controls = '';
    if (it.type === 'tense_c') {
      if (!S.tnOpts) S.tnOpts = U.shuffle(ts.opts.slice());
      const pick = fbFull ? S.fb.ans : null;
      body = '<div class="prompt-lbl">Wybierz poprawną formę czasownika</div>' +
        tenseSentenceHtml(ts, fbFull ? ts.correct[0] : '', fbFull) +
        '<div class="hint">Po polsku: ' + esc(ts.pl) + '</div>' +
        '<div class="options tnopts">' + S.tnOpts.map((o, i) => {
          const cls = !fbFull ? '' : o === ts.correct[0] ? ' ok' : o === pick ? ' bad' : ' dim';
          return '<button class="btn' + cls + '" data-topt="' + i + '"' + (fbFull ? ' tabindex="-1"' : '') + '><span class="k">' + (i + 1) + '</span>' + esc(o) + '</button>';
        }).join('') + '</div>';
      controls = unsureBtn + '<div class="row center" style="gap:14px;margin-top:4px">' + knownBtn + idkBtn + '</div><div class="small-note">' + K('1') + '–' + K('4') + ' wybierz</div>';
    } else if (it.type === 'tense_w') {
      body = '<div class="prompt-lbl">Wpisz czasownik w odpowiedniej formie</div>' +
        tenseSentenceHtml(ts, fbFull ? ts.correct[0] : '', fbFull) +
        '<div class="hint">Po polsku: ' + esc(ts.pl) + '</div>' +
        (fbFull ? (S.fb.ans && S.fb.kind !== 'ok' ? '<div class="hint">Ty: <s>' + esc(S.fb.ans) + '</s></div>' : '')
          : '<div class="answer-box"><label for="ans">Forma czasownika z nawiasu (' + esc(ts.base) + ')</label><input id="ans" class="answer" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="np. was riding" value="' + esc(S.answer) + '"' + (ph !== 'answer' ? ' disabled' : '') + '></div>');
      controls = unsureBtn + emptyNote + (S.hint ? '<div class="hint">Podpowiedź: to <b>' + esc(T.name) + '</b> — ' + esc(T.form[0][1]) + '</div>' : '') +
        '<div class="row center" style="gap:14px;margin-top:4px">' + hintBtn('Który czas?') + knownBtn + idkBtn + checkBtn + '</div>';
    } else {
      body = '<div class="prompt-lbl">Przetłumacz na angielski — uważaj na czas</div><div class="pl-sent">' + esc(ts.pl) + '</div>' +
        (fbFull
          ? '<div class="sentence" lang="en">' + esc(ts.full) + '</div>' + (S.fb.ans ? '<div class="hint">Ty: ' + esc(S.fb.ans) + '</div>' : '')
          : '<div class="answer-box" style="max-width:820px"><label for="ans">Po angielsku — wpisz albo powiedz</label><div class="ans-row"><input id="ans" class="answer" style="font-size:22px" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="' + (S.listening ? 'słucham…' : 'twoje tłumaczenie') + '" value="' + esc(S.answer) + '"' + (ph !== 'answer' ? ' disabled' : '') + '>' +
            (Recog.supported() ? '<button class="btn mic-sm' + (S.listening ? ' on primary' : '') + '" id="mic" aria-label="Powiedz (Alt+M)">' + IC.micSm + '</button>' : '') + '</div>' +
            (S.recogErr ? '<div class="fb bad" role="status">' + IC.alert + '<span>' + esc(S.recogErr) + '</span></div>' : '') + '</div>');
      controls = unsureBtn + emptyNote + (S.hint ? '<div class="hint">Podpowiedź: użyj czasu <b>' + esc(T.name) + '</b>.</div>' : '') +
        '<div class="row center" style="gap:14px;margin-top:4px">' + hintBtn('Który czas?') + knownBtn + idkBtn + checkBtn + '</div>';
    }
    return { body, controls };
  }
  function tenseFeedback(it, fb, xp, smalls, setTitle) {
    const ts = it.ts, T = TS_BY[ts.tid];
    const ai = t => aiTag(fb.mdl) + qaFmt(t);
    let main;
    if (it.type === 'tense_t') {
      const better = fb.better && U.norm(fb.better) !== U.norm(fb.ans || '') ? fb.better : '';
      if (fb.kind === 'typo') { setTitle('Zrozumiałe — da się lepiej.'); main = better ? 'Lepiej: <b lang="en">' + esc(better) + '</b>' + xp : xp.replace(' · ', ''); }
      else if (fb.kind === 'bad') main = better ? 'Poprawiona wersja: <b lang="en">' + esc(better) + '</b>' : 'Przykładowe tłumaczenie jest wyżej.';
      else if (fb.kind === 'idk') { setTitle('Tak można to powiedzieć:'); main = ''; }
      else main = xp.replace(' · ', '');
      if (fb.expl && fb.kind !== 'bad') smalls.push(ai(fb.expl));
      if (fb.kind === 'typo' && !fb.expl && fb.aiErr) smalls.push(esc(fb.aiErr));
    } else {
      if (fb.kind === 'bad') main = 'Poprawnie: <b>' + esc(ts.correct[0]) + '</b>.';
      else if (fb.kind === 'idk') { setTitle('Poprawna forma:'); main = '<b>' + esc(ts.correct[0]) + '</b>'; }
      else if (fb.kind === 'typo') main = '<b>' + esc(ts.correct[0]) + '</b>' + xp;
      else main = xp.replace(' · ', '');
    }
    smalls.unshift('<b>' + esc(T.name) + '</b> — ' + esc(ts.why) + (ts.signal ? ' <span class="sig-chip">sygnał: ' + esc(ts.signal) + '</span>' : ''));
    return main;
  }
  async function submitTense(it, c, asUnsure, elapsed, guard, checking) {
    const ts = it.ts, inp = $('#ans');
    const ans = inp ? inp.value : S.answer;
    S.answer = ans;
    if (!ans.trim()) return emptyEnter();
    if (asUnsure) S.unsure = true;
    if (it.type === 'tense_w') {
      const a = contractions(ans);
      let m = ts.correct.some(x => contractions(x) === a) ? 'exact' : 'wrong';
      if (m === 'wrong' && ts.correct.some(x => isTypoOf(a, contractions(x)))) m = 'typo';
      return applyOutcome(c, it, m, elapsed, { ans });
    }
    // tense_t
    if (S.listening) Recog.stop();
    let m = contractions(ans).replace(/[.!?]+$/, '') === contractions(ts.full).replace(/[.!?]+$/, '') ? 'exact' : 'wrong', expl = '', aiErr = '', better = '';
    if (m === 'wrong') {
      if (AI.enabled()) {
        checking();
        try {
          const r = await AI.judgeTranslation(ts.pl, ts.full, ans.trim(), 'To ćwiczenie na czasy. Oczekiwany czas: ' + TS_BY[ts.tid].name + '. Jeśli Artur użył złego czasu, verdict = "wrong" i w explanation wyjaśnij krótko, dlaczego potrzebny jest ten czas.');
          expl = r.explanation; better = r.better;
          m = r.verdict === 'natural' ? 'ai-ok' : r.verdict === 'understandable' ? 'typo' : 'wrong';
        } catch (e) { aiErr = AI.humanError(e); m = listenScore(ts.full, ans) >= 0.85 ? 'typo' : 'wrong'; }
        if (!guard()) return;
      } else m = listenScore(ts.full, ans) >= 0.85 ? 'typo' : 'wrong';
    }
    return applyOutcome(c, it, m, elapsed, { ans, expl, aiErr, better });
  }
  function pickTenseOpt(it, i) {
    if (!S || S.phase !== 'answer' || !S.tnOpts || i >= S.tnOpts.length) return;
    const ans = S.tnOpts[i];
    applyOutcome(cur(), it, ans === it.ts.correct[0] ? 'exact' : 'wrong', (Date.now() - S.cardStart) / 1000, { ans });
  }
  function startTenseSession(tids, title) {
    tids = tids.filter(t => TS_BY[t]);
    if (!tids.length) return;
    tids.forEach(t => { D().tenseOpen[t] = 1; });
    const c = D().cards, end = endOfToday();
    const due = [];
    tenseIdsFor(tids).forEach(id => ['tnc:', 'tnw:', 'tnt:'].forEach(p => { const k = c[p + id]; if (k && k.state === 'review' && k.due < end && typeEnabled(itemFor(p + id).type)) due.push(p + id); }));
    const fresh = sortByDiff(tensePool(tids).filter(id => typeEnabled(itemFor(id).type)), false).slice(0, 8);
    const queue = roundRobin([U.shuffle(due).slice(0, 20).map(id => ({ id, isNew: false })), fresh.map(id => ({ id, isNew: true, newKind: 'extra' }))]);
    Store.save();
    if (queue.length) { newSession({ custom: title || 'Czasy', queue, tenseTids: tids }); go('exercise'); return; }
    newSession({ play: 'tense', playTids: tids, tenseTids: tids, custom: title || 'Czasy', queue: buildPlayQueue('tense', 15, []) });
    if (!S.queue.length) { S = null; toast('Brak zdań do ćwiczenia.'); return; }
    toast('Na dziś wszystko powtórzone — ćwiczysz bez wpływu na powtórki.');
    go('exercise');
  }
  function tenseTimelineSvg(T) {
    const X = x => 30 + x * 5.6, Y = 70, NOW = X(62);
    let s = '<svg viewBox="0 0 620 130" class="timeline" role="img" aria-label="Oś czasu: ' + esc(T.tlNote || '') + '">';
    s += '<line x1="' + X(0) + '" x2="' + X(100) + '" y1="' + Y + '" y2="' + Y + '" stroke="#ADA79F" stroke-width="2"/><path d="M' + (X(100) - 8) + ' ' + (Y - 6) + ' L' + X(100) + ' ' + Y + ' L' + (X(100) - 8) + ' ' + (Y + 6) + '" fill="none" stroke="#ADA79F" stroke-width="2"/>';
    s += '<line x1="' + NOW + '" x2="' + NOW + '" y1="' + (Y - 34) + '" y2="' + (Y + 14) + '" stroke="#B9456B" stroke-width="2"/><text x="' + NOW + '" y="' + (Y - 40) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#B9456B">TERAZ</text>';
    s += '<text x="' + X(4) + '" y="' + (Y + 34) + '" font-size="12" fill="#5F5B55">przeszłość</text><text x="' + X(96) + '" y="' + (Y + 34) + '" text-anchor="end" font-size="12" fill="#5F5B55">przyszłość</text>';
    const C = '#5E7898';
    (T.tl || []).forEach(e => {
      if (e.k === 'dot') s += '<circle cx="' + X(e.x) + '" cy="' + Y + '" r="9" fill="' + (e.hollow ? '#E3E0DC' : C) + '" stroke="' + C + '" stroke-width="3"' + (e.dashed ? ' stroke-dasharray="4 3" fill-opacity=".35"' : '') + '/>' + (e.label ? '<text x="' + X(e.x) + '" y="' + (Y - 16) + '" text-anchor="middle" font-size="14" font-weight="700" fill="' + C + '">' + e.label + '</text>' : '');
      else if (e.k === 'dots') e.xs.forEach(x => { s += '<circle cx="' + X(x) + '" cy="' + Y + '" r="6" fill="' + C + '"/>'; });
      else if (e.k === 'bar') s += '<rect x="' + X(e.x1) + '" y="' + (Y - 9) + '" width="' + (X(e.x2) - X(e.x1)) + '" height="18" rx="9" fill="' + C + '" fill-opacity=".85"/>' + (e.wave ? '<path d="M' + X(e.x1 + 2) + ' ' + Y + ' q 8 -6 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>' : '');
      else if (e.k === 'cross') s += '<g stroke="#C2584A" stroke-width="4" stroke-linecap="round"><line x1="' + (X(e.x) - 9) + '" y1="' + (Y - 20) + '" x2="' + (X(e.x) + 9) + '" y2="' + (Y - 2) + '"/><line x1="' + (X(e.x) + 9) + '" y1="' + (Y - 20) + '" x2="' + (X(e.x) - 9) + '" y2="' + (Y - 2) + '"/></g>';
      else if (e.k === 'arrow') s += '<path d="M' + X(e.x1) + ' ' + (Y - 4) + ' Q ' + ((X(e.x1) + X(e.x2)) / 2) + ' ' + (Y - 40) + ' ' + X(e.x2) + ' ' + (Y - 8) + '" fill="none" stroke="' + C + '" stroke-width="2.5"' + (e.dashed ? ' stroke-dasharray="6 4"' : '') + '/><path d="M' + (X(e.x2) - 10) + ' ' + (Y - 16) + ' L' + X(e.x2) + ' ' + (Y - 8) + ' L' + (X(e.x2) - 12) + ' ' + (Y - 4) + '" fill="none" stroke="' + C + '" stroke-width="2.5"/>';
      else if (e.k === 'tick') s += '<line x1="' + X(e.x) + '" x2="' + X(e.x) + '" y1="' + (Y - 22) + '" y2="' + (Y + 12) + '" stroke="#C39046" stroke-width="3"/>';
      else if (e.k === 'deadline') s += '<line x1="' + X(e.x) + '" x2="' + X(e.x) + '" y1="' + (Y - 26) + '" y2="' + (Y + 16) + '" stroke="#C39046" stroke-width="3"/><text x="' + X(e.x) + '" y="' + (Y - 32) + '" text-anchor="middle" font-size="12" fill="#8A5200">termin</text>';
    });
    return s + '</svg>';
  }
  function tenseMapHtml() {
    return '<div class="tmap">' + (window.TENSES || []).map(T => {
      const st = tenseStatus(T.id), pd = st.total ? st.done / st.total * 100 : 0, pl2 = st.total ? st.learn / st.total * 100 : 0;
      return '<button class="btn tmap-row" data-tense="' + T.id + '" title="' + esc(T.name + ': opanowane ' + st.done + ', w nauce ' + st.learn + ', nowe ' + st.fresh) + '"><span class="tm-name">' + esc(T.name) + ' <small>' + L[T.lvl] + '</small></span>' +
        '<span class="tm-bar inset"><i class="d" style="width:' + pd + '%"></i><i class="l" style="width:' + pl2 + '%"></i></span>' +
        '<span class="tm-acc">' + (st.acc == null ? '<span class="small-note">—</span>' : st.acc + '%') + '</span></button>';
    }).join('') + '</div>';
  }
  /* Dodatki w Czasach — rejestr: nowy pomysł = nowy wpis (upd255) */
  const TENSE_ADDONS = [ // Porównania przeniesione do lekcji czasów (upd271); tu tylko nowe rodzaje ćwiczeń
  ];
  const addonIc = p => '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>';
  function renderTensePairs() {
    const L = ['A1', 'A2', 'B1', 'B2', 'C1'], A = { ic: '<path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/>' };
    app.innerHTML = '<div class="wrap">' + backHeader('Porównania', 'dwa czasy obok siebie — kiedy który') +
      '<div class="tlessons t5">' + (window.TENSE_PAIRS || []).slice().sort((a, b) => a.lvl - b.lvl).map(P => '<button class="btn tlesson tpair raised" data-pair="' + P.id + '"><b>' + esc(P.name) + '</b><small>' + L[P.lvl] + '</small><span class="tp-ic">' + addonIc(A.ic) + '</span></button>').join('') + '</div></div>';
    $('#back').onclick = () => go('tenses');
    $$('[data-pair]').forEach(b => b.onclick = () => go('tense', b.dataset.pair));
    keyHandler = e => { if (e.key === 'Escape') { e.preventDefault(); go('tenses'); } };
  }
  function renderTenses(sub) {
    S = null; stopReading();
    if (sub === 'cmp') return renderTensePairs();
    const lvl = levels().grammar;
    const open = Object.keys(D().tenseOpen || {}).filter(t => TS_BY[t]);
    const groups = [[0, 1, 'A1–A2'], [2, 2, 'B1'], [3, 4, 'B2–C1']];
    /* jeden ekran bez przewijania: lista czasów (po lewej), Ćwicz i Dodatki (po prawej); płaskie wiersze, aktywne małe kółka (upd270) */
    const GO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
    const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg>';
    const PL_SHORT = { 'teraźniejszy dokonany ciągły': 'dokonany ciągły' };
    const row = T => { const st = tenseStatus(T.id), pd = st.total ? st.done / st.total * 100 : 0, pl2 = st.total ? st.learn / st.total * 100 : 0;
      const cps = (window.TENSE_PAIRS || []).filter(x => x.a === T.id || x.b === T.id);
      const cic = cps.length ? '<span class="tz-cmpic" title="Porównania w lekcji: ' + esc(cps.map(x => x.name).join(' · ')) + '"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/></svg>' + (cps.length > 1 ? cps.length : '') + '</span>' : '';
      return '<div class="tz-row" data-tense="' + T.id + '" title="' + esc(T.name + ': opanowane ' + st.done + ', w nauce ' + st.learn + ', nowe ' + st.fresh) + '"><span class="tz-nm"><b>' + esc(T.name) + '</b>' + cic + '<small>' + esc(PL_SHORT[T.pl] || T.pl) + '</small></span>' +
        '<span class="tm-bar inset"><i class="d" style="width:' + pd + '%"></i><i class="l" style="width:' + pl2 + '%"></i></span>' +
        '<span class="tm-acc" title="' + (st.acc == null ? 'Za mało odpowiedzi (trafność od 5)' : 'Trafność: ' + st.acc + '% z ostatnich ' + Math.min(20, st.n) + ' odpowiedzi w ćwiczeniach tego czasu') + '">' + (st.acc == null ? '<span class="small-note">—</span>' : st.acc + '%<small>' + Math.min(20, st.n) + ' odp.</small>') + '</span><button class="btn tz-go raised" aria-label="Lekcja: ' + esc(T.name) + '">' + GO + '</button></div>'; };
    const MAXA = 9, ads = TENSE_ADDONS.length > MAXA + 1 ? TENSE_ADDONS.slice(0, MAXA) : TENSE_ADDONS;
    app.innerHTML =
      '<div class="wrap tz-wrap">' + backHeader('Czasy', 'lekcje z osią czasu i ćwiczenia w zdaniach') +
      '<div class="tz-lay"><section class="tz-box tz-list"><div class="row between"><h2>Czasy i formy</h2><div class="legend"><span><i style="background:#5E7898"></i>opanowane</span><span><i style="background:#AEBBCB"></i>w nauce</span><span><i style="background:var(--bg-in)"></i>nowe</span><span class="small-note">% = trafność</span></div></div>' +
      '<div class="tz-grp">' + groups.map(g => '<h3>' + g[2] + '</h3>' + (window.TENSES || []).filter(T => T.lvl >= g[0] && T.lvl <= g[1]).map(row).join('')).join('') + '</div></section>' +
      '<div class="tz-side"><section class="tz-box"><h2>Ćwicz</h2>' +
      '<div class="tz-fr"><span class="tz-tx"><b>Ćwicz otwarte czasy</b><small>' + (open.length ? 'mieszanka czasów, które już otworzyłeś (' + open.length + ')' : 'otwórz lekcję, żeby zacząć') + '</small></span>' + (open.length ? K('Enter') : '<span></span>') + '<button class="btn tz-go pk raised" id="tMix"' + (open.length ? '' : ' disabled') + ' aria-label="Start: otwarte czasy">' + PLAY + '</button></div>' +
      '<div class="tz-fr"><span class="tz-tx"><b>Ćwicz czasy z mojego poziomu</b><small>wszystkie czasy do ' + L[lvl] + '</small></span><span></span><button class="btn tz-go raised" id="tLevel" aria-label="Start: czasy z mojego poziomu">' + PLAY + '</button></div></section>' +
      (TENSE_ADDONS.length ? '<section class="tz-box tz-add"><h2>Dodatki</h2>' +
      ads.map(A => '<div class="tz-fr tz-ad" data-addon="' + A.id + '"><span class="tz-ic">' + addonIc(A.ic) + '</span><b>' + A.name + '</b><small>' + A.count() + '</small><button class="btn tz-go raised" aria-label="Otwórz: ' + A.name + '">' + GO + '</button></div>').join('') +
      (ads.length < TENSE_ADDONS.length ? '<div class="tz-fr tz-ad" data-addon="all"><span class="tz-ic"></span><b>Wszystkie dodatki</b><small>' + TENSE_ADDONS.length + '</small><button class="btn tz-go raised" aria-label="Wszystkie dodatki">' + GO + '</button></div>' : '') +
      '</section>' : '') + '</div></div></div>';
    $('#back').onclick = () => go(TZ_FROM || 'home'); // upd495
    $$('[data-tense]').forEach(b => b.onclick = () => go('tense', b.dataset.tense));
    $$('[data-addon]').forEach(b => b.onclick = () => go('tenses', b.dataset.addon === 'all' ? 'cmp' : b.dataset.addon));
    $('#tMix').onclick = () => startTenseSession(open, 'Czasy: mieszanka');
    $('#tLevel').onclick = () => startTenseSession((window.TENSES || []).filter(T => T.lvl <= lvl).map(T => T.id), 'Czasy: poziom ' + L[lvl]);
    keyHandler = e => {
      if (e.key === 'Escape') { e.preventDefault(); go(TZ_FROM || 'home'); return; }
      if (e.key === 'Enter' && !onButton() && open.length) { e.preventDefault(); $('#tMix').click(); }
    };    nmod({ fn: 'tenses', home2: true, backTip: TZ_FROM === 'path' ? 'Ścieżka zdań' : 'Strona główna' }, () => renderTenses(sub)); // upd407
  }
  let CMP_FROM = null;
  function renderTenseLesson(id) {
    S = null;
    const T = TS_BY[id], P = TPAIR_BY[id];
    if (!T && !P) return go('tenses');
    const tids = T ? [T.id] : [P.a, P.b];
    tids.forEach(t => { D().tenseOpen[t] = 1; }); Store.save();
    const exHtml = items => '<div class="col" style="gap:10px">' + items.map(x => '<div class="tex inset"><button class="btn small" data-say="' + esc(x.full) + '" aria-label="Odsłuchaj">' + IC.speaker + '</button><div><div lang="en">' + esc(x.before) + '<b>' + esc(x.correct[0]) + '</b>' + esc(x.after) + '</div><div class="small-note">' + esc(x.pl) + '</div></div></div>').join('') + '</div>';
    const summary = TT => '<div class="col" style="gap:12px"><h3>Kiedy używamy</h3><ul class="twhen">' + TT.when.map(w => '<li>' + esc(w) + '</li>').join('') + '</ul>' +
      '<h3>Budowa</h3><div class="tform">' + TT.form.map(f => '<div><b>' + f[0] + '</b><span lang="en">' + esc(f[1]) + '</span></div>').join('') + '</div>' +
      '<h3>Słowa-sygnały</h3><div class="chips">' + TT.signals.map(sg => '<span class="chip inset">' + esc(sg) + '</span>').join('') + '</div></div>';
    let main;
    if (T) {
      const items = (tenseItems().byT[T.id] || []).slice(0, 3);
      const st = tenseStatus(T.id);
      main = '<section class="lower"><div class="panel raised grow"><h3>Oś czasu</h3>' + tenseTimelineSvg(T) + '<p class="small-note" style="margin:0 0 6px">' + esc(T.tlNote) + '</p>' + summary(T) + '<section class="note inset tip"><div class="tx"><b>Uwaga dla Polaków</b><span>' + esc(T.tip) + '</span></div></section></div>' +
        '<div class="tz-scol"><div class="panel raised side"><h2>Przykłady</h2>' + exHtml(items) +
        '<div class="rstats"><div><b>' + st.done + '</b><span>opanowane</span></div><div><b>' + st.learn + '</b><span>w nauce</span></div><div><b>' + st.fresh + '</b><span>nowe</span></div></div>' +
        (st.fresh === 0 && AI.enabled() ? '<button class="btn small" id="tMore">Dobierz 10 nowych zdań z AI</button><div id="tMoreMsg"></div>' : '') +
        (function () { const ps = (window.TENSE_PAIRS || []).filter(x => x.a === T.id || x.b === T.id); if (!ps.length) return '';
          const GO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
          return '<div class="tz-cmp"><h3>Porównaj z — czym się go myli</h3>' + ps.map(x => { const o = TS_BY[x.a === T.id ? x.b : x.a]; return '<div class="tz-fr tz-ad" data-cmp="' + x.id + '"><span class="tz-ic">' + addonIc('<path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/>') + '</span><b>' + esc(o ? o.name : x.name) + '</b><small>' + esc(x.name) + '</small><button class="btn tz-go raised" aria-label="Porównanie: ' + esc(x.name) + '">' + GO + '</button></div>'; }).join('') + '</div>'; })() + '</div>' +
        '<button class="btn tz-cta" id="tGo">Ćwicz ten czas ' + K('Enter') + '</button></div></section>';
    } else {
      const A = TS_BY[P.a], B = TS_BY[P.b];
      main = '<div class="pz-top"><section class="pz-b"><h2>Jak odróżnić?</h2><ul class="twhen">' + P.how.map(h => '<li>' + esc(h) + '</li>').join('') + '</ul></section>' +
        '<section class="pz-b"><h2>Para przykładów</h2><div class="col" style="gap:0">' + P.pairs.map(x => '<div class="tex inset"><button class="btn small" data-say="' + esc(x[0]) + '" aria-label="Odsłuchaj">' + IC.speaker + '</button><div><div lang="en"><b>' + esc(x[0]) + '</b></div><div class="small-note">' + esc(x[1]) + '</div></div></div>').join('') + '</div></section>' +
        '<button class="btn pz-go" id="tGo"><span>Ćwicz<br>oba czasy</span>' + K('Enter') + '</button></div>' +
        '<section class="pz-low">' + [A, B].map(TT => '<div class="panel raised grow"><h2>' + esc(TT.name) + '</h2>' + tenseTimelineSvg(TT) + summary(TT) + '</div>').join('') + '</section>';
    }
    const name = T ? T.name : P.name;
    app.innerHTML =
      '<div class="wrap tz-lesson">' +
      '<header class="ex-head"><button class="btn" id="back">' + IC.back + ' Czasy ' + K('Esc') + '</button>' +
      '<div class="ex-title"><b style="font-size:26px">' + esc(name) + '</b><span>' + (T ? esc(T.pl) + ' · ' + L[T.lvl] : 'porównanie · ' + L[P.lvl]) + '</span></div>' +
      '<div style="width:60px"></div></header>' + main + '</div>';
    const backTo = () => P && CMP_FROM && TS_BY[CMP_FROM] ? go('tense', CMP_FROM) : go('tenses');
    $('#back').onclick = backTo;
    $$('[data-cmp]').forEach(b => b.onclick = () => { CMP_FROM = T.id; go('tense', b.dataset.cmp); });
    if (T) CMP_FROM = null;
    $('#tGo').onclick = () => startTenseSession(tids, T ? 'Czasy: ' + T.name : P.name);
    $$('[data-say]').forEach(b => b.onclick = () => Speech.speak(b.dataset.say));
    if (P) { // wyrównanie „Budowy” i „Słów-sygnałów” w obu kolumnach porównania (upd273)
      ['.pz-low .twhen', '.pz-low .tform'].forEach(sel => { const el = $$(sel); const h = Math.max(0, ...el.map(x => x.offsetHeight)); el.forEach(x => { x.style.minHeight = h + 'px'; }); });
    }
    if ($('#tMore')) $('#tMore').onclick = async () => {
      const btn = $('#tMore'), msg = $('#tMoreMsg'); btn.disabled = true;
      msg.innerHTML = '<div class="checking"><span class="spinner"></span>AI pisze nowe zdania…</div>';
      try {
        const raw = await AI.makeTenseItems(T.name, L[Math.max(T.lvl, levels().grammar)], 12, (tenseItems().byT[T.id] || []).map(x => x.full));
        msg.innerHTML = '<div class="checking"><span class="spinner"></span>AI sprawdza zdania (drugi raz, niezależnie)…</div>';
        const full = x => String(x.before).replace(/\s*$/, ' ').replace(/^ $/, '') + x.answer + (/^[\s.,!?;:]/.test(x.after) ? '' : ' ') + x.after;
        const chk = await AI.checkSentences(raw.map(x => ({ s: full(x), word: x.answer, note: 'ćwiczenie na czas ' + T.name + ', luka: „' + x.answer + '”; błędne opcje: ' + x.wrong.slice(0, 3).join(', ') + ' — zdanie jest złe także wtedy, gdy któraś z błędnych opcji też pasuje albo gdy kontekst nie wymusza czasu ' + T.name })));
        const out = raw.filter((x, i) => chk[i] && chk[i].ok).slice(0, 10);
        if (!out.length) throw new Error('żadne z nowych zdań nie przeszło kontroli — spróbuj jeszcze raz.');
        const ex = D().tenseExtra = D().tenseExtra || {};
        ex[T.id] = (ex[T.id] || []).concat(out.map(x => ({ before: String(x.before), after: String(x.after), base: String(x.base), answer: String(x.answer), wrong: x.wrong.slice(0, 3).map(String), pl: String(x.pl), signal: String(x.signal || ''), why: String(x.why) })));
        TS_ITEMS = null; progress(); Store.save();
        if (screen === 'tense') { renderTenseLesson(id); toast('Dodano ' + out.length + ' nowych zdań (odrzucono ' + (raw.length - out.length) + ' słabszych).'); }
      } catch (e) { if (msg) msg.innerHTML = '<span class="status bad">' + esc(AI.humanError(e)) + '</span>'; btn.disabled = false; }
    };
    keyHandler = e => {
      if (e.key === 'Escape') { e.preventDefault(); backTo(); return; }
      if (e.key === 'Enter' && !onButton()) { e.preventDefault(); $('#tGo').click(); }
    };
    nmod({ fn: 'tense', title: name, sub: T ? T.pl + ' · ' + L[T.lvl] : 'porównanie · ' + L[P.lvl], backTip: P && CMP_FROM && TS_BY[CMP_FROM] ? 'Lekcja' : 'Czasy' }, () => renderTenseLesson(id)); // upd407
  }


  /* ================= ROZMOWA Z AI ================= */
  const TALK_SCENES = [
    { id: 'support', title: 'Infolinia: laptop nie działa', role: "You are Sam, a friendly but busy customer support agent at a laptop company's helpline. The customer's laptop won't turn on. Ask for details (model, when it started, warranty, order number) and suggest solutions before agreeing to a repair or replacement.", goal: 'Wyjaśnij problem i załatw naprawę albo wymianę laptopa.' },
    { id: 'interview', title: 'Rozmowa o pracę', role: 'You are Olivia, an HR manager at a tech company, interviewing the candidate. Ask typical interview questions one at a time: experience, strengths, why this company, a problem they solved, questions for you.', goal: 'Przedstaw swoje doświadczenie i odpowiedz na pytania rekrutera.' },
    { id: 'project', title: 'Opowiedz o swojej pracy', role: "You are Tom, a curious British engineer the learner met at a meetup. Ask about the learner's job and what they are working on now, show real interest and ask follow-up questions.", goal: 'Opowiedz, czym się zajmujesz i nad czym teraz pracujesz.' },
    { id: 'hotel', title: 'Hotel: zameldowanie', role: 'You are a receptionist at a hotel in London. The guest is checking in, but there is a mistake with the booking (wrong dates). Be polite, explain and offer options.', goal: 'Zamelduj się i rozwiąż problem z rezerwacją.' },
    { id: 'doctor', title: 'U lekarza', role: 'You are Dr Wilson, a family doctor in the UK. The patient feels unwell. Ask about symptoms, how long, temperature, medicines, then give simple advice.', goal: 'Opisz objawy i dowiedz się, co masz robić.' },
    { id: 'restaurant', title: 'Restauracja', role: "You are a waiter in a busy restaurant. Greet the guest, take the order, answer questions about dishes (ingredients, allergies), recommend today's special.", goal: 'Zamów jedzenie i dopytaj o skład dania.' },
    { id: 'refund', title: 'Sklep: reklamacja', role: 'You are a shop assistant in an electronics store. The customer wants to return headphones that stopped working. Ask for the receipt and what happened; first offer a repair, agree to a refund only if the customer asks politely and clearly.', goal: 'Zwróć wadliwe słuchawki i odzyskaj pieniądze.' },
    { id: 'smalltalk', title: 'Small talk na konferencji', role: 'You are Priya, a software engineer at a tech conference, chatting with the person next to you during the coffee break: talks you liked, where you are from, work, travel.', goal: 'Porozmawiaj swobodnie i wymień się kontaktami.' },
    { id: 'free', title: 'Dowolny temat', role: null, goal: 'Porozmawiaj swobodnie na wybrany temat.' }
  ];
  let TK = null;
  /* czas w Rozmowie liczy wspólny licznik (TIME_MOD) */
  function stopTalkAudio() { if (TK && TK.listening) Recog.stop(); if (window.speechSynthesis) speechSynthesis.cancel(); }
  function talkRate(slow) { return (D().settings.rate || 0.95) * (LISTEN_RATE[TK ? TK.lvl : 2] || 1) * (slow ? 0.75 : 1); }
  function wordsCount(s) { return String(s).trim().split(/\s+/).filter(Boolean).length; }
  function renderTalk() {
    S = null; stopReading();
    if (!TK || TK.phase === 'pick') return renderTalkPick();
    if (TK.phase === 'chat') return renderTalkChat();
    return renderTalkSummary();
  }
  function talkHistChart(list) {
    const xs = list.slice(-12);
    if (xs.length < 2) return '';
    const max = Math.max(4, Math.max.apply(null, xs.map(x => x.avgWords || 0)));
    const W = 560, H = 120, bw = Math.min(36, (W - 40) / xs.length - 8);
    let svg = '<svg viewBox="0 0 ' + W + ' ' + (H + 30) + '" class="lines" role="img" aria-label="Średnia długość wypowiedzi w kolejnych rozmowach">';
    [0, 0.5, 1].forEach(f => { const y = 10 + H - f * H; svg += '<line x1="30" x2="' + W + '" y1="' + y + '" y2="' + y + '" stroke="#CFCAC2"/><text x="24" y="' + (y + 4) + '" text-anchor="end" font-size="11" fill="#5F5B55">' + Math.round(f * max) + '</text>'; });
    xs.forEach((x, i) => {
      const h = (x.avgWords || 0) / max * H, cx = 40 + i * ((W - 50) / xs.length);
      svg += '<rect x="' + cx.toFixed(1) + '" y="' + (10 + H - h).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(2, h).toFixed(1) + '" rx="4" fill="#789E66"><title>' + esc(x.title) + ': średnio ' + (x.avgWords || 0) + ' słów na wypowiedź</title></rect>';
      svg += '<text x="' + (cx + bw / 2).toFixed(1) + '" y="' + (H + 26) + '" text-anchor="middle" font-size="10" fill="#5F5B55">' + new Date(x.at).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' }) + '</text>';
    });
    return '<div class="small-note">Średnio słów na wypowiedź — im dłuższe, tym swobodniej mówisz:</div>' + svg + '</svg>';
  }
  function renderTalkPick() {
    const ai = AI.enabled();
    if (!TK) TK = { phase: 'pick', lvl: levels().speaking };
    const list = D().convos || [];
    const recent = list.slice(-6).reverse();
    app.innerHTML =
      '<div class="wrap narrow">' + backHeader('Rozmowa', 'scenki z AI — mów albo pisz, liczy się, żeby się dogadać') +
      (!ai ? '<section class="note raised"><div class="ic inset">' + IC.lock + '</div><div class="tx"><b>Rozmowa wymaga klucza API</b><span>Rozmówcę gra AI. Dodaj klucz w ustawieniach.</span></div><button class="btn primary" id="toSet">Ustawienia</button></section>' : '') +
      (!Recog.supported() ? '<section class="note raised"><div class="ic inset">' + IC.alert + '</div><div class="tx"><b>Mikrofon niedostępny</b><span>Ta przeglądarka nie rozpoznaje mowy — możesz rozmawiać, pisząc. Głosem działa w Chrome i Edge.</span></div></section>' : '') +
      '<section class="set-card raised"><div class="row between"><h2>Wybierz scenkę</h2><div class="lvl-pills" role="group" aria-label="Poziom rozmówcy">' + L.map((l, i) => '<button class="btn pill small' + (TK.lvl === i ? ' pressed' : '') + '" data-lv="' + i + '">' + l + '</button>').join('') + '</div></div>' +
      '<div class="topics">' + TALK_SCENES.map((sc, i) => '<button class="btn topic raised scene" data-scene="' + i + '"' + (ai ? '' : ' disabled') + '><span class="num-key">' + (i + 1) + '</span><b>' + esc(sc.title) + '</b><small>' + esc(sc.goal) + '</small></button>').join('') + '</div>' +
      '<div class="field"><label for="tkTopic">Dowolny temat</label><div class="ctl"><input id="tkTopic" class="txt" autocomplete="off" placeholder="np. przyszłość samochodów elektrycznych"' + (ai ? '' : ' disabled') + '><button class="btn primary" id="tkFree"' + (ai ? '' : ' disabled') + '>Rozmawiaj</button></div></div>' +
      '<label class="check"><input type="checkbox" id="tkAuto"' + (D().talkAutoSend !== false ? ' checked' : '') + '> Wysyłaj od razu po wypowiedzi (bez poprawiania tekstu)</label>' +
      (TK.err ? '<div class="status bad">' + esc(TK.err) + '</div>' : '') + '</section>' +
      (recent.length ? '<section class="set-card raised"><h2>Ostatnie rozmowy</h2>' + talkHistChart(list) + '<div class="col" style="gap:10px">' +
        recent.map(x => '<div class="list-item inset"><div style="min-width:0"><span class="w" style="font-size:17px">' + esc(x.title) + '</span><div class="small-note">' + new Date(x.at).toLocaleDateString('pl-PL') + ' · ' + L[x.lvl] + ' · ' + x.turns + ' wypowiedzi · śr. ' + x.avgWords + ' słów' + (x.goal ? ' · cel ✓' : '') + '</div></div>' +
          (x.score != null ? '<b>' + x.score + '%</b>' : '') + '</div>').join('') + '</div></section>' : '') +
      '</div>';
    $('#back').onclick = () => { TK = null; go('home'); };
    if ($('#toSet')) $('#toSet').onclick = () => go('settings');
    $$('[data-lv]').forEach(b => b.onclick = () => { TK.lvl = +b.dataset.lv; renderTalkPick(); });
    $('#tkAuto').onchange = e => { D().talkAutoSend = e.target.checked; Store.save(); };
    $$('[data-scene]').forEach(b => b.onclick = () => { const sc = TALK_SCENES[+b.dataset.scene]; if (sc.id === 'free') { $('#tkTopic').focus(); return; } startTalk(sc); });
    const free = () => { const v = $('#tkTopic').value.trim(); if (!v) { shake($('#tkTopic')); $('#tkTopic').focus(); return; } startTalk(TALK_SCENES[TALK_SCENES.length - 1], v); };
    $('#tkFree').onclick = free;
    $('#tkTopic').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); free(); } };
    keyHandler = e => {
      if (e.key === 'Escape') { e.preventDefault(); if (typingInField()) document.activeElement.blur(); else { TK = null; go('home'); } return; }
      if (!ai || typingInField() || e.altKey || e.ctrlKey || e.metaKey) return;
      if (/^[1-9]$/.test(e.key)) { e.preventDefault(); const b = $('[data-scene="' + (+e.key - 1) + '"]'); if (b) b.click(); }
    };    nmod({ fn: 'talk', mode: 'pick' }, () => renderTalkPick()); // upd408
  }
  function startTalk(scene, topic) {
    const sc = Object.assign({}, scene);
    if (sc.id === 'free') { sc.role = 'You are Alex, a friendly and curious conversation partner. Talk with the learner about: ' + topic + '. Share interesting facts and your opinions, and ask questions.'; sc.title = 'Temat: ' + topic; sc.goal = 'Porozmawiaj swobodnie: ' + topic + '.'; }
    TK = { phase: 'chat', scene: sc, lvl: TK ? TK.lvl : levels().speaking, msgs: [], busy: false, listening: false, interim: '', hints: null, hintBusy: false, err: '', goalDone: false, hintsUsed: 0, tr: {}, trBusy: false, started: Date.now(), draft: '' };
    renderTalkChat();
    talkAiTurn();
  }
  async function talkAiTurn() {
    const X = TK; if (!X) return;
    X.busy = true; X.err = ''; renderTalkChat();
    try {
      const r = await AI.talkTurn(X.scene, L[X.lvl], X.msgs);
      if (TK !== X) return;
      if (!X.used) { X.used = 1; bumpUse('talk'); }
      const lastMe = X.msgs.length && X.msgs[X.msgs.length - 1].role === 'me' ? X.msgs[X.msgs.length - 1] : null;
      if (lastMe) lastMe.ok = r.understood;
      if (r.goalDone && !X.goalDone) { X.goalDone = true; Sound.play('combo'); }
      X.msgs.push({ role: 'ai', text: r.reply || '…' });
      X.busy = false;
      if (screen === 'talk') { renderTalkChat(); Speech.speakOne(r.reply, talkRate(false)); }
    } catch (e) {
      if (TK !== X) return;
      X.busy = false; X.err = AI.humanError(e);
      if (screen === 'talk') renderTalkChat();
    }
  }
  function talkSend(text) {
    const X = TK; if (!X || X.busy || X.phase !== 'chat') return;
    text = String(text || '').trim();
    if (!text) { shake($('#tkIn')); return; }
    stopTalkAudio();
    X.msgs.push({ role: 'me', text });
    X.hints = null; X.draft = '';
    talkAiTurn();
  }
  function talkMic() {
    const X = TK; if (!X || X.phase !== 'chat' || X.busy) return;
    if (X.listening) { Recog.stop(); return; }
    if (window.speechSynthesis) speechSynthesis.cancel();
    const inp = $('#tkIn'); if (inp) X.draft = inp.value;
    X.listening = true; X.interim = ''; X.err = ''; renderTalkChat();
    Recog.listen({
      silenceMs: 3000,
      onInterim: t => { if (TK !== X) return; X.interim = t; const el = $('#tkInterim'); if (el) el.textContent = t; },
      onResult: alts => {
        if (TK !== X) return;
        X.listening = false; X.interim = '';
        const t = alts[0] || '';
        if (D().talkAutoSend !== false) talkSend(t);
        else { X.draft = t; renderTalkChat(); const el = $('#tkIn'); if (el) el.focus(); }
      },
      onError: err => { if (TK !== X) return; X.listening = false; X.interim = ''; if (err !== 'aborted') X.err = recogMsg(err); renderTalkChat(); }
    });
  }
  async function talkHintGet() {
    const X = TK; if (!X || X.busy || X.hintBusy || !X.msgs.length) return;
    X.hintBusy = true; X.hintsUsed++; renderTalkChat();
    try { X.hints = await AI.talkHint(X.scene, L[X.lvl], X.msgs); }
    catch (e) { X.err = AI.humanError(e); }
    X.hintBusy = false;
    if (TK === X && screen === 'talk') renderTalkChat();
  }
  async function talkTranslateLast() {
    const X = TK; if (!X) return;
    let idx = -1; for (let i = X.msgs.length - 1; i >= 0; i--) if (X.msgs[i].role === 'ai') { idx = i; break; }
    if (idx < 0 || X.tr[idx] || X.trBusy) return;
    X.trBusy = true; renderTalkChat();
    try { X.tr[idx] = await AI.translateSentence(X.msgs[idx].text, ''); }
    catch (e) { X.err = AI.humanError(e); }
    X.trBusy = false;
    if (TK === X && screen === 'talk') renderTalkChat();
  }
  function talkRepeatSlow() {
    const X = TK; if (!X) return;
    for (let i = X.msgs.length - 1; i >= 0; i--) if (X.msgs[i].role === 'ai') { Speech.speakOne(X.msgs[i].text, talkRate(true)); return; }
  }
  function renderTalkChat() {
    const X = TK;
    const meN = X.msgs.filter(m => m.role === 'me').length;
    const chat = X.msgs.map((m, i) => m.role === 'ai'
      ? '<div class="bub ai"><div class="bt" lang="en">' + esc(m.text) + '</div>' + (X.tr[i] ? '<div class="btr">' + esc(X.tr[i]) + '</div>' : '') + '<button class="btn small bsay" data-say="' + i + '" aria-label="Odsłuchaj">' + IC.speaker + '</button></div>'
      : '<div class="bub me' + (m.ok === false ? ' unclear' : '') + '"><div class="bt" lang="en">' + esc(m.text) + '</div>' + (m.ok === false ? '<div class="btr">rozmówca nie był pewien, o co chodzi</div>' : '') + '</div>').join('') +
      (X.busy ? '<div class="bub ai typing"><span></span><span></span><span></span></div>' : '');
    const draft = X.draft || '';
    app.innerHTML =
      '<div class="wrap narrow talk-wrap">' +
      '<header class="ex-head"><button class="btn" id="tkEnd">' + IC.back + ' Zakończ ' + K('Esc') + '</button>' +
      '<div class="ex-title" style="min-width:0"><b>' + esc(X.scene.title) + '</b><span>rozmówca na poziomie ' + L[X.lvl] + ' · Twoje wypowiedzi: ' + meN + '</span></div>' +
      '<div class="goal-pill ' + (X.goalDone ? 'done' : 'inset') + '">' + (X.goalDone ? IC.check + ' Cel osiągnięty' : 'Cel: ' + esc(X.scene.goal)) + '</div></header>' +
      '<section class="chat raised" id="tkChat" aria-live="polite">' + chat + '</section>' +
      (X.err ? '<div class="fb bad" role="status">' + IC.alert + '<span>' + esc(X.err) + (X.msgs.length && X.msgs[X.msgs.length - 1].role === 'me' ? ' <button class="btn small" id="tkRetry">Spróbuj ponownie</button>' : (!X.msgs.length ? ' <button class="btn small" id="tkRetry">Spróbuj ponownie</button>' : '')) + '</span></div>' : '') +
      (X.hints ? '<section class="hints"><div class="small-note">Możesz powiedzieć na przykład (kliknij, żeby wstawić):</div>' + X.hints.map((h, i) => '<button class="btn hint-opt" data-hint="' + i + '"><span lang="en">' + esc(h.en) + '</span><small>' + esc(h.pl) + '</small></button>').join('') + '</section>' : X.hintBusy ? '<div class="checking"><span class="spinner"></span>Szukam podpowiedzi…</div>' : '') +
      '<section class="composer raised">' +
      (Recog.supported() ? '<button class="btn mic-talk' + (X.listening ? ' on primary' : '') + '" id="tkMic" aria-label="' + (X.listening ? 'Zatrzymaj' : 'Mów (Spacja)') + '"' + (X.busy ? ' disabled' : '') + '>' + IC.micSm + '</button>' : '') +
      '<div class="tk-in">' + (X.listening ? '<div class="interim inset deep" id="tkInterim">' + esc(X.interim || 'Słucham… mów po angielsku') + '</div>'
        : '<input id="tkIn" class="txt" autocomplete="off" spellcheck="true" placeholder="' + (Recog.supported() ? 'Spacja = mów · albo pisz tutaj (polskie słowo też można)' : 'Pisz po angielsku (polskie słowo też można)') + '" value="' + esc(draft) + '"' + (X.busy ? ' disabled' : '') + '>') + '</div>' +
      '<button class="btn primary" id="tkSend"' + (X.busy || X.listening ? ' disabled' : '') + '>Wyślij ' + K('Enter') + '</button></section>' +
      '<div class="row center talk-tools"><button class="btn small" id="tkHint"' + (X.busy || !X.msgs.length ? ' disabled' : '') + '>Podpowiedź ' + K('Alt+P') + '</button>' +
      '<button class="btn small" id="tkSlow">Powtórz wolniej ' + K('Alt+S') + '</button>' +
      '<button class="btn small" id="tkTr"' + (X.trBusy ? ' disabled' : '') + '>Co powiedział? ' + K('Alt+T') + '</button></div>' +
      '</div>';
    const ch = $('#tkChat'); if (ch) ch.scrollTop = ch.scrollHeight;
    const on = (sel, fn) => { const el = $(sel); if (el) el.onclick = fn; };
    on('#tkEnd', endTalk);
    on('#tkMic', talkMic);
    on('#tkSend', () => talkSend($('#tkIn') ? $('#tkIn').value : ''));
    on('#tkHint', talkHintGet);
    on('#tkSlow', talkRepeatSlow);
    on('#tkTr', talkTranslateLast);
    on('#tkRetry', () => { X.err = ''; talkAiTurn(); });
    $$('[data-say]').forEach(b => b.onclick = () => Speech.speakOne(X.msgs[+b.dataset.say].text, talkRate(false)));
    $$('[data-hint]').forEach(b => b.onclick = () => { X.draft = X.hints[+b.dataset.hint].en; renderTalkChat(); const el = $('#tkIn'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } });
    const inp = $('#tkIn');
    if (inp) {
      inp.oninput = () => { X.draft = inp.value; };
      inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); talkSend(inp.value); } };
      if (X.draft) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    }
    keyHandler = e => {
      if (e.repeat) return;
      if (e.key === 'Escape') { e.preventDefault(); if (typingInField() && document.activeElement.value) { document.activeElement.blur(); return; } if (X.listening) { Recog.stop(); return; } endTalk(); return; }
      if (altKey(e, 'KeyP')) { e.preventDefault(); talkHintGet(); return; }
      if (altKey(e, 'KeyS')) { e.preventDefault(); talkRepeatSlow(); return; }
      if (altKey(e, 'KeyT')) { e.preventDefault(); talkTranslateLast(); return; }
      if ((e.code === 'Space' && !typingInField()) || altKey(e, 'KeyM')) { if (Recog.supported()) { e.preventDefault(); talkMic(); } return; }
      if (!typingInField() && !e.altKey && !e.ctrlKey && !e.metaKey && e.key.length === 1 && inp) inp.focus();
    };
    nmod({ fn: 'talk', mode: 'chat' }, () => renderTalkChat()); // upd408
  }
  async function endTalk() {
    const X = TK; if (!X) return;
    stopTalkAudio();
    const me = X.msgs.filter(m => m.role === 'me');
    if (!me.length) { TK = { phase: 'pick', lvl: X.lvl }; renderTalk(); return; }
    X.phase = 'sumload'; X.sum = null; X.sumErr = '';
    renderTalkSummary();
    try { X.sum = await AI.talkSummary(X.scene, L[X.lvl], X.msgs); X.sum._m = AI.lastModel(); }
    catch (e) { X.sumErr = AI.humanError(e); }
    if (TK !== X) return;
    finishTalkStats(X);
    X.phase = 'summary';
    if (screen === 'talk') renderTalkSummary();
  }
  function finishTalkStats(X) {
    if (X.saved) return;
    X.saved = true;
    const me = X.msgs.filter(m => m.role === 'me');
    const avg = Math.round(me.reduce((a, m) => a + wordsCount(m.text), 0) / me.length * 10) / 10;
    const goal = X.goalDone || !!(X.sum && X.sum.goalDone);
    const t = Store.today();
    const xp = Math.min(100, me.length * 5) + (goal ? 20 : 0);
    D().xp += xp; t.xp += xp;
    // upd361: Rozmowa nie wpływa na poziom ani trafność Mówienia — rozpoznawanie Google zgaduje słowa z kontekstu
    D().convos = D().convos || [];
    D().convos.push({ at: Date.now(), id: X.scene.id, title: X.scene.title, lvl: X.lvl, turns: me.length, avgWords: avg, hints: X.hintsUsed, goal, score: X.sum ? X.sum.score : null, msgs: X.msgs.map(m => ({ r: m.role, t: m.text })) });
    if (D().convos.length > 100) D().convos.splice(0, D().convos.length - 100);
    D().convos.forEach((c, i, a) => { if (i < a.length - 20) delete c.msgs; });
    D().typesPlayed = D().typesPlayed || {}; D().typesPlayed.talk = 1;
    X.xp = xp; X.avg = avg; X.goalFinal = goal;
    progress();
    X.newBadges = checkBadges();
    Store.save(); syncAfterSession();
    Sound.play(goal ? 'combo' : 'block');
  }
  function renderTalkSummary() {
    const X = TK;
    if (X.phase === 'sumload') {
      app.innerHTML = '<div class="wrap narrow"><main class="ex-card raised"><div class="tag inset">ROZMOWA</div><div class="checking"><span class="spinner"></span>AI przygotowuje podsumowanie rozmowy…</div></main></div>';
      keyHandler = null; HN = false; document.documentElement.dataset.ui = ''; return;
    }
    const Sm = X.sum, me = X.msgs.filter(m => m.role === 'me');
    const added = X.added = X.added || {};
    app.innerHTML =
      '<div class="wrap narrow">' +
      '<header style="text-align:center"><h1 style="font-size:38px">Rozmowa zakończona</h1>' +
      '<p class="muted" style="font-size:18px;margin:6px 0 0">' + esc(X.scene.title) + ' · ' + (X.goalFinal ? '<b class="ok-ink">cel osiągnięty ✓</b>' : 'cel nieosiągnięty') + ' · +' + X.xp + ' XP' + (X.promo ? '<br><b class="pink">' + esc(X.promo) + '</b>' : '') + '</p></header>' +
      '<section class="kpis talk-kpis">' +
      '<div class="kpi raised"><div class="small-note" style="font-size:15px">Zrozumiałość</div><span class="kpi-val">' + (Sm ? Sm.score + '%' : '—') + '</span><div class="bar thin inset"><div style="width:' + (Sm ? Sm.score : 0) + '%;background:#789E66"></div></div></div>' +
      '<div class="kpi raised"><div class="small-note" style="font-size:15px">Twoje wypowiedzi</div><span class="kpi-val">' + me.length + '</span><div class="small-note">niezrozumiane: ' + me.filter(m => m.ok === false).length + '</div></div>' +
      '<div class="kpi raised"><div class="small-note" style="font-size:15px">Średnio słów</div><span class="kpi-val">' + String(X.avg).replace('.', ',') + '</span><div class="small-note">na jedną wypowiedź</div></div>' +
      '<div class="kpi raised"><div class="small-note" style="font-size:15px">Podpowiedzi</div><span class="kpi-val">' + X.hintsUsed + '</span><div class="small-note">im mniej, tym samodzielniej</div></div></section>' +
      (X.sumErr ? '<section class="note raised"><div class="ic inset">' + IC.alert + '</div><div class="tx"><b>Nie udało się przygotować podsumowania</b><span>' + esc(X.sumErr) + '</span></div><button class="btn" id="tkSumRetry">Spróbuj ponownie</button></section>' : '') +
      (Sm ? '<section class="set-card raised"><h2>Ocena ' + aiTag(Sm._m) + '</h2><p style="margin:0;font-size:17px;line-height:1.55">' + qaFmt(Sm.summary) + '</p></section>' +
        '<section class="set-card raised"><h2>Poprawki</h2>' + (Sm.corrections.length ? '<div class="col" style="gap:12px">' + Sm.corrections.map(c => '<div class="list-item inset corr"><div style="min-width:0"><div class="small-note">Powiedziałeś: <s>' + esc(c.you) + '</s></div><div lang="en"><b>' + esc(c.better) + '</b></div><div class="small-note">' + esc(c.why) + '</div></div><button class="btn small" data-csay="' + esc(c.better) + '" aria-label="Odsłuchaj">' + IC.speaker + '</button></div>').join('') + '</div>' : '<p class="small-note" style="margin:0">Bez istotnych błędów — świetnie!</p>') + '</section>' +
        '<section class="set-card raised"><div class="row between"><h2>Zwroty do nauki</h2>' + (Sm.phrases.length ? '<button class="btn small" id="tkAddAll">Dodaj wszystkie ' + K('D') + '</button>' : '') + '</div><div class="col" style="gap:10px">' +
        Sm.phrases.map((p, i) => '<div class="list-item inset"><div style="min-width:0"><span class="w" style="font-size:18px" lang="en">' + esc(p.phrase) + '</span><span class="p"> — ' + esc(p.pl) + '</span><div class="small-note" lang="en">' + esc(p.sentence) + '</div></div>' +
          '<button class="btn small' + (added[i] ? ' done-state' : '') + '" data-padd="' + i + '"' + (added[i] ? ' disabled' : '') + '>' + (added[i] ? '✓ ' + esc(added[i]) : 'Dodaj do nauki') + '</button></div>').join('') + '</div></section>' : '') +
      '<details class="set-card raised transcript"><summary><b>Zapis rozmowy</b></summary><div class="chat flat">' + X.msgs.map(m => '<div class="bub ' + (m.role === 'ai' ? 'ai' : 'me') + '"><div class="bt" lang="en">' + esc(m.text) + '</div></div>').join('') + '</div></details>' +
      '<div class="row center" style="gap:16px">' + (X.scene.topicId && TPX ? '<button class="btn big primary" id="tkTopic">Wróć do tematu ' + K('T') + '</button>' : '') + '<button class="btn big" id="tkHome">Wróć ' + K('Esc') + '</button><button class="btn big" id="tkAgain">Ta sama scenka ' + K('R') + '</button><button class="btn big primary" id="tkNew">Nowa rozmowa ' + K('Enter') + '</button></div></div>';
    const addOne = i => {
      const p = Sm.phrases[i]; if (!p || added[i]) return false;
      const err = addCustom(p.phrase, p.pl, p.sentence, { extra: { fromTalk: true } });
      added[i] = err ? (/już jest w bazie/.test(err) ? 'jest w bazie' : 'nie dodano') : 'dodano';
      return !err;
    };
    $$('[data-padd]').forEach(b => b.onclick = () => { const ok = addOne(+b.dataset.padd); renderTalkSummary(); if (ok) toast('Dodano do nauki.'); });
    $$('[data-csay]').forEach(b => b.onclick = () => Speech.speakOne(b.dataset.csay, talkRate(false)));
    if ($('#tkAddAll')) $('#tkAddAll').onclick = () => { let n = 0; Sm.phrases.forEach((_, i) => { if (addOne(i)) n++; }); renderTalkSummary(); toast(n ? 'Dodano ' + n + ' zwrotów do nauki.' : 'Nic nowego do dodania.'); };
    if ($('#tkSumRetry')) $('#tkSumRetry').onclick = async () => {
      X.phase = 'sumload'; renderTalkSummary();
      try { X.sum = await AI.talkSummary(X.scene, L[X.lvl], X.msgs); X.sum._m = AI.lastModel(); X.sumErr = ''; const rec = (D().convos || []).slice(-1)[0]; if (rec) { rec.score = X.sum.score; rec.goal = rec.goal || X.sum.goalDone; Store.save(); } }
      catch (e) { X.sumErr = AI.humanError(e); }
      X.phase = 'summary'; if (screen === 'talk') renderTalkSummary();
    };
    $('#tkHome').onclick = () => { TK = null; go('home'); };
    $('#tkNew').onclick = () => { TK = { phase: 'pick', lvl: X.lvl }; renderTalk(); };
    if ($('#tkTopic')) $('#tkTopic').onclick = () => { TK = null; go('topic'); };
    $('#tkAgain').onclick = () => { TK = { phase: 'pick', lvl: X.lvl }; const base = TALK_SCENES.find(s2 => s2.id === X.scene.id); if (base && base.id !== 'free') startTalk(base); else startTalk(TALK_SCENES[TALK_SCENES.length - 1], X.scene.title.replace(/^Temat: /, '')); };
    keyHandler = e => {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'Escape') { e.preventDefault(); $('#tkHome').click(); return; }
      if (e.key === 'Enter' && !onButton()) { e.preventDefault(); $('#tkNew').click(); return; }
      if (e.code === 'KeyR') { e.preventDefault(); $('#tkAgain').click(); return; }
      if (e.code === 'KeyT' && $('#tkTopic')) { e.preventDefault(); $('#tkTopic').click(); return; }
      if (e.code === 'KeyD' && $('#tkAddAll')) { e.preventDefault(); $('#tkAddAll').click(); }
    };
    nmod({ fn: 'talk', mode: 'sum' }, () => renderTalkSummary()); // upd408
  }


  /* ================= WYJAŚNIJ DOKŁADNIEJ ================= */
  const EX_BUSY = {}, EX_ERR = {};
  function mistakeCtx(it, fb) {
    fb = fb || {};
    const full = fullSentence(it);
    const ans = fb.ans || fb.heard || fb.picked || '';
    const c = { task: '', sentence: full, correct: full, answer: ans, pl: '', note: fb.expl || '', ok: fb.kind === 'ok' };
    if (it.type === 'tense_c' && S && S.tnOpts) c.options = S.tnOpts.slice();
    else if (it.type === 'choice' && S && S.chOpts) c.options = S.chOpts.slice();
    else if (it.type === 'particle' && S && S.pvOpts) c.options = S.pvOpts.map(o => pvSplit(it.w).verb + ' ' + o);
    if (it.ts) {
      const T = TS_BY[it.ts.tid];
      c.pl = it.ts.pl; c.note = (c.note ? c.note + ' ' : '') + 'Czas: ' + T.name + ' — ' + it.ts.why;
      if (it.type === 'tense_t') { c.task = 'Przetłumacz z polskiego na angielski (ćwiczenie na czasy): "' + it.ts.pl + '"'; if (fb.better) c.note += ' Poprawiona wersja Artura: ' + fb.better; }
      else { c.task = (it.type === 'tense_c' ? 'Wybierz' : 'Wpisz') + ' formę czasownika (' + it.ts.base + ') w zdaniu: "' + it.ts.before + '_____' + it.ts.after + '"'; c.correct = it.ts.correct[0]; }
    } else if (it.type === 'cloze' || it.type === 'choice') { c.task = (it.type === 'choice' ? 'Wybierz z 4 słów' : 'Wpisz') + ' brakujące słowo w zdaniu: "' + it.w.s.replace('_', '_____') + '"'; c.correct = it.w.answers[0]; c.pl = it.w.pl; }
    else if (it.type === 'order') { c.task = ORDER_TASK; }
    else if (it.type === 'error') { c.task = 'Znajdź i popraw błąd w zdaniu: "' + errSentence(it) + '"'; c.correct = it.g.correct; c.note = (c.note ? c.note + ' ' : '') + (it.g.expl || ''); if (fb.m === 'wrongplace' && fb.picked) c.answer = 'wskazał błąd w złym miejscu: „' + fb.picked + '”'; }
    else if (it.type === 'dictation') { c.task = 'Dyktando: zapisz zdanie, które usłyszałeś'; }
    else if (it.type === 'speak') { c.task = 'Powiedz na głos całe zdanie ze słowem „' + it.w.answers[0] + '” (' + it.w.pl + ')'; c.correct = full; }
    else if (it.type === 'translate') { c.task = 'Przetłumacz z polskiego na angielski: "' + it.pl + '"'; c.pl = it.pl; if (fb.better) c.note += ' Poprawiona wersja Artura: ' + fb.better; }
    else if (it.type === 'particle' || it.type === 'pvwrite') { const sp = pvSplit(it.w); c.task = 'Dobierz partykułę do czasownika „' + sp.verb + '” (phrasal verb) w zdaniu: "' + it.w.s.replace('_', sp.verb + ' _____') + '"'; c.correct = it.w.answers[0]; c.pl = it.w.pl; c.answer = ans ? sp.verb + ' ' + ans : ''; }
    return c;
  }
  function explainKey(id, ans) { return id + '|' + U.norm(ans || ''); }
  /* „Wyjaśnij” po każdej odpowiedzi — także dobrej (np. gdy się wahałeś) */
  function explainEligible(fb) { return AI.enabled() && !!fb; }
  function askMode() { const f = S && S.fb; return !!f && !S.exFull && f.kind !== 'idk' && !!((f.points && f.points.length) || f.expl); } // upd337: także ćwiczenia słowne z krótką uwagą AI
  function explainLabel(fb) { return fb && fb.kind === 'ok' && fb.m !== 'ai-ok' ? 'Dlaczego tak? Zapytaj AI ' : 'Wyjaśnij dokładniej '; }
  function curExplainKey(it) { const fb = S.fb || {}; return explainKey(it.id, mistakeCtx(it, fb).answer); }
  function trimExplains() {
    const ex = D().explains = D().explains || {}, ks = Object.keys(ex);
    if (ks.length > 150) ks.sort((a, b) => ex[a].at - ex[b].at).slice(0, ks.length - 150).forEach(k => delete ex[k]);
  }
  async function openExplain(it) {
    if (!S || S.phase !== 'feedback' || !explainEligible(S.fb)) return;
    S.exOpen = true;
    const key = curExplainKey(it), ex = D().explains = D().explains || {};
    if (askMode() && !(ex[key] && ex[key].data)) { // upd335: Dopytaj — od razu pole pytania, bez długiego wyjaśnienia
      const ctx = mistakeCtx(it, S.fb);
      ex[key] = Object.assign(ex[key] || { chat: [] }, { at: Date.now(), title: (ctx.answer ? ctx.answer + ' → ' : '') + ctx.correct, type: TYPES[it.type].title, ctx,
        data: { ask: true, _m: '', pts: (S.fb.points || []).slice(), why: String(S.fb.expl || '').replace(/\*/g, '') + ' ' + (S.fb.points || []).map(x => (x.wrong ? x.wrong + ' → ' : '') + x.right + (x.why ? ' (' + x.why + ')' : '')).join('; '), examples: [], simpler: [], watch: '' } });
    }
    renderExplainPanel(it);
    if (ex[key] && ex[key].data && ex[key].data.ask) { const q = document.getElementById('exQ'); if (q) q.focus(); }
    const el = document.getElementById('explain'); if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    if (ex[key] && ex[key].data) return;
    if (EX_BUSY[key]) return;
    EX_BUSY[key] = true; EX_ERR[key] = ''; renderExplainPanel(it);
    const ctx = mistakeCtx(it, S.fb);
    try {
      const data = await AI.explainMistake(ctx, L[levels().vocab]);
      data._m = AI.lastModel();
      ex[key] = Object.assign(ex[key] || { chat: [] }, { at: Date.now(), title: (ctx.answer ? ctx.answer + ' → ' : '') + ctx.correct, type: TYPES[it.type].title, ctx, data });
      trimExplains(); Store.save();
    } catch (e) { EX_ERR[key] = AI.humanError(e); }
    EX_BUSY[key] = false;
    if (S && cur() && cur().id === it.id && S.phase === 'feedback') renderExplainPanel(it);
  }
  async function askExplain(it, q) {
    q = String(q || '').trim(); if (!q) return;
    const key = curExplainKey(it), ex = D().explains;
    const rec = ex[key]; if (!rec) return;
    if (EX_BUSY[key + '#q']) return;
    rec.pending = q; EX_BUSY[key + '#q'] = true; EX_ERR[key + '#q'] = '';
    renderExplainPanel(it);
    try {
      const a = await AI.discussMistake(rec.ctx, L[levels().vocab], rec.data, rec.chat, q);
      rec.chat.push({ q, a, at: Date.now(), m: AI.lastModel() }); rec.at = Date.now();
      if (rec.chat.length > 20) rec.chat.splice(0, rec.chat.length - 20);
      Store.save();
    } catch (e) { EX_ERR[key + '#q'] = AI.humanError(e); }
    rec.pending = ''; EX_BUSY[key + '#q'] = false;
    if (S && cur() && cur().id === it.id && S.phase === 'feedback') { renderExplainPanel(it); const last = document.querySelector('#explain .qa-item:last-child'); if (last) last.scrollIntoView({ block: 'start', behavior: 'smooth' }); const inp = document.getElementById('exQ'); if (inp) inp.focus({ preventScroll: true }); }
  }
  function explainBodyHtml(rec, opts) {
    const d = rec.data;
    if (d.ask) return ((d.pts || []).length > 2 ? '<ul class="fb-pts ask-pts">' + d.pts.map(x => '<li>' + (x.wrong ? '<s>' + esc(x.wrong) + '</s> → ' : '') + '<b lang="en">' + esc(x.right) + '</b>' + (x.why ? ' — ' + esc(x.why) : '') + '</li>').join('') + '</ul>' : '') + ((rec.chat || []).length ? '<div class="qa">' + rec.chat.map(m => '<div class="qa-item"><div class="q">' + esc(m.q) + '</div><div class="a">' + qaFmt(m.a) + (m.m ? ' <span class="small-note">' + mdlTag(m.m) + '</span>' : '') + '</div></div>').join('') + '</div>' : '');
    const say = t => opts && opts.say ? '<button class="btn small exsay" data-exsay="' + esc(t) + '" aria-label="Odsłuchaj">' + IC.speaker + '</button>' : '';
    return '<div class="ex-sec"><h3>Dlaczego tak</h3><p>' + qaFmt(d.why) + '</p></div>' +
      (d.examples.length ? '<div class="ex-sec"><h3>Przykłady w kontekście</h3>' + d.examples.map(x => '<div class="ex-row">' + say(x.en) + '<div><div lang="en">' + esc(x.en) + '</div><div class="small-note">' + esc(x.pl) + '</div></div></div>').join('') + '</div>' : '') +
      (d.simpler.length ? '<div class="ex-sec"><h3>Prościej / inaczej</h3>' + d.simpler.map(x => '<div class="ex-row">' + say(x.en) + '<div><div lang="en">' + esc(x.en) + '</div><div class="small-note">' + esc(x.pl) + '</div></div></div>').join('') + '</div>' : '') +
      (d.watch ? '<div class="ex-sec watch"><h3>Uważaj</h3><p>' + qaFmt(d.watch) + '</p></div>' : '') +
      ((rec.chat || []).length ? '<div class="qa">' + rec.chat.map(m => '<div class="qa-item"><div class="q">' + esc(m.q) + '</div><div class="a">' + qaFmt(m.a) + (m.m ? ' <span class="small-note">' + mdlTag(m.m) + '</span>' : '') + '</div></div>').join('') + '</div>' : '');
  }
  function renderExplainPanel(it) {
    const el = document.getElementById('explain'); if (!el) return;
    if (!S || !S.exOpen) { el.innerHTML = ''; el.hidden = true; return; }
    el.hidden = false;
    const key = curExplainKey(it), rec = (D().explains || {})[key];
    const draft = (document.getElementById('exQ') || {}).value || '';
    if (EX_BUSY[key] && !(rec && rec.data)) { el.innerHTML = '<div class="checking"><span class="spinner"></span>AI przygotowuje dokładne wyjaśnienie…</div>'; return; }
    if (!rec || !rec.data) { el.innerHTML = '<div class="status bad">' + esc(EX_ERR[key] || 'Brak wyjaśnienia.') + '</div><button class="btn small" id="exRetry">Spróbuj ponownie</button>'; const r = document.getElementById('exRetry'); if (r) r.onclick = () => openExplain(it); return; }
    el.innerHTML = '<div class="row between"><b class="ex-title">' + (rec.data.ask ? 'Dopytaj' : aiTag(rec.data._m) + 'Dokładniej') + '</b><button class="btn small" id="exClose" aria-label="Zwiń">Zwiń ' + K('E') + '</button></div>' +
      (rec.data.keyProblem ? '<div class="fb bad" role="status">' + IC.alert + '<span><b>Uwaga — samo ćwiczenie wygląda na błędne.</b> ' + esc(rec.data.keyProblem) + ' <button class="btn small" id="exRep">Popraw zdanie ' + K('X') + '</button></span></div>' : '') +
      explainBodyHtml(rec, { say: true }) +
      (rec.pending ? '<div class="qa"><div class="qa-item"><div class="q">' + esc(rec.pending) + '</div></div></div><div class="checking"><span class="spinner"></span>AI odpowiada…</div>' : '') +
      (EX_ERR[key + '#q'] ? '<div class="status bad">' + esc(EX_ERR[key + '#q']) + '</div>' : '') +
      '<div class="ans-row ex-ask"><input id="exQ" class="txt" autocomplete="off" placeholder="Dopytaj albo napisz, co masz na myśli — np. „a czy mogę powiedzieć…?”" value="' + esc(draft) + '"' + (rec.pending ? ' disabled' : '') + '><button class="btn small primary" id="exSend"' + (rec.pending ? ' disabled' : '') + '>Zapytaj</button></div>' +
      '<div class="small-note">' + K('Enter') + ' w polu wysyła pytanie · ' + K('Esc') + ' wychodzi z pola · rozmowa zapisuje się w Dzienniku błędów</div>' +
      (rec.data.ask ? '<button class="btn small ex-topic" id="exFull">Pełne wyjaśnienie z przykładami</button> ' : '') + (AI.enabled() && !it.topic && !S.topicId ? '<button class="btn small ex-topic" id="exTopic">Rozszerz temat → przykłady, ćwiczenia, rozmowa ' + K('R') + '</button>' : '');
    if (document.getElementById('exTopic')) document.getElementById('exTopic').onclick = () => openTopic(it);
    if (document.getElementById('exFull')) document.getElementById('exFull').onclick = () => { const k = curExplainKey(it), r = (D().explains || {})[k]; if (r) delete r.data; S.exFull = true; openExplain(it); };
    el.querySelectorAll('[data-exsay]').forEach(b => b.onclick = () => Speech.speak(b.dataset.exsay));
    document.getElementById('exClose').onclick = () => { S.exOpen = false; renderExplainPanel(it); };
    if (document.getElementById('exRep')) document.getElementById('exRep').onclick = () => reportOpen(it);
    const q = document.getElementById('exQ');
    const send = () => { const v = q.value; q.value = ''; askExplain(it, v); };
    document.getElementById('exSend').onclick = send;
    q.onkeydown = e => {
      if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); send(); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); q.blur(); }
      else e.stopPropagation();
    };
  }
  function explainList() {
    const seen = {};
    return Object.values(D().explains || {}).filter(r => r.data && !(r.data.ask && !(r.chat || []).length)).sort((a, b) => b.at - a.at).filter(r => { const k = r.title + '|' + ((r.ctx && r.ctx.sentence) || ''); if (seen[k]) return false; seen[k] = 1; return true; }).slice(0, 30);
  }
  function explainsHtml() {
    const list = explainList();
    if (!list.length) return '';
    return '<section class="list-card raised"><h2 style="font-size:22px">Zapisane wyjaśnienia</h2><p class="small-note" style="margin:0">Kliknij, żeby rozwinąć. Nowe powstają przyciskiem „Wyjaśnij dokładniej” po błędzie.</p>' +
      list.map(r => '<details class="exsaved inset"><summary><b>' + esc(r.title) + '</b> <span class="small-note">· ' + esc(r.type || '') + ' · ' + new Date(r.at).toLocaleDateString('pl-PL') + ((r.chat || []).length ? ' · ' + r.chat.length + ' pyt.' : '') + '</span></summary>' +
        (r.ctx && r.ctx.sentence ? '<div class="small-note" lang="en" style="margin:6px 0">' + esc(r.ctx.sentence) + '</div>' : '') + explainBodyHtml(r, {}) + '</details>').join('') + '</section>';
  }


  /* ================= TRUDNOŚĆ ZDAŃ (adaptacyjna) ================= */
  const SENT_TYPES = { order: 1, dictation: 1, speak: 1, translate: 1, particle: 1, pvwrite: 1, error: 1, tense_c: 1, tense_w: 1, tense_t: 1 };
  const SIMPLIFY_TYPES = { order: 1, dictation: 1, speak: 1, translate: 1, particle: 1, pvwrite: 1, tense_c: 1, tense_w: 1, tense_t: 1 };
  let WORD_LVL = null;
  const DIFF_CACHE = {};
  function wordLevelMap() {
    if (WORD_LVL) return WORD_LVL;
    WORD_LVL = {};
    WORDS.list.forEach(w => w.answers.forEach(a => { const k = a.toLowerCase(); if (k.indexOf(' ') < 0 && (WORD_LVL[k] == null || w.lvl < WORD_LVL[k])) WORD_LVL[k] = w.lvl; }));
    return WORD_LVL;
  }
  const FUNC_WORDS = new Set('a an the and or but so to of in on at for with from by as is are was were be been being am do does did have has had i you he she it we they me him her us them my your his its our their this that these those there here not no yes can could will would shall should may might must if when while than then very too also just only all some any much many more most what who which where why how up down out off over into about after before'.split(' '));
  function sentDifficulty(text) {
    text = String(text || '');
    if (DIFF_CACHE[text]) return DIFF_CACHE[text];
    const toks = (text.match(/[A-Za-z']+/g) || []).map(t => t.toLowerCase());
    const n = toks.length;
    const lenS = n <= 6 ? 1 : n <= 9 ? 2 : n <= 13 ? 3 : n <= 18 ? 4 : 5;
    const map = wordLevelMap();
    const lv = [];
    toks.forEach(t => {
      if (FUNC_WORDS.has(t)) return;
      const base = t.replace(/'s$/, '');
      let v = map[base];
      if (v == null) for (const suf of ['s', 'es', 'ed', 'd', 'ing', 'ly', 'er', 'est']) { if (base.endsWith(suf) && map[base.slice(0, -suf.length)] != null) { v = map[base.slice(0, -suf.length)]; break; } }
      if (v == null && base.length >= 9) v = 3;
      if (v != null) lv.push(v);
    });
    lv.sort((a, b) => a - b);
    const vocS = lv.length ? lv[Math.min(lv.length - 1, Math.floor(lv.length * 0.8))] + 1 : 1;
    const markers = (text.match(/\b(which|who|whom|whose|although|though|whereas|unless|whether|because|since|until|despite|however|therefore)\b/gi) || []).length + (text.match(/,/g) || []).length * 0.5;
    const adv = (text.match(/\b(had been|has been|have been|will have|would have|could have|should have|might have|being)\b/gi) || []).length;
    const d = Math.max(1, Math.min(5, Math.round((lenS + vocS) / 2 + Math.min(1.5, markers * 0.5 + adv * 0.5))));
    DIFF_CACHE[text] = d;
    return d;
  }
  function itemDiff(it) { return it && SENT_TYPES[it.type] ? sentDifficulty(fullSentence(it)) : 0; }
  function sentLevel() {
    if (!D().sentLvl) { D().sentLvl = Math.max(1, Math.min(5, overallLevel())); D().sentLvlHist = [{ at: Date.now(), lvl: D().sentLvl }]; }
    return D().sentLvl;
  }
  /* kolejność nowych zdań: najpierw na poziomie, potem trochę łatwiejsze, potem o stopień trudniejsze; trudniejsze czekają */
  function sortByDiff(ids, strict) {
    const L2 = sentLevel();
    const scored = ids.map((id, i) => { const d = itemDiff(itemFor(id)); return { id, i, d, k: !d ? 0 : d <= L2 ? (L2 - d) * 0.6 : (d - L2) * 1.5 }; });
    const ok = strict ? scored.filter(x => !x.d || x.d <= L2 + 1) : scored;
    return ok.sort((a, b) => a.k - b.k || a.i - b.i).map(x => x.id);
  }
  function diffLabel(d) { return d <= 2 ? 'ŁATWE' : d === 3 ? 'ŚREDNIE' : 'TRUDNE'; }
  function pushSentHist(ok) {
    const h = D().sentHist = D().sentHist || [];
    h.push(ok ? 1 : 0); if (h.length > 40) h.splice(0, h.length - 40);
    const L2 = sentLevel(), acc = k => h.slice(-k).reduce((a, b) => a + b, 0) / k;
    let msg = '';
    if (h.length >= 20 && acc(20) >= 0.85 && L2 < 5) { D().sentLvl = L2 + 1; msg = 'Dobrze Ci idzie — poziom zdań ' + (L2 + 1) + '/5: będą trochę dłuższe i bardziej złożone.'; }
    else if (h.length >= 15 && acc(15) <= 0.55 && L2 > 1) { D().sentLvl = L2 - 1; msg = 'Zdania były za trudne — poziom zdań ' + (L2 - 1) + '/5: przez chwilę dostaniesz prostsze.'; }
    if (msg) { D().sentHist = []; (D().sentLvlHist = D().sentLvlHist || []).push({ at: Date.now(), lvl: D().sentLvl }); if (D().sentLvlHist.length > 200) D().sentLvlHist.splice(0, 50); setTimeout(() => toast(msg), 900); }
  }
  function sentLevelHtml() {
    const L2 = sentLevel(), h = D().sentLvlHist || [], hist2 = D().sentHist || [];
    const acc = hist2.length ? Math.round(hist2.slice(-20).reduce((a, b) => a + b, 0) / Math.min(20, hist2.length) * 100) : null;
    let spark = '';
    if (h.length >= 2) {
      const t0 = h[0].at, t1 = Math.max(Date.now(), t0 + U.DAY), W = 260, H = 50, x = t => 4 + (t - t0) / (t1 - t0) * (W - 8), y = v => H - 4 - (v - 1) / 4 * (H - 8);
      let d = 'M' + x(h[0].at).toFixed(1) + ' ' + y(h[0].lvl).toFixed(1);
      h.slice(1).forEach(e => { d += ' H' + x(e.at).toFixed(1) + ' V' + y(e.lvl).toFixed(1); });
      d += ' H' + x(t1).toFixed(1);
      spark = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="spark" role="img" aria-label="Poziom zdań w czasie"><path d="' + d + '" fill="none" stroke="#789E66" stroke-width="2.5"/></svg>';
    }
    return '<div class="sentlvl inset"><div><b>Poziom zdań: ' + L2 + '/5</b><div class="small-note">dobierany do tego, jak Ci idzie' + (acc != null ? ' · ostatnio ' + acc + '% dobrze' : '') + ' (≥85% → trudniejsze, ≤55% → prostsze)</div></div>' + spark + '</div>';
  }
  /* ================= ROZSZERZ TEMAT: omówienie + ćwiczenia poboczne + rozmowa ================= */
  let TPX = null; // { tid, ret: przerwana sesja, busy, err }
  function topicItem(rest) {
    const j = rest.lastIndexOf(':'), T = (D().topics || {})[rest.slice(0, j)], x = T && T.items[+rest.slice(j + 1)];
    if (!x) return null;
    const base = { id: 'tp:' + rest, lvl: levels().vocab, topic: T.id, fromText: T.title };
    if (x.kind === 'cloze') {
      const k = x.en.toLowerCase().indexOf(x.answer.toLowerCase());
      if (k < 0) return null;
      return Object.assign(base, { type: 'cloze', w: { answers: [x.en.substr(k, x.answer.length)], pl: x.answer_pl || '', s: x.en.slice(0, k) + '_' + x.en.slice(k + x.answer.length) } });
    }
    return Object.assign(base, { type: x.kind === 'translate' ? 'translate' : x.kind === 'dictation' ? 'dictation' : 'order', w: { answers: [''], pl: '', s: '_' + x.en }, pl: x.kind === 'translate' ? x.pl : null });
  }
  function topicIdFor(id) { let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) | 0; return 't' + (h >>> 0).toString(36); }
  /* R → najpierw wybór, czego ma dotyczyć temat: słowo z ćwiczenia, gramatyka zdania albo własny temat */
  function openTopic(it) {
    if (!S || !AI.enabled()) return;
    const c = cur(), ctx = mistakeCtx(it, S.fb);
    if (S.listening) Recog.stop();
    S.paused = true;
    const word = it.w && it.w.answers && it.w.answers[0] && !it.fromText ? it.w.answers[0] : (it.ts ? it.ts.correct[0] : '');
    TPX = { tid: null, base: c.id, ret: S, busy: false, err: '', ctx, word, wordPl: it.w ? it.w.pl : '' };
    D().topics = D().topics || {};
    go('topic');
  }
  function pickTopicFocus(kind, text) {
    const X = TPX; if (!X) return;
    let focus, key;
    if (kind === 'w') { key = 'w'; focus = 'Temat: słowo/zwrot „' + X.word + '”' + (X.wordPl ? ' (' + X.wordPl + ')' : '') + ' — znaczenie, użycie, z czym się łączy.'; }
    else if (kind === 'g') { key = 'g'; focus = 'Temat: GRAMATYKA zdania z ćwiczenia — użyty czas (albo czasy) i najważniejsza konstrukcja (np. be + przymiotnik + to + czasownik). Wyjaśnij na przykładzie tego zdania: dlaczego taki czas i taka forma. W title podaj nazwę czasu i konstrukcji.'; }
    else { text = String(text || '').trim(); if (!text) return; key = 'c:' + text.toLowerCase(); focus = 'Temat wskazany przez Artura: „' + text + '”. Odnieś go do zdania z ćwiczenia.'; }
    X.tid = topicIdFor(X.base + '|' + key); X.focus = focus;
    if (D().topics[X.tid]) return renderTopic();
    loadTopic(X.tid, X.ctx);
  }
  async function loadTopic(tid, ctx) {
    const X = TPX; if (!X) return;
    X.busy = true; X.err = ''; if (screen === 'topic') renderTopic();
    try {
      const r = await AI.topicPack(ctx, L[levels().vocab], X.focus);
      const mUsed = AI.lastModel();
      // kontrola jakości zdań (jak przy słówkach od AI)
      let items = r.items.map(x => ({ word: x.answer, sentence: x.en, pl: x.answer_pl, x }));
      try { const qc = await qcWordItems(items); items = qc.items; } catch (e) { }
      const T = { id: tid, m: mUsed, title: r.title, at: Date.now(), about: r.about, contrast: r.contrast, examples: r.examples, pitfalls: r.pitfalls,
        items: items.map(q => Object.assign({}, q.x, { en: q.sentence })), talkRole: r.talkRole, talkGoal: r.talkGoal, src: ctx.sentence };
      D().topics[tid] = T;
      const ks = Object.keys(D().topics); if (ks.length > 40) ks.sort((a, b) => D().topics[a].at - D().topics[b].at).slice(0, ks.length - 40).forEach(k => delete D().topics[k]);
      Store.save();
    } catch (e) { X.err = AI.humanError(e); }
    X.busy = false;
    if (TPX === X && screen === 'topic') renderTopic();
  }
  function topicBack() {
    const X = TPX; TPX = null;
    if (X && X.ret) { S = X.ret; S.paused = false; return go('exercise'); }
    go('home');
  }
  function renderTopicPick() {
    screen = 'topic';
    const X = TPX, has = key => !!(D().topics || {})[topicIdFor(X.base + '|' + key)];
    const opt = (n, kind, title, sub, ok) => '<button class="btn game raised tp-opt" data-tpk="' + kind + '"><span class="num-key">' + n + '</span><b>' + title + '</b><small>' + sub + '</small>' + (ok ? '<small class="pink">✓ już przygotowany</small>' : '') + '</button>';
    app.innerHTML = '<div class="wrap narrow">' +
      '<header class="ex-head"><button class="btn" id="tpBack">' + IC.back + ' Wróć do ćwiczenia ' + K('Esc') + '</button><div class="ex-title"><b>Rozszerz temat</b><span>czego ma dotyczyć?</span></div><div style="width:150px"></div></header>' +
      '<p class="muted" style="text-align:center;margin:0;font-size:17px" lang="en">„' + esc(X.ctx.sentence || '') + '”</p>' +
      '<section class="games">' +
      (X.word ? opt(1, 'w', 'Słowo: ' + esc(X.word), X.wordPl ? esc(X.wordPl) + ' — znaczenie, użycie, połączenia' : 'znaczenie, użycie, połączenia', has('w')) : '') +
      opt(X.word ? 2 : 1, 'g', 'Gramatyka tego zdania', 'czas i konstrukcja — wyjaśnione na tym przykładzie', has('g')) +
      '</section>' +
      '<div class="field"><label for="tpOwn">Albo własny temat (' + K(X.word ? '3' : '2') + ')</label><div class="ctl"><input id="tpOwn" class="txt" autocomplete="off" placeholder="np. was vs were, to see czy seeing"><button class="btn primary" id="tpOwnGo">Rozszerz ' + K('Enter') + '</button></div></div>' +
      '</div>';
    $('#tpBack').onclick = topicBack;
    $$('[data-tpk]').forEach(b => b.onclick = () => pickTopicFocus(b.dataset.tpk));
    const own = () => { const v = $('#tpOwn').value.trim(); if (!v) { shake($('#tpOwn')); $('#tpOwn').focus(); return; } pickTopicFocus('c', v); };
    $('#tpOwnGo').onclick = own;
    $('#tpOwn').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); own(); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); $('#tpOwn').blur(); } else e.stopPropagation(); };
    keyHandler = e => {
      if (e.repeat) return;
      if (e.key === 'Escape') { e.preventDefault(); topicBack(); return; }
      const keys = X.word ? { 1: 'w', 2: 'g' } : { 1: 'g' };
      if (keys[e.key]) { e.preventDefault(); pickTopicFocus(keys[e.key]); return; }
      if (e.key === (X.word ? '3' : '2')) { e.preventDefault(); $('#tpOwn').focus(); }
    };
  }
  function startTopicExercises() {
    const T = TPX && (D().topics || {})[TPX.tid]; if (!T) return;
    const ids = T.items.map((x, k) => 'tp:' + T.id + ':' + k).filter(id => { const it = itemFor(id); return it && typeEnabled(it.type); });
    if (!ids.length) { toast('Brak ćwiczeń do tego tematu.'); return; }
    newSession({ play: 'mix', topicId: T.id, guideMax: ids.length * 2, custom: 'Temat: ' + T.title, queue: U.shuffle(ids).map(id => ({ id, isNew: false })) });
    go('exercise');
  }
  function startTopicTalk() {
    const T = TPX && (D().topics || {})[TPX.tid]; if (!T) return;
    TK = null;
    go('talk');
    startTalk({ id: 'topic', topicId: T.id, title: 'Temat: ' + T.title, role: T.talkRole || ('You are Alex, a friendly conversation partner. Talk with the learner so that they naturally use: ' + T.title + '. Ask questions that make them use it.'), goal: T.talkGoal || ('Użyj w rozmowie: ' + T.title + '.') });
  }
  function renderTopic() {
    screen = 'topic';
    const X = TPX; if (!X) return go('home');
    if (!X.tid) return renderTopicPick();
    const T = (D().topics || {})[X.tid];
    const head = '<header class="ex-head"><button class="btn" id="tpBack">' + IC.back + (X.ret ? ' Wróć do ćwiczenia ' : ' Wróć ') + K('Esc') + '</button>' +
      '<div class="ex-title"><b>Rozszerz temat</b><span>' + (T ? esc(T.title) + (T.m ? ' ' + aiTag(T.m) : '') : 'przygotowuję…') + '</span></div><div style="width:150px"></div></header>';
    let body;
    if (!T) {
      body = X.err
        ? '<section class="note raised"><div class="ic inset">' + IC.alert + '</div><div class="tx"><b>Nie udało się przygotować tematu</b><span>' + esc(X.err) + '</span></div><button class="btn primary" id="tpRetry">Spróbuj ponownie</button></section>'
        : '<section class="set-card raised"><div class="checking"><span class="spinner"></span>AI przygotowuje temat: omówienie, ćwiczenia i rozmowę… (ok. 20–40 s)</div></section>';
    } else {
      const r = T.res;
      body = '<section class="set-card panel raised tp-card"><h2 style="font-size:28px">' + esc(T.title) + '</h2>' +
        '<p class="tp-about">' + qaFmt(T.about) + '</p>' + (T.contrast ? '<p class="tp-about muted">' + qaFmt(T.contrast) + '</p>' : '') +
        '<h3 class="tm-sub">Przykłady</h3><div class="tp-ex">' + T.examples.map((x, k) => '<button class="btn small tp-say" data-tsay="' + k + '" aria-label="Odsłuchaj">' + IC.speaker + '</button><div><div lang="en"><b>' + esc(x.en) + '</b></div><div class="small-note">' + esc(x.pl) + '</div></div>').join('') + '</div>' +
        (T.pitfalls.length ? '<h3 class="tm-sub">Uważaj</h3><ul class="tp-pit">' + T.pitfalls.map(x => '<li>' + qaFmt(x) + '</li>').join('') + '</ul>' : '') + '</section>' +
        '<div class="row center" style="gap:16px;flex-wrap:wrap">' +
        '<button class="btn big primary" id="tpEx">Ćwiczenia (' + T.items.length + ') ' + K('Enter') + '</button>' +
        '<button class="btn big" id="tpTalk">' + IC.chat + ' Pogadaj o tym z AI ' + K('G') + '</button>' +
        (X.base ? '<button class="btn big" id="tpOther">Inny temat z tego zdania ' + K('I') + '</button>' : '') + '</div>' +
        (r ? '<p class="small-note" style="text-align:center;margin:0">Ostatnio ćwiczenia: ' + r.correct + '/' + r.total + ' dobrze · +' + r.xp + ' XP. Błędy wrócą w zwykłych powtórkach.</p>' : '<p class="small-note" style="text-align:center;margin:0">Ćwiczenia nie zmieniają planu powtórek — tylko to, w czym się pomylisz, wróci w najbliższej sesji.</p>');
    }
    app.innerHTML = '<div class="wrap narrow stats-flat">' + head + body + '</div>';
    $('#tpBack').onclick = topicBack;
    if ($('#tpRetry')) $('#tpRetry').onclick = () => loadTopic(X.tid, X.ctx);
    if ($('#tpEx')) $('#tpEx').onclick = startTopicExercises;
    if ($('#tpTalk')) $('#tpTalk').onclick = startTopicTalk;
    if ($('#tpOther')) $('#tpOther').onclick = () => { X.tid = null; renderTopic(); };
    $$('[data-tsay]').forEach(b => b.onclick = () => Speech.speak(T.examples[+b.dataset.tsay].en));
    keyHandler = e => {
      if (e.repeat) return;
      if (e.key === 'Escape') { e.preventDefault(); topicBack(); return; }
      if (e.key === 'Enter' && !onButton() && $('#tpEx')) { e.preventDefault(); startTopicExercises(); return; }
      if (plainKey(e, 'KeyG') && $('#tpTalk')) { e.preventDefault(); startTopicTalk(); return; }
      if (plainKey(e, 'KeyI') && $('#tpOther')) { e.preventDefault(); $('#tpOther').click(); }
    };
  }

  /* ---------- Uprość zdanie ---------- */
  function simpleItem(rest) {
    const x = (D().simple || {})[rest]; if (!x) return null;
    return { type: x.type, id: 'simp:' + rest, w: { answers: [''], pl: '', s: '_' + x.s }, lvl: 0, fromText: 'uproszczona wersja', pl: x.type === 'translate' ? x.pl : null, simple: true, note: x.note };
  }
  function canSimplify(it, fb) { return AI.enabled() && it && SIMPLIFY_TYPES[it.type] && !it.simple && fb && (fb.kind === 'bad' || fb.kind === 'idk'); }
  async function simplifyCurrent(it) {
    if (!S || S.phase !== 'feedback' || S.simpBusy) return;
    const c = cur(), sess = S;
    S.simpBusy = true; S.simpErr = '';
    const b = $('#simpBtn'); if (b) { b.disabled = true; b.innerHTML = '<span class="spinner"></span> Upraszczam…'; }
    let keep = '', note = '';
    if (it.ts) { keep = it.ts.correct[0]; note = 'zachowaj czas ' + TS_BY[it.ts.tid].name; }
    else if (it.w && it.w.answers[0]) { keep = it.w.answers[0]; note = 'to ćwiczone słowo'; }
    try {
      const r = await AI.simplifySentence(fullSentence(it), keep, L[Math.max(0, sentLevel() - 2)], note);
      if (!r.sentence) throw new Error('AI nie zwróciło zdania.');
      const k = 's' + ((D().simpleN = (D().simpleN || 0) + 1));
      const type = it.type === 'translate' || it.type === 'tense_t' ? 'translate' : it.type === 'dictation' ? 'dictation' : 'order';
      D().simple = D().simple || {};
      D().simple[k] = { type, s: r.sentence, pl: r.pl, note: r.note, from: c.id, at: Date.now() };
      const ks = Object.keys(D().simple); if (ks.length > 60) ks.slice(0, ks.length - 60).forEach(x => delete D().simple[x]);
      if (type === 'translate') (D().plCache = D().plCache || {})['simp:' + k] = r.pl;
      Store.save();
      if (S !== sess) return;
      S.queue.splice(S.pos + 1, 0, { id: 'simp:' + k, isNew: false });
      S.simpBusy = false;
      toast('Następne będzie prostsze zdanie: „' + r.sentence + '”. Oryginał wróci później.');
      next();
    } catch (e) {
      if (S !== sess) return;
      S.simpBusy = false; S.simpErr = AI.humanError(e);
      const b2 = $('#simpBtn'); if (b2) { b2.disabled = false; b2.innerHTML = 'Uprość zdanie ' + K('Z'); }
      toast(S.simpErr);
    }
  }


  /* ================= DRABINKA TRUDNOŚCI ================= */
  /* stopnie dla każdego rodzaju ćwiczenia: -1 łatwiej, 0 normalnie, 1 trudniej */
  const STEPS = { cloze: [0, 1], order: [-1, 0, 1], dictation: [0, 1], speak: [0, 1], error: [0], particle: [1], tense_c: [1], tense_w: [0], tense_t: [0], translate: [-2, -1, 0, 1, 2] };
  const STEP_DEFAULT = { translate: -2 }; // nowe zdanie zaczyna od kafelków (upd282)
  const STEP_NEEDS_AI = { order: 1, speak: 1 };
  function stepList(type) {
    let l = STEPS[type] || [0];
    if (STEP_NEEDS_AI[type] && !AI.enabled()) l = l.filter(x => x <= 0);
    return l;
  }
  function cardStep(id, type) {
    const l = stepList(type), c = D().cards[id];
    let v = c && c.st != null ? c.st : (STEP_DEFAULT[type] != null ? STEP_DEFAULT[type] : 0);
    if (l.indexOf(v) < 0) v = l.reduce((b, x) => Math.abs(x - v) < Math.abs(b - v) ? x : b, l[0]);
    return v;
  }
  /* widok ćwiczenia zależny od stopnia — ten sam element, inna forma */
  function viewItem(raw, c) {
    if (!raw || raw.simple || !STEPS[raw.type]) return raw;
    const st = cardStep(c.id, raw.type), v = Object.assign({}, raw, { baseType: raw.type, step: st });
    const pl = (D().plCache || {})[c.id];
    switch (raw.type) {
      case 'cloze': if (st > 0) { v.noPl = true; v.stepLabel = 'PO ANGIELSKU'; } break;
      case 'order': if (st < 0) { v.prefill = true; v.stepLabel = 'ŁATWIEJ'; } else if (st > 0) { v.type = 'translate'; v.pl = pl || null; v.fromOrder = true; v.stepLabel = 'NAPISZ SAM'; } break;
      case 'dictation': if (st < 0) { v.hintLetters = true; v.stepLabel = 'Z PODPOWIEDZIĄ'; } else if (st > 0) { v.fast = true; v.stepLabel = 'SZYBCIEJ · RAZ'; } break;
      case 'speak': if (st < 0) { v.readAloud = true; v.stepLabel = 'PRZECZYTAJ'; } else if (st > 0) { v.fromPl = true; v.pl = pl || null; v.stepLabel = 'Z PAMIĘCI'; } break;
      case 'error': if (st < 0) { v.premark = true; v.stepLabel = 'ŁATWIEJ'; } break;
      case 'particle': v.type = 'pvwrite'; break;
      case 'tense_c': v.type = 'tense_w'; break;
      case 'tense_w': if (st < 0) { v.type = 'tense_c'; v.stepLabel = 'ŁATWIEJ'; } break;
      case 'tense_t': if (st < 0) { v.type = 'tense_w'; v.stepLabel = 'ŁATWIEJ'; } break;
      case 'translate': // ZDANIE: 5 kroków (upd282) — kafelki → kafelki z pułapkami → pierwsze litery → sam → nowe zdanie
        if (raw.fromText || !WORDS.byId[raw.w && raw.w.id]) { if (st < 0) { v.type = 'order'; v.plPrompt = raw.pl; v.stepLabel = 'Z KAFELKÓW'; } break; }
        v.sen = true;
        if (st === -2) { v.type = 'order'; v.plPrompt = raw.pl; v.stepLabel = 'KAFELKI'; }
        else if (st === -1) { v.type = 'order'; v.plPrompt = raw.pl; v.distr = true; v.stepLabel = 'KAFELKI Z PUŁAPKAMI'; }
        else if (st === 0) { v.letters = true; v.stepLabel = 'PIERWSZE LITERY'; }
        else if (st === 2) { const tv = (D().trVar || {})[raw.w.id], vv = tv && tv.list[tv.i]; if (vv) Object.assign(v, { w: Object.assign({}, raw.w, { s: '_' + vv.en, answers: [''] }), vw: raw.w.answers[0], vIdx: tv.i, pl: vv.pl }); v.stepLabel = 'NOWE ZDANIE'; }
        break;
    }
    return v;
  }
  function curView(c) {
    if (S.view && S.viewId === c.id) return S.view;
    S.viewId = c.id; S.view = viewItem(itemFor(c.id), c);
    return S.view;
  }
  const STEP_WORDS = {
    cloze: { '-1': 'wybór z 4 słów', 0: 'wpisywanie słowa', 1: 'wpisywanie z definicji po angielsku' },
    order: { '-1': 'kafelki z częścią ułożoną', 0: 'kafelki', 1: 'piszesz całe zdanie z polskiego' },
    dictation: { '-1': 'dyktando z pierwszymi literami', 0: 'dyktando', 1: 'dyktando szybciej, jedno odsłuchanie' },
    speak: { '-1': 'czytanie zdania na głos', 0: 'mówienie ze słowem', 1: 'mówienie z pamięci, z polskiego' },
    error: { '-1': 'błąd już zaznaczony', 0: 'szukanie błędu' },
    particle: { '-1': '4 propozycje', 1: 'wpisujesz partykułę sam' },
    tense_c: { 0: 'wybór formy', 1: 'wpisywanie formy' },
    tense_w: { '-1': 'wybór z 4 form', 0: 'wpisywanie formy' },
    tense_t: { '-1': 'wpisywanie formy', 0: 'tłumaczenie całego zdania' },
    translate: { '-2': 'kafelki', '-1': 'kafelki z pułapkami', 0: 'pierwsze litery', 1: 'piszesz sam', 2: 'nowe zdanie z pamięci' }
  };
  /* aktualizacja stopnia po odpowiedzi; zwraca tekst do pokazania albo '' */
  function stepUpdate(card, it, kind, correct, elapsed, isFirst, slowLimit) {
    if (!card || !it || it.simple || !it.baseType || !STEPS[it.baseType]) return '';
    const type = it.baseType, l = stepList(type);
    let idx = l.indexOf(cardStep(it.id, type)); if (idx < 0) idx = 0;
    card.sk = card.sk || 0; card.ft = card.ft || 0;
    const fast = elapsed <= slowLimit * 0.5;
    let msg = '';
    if (!correct) {
      card.sk = 0; card.ft = 0; if (card.sb) card.sb--;
      if (idx > 0) { idx--; msg = 'Następnym razem łatwiej: ' + STEP_WORDS[type][l[idx]] + '.'; }
    } else if (kind === 'ok' && !S.hint && elapsed <= slowLimit) {
      if (isFirst) {
        if (idx < l.length - 1) {
          card.sk++;
          const need = type === 'translate' || (l[idx] < 0 && (type === 'cloze' || type === 'particle')) ? 2 : 3;
          if (card.sk >= need) { idx++; card.sk = 0; msg = 'Dobrze Ci idzie — następnym razem trudniej: ' + STEP_WORDS[type][l[idx]] + '.'; S.stepUps = (S.stepUps || []).concat([it.id]); }
          else msg = 'Jeszcze ' + (need - card.sk) + '× dobrze z rzędu, a będzie trudniej.';
        } else if (type === 'translate' && it.sen) { // najwyższy krok zdania: 2× dobrze z rzędu → koszyk (tydzień → miesiąc → umiem) (upd282)
          card.sk++;
          if (card.sk >= 2 || card.sb) { card.sk = 0; card.sb = Math.min(3, (card.sb || 0) + 1); const days = [0, 7, 30, 180][card.sb];
            msg = card.sb === 1 ? 'Zdanie opanowane — koszyk „tydzień”: wróci za 7 dni.' : card.sb === 2 ? 'Tydzień zaliczony — koszyk „miesiąc”: wróci za 30 dni.' : 'Umiesz to zdanie ✓ Kontrola za pół roku.';
            card.st = l[idx]; return { msg, idx: l[idx], basketDays: days }; }
          msg = 'Jeszcze 1× dobrze, a zdanie trafi do koszyka „tydzień”.';
        } else if (fast && !S.play) {
          card.ft++;
          if (card.ft >= 2) { card.ft = 0; card.mastered = Date.now(); msg = 'Umiesz to — wróci dopiero za ok. 3 tygodnie.'; S.mastered = (S.mastered || []).concat([it.id]); card.st = l[idx]; return { msg, idx: l[idx], master: true }; }
          msg = 'Szybko i dobrze! Jeszcze raz tak samo, a uznam, że to umiesz.';
        } else if (!S.play) { card.ft = 0; msg = 'Dobrze — odpowiedz następnym razem szybciej, a uznam, że to umiesz.'; }
      }
    } else { card.sk = 0; card.ft = 0; }
    card.st = l[idx];
    return { msg, idx: l[idx] };
  }
  function masterCard(card) {
    const days = 21 + Math.floor(Math.random() * 8);
    card.due = U.addDays(U.startOfDay(), days); card.ivl = days; card.s = Math.max(card.s || 0, days); card.state = 'review';
  }
  /* ---------- widoki: wybór słowa (łatwiej) i wpisanie partykuły (trudniej) ---------- */
  /* ---------- zmyłki do „wybierz z 4” ---------- */
  const DISTR_BUSY = {}, DISTR_ERR = {};
  function needsChoice(id) { const it = itemFor(id); return it && it.type === 'cloze' && it.w && it.w.answers[0].split(' ').length <= 2 && cardStep(id, 'cloze') < 0; }
  function ensureDistr(ids) {
    const dc = D().distr = D().distr || {};
    const need = ids.filter(id => !dc[id] && !DISTR_BUSY[id] && !DISTR_ERR[id] && needsChoice(id)).slice(0, 10);
    if (!need.length || !AI.enabled()) return null;
    const pr = AI.makeDistractors(need.map(id => { const w = itemFor(id).w; return { word: w.answers[0], pl: w.pl, sentence: w.s.replace('_', '_____') }; }))
      .then(out => { need.forEach((id, k) => { const ans = itemFor(id).w.answers[0].toLowerCase(); const l = (out[k] || []).filter(x => x.toLowerCase() !== ans); if (l.length >= 2) dc[id] = l.slice(0, 3); else DISTR_ERR[id] = 1; }); Store.save(); })
      .catch(() => { need.forEach(id => { DISTR_ERR[id] = 1; }); })
      .then(() => { need.forEach(id => { delete DISTR_BUSY[id]; }); });
    need.forEach(id => { DISTR_BUSY[id] = pr; });
    return pr;
  }
  /* definicje po angielsku do kroku „bez polskiego” (upd284) */
  const DEF_BUSY = {}, DEF_ERR = {};
  function enDef(it) { const d = (D().enDef || {})[it.w.id]; if (!d) return ''; const a = it.w.answers[0].toLowerCase(); return d.toLowerCase().indexOf(a) >= 0 ? d.replace(new RegExp(a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'ig'), '___') : d; }
  function ensureDefs(ids) {
    const dd = D().enDef = D().enDef || {};
    const need = ids.map(id => { const it = itemFor(id); return it && it.type === 'cloze' && it.w && cardStep(id, 'cloze') > 0 ? it.w : null; })
      .filter(w => w && !dd[w.id] && !DEF_BUSY[w.id] && !DEF_ERR[w.id]).filter((w, i, a) => a.findIndex(x => x.id === w.id) === i).slice(0, 10);
    if (!need.length || !AI.enabled()) return null;
    const pr = AI.enDefs(need.map(w => ({ word: w.answers[0], pl: w.pl, sentence: w.s.replace('_', '_____') })))
      .then(out => { need.forEach((w, k) => { if (out[k]) dd[w.id] = out[k]; else DEF_ERR[w.id] = 1; }); Store.save(); })
      .catch(() => { need.forEach(w => { DEF_ERR[w.id] = 1; }); })
      .then(() => { need.forEach(w => { delete DEF_BUSY[w.id]; }); });
    need.forEach(w => { DEF_BUSY[w.id] = pr; });
    return pr;
  }
  /* zapasowe zmyłki bez AI: słowa z tej samej rodziny (wspólny początek) i z tą samą końcówką (ta sama część mowy) */
  function offlineDistr(w) {
    const ans = w.answers[0].toLowerCase(), stem = ans.slice(0, Math.max(4, ans.length - 3));
    const fam = WORDS.list.filter(x => x.id !== w.id && x.answers[0].toLowerCase() !== ans && x.answers[0].toLowerCase().startsWith(stem.slice(0, 4)) && x.answers[0].indexOf(' ') < 0).map(x => x.answers[0]);
    const suf = (ans.match(/(ied|ed|ing|ly|ful|ous|ive|able|ible|al|ent|ant|ion|ness|ment|er|y)$/) || [])[0];
    const pick = sf => U.shuffle(WORDS.list.filter(x => x.id !== w.id && Math.abs(x.lvl - w.lvl) <= 1 && x.answers[0].indexOf(' ') < 0 && x.answers[0].toLowerCase().endsWith(sf) && x.answers[0].toLowerCase() !== ans)).map(x => x.answers[0]);
    const same = suf ? pick(suf).concat(suf === 'ied' ? pick('ed') : []) : [];
    return U.shuffle(fam).slice(0, 2).concat(same);
  }
  function choiceOpts(it) {
    const ans = it.w.answers[0], words = ans.split(' '), n = words.length, okAlt = altOkList(it.w);
    const opts = [ans], low = () => opts.map(o => o.toLowerCase());
    const add = x => { if (opts.length < 4 && x && low().indexOf(x.toLowerCase()) < 0 && okAlt.indexOf(x.toLowerCase()) < 0) opts.push(x); };
    /* przestawiony szyk tych samych słów — trzeba się zastanowić, która kolejność jest dobra */
    const swapAdj = () => { const a = words.slice(), k = Math.floor(Math.random() * (n - 1)); [a[k], a[k + 1]] = [a[k + 1], a[k]]; return a.join(' '); };
    const scramble = limit => { for (let t = 0; t < 40 && opts.length < limit; t++) add(t % 2 ? U.shuffle(words.slice()).join(' ') : swapAdj()); };
    if (n >= 3) scramble(3);
    else { ((D().distr || {})[it.id] || []).forEach(add); offlineDistr(it.w).forEach(add); }
    const others = d => U.shuffle(WORDS.list.filter(w => w.id !== it.w.id && Math.abs(w.lvl - it.w.lvl) <= d && w.answers[0].split(' ').length === n)).forEach(w => add(w.answers[0]));
    [0, 1, 4].forEach(d => { if (opts.length < 4) others(d); });
    if (opts.length < 4 && n >= 2) scramble(4);
    if (opts.length < 4) U.shuffle(WORDS.list.filter(w => w.id !== it.w.id && Math.abs(w.answers[0].split(' ').length - n) === 1)).forEach(w => add(w.answers[0]));
    return U.shuffle(opts);
  }
  /* wybór/partykuła niezgodne z kluczem: AI sprawdza, czy też pasuje w tym zdaniu (np. „put away your phone” obok „put down”) */
  function altOkList(w) { return ((D().altOk || {})[w.id] || []); }
  async function judgeAlt(it, phrase, ans, elapsed, extraAns, more) {
    const mx = o => Object.assign(o, more || {});
    const c = cur(), sess = S, w = it.w;
    if (altOkList(w).indexOf(phrase.toLowerCase()) >= 0) return applyOutcome(c, it, 'ai-ok', elapsed, mx({ ans: extraAns, expl: 'To też pasuje w tym zdaniu (sprawdzone wcześniej).' }));
    if (!AI.enabled()) return applyOutcome(c, it, 'wrong', elapsed, mx({ ans: extraAns }));
    S.phase = 'checking'; renderExercise();
    let m = 'wrong', expl = '', aiErr = '';
    try { const r = await AI.checkAnswer(w, phrase); expl = r.explanation; if (r.acceptable) m = 'ai-ok'; }
    catch (e) { aiErr = AI.humanError(e); }
    if (S !== sess || cur() !== c) return;
    if (m === 'ai-ok') { const ao = D().altOk = D().altOk || {}; ao[w.id] = (ao[w.id] || []).concat([phrase.toLowerCase()]); }
    applyOutcome(c, it, m, elapsed, mx({ ans: extraAns, expl, aiErr }));
  }
  function pickChoice(it, i) {
    if (!S || S.phase !== 'answer' || !S.chOpts || i >= S.chOpts.length) return;
    const ans = S.chOpts[i], el = (Date.now() - S.cardStart) / 1000;
    if (ans.toLowerCase() === it.w.answers[0].toLowerCase()) return applyOutcome(cur(), it, 'exact', el, { ans });
    judgeAlt(it, ans, ans, el, ans);
  }
  function submitPvWrite(it, asUnsure) {
    const inp = $('#ans'), ans = (inp ? inp.value : S.answer) || '';
    S.answer = ans;
    if (!ans.trim()) return emptyEnter();
    if (asUnsure) S.unsure = true;
    const sp = pvSplit(it.w);
    if (!S.hint) { // cały zwrot z pamięci
      const full = U.norm(ans), m0 = matchAnswer(it.w.answers, ans);
      const words = full.split(' '), rest = words[0] === sp.verb ? words.slice(1).join(' ') : full;
      if (m0 !== 'wrong') return applyOutcome(cur(), it, m0, thinkElapsed(), { ans: rest, full });
      return judgeAlt(it, full, rest, thinkElapsed(), rest, { full, verbOk: words[0] === sp.verb.toLowerCase() });
    }
    const part = sp.part, a = U.norm(ans).replace(new RegExp('^' + escapeRe(sp.verb) + '\\s+'), '');
    const m = a === part ? 'exact' : isTypoOf(a, part) ? 'typo' : 'wrong';
    if (m === 'wrong' && a) return judgeAlt(it, sp.verb + ' ' + a, a, thinkElapsed(), a);
    applyOutcome(cur(), it, m, thinkElapsed(), { ans: a });
  }



  /* ================= ZDANIE JEST ZŁE — zgłoszenia i poprawki ================= */
  /* D().fixes[key] = { status: 'fixed' | 'blocked', s: poprawione pełne zdanie, pl, orig, problem, label, at } */
  const BASE_ORIG = {};
  function fixInfo(it) {
    if (!it || it.topic) return null;
    const full = fullSentence(it);
    if (it.simple) { const k = it.id.slice(5); return { key: 'simp:' + k, kind: 'simp', k, full, word: '', pl: it.pl || '', task: 'Ułóż / zapisz zdanie (uproszczona wersja)', label: full }; }
    if (it.ts) {
      const T = TS_BY[it.ts.tid];
      return { key: 'ts:' + it.ts.id, kind: 'ts', full, word: it.ts.correct[0], pl: it.ts.pl, task: 'Ćwiczenie na czas ' + T.name + ' (forma czasownika ' + it.ts.base + ' w luce)',
        extra: 'Forma w luce: „' + it.ts.correct[0] + '”. Błędne opcje do wyboru: ' + it.ts.opts.slice(1).join(', ') + ' — zgłoś też, jeśli któraś z nich jest w tym zdaniu poprawna albo kontekst nie wymusza czasu ' + T.name + '.', label: full };
    }
    if (it.type === 'error') {
      const gi = +it.id.split(':')[1].split('-')[0];
      return { key: 'g:' + gi, kind: 'g', gi, full, word: it.g.correct, pl: '', task: 'Znajdź błąd w zdaniu (błędna wersja: „' + errSentence(it) + '”)', extra: 'Poprawna forma w zdaniu: „' + it.g.correct + '”.', label: full };
    }
    if (it.fromText) {
      const rest = it.id.slice(it.id.indexOf(':') + 1), j = rest.lastIndexOf(':');
      return { key: 'tx:' + rest, kind: 'tx', textId: rest.slice(0, j), n: +rest.slice(j + 1), full, word: '', pl: it.pl || '', task: 'Zdanie z tekstu „' + it.fromText + '”', label: full };
    }
    if (it.w && WORDS.byId[it.w.id]) {
      const w = WORDS.byId[it.w.id];
      return { key: 'w:' + w.id, kind: 'w', wid: w.id, full: w.s.replace('_', w.answers[0]), word: w.answers[0], pl: w.pl, task: 'Zdanie do ćwiczenia słowa „' + w.answers[0] + '” (' + w.pl + ')', label: w.answers[0] + ' — ' + w.s.replace('_', w.answers[0]) };
    }
    return null;
  }
  function fixFamily(f) {
    if (f.kind === 'w') return WORD_PREFIXES.map(p => p + f.wid);
    if (f.kind === 'ts') return ['tnc:', 'tnw:', 'tnt:'].map(p => p + f.key.slice(3));
    if (f.kind === 'g') return [1, 2, 3].map(k => 'err:' + f.gi + '-' + k);
    if (f.kind === 'tx') return ['tord:', 'tdic:', 'ttr:'].map(p => p + f.key.slice(3));
    return [f.key];
  }
  function clozeOf(sent, word) {
    const m = String(sent).match(new RegExp('(^|[^A-Za-z\'])(' + escapeRe(word) + ')(?![A-Za-z])', 'i'));
    if (!m) return null;
    const i = m.index + m[1].length;
    return sent.slice(0, i) + '_' + sent.slice(i + word.length);
  }
  /* poprawki danych bazowych (słowa, zdania „znajdź błąd”) — nakładane przy każdym starcie i zmianie ekranu */
  function applyFixes() {
    const fx = D().fixes || {};
    Object.keys(BASE_ORIG).forEach(k => {
      if (fx[k] && fx[k].status === 'fixed') return;
      if (k.startsWith('w:') && WORDS.byId[k.slice(2)]) WORDS.byId[k.slice(2)].s = BASE_ORIG[k];
      if (k.startsWith('g:') && GRAMMAR[+k.slice(2)]) GRAMMAR[+k.slice(2)].s = BASE_ORIG[k];
      delete BASE_ORIG[k];
    });
    Object.keys(fx).forEach(k => {
      const f = fx[k]; if (f.status !== 'fixed' || !f.cz) return;
      if (k.startsWith('w:')) { const w = WORDS.byId[k.slice(2)]; if (w && !w.custom) { if (!(k in BASE_ORIG)) BASE_ORIG[k] = w.s; w.s = f.cz; } }
      else if (k.startsWith('g:')) { const g = GRAMMAR[+k.slice(2)]; if (g) { if (!(k in BASE_ORIG)) BASE_ORIG[k] = g.s; g.s = f.cz; } }
    });
  }
  function tenseFix(it) {
    const f = (D().fixes || {})['ts:' + it.id];
    if (!f || f.status !== 'fixed' || !f.cz) return it;
    const i = f.cz.indexOf('_');
    return Object.assign({}, it, { before: f.cz.slice(0, i), after: f.cz.slice(i + 1), pl: f.pl || it.pl, fixed: true });
  }
  function suspendIds(ids, on) {
    const cc = D().cards, now = Date.now();
    ids.forEach(id => {
      const c = cc[id];
      if (on) { if (c && c.state === 'known') return; cc[id] = Object.assign({ reps: 0, lapses: 0, added: now }, c || {}, { susp: { due: c ? c.due : null, state: c ? c.state : null, had: !!c }, state: 'review', due: now + 100 * 365 * U.DAY }); }
      else if (c && c.susp) { if (!c.susp.had) delete cc[id]; else { c.due = c.susp.due; c.state = c.susp.state; delete c.susp; } }
    });
  }
  /* zapis poprawki; zwraca tekst błędu albo null */
  function looksPolish(t) { // upd340: komentarz po polsku wpisany w pole „Poprawione zdanie”
    const ws = String(t).toLowerCase().split(/[^a-ząćęłńóśźż]+/).filter(Boolean);
    return /[ąćęłńśźż]/i.test(t) || ws.filter(w => ['bo', 'nie', 'jest', 'że', 'ze', 'się', 'sie', 'czy', 'ale', 'dlaczego', 'było', 'bylo', 'powinno', 'chyba', 'zaznaczyłem', 'zaznaczylem', 'myślę', 'mysle', 'tutaj', 'tylko', 'też', 'tez', 'jak', 'gdzie', 'tego', 'tym'].indexOf(w) >= 0).length >= 2;
  }
  function saveFix(f, sent, pl, problem) {
    sent = String(sent || '').trim().replace(/\s+/g, ' ');
    if (!sent) return 'Wpisz poprawione zdanie.';
    if (sent.indexOf('_') >= 0) return 'Zdanie nie może zawierać znaku „_”.';
    if (f.kind !== 'simp' && looksPolish(sent)) return 'To wygląda na komentarz po polsku — tutaj wpisz poprawione zdanie po angielsku, a uwagę w polu wyżej.'; // upd340
    let cz = null;
    if (f.word) { cz = clozeOf(sent, f.word); if (!cz) return 'Zdanie musi zawierać „' + f.word + '” dokładnie w tej formie.'; }
    const fx = D().fixes = D().fixes || {};
    const prev = fx[f.key];
    const rec = { status: 'fixed', s: sent, cz, pl: pl || '', orig: prev && prev.orig || f.full, problem: problem || '', label: f.label, kind: f.kind, at: Date.now() };
    if (prev && prev.status === 'blocked') suspendIds(fixFamily(f), false);
    if (f.kind === 'w' && WORDS.byId[f.wid].custom) { const cu = D().custom[f.wid]; rec.origCz = prev && prev.origCz || cu.s; cu.s = cz; WORDS.byId[f.wid].s = cz; }
    else if (f.kind === 'tx') { const T = (D().texts || {})[f.textId], sn = T && T.sents[f.n]; if (!sn) return 'Nie znaleziono tekstu.'; rec.origT = prev && prev.origT || sn.t; sn.t = sent; }
    else if (f.kind === 'simp') { const x = (D().simple || {})[f.k]; if (!x) return 'Nie znaleziono zdania.'; x.s = sent; if (pl) x.pl = pl; }
    fx[f.key] = rec;
    const pc = D().plCache = D().plCache || {};
    fixFamily(f).forEach(id => { delete pc[id]; delete PL_ERR[id]; });
    if (pl) fixFamily(f).filter(id => /^(tr|ttr):/.test(id) || f.kind === 'simp').forEach(id => { pc[id] = pl; });
    TS_ITEMS = null; applyFixes(); Store.save();
    return null;
  }
  function blockFix(f, problem) {
    const fx = D().fixes = D().fixes || {};
    fx[f.key] = { status: 'blocked', orig: f.full, problem: problem || '', label: f.label, kind: f.kind, at: Date.now() };
    suspendIds(fixFamily(f), true);
    Store.save();
  }
  function undoFix(key) {
    const fx = D().fixes || {}, r = fx[key]; if (!r) return;
    const fam = key.startsWith('w:') ? WORD_PREFIXES.map(p => p + key.slice(2)) : key.startsWith('ts:') ? ['tnc:', 'tnw:', 'tnt:'].map(p => p + key.slice(3)) : key.startsWith('g:') ? [1, 2, 3].map(k => 'err:' + key.slice(2) + '-' + k) : key.startsWith('tx:') ? ['tord:', 'tdic:', 'ttr:'].map(p => p + key.slice(3)) : [key];
    if (r.status === 'blocked') suspendIds(fam, false);
    else {
      if (key.startsWith('w:') && r.origCz && D().custom && D().custom[key.slice(2)]) { D().custom[key.slice(2)].s = r.origCz; if (WORDS.byId[key.slice(2)]) WORDS.byId[key.slice(2)].s = r.origCz; }
      if (key.startsWith('tx:') && r.origT) { const rest = key.slice(3), j = rest.lastIndexOf(':'), T = (D().texts || {})[rest.slice(0, j)]; if (T && T.sents[+rest.slice(j + 1)]) T.sents[+rest.slice(j + 1)].t = r.origT; }
      const pc = D().plCache || {}; fam.forEach(id => { delete pc[id]; });
    }
    delete fx[key];
    TS_ITEMS = null; applyFixes(); Store.save();
  }

  /* panel w ćwiczeniu (po odpowiedzi) */
  function reportOpen(it) {
    if (!S || S.phase !== 'feedback') return;
    if (!fixInfo(it)) { toast('Tego zdania nie da się tu poprawić.'); return; }
    S.rep = { open: true, busy: false, res: null, err: '', why: '' };
    renderReportPanel(it);
    const el = document.getElementById('report'); if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    const q = document.getElementById('repWhy'); if (q) q.focus();
  }
  async function reportCheck(it) {
    const R = S && S.rep; if (!R || R.busy) return;
    const f = fixInfo(it), sess = S;
    const q = document.getElementById('repWhy'); R.why = q ? q.value.trim() : R.why;
    R.busy = true; R.err = ''; renderReportPanel(it);
    try {
      R.res = await AI.reviewSentence({ task: f.task, sentence: f.full, word: f.word, pl: f.pl, extra: f.extra }, R.why);
      if (R.res.fixed && f.word && !clozeOf(R.res.fixed, f.word)) R.res.noWord = true;
    } catch (e) { R.err = AI.humanError(e); }
    R.busy = false;
    if (S === sess && S.phase === 'feedback') renderReportPanel(it);
  }
  function refundCard(c) {
    const snap = S.snap && S.snap[c.id];
    if (!snap || !S.fb || (S.fb.kind !== 'bad' && S.fb.kind !== 'idk')) return false;
    if (snap.card) D().cards[c.id] = snap.card; else delete D().cards[c.id];
    if (D().mistakes && D().mistakes.length > snap.mlen) D().mistakes.length = snap.mlen;
    for (let i = S.queue.length - 1; i > S.pos; i--) if (S.queue[i].id === c.id && S.queue[i].relearn) { S.queue.splice(i, 1); break; }
    const sf = D().sentFails; if (sf && sf[c.id]) sf[c.id]--;
    return true;
  }
  function reportSave(it, block) {
    const R = S && S.rep, f = fixInfo(it), c = cur(); if (!R || !f) return;
    if (block) blockFix(f, R.res ? R.res.problem : R.why);
    else {
      const inp = document.getElementById('repFix'), plI = document.getElementById('repPl');
      const err = saveFix(f, inp ? inp.value : '', plI ? plI.value.trim() : (R.res && R.res.pl), R.res ? R.res.problem : R.why);
      if (err) { R.err = err; renderReportPanel(it); return; }
    }
    const refunded = refundCard(c);
    S.rep = null;
    /* to samo zdanie nie wraca już w tej sesji w starej wersji */
    const fam = fixFamily(f);
    for (let i = S.queue.length - 1; i > S.pos; i--) if (fam.indexOf(S.queue[i].id) >= 0 && (block || S.queue[i].relearn)) S.queue.splice(i, 1);
    S.view = null; S.viewId = null;
    Store.save();
    toast((block ? 'Zdanie wyłączone z nauki.' : 'Zapisano poprawkę — od teraz będzie poprawna wersja.') + (refunded ? ' Ta odpowiedź nie liczy się jako błąd.' : '') + ' Lista: Dziennik błędów.');
    next();
  }
  function renderReportPanel(it) {
    const el = document.getElementById('report'); if (!el) return;
    const R = S && S.rep;
    if (!R || !R.open) { el.innerHTML = ''; el.hidden = true; return; }
    el.hidden = false;
    const f = fixInfo(it);
    const stop = inp => { if (inp) inp.onkeydown = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); inp.blur(); } else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (inp.id === 'repWhy') reportCheck(it); else reportSave(it, false); } else e.stopPropagation(); }; };
    let h = '<div class="row between"><b class="ex-title">' + IC.alert + ' Zdanie jest złe?</b><button class="btn small" id="repClose">Zamknij ' + K('X') + '</button></div>' +
      '<div class="small-note" lang="en">„' + esc(f.full) + '”</div>';
    if (!R.res) {
      h += '<div class="ans-row ex-ask"><input id="repWhy" class="txt" autocomplete="off" placeholder="Co Ci nie pasuje? (opcjonalnie) — np. „ważny do wczoraj” nie ma sensu" value="' + esc(R.why || '') + '"' + (R.busy ? ' disabled' : '') + '>' +
        '<button class="btn small primary" id="repGo"' + (R.busy || !AI.enabled() ? ' disabled' : '') + '>Sprawdź z AI</button></div>' +
        (R.busy ? '<div class="checking"><span class="spinner"></span>AI sprawdza samo ćwiczenie…</div>' : '') +
        (!AI.enabled() ? '<div class="small-note">Bez klucza API możesz tylko wyłączyć to zdanie.</div>' : '') +
        '<div class="row" style="justify-content:flex-end"><button class="btn small" id="repBlock">Po prostu wyłącz to zdanie</button></div>';
    } else {
      const r = R.res, cand = r.ok ? '' : (r.noWord ? '' : r.fixed);
      h += '<div class="fb ' + (r.ok ? 'ok' : 'bad') + '" role="status">' + (r.ok ? IC.check : IC.alert) + '<span><span class="ai-tag">AI</span>' + (r.ok ? '<b>Zdanie jest poprawne.</b> ' : '<b>Masz rację — zdanie jest złe.</b> ') + esc(r.problem) + '</span></div>' +
        (r.ok ? '<div class="small-note">Jeśli dalej uważasz, że jest złe, wpisz własną wersję poniżej albo wyłącz zdanie.</div>' : r.noWord ? '<div class="small-note">AI zaproponowało: „' + esc(r.fixed) + '”, ale bez ćwiczonego słowa „' + esc(f.word) + '”. Popraw je poniżej albo wyłącz zdanie.</div>' : '') +
        '<label class="small-note" for="repFix">Poprawione zdanie' + (f.word ? ' (musi zawierać „' + esc(f.word) + '”)' : '') + '</label>' +
        '<input id="repFix" class="txt" lang="en" autocomplete="off" spellcheck="false" value="' + esc(cand || (r.noWord ? r.fixed : '')) + '" placeholder="wpisz poprawną wersję">' +
        (f.kind !== 'g' ? '<label class="small-note" for="repPl">Po polsku</label><input id="repPl" class="txt" autocomplete="off" value="' + esc(r.pl || '') + '">' : '') +
        '<div class="row" style="justify-content:flex-end;gap:10px"><button class="btn small" id="repBlock">Wyłącz zdanie</button><button class="btn small primary" id="repSave">Zapisz poprawkę ' + K('Enter') + '</button></div>';
    }
    if (R.err) h += '<div class="status bad">' + esc(R.err) + '</div>';
    el.innerHTML = h;
    const on = (id, fn) => { const b = document.getElementById(id); if (b) b.onclick = fn; };
    on('repClose', () => { S.rep = null; renderReportPanel(it); });
    on('repGo', () => reportCheck(it));
    on('repBlock', () => reportSave(it, true));
    on('repSave', () => reportSave(it, false));
    stop(document.getElementById('repWhy')); stop(document.getElementById('repFix')); stop(document.getElementById('repPl'));
    const fx = document.getElementById('repFix'); if (fx && !R.focused) { R.focused = true; fx.focus(); fx.setSelectionRange(fx.value.length, fx.value.length); }
  }
  /* upd341: kosz — w ćwiczeniu słowa usuwa słowo z całego programu, w ćwiczeniu zdania usuwa to zdanie; do przywrócenia w Dzienniku błędów */
  function trashAsk(it) {
    const f = fixInfo(it), main = document.querySelector('main.ex-card'); if (!f || !main || !S) return;
    S.trashAsk = true; trashCancel(true);
    const d = document.createElement('div'); d.className = 'trash-ask'; d.id = 'trashAsk';
    d.innerHTML = (f.kind === 'w' ? 'Usunąć słowo <b lang="en">' + esc(f.word) + '</b> z całego programu?' : 'Usunąć to zdanie z nauki?') + ' <button class="btn small" id="trYes">Usuń ' + K('Enter') + '</button><button class="btn small" id="trNo">Zostaw ' + K('Esc') + '</button>';
    main.append(d);
    d.querySelector('#trYes').onclick = () => trashDo(it, cur()); d.querySelector('#trNo').onclick = () => trashCancel();
  }
  function trashCancel(keep) { const d = document.getElementById('trashAsk'); if (d) d.remove(); if (!keep && S) S.trashAsk = false; }
  function trashDo(it, c) {
    const f = fixInfo(it); trashCancel(); if (!f) return;
    blockFix(f, f.kind === 'w' ? 'Usunięte koszem — słowo wyłączone z nauki' : 'Usunięte koszem');
    if (f.kind === 'w') { const cc = D().cards; fixFamily(f).forEach(id => { const k = cc[id]; if (k && k.state === 'known') { k.susp = { due: k.due, state: k.state, had: true }; k.state = 'review'; k.due = Date.now() + 100 * 365 * U.DAY; } }); Store.save(); }
    const fam = fixFamily(f);
    for (let i = S.queue.length - 1; i > S.pos; i--) if (fam.indexOf(S.queue[i].id) >= 0) S.queue.splice(i, 1);
    toast(f.kind === 'w' ? 'Usunięto „' + f.word + '” z nauki. Przywrócisz w Dzienniku błędów → Poprawione zdania.' : 'Usunięto zdanie. Przywrócisz w Dzienniku błędów → Poprawione zdania.');
    S.view = null; S.viewId = null; next();
  }
  function reportToggle(it) { if (S && S.rep) { S.rep = null; renderReportPanel(it); } else reportOpen(it); }

  /* lista w Dzienniku błędów */
  function fixesHtml() {
    const fx = D().fixes || {}, ks = Object.keys(fx).sort((a, b) => fx[b].at - fx[a].at);
    if (!ks.length) return '';
    return '<section class="list-card raised"><h2 style="font-size:22px">Poprawione zdania</h2><p class="small-note" style="margin:0">Zgłoszone przyciskiem „Zdanie jest złe” (' + K('X') + ' po odpowiedzi). Poprawki zapisują się tylko u Ciebie.</p>' +
      ks.slice(0, 40).map(k => { const r = fx[k]; return '<div class="fixrow inset"><div class="fx-main">' +
        (r.status === 'blocked' ? '<span class="pill-tag bad">wyłączone</span> <s lang="en">' + esc(r.orig) + '</s>' : '<s lang="en">' + esc(r.orig) + '</s><div lang="en"><b>' + esc(r.s) + '</b></div>' + (r.pl ? '<div class="small-note">' + esc(r.pl) + '</div>' : '')) +
        (r.problem ? '<div class="small-note">' + esc(r.problem) + '</div>' : '') + '</div>' +
        '<button class="btn small" data-unfix="' + esc(k) + '">Przywróć oryginał</button></div>'; }).join('') + '</section>';
  }
  function bindFixes() {
    $$('[data-unfix]').forEach(b => b.onclick = () => { undoFix(b.dataset.unfix); renderMistakes(); toast('Przywrócono oryginalne zdanie.'); });
  }

  /* kontrola słów od AI i z Rozmowy, które jeszcze nie przeszły kontroli jakości — przy każdym starcie, tylko niesprawdzone */
  let qcOldRunning = false;
  async function qcOldAiWords() {
    if (qcOldRunning || !AI.enabled()) return;
    const cust = D().custom || {};
    const ids = Object.keys(cust).filter(id => (cust[id].ai || cust[id].fromTalk || (cust[id].textId && !needsSimple(cust[id]))) && !cust[id].qc && !(D().fixes || {})['w:' + id]); // upd337: także zdania z Twoich tekstów (po uproszczeniu)
    if (!ids.length) return;
    qcOldRunning = true;
    let fixed = 0, blocked = 0;
    try {
      for (let i = 0; i < ids.length; i += 25) {
        const part = ids.slice(i, i + 25).filter(id => cust[id]);
        const res = await AI.checkSentences(part.map(id => ({ s: cust[id].s.replace('_', cust[id].answers[0]), word: cust[id].answers[0], pl: cust[id].pl })));
        part.forEach((id, k) => {
          const r = res[k], cu = cust[id]; if (!r || !cu) return;
          if (r.ok) { cu.qc = 1; return; }
          const f = { key: 'w:' + id, kind: 'w', wid: id, full: cu.s.replace('_', cu.answers[0]), word: cu.answers[0], label: cu.answers[0] + ' — ' + cu.s.replace('_', cu.answers[0]) };
          if (r.fixed && !saveFix(f, r.fixed, '', 'Automatyczna kontrola AI: ' + r.problem)) { fixed++; cu.qc = 1; }
          else { blockFix(f, 'Automatyczna kontrola AI: ' + r.problem); blocked++; cu.qc = 1; }
        });
        Store.save();
      }
      D().qcOldDone2 = 1; Store.save();
      if (fixed || blocked) toast('Kontrola AI sprawdziła nowe zdania do nauki: poprawiono ' + fixed + ', wyłączono ' + blocked + '. Lista w Dzienniku błędów → Poprawione zdania.');
    } catch (e) { /* spróbuje przy następnym uruchomieniu */ }
    qcOldRunning = false;
  }

  /* ---------- Start ---------- */
  Store.load();
  /* upd361: jednorazowo — historia Mówienia z rozpoznawania Google (niewiarygodna) czyszczona; poziom bez zmian, dalej liczy tylko Azure */
  try { if (D().profile && !D().spkAz) { hist().speaking = []; D().spkAz = Date.now(); Store.save(); } } catch (e) { }
  registerCustom();
  // jednorazowo: „Umiem to” zaznaczone wcześniej obejmuje wszystkie ćwiczenia z danym słowem
  if (!D().knownFamilyV1) {
    const cc = D().cards, now = Date.now();
    Object.keys(cc).filter(id => cc[id].state === 'known').forEach(id => knownFamily(id).forEach(x => { if (!cc[x] || cc[x].state !== 'known') cc[x] = Object.assign({ reps: 0, lapses: 0, added: now }, cc[x] || {}, { state: 'known', knownAt: cc[id].knownAt || now }); }));
    D().knownFamilyV1 = 1; Store.save();
  }
  // jednorazowo: po poprawkach zdań bazowych (przegląd, październik 2026) usuń stare polskie tłumaczenia tych zdań
  if (!D().baseFixV1) {
    const pc = D().plCache || {}, NEW = ['they say there will be a lot of _ today', 'Too many open tabs can make my computer _', 'A teaching _ is required', 'Can you _ the kids from school today', 'One _ voted against the plan', 'I can _ the kids at school on my way', 'The researchers decided to _ one gene', 'We often _ the people who love us most'];
    WORDS.list.filter(w => NEW.some(t => w.s.indexOf(t) >= 0)).forEach(w => WORD_PREFIXES.forEach(p => { delete pc[p + w.id]; }));
    D().baseFixV1 = 1; Store.save();
  }
  scaleMigrate(); scaleMigrate2();
  if (!D().noTextSentV1) { // upd165: bez ćwiczeń ze zdań tekstów (ułóż/dyktando/tłumacz) — słowa z tekstów zostają
    Object.keys(D().cards).forEach(k => { if (/^(tord|tdic|ttr):/.test(k)) delete D().cards[k]; });
    D().noTextSentV1 = 1; progress(); Store.save();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) Store.save(); });
  if (D().profile.placementDone) go('home'); else go('welcome');
  syncStartup();
  try { basketMigrate(); } catch (e) { console.warn(e); }
  /* jednorazowo (upd282): karty zdań na nową drabinę 5 kroków; dobrze tłumaczone startują od „pierwszych liter”, reszta od kafelków */
  try { if (!D().senV1) { const cc = D().cards, bak = D().senV1bak = {}; Object.keys(cc).forEach(id => { if (id.indexOf('tr:') !== 0 || !WORDS.byId[id.slice(3)]) return; const x = cc[id]; bak[id] = { st: x.st, sk: x.sk }; const good = (x.reps || 0) >= 2 && (x.lapses || 0) === 0 && x.st !== -1; x.st = good ? 0 : -2; x.sk = 0; });
      D().senV1 = 1; Store.save(); } } catch (e) { }
  /* jednorazowo: usuń sklejone znaczniki czasu YouTube z już zapisanych tekstów; zaznaczenia słów przelicz po frazie (upd277) */
  try { if (!D().ytFix1) { let ch = 0; Object.values(D().texts || {}).forEach(T => { (T.sents || []).forEach((sn, si) => { const nt = stripYtTimes(sn.t).trim(); if (nt === sn.t) return; sn.t = nt; ch++;
        Object.keys(T.marks || {}).forEach(mk => { const m = T.marks[mk]; if (m.s !== si) return; const tk = tokenize(nt), ph = String(m.phrase || '').toLowerCase().split(/\s+/).filter(Boolean);
          const at = tk.findIndex((_, i) => ph.length && ph.every((w, j) => tk[i + j] && String(tk[i + j].w || tk[i + j].t || '').toLowerCase().replace(/[^a-z0-9']/g, '') === w.replace(/[^a-z0-9']/g, '')));
          if (at >= 0) { m.a = at; m.b = at + ph.length - 1; } else delete T.marks[mk]; }); }); delete TOKS[T.id]; });
      D().ytFix1 = 1; Store.save(); if (ch) setTimeout(() => toast('Usunięto pozostałości znaczników czasu YouTube z ' + ch + ' zdań w Twoich tekstach.'), 1500); } } catch (e) { }
  try { stubBackfill(); const pc = D().plCache || {}; Object.keys(pc).forEach(k => { if (/to było przyrody/.test(pc[k] || '')) pc[k] = pc[k].replace('to było przyrody', 'to była przyroda'); }); } catch (e) { }
  if (AI.enabled()) AI.test().catch(() => {}); // przy starcie: sprawdzenie AI — przełącznik zielony/czerwony
  setTimeout(qcOldAiWords, 6000);
  /* do testów i diagnozy w konsoli */
  window.__app = { go, newSession, tenseItems, tenseIdsFor, newExtraPool, itemFor, fixInfo, saveFix, undoFix, qcOldAiWords, maybeTopUp, itemLabel, newPool };
})();
/* Paski z kreseczek (upd225): każdy jednokolorowy pasek (.bar, .mi-bar, .st-rpb, .mini, .pr-bar) zamieniany na rząd zaokrąglonych kreseczek;
   zgaszone wklęsłe, zapalone w kolorze paska (gradient = kolejne kreseczki coraz ciemniejsze); przy wzroście zapalają się po kolei. */
(function () {
  const SEL = '.bar, .mi-bar, .st-rpb, .mini, .pr-bar';
  const rgb = s => (s.match(/rgba?\([^)]*\)/g) || []);
  const parse = c => { const m = c.match(/[\d.]+/g) || [0, 0, 0]; return m.slice(0, 3).map(Number); };
  function colorsOf(fill) {
    const cs = getComputedStyle(fill), im = cs.backgroundImage;
    if (im && im !== 'none') { const c = rgb(im); if (c.length >= 2) return { a: parse(c[0]), z: parse(c[c.length - 1]) }; }
    const c = parse(cs.backgroundColor); return { a: c, z: c };
  }
  const LAST = {}; // ostatnio pokazana liczba kreseczek dla danego paska — po przerysowaniu ekranu bez ponownego „ładowania” od zera
  const mix = (C, t) => 'rgb(' + C.a.map((v, j) => Math.round(v + (C.z[j] - v) * t)).join(',') + ')';
  function setup(bar) {
    if (bar.__seg) return;
    const fill = bar.querySelector(':scope > div, :scope > i, :scope > span'); if (!fill || bar.children.length !== 1) return;
    if (fill.id === 'blockbar' || bar.classList.contains('noseg')) return; // pasek czasu w ćwiczeniu — ciągły rowek (upd299)
    const w = bar.clientWidth; if (!w) return;
    bar.__seg = true;
    const h = bar.clientHeight || 10, segH = Math.max(7, Math.min(14, h + 4)) >= 12 ? 11 : 8, segW = segH, gap = 4; // okrągłe kropeczki (upd246)
    const n = Math.max(4, Math.floor((w + gap) / (segW + gap)));
    const C = colorsOf(fill);
    bar.classList.add('seg-on');
    const row = document.createElement('span'); row.className = 'seg-row';
    row.innerHTML = Array.from({ length: n }, () => '<i style="width:' + segW + 'px;height:' + segH + 'px"></i>').join('');
    bar.appendChild(row);
    const segs = row.children; let shown = 0, timer = 0;
    const all = [...document.querySelectorAll(SEL)], key = (fill.id || bar.className.replace(/\s*seg-on/, '') + '#' + all.indexOf(bar)) + '|' + n;
    const target = () => Math.round(n * Math.min(100, parseFloat(fill.style.width) || 0) / 100);
    const paint = k => { for (let i = 0; i < n; i++) { const on = i < k; segs[i].classList.toggle('on', on); segs[i].style.background = on ? mix(C, n > 1 ? i / (n - 1) : 0) : ''; } shown = k; LAST[key] = k; };
    const go = () => {
      const t = target(); clearTimeout(timer);
      if (t <= shown) { paint(t); return; }
      const step = () => { if (shown < t) { paint(shown + 1); timer = setTimeout(step, 60); } };
      step();
    };
    paint(Math.min(LAST[key] || 0, target())); go();
    new MutationObserver(go).observe(fill, { attributes: true, attributeFilter: ['style'] });
  }
  function scan(root) { (root || document).querySelectorAll(SEL).forEach(b => { if (!b.__seg) setup(b); }); }
  const start = () => {
    const app = document.getElementById('app'); if (!app) return;
    let q = 0;
    new MutationObserver(() => { if (q) return; q = requestAnimationFrame(() => { q = 0; scan(document); }); }).observe(document.body, { childList: true, subtree: true });
    scan(document);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
/* Przycisk „Wróć” jako kółko: domek, gdy prowadzi na stronę główną; strzałka, gdy do poprzedniego ekranu (upd263) */
(function () {
  const HOME = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 11L12 4l8.5 7"/><path d="M6 9.5V20h4.5v-5.5h3V20H18V9.5"/></svg>';
  const ARR = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg>';
  const NAMES = { texts: 'Teksty', tenses: 'Czasy', stats: 'Statystyki', play: 'Graj', guide: 'Krok po kroku' };
  function conv() {
    const b = document.getElementById('back') || document.getElementById('gEnd');
    if (!b || b.classList.contains('hb')) return;
    const txt = (b.textContent || '').replace(/Esc/g, '').trim();
    if (!/^(Wróć|Teksty|Czasy)$/.test(txt)) return; // „Przerwij”, „Dalej”, „Pomiń…” zostają słowem
    const src = b.onclick ? String(b.onclick) : '';
    const home = /go\(/.test(src) && /'home'/.test(src) && !/go\('(?!home)\w+'/.test(src);
    const m = src.match(/go\('(\w+)'/), dest = txt !== 'Wróć' ? txt : m && NAMES[m[1]] ? NAMES[m[1]] : '';
    b.classList.add('hb');
    b.innerHTML = home ? HOME : ARR;
    const lbl = home ? 'Strona główna' : dest ? 'Wróć: ' + dest : 'Wróć';
    b.title = lbl; b.setAttribute('aria-label', lbl);
  }
  const start = () => {
    const app = document.getElementById('app'); if (!app) return;
    new MutationObserver(conv).observe(app, { childList: true, subtree: true });
    conv();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
