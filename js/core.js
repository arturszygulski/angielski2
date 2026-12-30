/* Rdzeń: zapis danych, algorytm powtórek (FSRS), AI, mowa, narzędzia. */

/* ---------- Narzędzia ---------- */
window.U = (function () {
  const DAY = 86400000;
  const z = n => String(n).padStart(2, '0');
  function dayKey(d) { d = d ? new Date(d) : new Date(); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); }
  function startOfDay(t) { const d = new Date(t == null ? Date.now() : t); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function addDays(t, n) { const d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:"„”]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  /* Odległość edycyjna: brak / nadmiar / zamiana litery oraz przestawienie dwóch sąsiednich liter = 1 błąd. */
  function editMatrix(a, b) {
    const m = a.length, n = b.length, d = [];
    for (let i = 0; i <= m; i++) { d[i] = new Array(n + 1).fill(0); d[i][0] = i; }
    for (let j = 0; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d;
  }
  function lev(a, b) { if (a === b) return 0; return editMatrix(a, b)[a.length][b.length]; }
  /* Które litery się różnią — do podświetlenia literówki. */
  function align(a, b) {
    const d = editMatrix(a, b);
    const aM = new Array(a.length).fill(false), bM = new Array(b.length).fill(false);
    let i = a.length, j = b.length;
    while (i > 0 || j > 0) {
      if (i > 1 && j > 1 && a[i - 1] !== b[j - 1] && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] && d[i][j] === d[i - 2][j - 2] + 1) {
        aM[i - 1] = aM[i - 2] = bM[j - 1] = bM[j - 2] = true; i -= 2; j -= 2; continue;
      }
      if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) {
        if (a[i - 1] !== b[j - 1]) { aM[i - 1] = true; bM[j - 1] = true; }
        i--; j--; continue;
      }
      if (i > 0 && d[i][j] === d[i - 1][j] + 1) { aM[i - 1] = true; i--; continue; }
      bM[j - 1] = true; j--;
    }
    return { aM, bM };
  }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function mmss(sec) { sec = Math.max(0, Math.round(sec)); return z(Math.floor(sec / 60)) + ':' + z(sec % 60); }
  return { DAY, dayKey, startOfDay, addDays, esc, norm, lev, align, shuffle, mmss };
})();

/* ---------- Zapis danych (localStorage) ---------- */
window.Store = (function () {
  const KEY = 'angielski-codziennie.v1';
  function defaults() {
    return {
      version: 1,
      profile: { name: '', levels: null, placementDone: false, createdAt: Date.now() },
      settings: {
        apiKey: '', model: 'claude-haiku-5-5', modelSmart: 'claude-sonnet-5-5', newPerDay: 8, newExtraPerDay: 6, blockMin: 5, goalMin: 15, voiceURI: '', speakAfter: true, slowSec: 20, maxReviewsPerDay: 150,
        sounds: true, volume: 50, rate: 0.95, syncFolder: '', ygAccent: 'us', ui: 'classic', playMin: 10, playQ: 25, raceSec: 60,
        games: { race: true, order: true, error: true, dictation: true, speak: true, translate: true, particle: true, tenses: true }
      },
      cards: {}, days: {}, xp: 0, bestCombo: 0, raceBest: 0, lastBackup: 0, lastSync: 0, progressAt: 0,
      custom: {}, mistakes: [], badges: {}, boss: {}, typesPlayed: {}, mistakeTips: null, texts: {}, topUpDay: '',
      plCache: {}, levelHist: [], audio: [], lastReportWeek: '',
      tenseOpen: {}, tenseHist: {}, tenseExtra: {}, convos: [], talkAutoSend: true, explains: {},
      sentLvl: 0, sentHist: [], sentLvlHist: [], sentFails: {}, simple: {}, simpleN: 0
    };
  }
  function merge(def, obj) {
    for (const k in def) {
      if (obj[k] === undefined) obj[k] = def[k];
      else if (def[k] && typeof def[k] === 'object' && !Array.isArray(def[k]) && k !== 'cards' && k !== 'days' && obj[k] && typeof obj[k] === 'object') merge(def[k], obj[k]);
    }
    return obj;
  }
  let data = defaults();
  let ok = true;
  function load() {
    try { const raw = localStorage.getItem(KEY); data = raw ? merge(defaults(), JSON.parse(raw)) : defaults(); }
    catch (e) { ok = false; data = defaults(); }
    return data;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); ok = true; } catch (e) { ok = false; console.error(e); }
    return ok;
  }
  function replace(obj) {
    if (!obj || typeof obj !== 'object' || !obj.cards || !obj.settings) throw new Error('To nie jest plik kopii tego programu.');
    data = merge(defaults(), obj); save();
  }
  function reset() { data = defaults(); save(); }
  function today() {
    const k = U.dayKey();
    if (!data.days[k]) data.days[k] = { sec: 0, xp: 0, newCount: 0, newExtra: 0, reviews: 0, correct: 0, total: 0, quick: false, v5: 1 };
    if (data.days[k].newExtra == null) data.days[k].newExtra = 0;
    if (k >= '2026-12-08' && !data.days[k].v5) data.days[k].v5 = 1; // upd349
    return data.days[k];
  }
  return { load, save, replace, reset, today, get data() { return data; }, get ok() { return ok; } };
})();

/* ---------- Algorytm powtórek FSRS-4.5 ----------
   Oceny: 1 = źle, 2 = trudno / niepewnie, 3 = dobrze. */
window.FSRS = (function () {
  const w = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
  const DECAY = -0.5, FACTOR = 19 / 81, RETENTION = 0.9, DAY = U.DAY;
  const clampD = d => Math.min(10, Math.max(1, d));
  const initD = g => clampD(w[4] - (g - 3) * w[5]);
  const initS = g => Math.max(0.1, w[g - 1]);
  const retrievability = (t, s) => Math.pow(1 + FACTOR * t / s, DECAY);
  const nextD = (d, g) => clampD(w[7] * initD(3) + (1 - w[7]) * (d - w[6] * (g - 3)));
  const recallS = (d, s, r, g) => s * (1 + Math.exp(w[8]) * (11 - d) * Math.pow(s, -w[9]) * (Math.exp(w[10] * (1 - r)) - 1) * (g === 2 ? w[15] : 1));
  const forgetS = (d, s, r) => Math.min(s, w[11] * Math.pow(d, -w[12]) * (Math.pow(s + 1, w[13]) - 1) * Math.exp(w[14] * (1 - r)));
  const interval = s => Math.min(3650, Math.max(1, Math.round(s / FACTOR * (Math.pow(RETENTION, 1 / DECAY) - 1))));

  /* opts.cap — maksymalny odstęp w dniach (np. 2 dla „nie jestem pewien”) */
  function review(card, g, opts) {
    opts = opts || {};
    const now = Date.now();
    const c = Object.assign({ reps: 0, lapses: 0 }, card || {});
    if (!c.reps || !c.s) { c.d = initD(g); c.s = initS(g); }
    else {
      const elapsed = Math.max(0, (now - (c.last || now)) / DAY);
      const r = retrievability(elapsed, c.s);
      if (g === 1) { c.s = forgetS(c.d, c.s, r); c.lapses++; }
      else c.s = recallS(c.d, c.s, r, g);
      c.d = nextD(c.d, g);
    }
    c.reps++; c.last = now; c.state = 'review';
    let days = g === 1 ? 1 : interval(c.s);
    if (opts.cap) days = Math.min(days, opts.cap);
    if (days > 3) days = Math.max(1, Math.round(days * (0.95 + Math.random() * 0.1)));
    const due = new Date(U.startOfDay(now)); due.setDate(due.getDate() + days);
    c.due = due.getTime();
    c.ivl = days;
    return c;
  }
  return { review };
})();

/* ---------- AI (Claude API) ---------- */
window.AI = (function () {
  const URL = 'https://api.anthropic.com/v1/messages';
  /* komentarze dla Artura: zwracaj się bezpośrednio (ty, napisałeś), nie „uczeń napisał” */
  const VOICE = '\n\nWAŻNE: wszystkie teksty po polsku, które zobaczy użytkownik (wyjaśnienia, komentarze, oceny, podpowiedzi), pisz, zwracając się do niego bezpośrednio na „ty”, w rodzaju męskim — np. „napisałeś”, „użyłeś”, „dobrze ci poszło” — nigdy „uczeń napisał” ani „użytkownik”. W danych nazywam go Artur, ale w tekstach dla niego NIE pisz o nim w trzeciej osobie (żadnego „Artur napisał”, „odpowiedź ucznia”, „jego odpowiedź”) — zawsze „ty”: „twoja odpowiedź”, „napisałeś”.';
  const sys = t => String(t || '') + VOICE;
  class AIError extends Error { constructor(status, msg) { super(msg || ''); this.status = status; } }
  /* formatowanie odpowiedzi: program pokazuje **pogrubienie** i *kursywę* (qaFmt w app.js) */
  const FMT_TXT = ' Formatowanie: najważniejsze angielskie słowa i zwroty pogrubiaj **tak**, przykłady po angielsku pisz *kursywą*, każdą nową myśl w osobnym akapicie (pusta linia). Bez nagłówków, tabel i list numerowanych.';
  const SHORT1 = '\n\nexplanation: NAJWYŻEJ jedno krótkie zdanie po polsku (do 15 słów) — samo sedno. Szczegóły Artur dopyta osobno. NIE powtarzaj poprawnej odpowiedzi ani jej polskiego znaczenia — Artur już je widzi. Napisz tylko to, czego nie widać (np. co znaczy jego słowo albo czym się różni). Gdy nie ma nic do dodania (np. zwykła zła pisownia) — pusty tekst.'; // upd337, upd339
  const fmtJ = fields => '\n\nFormatowanie TYLKO w polach: ' + fields + ' — najważniejsze angielskie słowa pogrubiaj **tak**, przykłady po angielsku pisz *kursywą*. W pozostałych polach (zdania, odpowiedzi, tłumaczenia) żadnych gwiazdek ani znaczników.';
  function enabled() { return !!(Store.data.settings.apiKey || '').trim(); }
  /* dwa modele: szybki (Haiku) do częstych sprawdzeń, mądrzejszy (Sonnet) do wyjaśnień i rzadkich, ważnych zadań */
  let curSmart = false;
  function pickModel() {
    const s = Store.data.settings;
    if (curSmart && s.smartOn !== false) { const m = (s.modelSmart == null ? 'claude-sonnet-5-5' : s.modelSmart).trim(); if (m) return m; }
    return (s.model || 'claude-haiku-5-5').trim();
  }
  /* gdy model do wyjaśnień odmówi (400/404 — np. zła nazwa albo brak dostępu), zapytanie idzie jeszcze raz na szybkim modelu */
  let smartErr = '', lastModel = '', lastAt = 0, lastSmartAt = 0;
  /* etykieta „AI · model” dotyczy wyjaśnień: zapytania w tle (szybki model, np. przygotowanie kolejnych zdań) nie nadpisują jej (upd243) */
  function noteModel(model, smartReq) { const now = Date.now(); if (smartReq) { lastModel = model; lastAt = now; lastSmartAt = now; } else if (now - lastSmartAt > 120000) { lastModel = model; lastAt = now; } }
  const fastModel = () => (Store.data.settings.model || 'claude-haiku-5-5').trim();
  /* stan AI do przełącznika na stronie głównej: ostatnie zapytanie udane (zielony) albo błąd klucza / sieci (czerwony) */
  const BAD = { 401: 'nieprawidłowy klucz API', 403: 'brak dostępu dla tego klucza', 402: 'brak środków na koncie' };
  function health(res, err) {
    const d = Store.data; let ch = false;
    if (res && res.ok) { if (d.aiBad) { delete d.aiBad; ch = true; } }
    else if (res && BAD[res.status]) { d.aiBad = { at: Date.now(), msg: BAD[res.status] }; ch = true; }
    else if (res && res.status === 400) { /* zły model — obsługiwane osobno */ }
    else if (err && err.name !== 'AbortError') { d.aiBad = { at: Date.now(), msg: 'brak połączenia z AI' }; ch = true; }
    if (ch) { try { Store.save(); } catch (e) { } window.dispatchEvent(new Event('ai-health')); }
  }
  async function aiFetch(url, opts) {
    const smartReq = curSmart;
    let body; try { body = JSON.parse(opts.body); } catch (e) { return fetch(url, opts); }
    let res; try { res = await fetch(url, opts); } catch (e) { health(null, e); throw e; }
    health(res);
    if (res.ok) noteModel(body.model, smartReq);
    if (res.ok || !(res.status === 400 || res.status === 404) || body.model === fastModel()) return res;
    let msg = ''; try { const j = await res.clone().json(); msg = (j.error && j.error.message) || ''; } catch (e) { }
    smartErr = body.model + ' → ' + res.status + (msg ? ': ' + msg : '');
    console.warn('Model do wyjaśnień nie zadziałał, używam szybkiego:', smartErr);
    const r2 = await fetch(url, Object.assign({}, opts, { body: JSON.stringify(Object.assign(body, { model: fastModel() })) }));
    if (r2.ok) noteModel(body.model, smartReq);
    return r2;
  }
  /* model wybierany synchronicznie przy starcie zapytania — flaga od razu wraca, więc równoległe szybkie sprawdzenia zostają na Haiku */
  const smart = fn => function () { curSmart = true; try { return fn.apply(this, arguments); } finally { curSmart = false; } };

  async function call(system, user, maxTokens, timeoutMs) {
    const s = Store.data.settings;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs || 15000);
    try {
      const res = await aiFetch(URL, {
        method: 'POST', signal: ctrl.signal,
        headers: {
          'content-type': 'application/json',
          'x-api-key': s.apiKey.trim(),
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify({ model: pickModel(), max_tokens: maxTokens || 300, system: sys(system), messages: [{ role: 'user', content: user }] })
      });
      if (!res.ok) {
        let msg = '';
        try { const j = await res.json(); msg = (j.error && j.error.message) || ''; } catch (e) { }
        throw new AIError(res.status, msg);
      }
      const j = await res.json();
      return (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
    } finally { clearTimeout(timer); }
  }

  /* Odpowiedź w ustalonym kształcie (narzędzie z schematem JSON) — API zwraca gotowy obiekt, bez ryzyka zepsutego JSON-a */
  async function callJSON(system, user, maxTokens, timeoutMs, schema) {
    const s = Store.data.settings;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs || 15000);
    try {
      const res = await aiFetch(URL, {
        method: 'POST', signal: ctrl.signal,
        headers: { 'content-type': 'application/json', 'x-api-key': s.apiKey.trim(), 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({
          model: pickModel(), max_tokens: maxTokens || 600, system: sys(system),
          tools: [{ name: 'odpowiedz', description: 'Zwróć wynik w tym formacie.', input_schema: schema }],
          tool_choice: { type: 'tool', name: 'odpowiedz' },
          messages: [{ role: 'user', content: user }]
        })
      });
      if (!res.ok) {
        let msg = '';
        try { const j = await res.json(); msg = (j.error && j.error.message) || ''; } catch (e) { }
        throw new AIError(res.status, msg);
      }
      const j = await res.json();
      const tu = (j.content || []).find(b => b.type === 'tool_use');
      if (tu && tu.input && typeof tu.input === 'object') return tu.input;
      if (j.stop_reason === 'max_tokens') throw new Error('odpowiedź AI była za długa i została ucięta — spróbuj jeszcze raz.');
      return parseJSON((j.content || []).filter(b => b.type === 'text').map(b => b.text).join(''));
    } finally { clearTimeout(timer); }
  }
  const STR = { type: 'string' };

  function humanError(e) {
    if (!e) return 'Nieznany błąd AI.';
    if (e.name === 'AbortError') return 'AI nie odpowiedziało na czas.';
    if (e.status === 401) return 'Nieprawidłowy klucz API — sprawdź go w ustawieniach.';
    if (e.status === 400 && /credit|balance/i.test(e.message)) return 'Brak środków na koncie API — doładuj je w Claude Console.';
    if (e.status === 404 || (e.status === 400 && /model/i.test(e.message))) return 'Model odrzucił zapytanie — sprawdź nazwę modelu w ustawieniach.' + (e.message ? ' (' + e.message + ')' : '');
    if (e.status === 429) return 'Za dużo zapytań naraz — spróbuj za chwilę.';
    if (e.status >= 500) return 'Serwer AI jest chwilowo przeciążony.';
    if (e instanceof TypeError && /fetch|network|load/i.test(e.message || '')) return 'Brak połączenia z internetem — AI pominięte.';
    if (e && e.name === 'AbortError') return 'AI nie odpowiedziało na czas — spróbuj jeszcze raz.';
    return 'Błąd AI' + (e.status ? ' (' + e.status + ')' : '') + (e.message ? ': ' + e.message : '');
  }

  function parseJSON(text) {
    const m = String(text).match(/\{[\s\S]*\}/);
    if (!m) throw new Error('AI zwróciło nieczytelną odpowiedź.');
    try { return JSON.parse(m[0]); }
    catch (e) {
      try { return JSON.parse(m[0].replace(/,\s*([}\]])/g, '$1').replace(/[“”]/g, '"')); }
      catch (e2) { throw new Error('AI zwróciło nieczytelną odpowiedź.'); }
    }
  }

  async function checkAnswer(item, answer) {
    const system = 'Jesteś cierpliwym nauczycielem angielskiego dla dorosłego Polaka. Odpowiadasz wyłącznie jednym obiektem JSON, bez żadnego innego tekstu.';
    const user =
      'Ćwiczenie: Artur wpisuje brakujące angielskie słowo lub wyrażenie w zdaniu.\n' +
      'Podpowiedź po polsku: "' + item.pl + '"\n' +
      'Zdanie: "' + item.s.replace('_', '_____') + '"\n' +
      'Oczekiwana odpowiedź: "' + item.answers[0] + '"\n' +
      'Odpowiedź Artura: "' + answer + '"\n' +
      'Zdanie z odpowiedzią Artura (upd355 — oceniaj DOKŁADNIE to zdanie, słowo po słowie): "' + item.s.replace('_', answer) + '"\n' +
      'Najpierw przeczytaj to zdanie w całości. Jeśli jako całość jest niegramatyczne albo bez sensu (np. dwa czasowniki obok siebie: „I lived freeloaded…”), to fits=false i acceptable=false — nawet gdy słowo Artura pasuje znaczeniem do podpowiedzi.\n\n' +
      'Oceń, czy odpowiedź Artura jest gramatycznie poprawna i naturalna w tym zdaniu ORAZ zgodna ze znaczeniem podpowiedzi (bliski synonim jest w porządku; literówka, która tworzy inne słowo, nie). ' +
      'Uznaj (acceptable=true) każde słowo, którego rodzimy użytkownik angielskiego naturalnie użyłby w tym zdaniu w tym samym sensie — nawet jeśli oczekiwana odpowiedź jest częstsza (np. „There is no proof that…” = „There is no evidence that…”). Odrzucaj tylko, gdy zdanie staje się błędne, wyraźnie nienaturalne albo zmienia znaczenie. ' +
      'Jeśli uznajesz, w explanation krótko napisz, czym się różnią oba słowa (np. proof = rozstrzygający dowód, evidence = dowody, przesłanki). ' +
      'Napisz po polsku 1–2 krótkie zdania: jeśli źle — dlaczego i czym różni się od oczekiwanej odpowiedzi; jeśli dobrze — krótko potwierdź.\n' +
      'Dodatkowo pole fits: true, jeśli odpowiedź Artura (nawet gdy znaczy co innego niż podpowiedź) tworzy poprawne, naturalne i sensowne zdanie; inaczej false. Gdy acceptable=false i fits=true, w explanation napisz krótko, co znaczy jego słowo i że chodziło o inne.\n' +
      'Dodatkowo (upd469), gdy acceptable=false, a odpowiedź Artura to prawdziwe angielskie słowo lub wyrażenie (nie literówka, nie bełkot), wypełnij own: pl — co znaczy po polsku (2–6 słów), use — po polsku jedno krótkie zdanie, kiedy i jak się tego używa (np. pozycja w zdaniu, z jakim czasem), ex — jedno krótkie, naturalne angielskie zdanie z poprawnym użyciem DOKŁADNIE tego wyrażenia. Gdy odpowiedź nie jest prawdziwym słowem albo acceptable=true — own: {} (pusty).\n' +
      'Zwróć dokładnie: {"acceptable": true albo false, "fits": true albo false, "explanation": "...", "own": {"pl": "...", "use": "...", "ex": "..."} albo {}}';
    const j = await callJSON(system, user + SHORT1 + fmtJ('explanation'), 700, 25000, { type: 'object', required: ['acceptable', 'fits', 'explanation'], properties: { acceptable: { type: 'boolean' }, fits: { type: 'boolean' }, explanation: STR, own: { type: 'object', properties: { pl: STR, use: STR, ex: STR } } } });
    const o = j.own && j.own.pl && j.own.ex ? { pl: String(j.own.pl), use: String(j.own.use || ''), ex: String(j.own.ex) } : null;
    return { acceptable: !!j.acceptable && !!j.fits, fits: !!j.fits, explanation: String(j.explanation || ''), own: j.acceptable && j.fits ? null : o }; // upd355: zdanie musi być poprawne jako całość
  }

  /* proste, pełne zdania dla słów z Twoich tekstów (upd302) */
  async function simpleSentences(items, level) {
    const system = 'You write short, natural, complete English example sentences for a Polish adult learner (level ' + level + '). Answer only through the tool.';
    const user = 'For each item write ONE simple, complete, logical sentence (6-12 words) that uses the target phrase EXACTLY as given (same form, same spelling). ' +
      'Keep the context and meaning of the original sentence from the transcript, but simplify it: no "...", no fragments, no fillers like "you know", no names nobody knows. Use everyday vocabulary at level ' + level + '.\n\n' +
      items.map((x, i) => (i + 1) + '. phrase: "' + x.phrase + '" · Polish meaning: ' + x.pl + ' · original: "' + x.src + '"').join('\n') +
      '\n\nFields: items — list in the same order: {n: number, s: sentence}.';
    const j = await callJSON(system, user, Math.min(2500, 200 + items.length * 70), 45000, { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object', required: ['n', 's'], properties: { n: { type: 'integer' }, s: STR } } } } });
    const out = items.map(() => null);
    (j.items || []).forEach((r, k) => { const i = r.n >= 1 && r.n <= items.length ? r.n - 1 : k; if (i < items.length && !out[i] && r.s) out[i] = String(r.s).trim(); });
    return out;
  }

  /* „Co on powiedział?” — poprawne polskie tłumaczenie fragmentu z filmu + 2 podchwytliwe (upd307) */
  async function ygOptions(caption) {
    const system = 'Jesteś nauczycielem angielskiego dla dorosłego Polaka, który jest już dobrze osłuchany. Odpowiadasz wyłącznie przez narzędzie.';
    const user = 'Fragment prawdziwej angielskiej wypowiedzi z filmu (napisy): "' + caption + '"\n\n' +
      'Przygotuj trudne zadanie ze słuchania. correct — naturalne polskie tłumaczenie sensu tego fragmentu (1 zdanie).\n' +
      'Dwie błędne odpowiedzi: najpierw wymyśl angielską wersję, którą można POMYLIĆ ZE SŁUCHU z oryginałem (wrong1_en, wrong2_en), a potem przetłumacz ją na polski (wrong1, wrong2).\n' +
      'ZASADY dla wersji angielskich:\n- różnią się od oryginału tylko JEDNYM drobnym miejscem, reszta identyczna;\n' +
      '- to miejsce musi w szybkiej mowie brzmieć prawie tak samo jak w oryginale: pary typu can/can\'t, I\'ll/I\'d, thirteen/thirty, live/leave, want/won\'t, walk/work, a/the, liczba pojedyncza/mnoga, -ed/bez -ed, he\'s/his, there/their/they\'re, ship/sheep, an extra „not”, podobnie brzmiące słowo (towel/trowel, bowl/bowel);\n' +
      '- NIGDY nie zastępuj słowa innym, które brzmi zupełnie inaczej (np. towel → rubles to błąd);\n- obie błędne wersje muszą być różne od siebie.\n' +
      'Polskie zdania podobnej długości i stylu, poprawną polszczyzną, bez obcych liter.';
    const j = await callJSON(system, user, 700, 40000, { type: 'object', required: ['correct', 'wrong1_en', 'wrong1', 'wrong2_en', 'wrong2'], properties: { correct: STR, wrong1_en: STR, wrong1: STR, wrong2_en: STR, wrong2: STR } });
    const w = [[j.wrong1, j.wrong1_en], [j.wrong2, j.wrong2_en]].map(x => ({ pl: String(x[0] || '').trim(), en: String(x[1] || '').trim() })).filter(x => x.pl);
    return { correct: String(j.correct || '').trim(), wrong: w.map(x => x.pl), wrongEn: w.map(x => x.en) };
  }

  /* krótkie definicje po angielsku (bez użycia samego słowa) — krok „bez polskiego” w uzupełnianiu zdania */
  async function enDefs(items) {
    const system = 'You write very short, simple English learner-dictionary definitions (B1 level). Answer only through the tool.';
    const user = 'For each item write ONE short definition (max 12 words) of the target word/phrase in the meaning used in the sentence and given in Polish. ' +
      'Never use the target word itself or its forms in the definition. Use simple words. No examples.\n\n' +
      items.map((x, i) => (i + 1) + '. word: "' + x.word + '" · Polish meaning: ' + x.pl + ' · sentence: "' + x.sentence + '"').join('\n') +
      '\n\nFields: items — list in the same order: {n: number, def: definition}.';
    const j = await callJSON(system, user, Math.min(2000, 150 + items.length * 50), 40000, { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object', required: ['n', 'def'], properties: { n: { type: 'integer' }, def: STR } } } } });
    const out = items.map(() => null);
    (j.items || []).forEach((r, k) => { const i = r.n >= 1 && r.n <= items.length ? r.n - 1 : k; if (i < items.length && !out[i] && r.def) out[i] = String(r.def).trim(); });
    return out;
  }

  async function checkTypo(item, answer) {
    const system = 'Jesteś nauczycielem angielskiego dla Polaka. Odpowiadasz wyłącznie jednym obiektem JSON, bez żadnego innego tekstu.';
    const user =
      'Artur miał wpisać "' + item.answers[0] + '" (' + item.pl + '), a wpisał "' + answer + '".\n' +
      'Czy "' + answer + '" to istniejące angielskie słowo lub wyrażenie o INNYM znaczeniu (czyli pomyłka słowa), a nie zwykła literówka?\n' +
      'realWord=true TYLKO gdy jesteś pewien, że "' + answer + '" jest hasłem w słowniku (np. Cambridge) i potrafisz podać jego znaczenie (np. lose/loose, than/then). Błędy pisowni typu necessery, recieve, wich, tommorow to NIE są słowa → realWord=false.\n' +
      'Zwróć dokładnie: {"realWord": true albo false, "explanation": "jeśli realWord: po polsku jedno krótkie zdanie, co znaczy \\"' + answer + '\\" i czym różni się od oczekiwanego słowa; inaczej pusty tekst"}';
    const j = await callJSON(system, user, 400, 20000, { type: 'object', required: ['realWord', 'explanation'], properties: { realWord: { type: 'boolean' }, explanation: STR } });
    return { realWord: !!j.realWord, explanation: String(j.explanation || '') };
  }

  /* Ocena całego zdania (Ułóż zdanie, Znajdź błąd) */
  async function checkSentence(task, expected, answer) {
    answer = tidyEn(answer);
    const system = 'Jesteś cierpliwym nauczycielem angielskiego dla dorosłego Polaka. Odpowiadasz wyłącznie jednym obiektem JSON, bez żadnego innego tekstu.';
    const user =
      'Zadanie Artura: ' + task + '\n' +
      'Wzorcowa odpowiedź: "' + expected + '"\n' +
      'Odpowiedź Artura: "' + answer + '"\n\n' +
      'Oceń, czy odpowiedź Artura jest poprawnym, naturalnym angielskim zdaniem, które przekazuje tę samą informację. Inna poprawna kolejność, inny akcent (np. „very” przy innym słowie, określenie czasu w innym miejscu) albo inna poprawna forma = acceptable: true. ' +
      'acceptable: false tylko wtedy, gdy zdanie jest niegramatyczne, brzmi wyraźnie nienaturalnie albo zmienia informację. ' +
      'Ignoruj wielkie/małe litery i interpunkcję — nie oceniaj ich i nie wspominaj o nich. Sprawdź słowo po słowie: nie pisz, że czegoś brakuje, jeśli to jest w odpowiedzi Artura. Pisz tylko poprawną polszczyzną, bez obcych liter. ' +
      'Jeśli odpowiedź różni się od wzorcowej, w explanation omów OBIE wersje: 1) jeśli dobrze — co znaczy wersja Artura, a co wzorcowa i czym się różnią (akcent, sens); 2) jeśli źle — co dokładnie jest nie tak w wersji Artura i dlaczego wzorcowa jest poprawna. Po polsku, 2–3 krótkie zdania.\n' +
      'Zwróć dokładnie: {"acceptable": true albo false, "explanation": "..."}';
    const j = await callJSON(system, user + SHORT1 + fmtJ('explanation'), 500, 20000, { type: 'object', required: ['acceptable', 'explanation'], properties: { acceptable: { type: 'boolean' }, explanation: STR } });
    return { acceptable: !!j.acceptable, explanation: String(j.explanation || '') };
  }

  /* Własne słówka: znaczenie i przykładowe zdanie dla listy słów */
  async function makeExamples(items, levelName) {
    const system = 'Jesteś nauczycielem angielskiego dla dorosłego Polaka. Odpowiadasz wyłącznie jednym obiektem JSON, bez żadnego innego tekstu.';
    const list = items.map((x, i) => (i + 1) + '. ' + x.word + (x.pl ? ' (znaczenie: ' + x.pl + ')' : '')).join('\n');
    const user =
      'Dla każdego angielskiego słowa lub wyrażenia z listy podaj krótkie polskie znaczenie (jeśli podano znaczenie, zachowaj je) ' +
      'oraz jedno naturalne, codzienne zdanie po angielsku na poziomie ' + levelName + ', które zawiera DOKŁADNIE tę formę słowa, bez odmiany. ' +
      'Zdanie ma mieć 6–14 słów, a słowo ma wystąpić w nim tylko raz. Zdanie musi mieć sens logiczny (bez sprzeczności, określenia czasu zgodne z czasem gramatycznym, wiarygodna sytuacja).\n\n' + list + '\n\n' +
      'Zwróć dokładnie: {"items": [{"word": "...", "pl": "...", "sentence": "..."}]} w tej samej kolejności.';
    const j = await callJSON(system, user, Math.min(5000, 400 + items.length * 130), 60000, { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object', required: ['word', 'pl', 'sentence'], properties: { word: STR, pl: STR, sentence: STR } } } } });
    return Array.isArray(j.items) ? j.items : [];
  }

  /* Dziennik błędów: krótka analiza wzorców */
  async function analyzeMistakes(groups) {
    const system = 'Jesteś życzliwym, konkretnym nauczycielem angielskiego dla dorosłego Polaka. Piszesz po polsku.';
    const list = groups.map(g => '- ' + g.cat + ' (' + g.n + ' razy)' + (g.ex.length ? ': ' + g.ex.join('; ') : '')).join('\n');
    const user = 'Oto najczęstsze błędy Artura z ostatnich 30 dni:\n' + list + '\n\n' +
      'Napisz 3–5 krótkich, praktycznych wskazówek (każda w osobnej linii, zaczynając od "• "). ' +
      'Dla każdego wzorca wyjaśnij krótko zasadę lub sposób na zapamiętanie i podaj jeden przykład po angielsku. Bez wstępu i podsumowania.';
    return (await call(system + FMT_TXT, user, 700)).trim();
  }

  /* Moje teksty: znaczenie słowa/zwrotu w kontekście */
  async function explainPhrase(phrase, sentence, context) {
    const system = 'Jesteś nauczycielem angielskiego dla dorosłego Polaka. Odpowiadasz wyłącznie jednym obiektem JSON, bez żadnego innego tekstu.';
    const user =
      'Artur czyta angielski tekst i zaznaczył: "' + phrase + '"\n' +
      'Zdanie: "' + sentence + '"\n' + (context ? 'Kontekst (sąsiednie zdania): "' + context + '"\n' : '') + '\n' +
      'Wyjaśnij po polsku, co ten fragment znaczy W TYM KONKRETNYM ZDANIU. ' +
      'Zwróć: {"pl": "krótkie polskie tłumaczenie fragmentu w tym znaczeniu (1–5 słów)", "base": "forma podstawowa po angielsku (np. bezokolicznik)", ' +
      '"explanation": "1–3 krótkie zdania po polsku: znaczenie tutaj, ewentualnie inne częste znaczenia lub niuans", "example": "jedno inne krótkie zdanie po angielsku z tym słowem w tym samym znaczeniu"}';
    const j = await callJSON(system, user + fmtJ('explanation'), 600, 25000, { type: 'object', required: ['pl', 'base', 'explanation', 'example'], properties: { pl: STR, base: STR, explanation: STR, example: STR } });
    return { pl: String(j.pl || ''), base: String(j.base || ''), explanation: String(j.explanation || ''), example: String(j.example || '') };
  }
  async function translateSentence(sentence, context) {
    const system = 'Jesteś tłumaczem angielsko-polskim. Tłumaczysz naturalnie, bez komentarzy.';
    const user = (context ? 'Kontekst: "' + context + '"\n\n' : '') + 'Przetłumacz na naturalny polski to zdanie:\n"' + sentence + '"\nPodaj tylko tłumaczenie.';
    return (await call(system, user, 400)).trim().replace(/^"|"$/g, '');
  }
  /* ---------- Tłumacz z AI (praca z tekstem zdanie po zdaniu) ---------- */
  async function trIntro(title, text, unknown, level) {
    const system = 'Jesteś nauczycielem angielskiego dla dorosłego Polaka. Przygotowujesz go do pracy z tekstem. Odpowiadasz wyłącznie jednym obiektem JSON.';
    const user = 'Tytuł: "' + title + '"\nPoziom ucznia (słownictwo): ' + level + '\nTekst (zdania ponumerowane):\n' + text + '\n\n' +
      'Słowa z tekstu, których uczeń prawdopodobnie nie zna: ' + (unknown.join(', ') || '(brak)') + '\n\n' +
      'Zwróć: "summary" — 2–3 zdania po polsku, o czym jest tekst (co ciekawego się z niego dowie); "level" — poziom tekstu (np. "B1" albo "B1–B2"); ' +
      '"keywords" — 4–8 najważniejszych dla zrozumienia słów/zwrotów z listy nieznanych (w formie słownikowej, zwroty całe, np. "be capable of"), z polskim znaczeniem w tym tekście; ' +
      '"hard" — numery zdań trudnych gramatycznie albo idiomatycznie dla ucznia (niezależnie od słów), najwyżej co trzecie zdanie; ' +
      '"unknown" — słowa i zwroty z tekstu (dokładnie w formie z tekstu), których uczeń na tym poziomie najpewniej nie zna — weź pod uwagę listę wyżej, ale usuń z niej słowa łatwe i dodaj trudne, których na niej brakuje (bez nazw własnych).';
    const j = await callJSON(system, user + fmtJ('summary'), 1500, 60000, { type: 'object', required: ['summary', 'level', 'keywords', 'hard', 'unknown'], properties: { summary: STR, level: STR, keywords: { type: 'array', items: { type: 'object', required: ['w', 'pl'], properties: { w: STR, pl: STR } } }, hard: { type: 'array', items: { type: 'integer' } }, unknown: { type: 'array', items: STR } } });
    return { summary: String(j.summary || ''), level: String(j.level || ''), keywords: (j.keywords || []).slice(0, 8), hard: (j.hard || []).map(Number).filter(n => n >= 0), unknown: (j.unknown || []).map(String) };
  }
  async function trJudge(o) {
    const system = 'Jesteś życzliwym, konkretnym nauczycielem angielskiego dla dorosłego Polaka (poziom ok. ' + o.level + '). Uczeń czyta angielski tekst zdanie po zdaniu i tłumaczy je na polski. Odpowiadasz wyłącznie jednym obiektem JSON.';
    const user = 'O czym jest tekst: ' + o.summary + '\nPoprzednie zdanie: "' + (o.prev || '') + '"\nZDANIE: "' + o.sentence + '"\nNastępne zdanie: "' + (o.next || '') + '"\n\n' +
      (o.translation ? 'Tłumaczenie ucznia: "' + o.translation + '"\n' : 'Uczeń tłumaczył w głowie — nie ocenisz tłumaczenia, tylko je pokaż i skomentuj zdanie.\n') +
      (o.think ? 'Jak uczeń to zrozumiał / co myślał (jego słowa): "' + o.think + '"\n' : '') +
      'Słowa zaznaczone jako NIEZNANE: ' + (o.red.join(', ') || '(brak)') + '\nSłowa zaznaczone jako „domyślam się”: ' + (o.yellow.join(', ') || '(brak)') + '\n\n' +
      'WAŻNE: oceniasz WYŁĄCZNIE tłumaczenie ZDANIA — dokładnie tego fragmentu, który uczeń widział. Poprzednie i następne zdanie są tylko dla zrozumienia sensu. Jeśli ZDANIE jest urywkiem (np. wers piosenki bez interpunkcji, a myśl kończy się w następnym zdaniu), nie wymagaj tłumaczenia tego, czego w nim nie ma, i nie obniżaj za to oceny — najwyżej w komentarzu krótko powiedz, jak łączy się z następnym. "better" tłumaczy tylko ZDANIE. Punkty "learn" muszą być prawdziwe i konkretne — bez ogólników i bez wymyślonych reguł.\n\n' +
      'Zwróć:\n"verdict": "ok" (sens oddany, drobiazgi), "almost" (sens częściowo), "wrong" (sens nie oddany)' + (o.translation ? '' : ' — tu zawsze "self"') + ';\n' +
      '"headline": jedno krótkie zdanie werdyktu po polsku;\n"better": naturalne polskie tłumaczenie całego zdania;\n' +
      (o.translation ? '"comment": 2–4 zdania po polsku: odnieś się do tłumaczenia ucznia i — jeśli coś napisał — do jego toku myślenia (co dobrze zgadł, gdzie się pomylił i dlaczego, odpowiedz na jego pytania);\n'
        : '"comment": 2–3 zdania po polsku: wyjaśnij sens zdania i jego trudniejsze miejsca (bez wspominania, że brak tłumaczenia ucznia — on tłumaczył w głowie i sam to oceni)' + (o.think ? '; odnieś się też do tego, jak uczeń to zrozumiał' : '') + ';\n') +
      '"learn": 1–3 krótkie punkty „warto zapamiętać” z TEGO zdania: czas/konstrukcja gramatyczna, kolokacja, fałszywy przyjaciel, rzadkie lub częste słowo, różne tłumaczenia słowa (każdy punkt: "kind" jeden z "grammar","word","usage", "text" i "phrase" — sam angielski zwrot/konstrukcja do nauki, najwyżej 5 słów, np. "road map", "see what … are");\n' +
      '"words": słowa/zwroty do nauki: wszystkie NIEZNANE i „domyślam się” oraz te, które uczeń wyraźnie przetłumaczył źle mimo braku zaznaczenia. Dla każdego: "surface" — dokładnie ten fragment, jak stoi w zdaniu; "phrase" — forma słownikowa albo cały zwrot (np. "be capable of" zamiast "capable"); "pl" — znaczenie w tym zdaniu; "kind": "red", "yellow" albo "missed"; "note" — krótka uwaga (np. „częste, B1”, „dobrze się domyśliłeś”, „przetłumaczyłeś jako …”).';
    const j = await callJSON(system, user + fmtJ('comment, learn.text, headline'), 1200, 40000, { type: 'object', required: ['verdict', 'headline', 'better', 'comment', 'learn', 'words'], properties: {
      verdict: { type: 'string', enum: ['ok', 'almost', 'wrong', 'self'] }, headline: STR, better: STR, comment: STR,
      learn: { type: 'array', items: { type: 'object', required: ['kind', 'text'], properties: { kind: STR, text: STR, phrase: STR } } },
      words: { type: 'array', items: { type: 'object', required: ['surface', 'phrase', 'pl', 'kind'], properties: { surface: STR, phrase: STR, pl: STR, kind: STR, note: STR } } } } });
    return j;
  }
  async function trRetell(o) {
    const system = 'Jesteś nauczycielem angielskiego dla dorosłego Polaka (poziom ok. ' + o.level + '). Uczeń streszcza po angielsku przeczytany tekst. Odpowiadasz wyłącznie jednym obiektem JSON.';
    const user = 'Tekst (fragment): ' + o.text + '\n\nStreszczenie ucznia: "' + o.retell + '"\n\nZwróć: "corrected" — jego streszczenie poprawione (zachowaj jego myśli i styl, popraw błędy, minimalnie); "comment" — 2–3 zdania po polsku: co dobrze, najważniejsze błędy i dlaczego, czy dobrze zrozumiał tekst; "phrases" — 2–4 zwroty z tekstu, których mógł użyć (z polskim znaczeniem, jako "phrase — znaczenie").';
    return callJSON(system, user + fmtJ('comment'), 900, 40000, { type: 'object', required: ['corrected', 'comment', 'phrases'], properties: { corrected: STR, comment: STR, phrases: { type: 'array', items: STR } } });
  }
  async function trBack(o) {
    const system = 'Jesteś nauczycielem angielskiego dla dorosłego Polaka. Uczeń tłumaczy z powrotem na angielski zdanie, które wczoraj czytał w oryginale. Odpowiadasz wyłącznie jednym obiektem JSON.';
    const user = 'Polskie zdanie: "' + o.pl + '"\nOryginał angielski: "' + o.original + '"\nWersja ucznia: "' + tidyEn(o.answer) + '"\n\nZwróć: "ok" — true, jeśli wersja ucznia jest poprawna i naturalna (nie musi być identyczna z oryginałem); "comment" — 1–3 zdania po polsku: czym różni się od oryginału, co z oryginału warto przejąć (konkretne zwroty), błędy.';
    return callJSON(system, user + fmtJ('comment'), 500, 30000, { type: 'object', required: ['ok', 'comment'], properties: { ok: { type: 'boolean' }, comment: STR } });
  }
  async function askAboutText(question, phrase, sentence, context, history) {
    const system = 'Jesteś cierpliwym nauczycielem angielskiego dla dorosłego Polaka. Odpowiadasz po polsku, krótko i konkretnie (do 5 zdań), z angielskimi przykładami tam, gdzie pomagają.';
    const msgs = [];
    (history || []).slice(-6).forEach(h => { msgs.push({ role: 'user', content: h.q }); msgs.push({ role: 'assistant', content: h.a }); });
    msgs.push({ role: 'user', content: 'Zdanie z tekstu: "' + sentence + '"' + (phrase ? '\nZaznaczony fragment: "' + phrase + '"' : '') + (context ? '\nKontekst: "' + context + '"' : '') + '\n\nPytanie: ' + question });
    const s = Store.data.settings;
    const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 30000);
    try {
      const res = await aiFetch(URL, {
        method: 'POST', signal: ctrl.signal,
        headers: { 'content-type': 'application/json', 'x-api-key': s.apiKey.trim(), 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: pickModel(), max_tokens: 600, system: sys(system + FMT_TXT), messages: msgs })
      });
      if (!res.ok) { let msg = ''; try { const j = await res.json(); msg = (j.error && j.error.message) || ''; } catch (e) { } throw new AIError(res.status, msg); }
      const j = await res.json();
      return (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
    } finally { clearTimeout(timer); }
  }
  /* transkrypcja bez kropek i przecinków → dodaj interpunkcję, nie zmieniając słów */
  async function punctuate(chunk) {
    const system = 'Dodajesz interpunkcję i wielkie litery do angielskiej transkrypcji. Nie zmieniasz, nie dodajesz i nie usuwasz słów. Zwracasz wyłącznie poprawiony tekst.';
    return (await call(system, chunk, Math.min(4000, Math.round(chunk.length / 2.5) + 200), 60000)).trim();
  }
  /* interpunkcja dla tekstów w wersach (piosenki, napisy): AI nie przepisuje tekstu, tylko mówi, czym kończy się każda linia */
  async function punctLines(lines) {
    const system = 'Pomagasz uczniowi przygotować do nauki tekst w wersach (piosenka, napisy) bez interpunkcji. Nie przepisujesz tekstu — dla każdej ponumerowanej linii zwracasz tylko znak, którym powinna się kończyć, i czy jej pierwsza litera ma być mała. Odpowiadasz wyłącznie jednym obiektem JSON.';
    const user = 'Linie:\n' + lines.map((l, i) => (i + 1) + '. ' + l).join('\n') +
      '\n\nDla KAŻDEJ linii (n = numer) zwróć: "end" — "." gdy kończy się tu zdanie (albo "?"/"!"), "," gdy myśl ciągnie się dalej, ale potrzebna pauza, "" gdy zdanie płynnie przechodzi do następnej linii bez przecinka; "lower" — true, gdy linia kontynuuje zdanie z poprzedniej, więc jej pierwsze słowo powinno być małą literą (false dla początku zdania, dla "I" i nazw własnych). Linia, która już kończy się znakiem interpunkcyjnym, dostaje "end": "".';
    const r = await callJSON(system, user, Math.min(4000, lines.length * 28 + 200), 60000, { type: 'object', required: ['lines'], properties: { lines: { type: 'array', items: { type: 'object', required: ['n', 'end', 'lower'], properties: { n: { type: 'integer' }, end: { type: 'string', enum: ['', '.', ',', '?', '!', '…', ';', ':'] }, lower: { type: 'boolean' } } } } } });
    return r.lines || [];
  }
  /* automatyczne dobieranie nowych słów na poziomie Artura */
  async function newWords(levelName, avoid, n) {
    const system = 'Jesteś nauczycielem angielskiego dla dorosłego Polaka. Odpowiadasz wyłącznie jednym obiektem JSON, bez żadnego innego tekstu.';
    const user =
      'Podaj ' + n + ' przydatnych, często używanych angielskich słów lub krótkich wyrażeń na poziomie ' + levelName + ', których NIE MA na liście poniżej. ' +
      'Artur lubi technikę i naukę — niech mniej więcej jedna trzecia słów będzie z tych dziedzin, reszta z codziennego życia i pracy. ' +
      'Do każdego: krótkie polskie znaczenie i jedno naturalne zdanie po angielsku (6–14 słów), które zawiera DOKŁADNIE to słowo w podanej formie, tylko raz. Zdanie musi mieć sens logiczny (bez sprzeczności, określenia czasu zgodne z czasem gramatycznym, wiarygodna sytuacja).\n\n' +
      'Lista do pominięcia: ' + avoid.join(', ') + '\n\n' +
      'Zwróć dokładnie: {"items": [{"word": "...", "pl": "...", "sentence": "..."}]}';
    const j = await callJSON(system, user, Math.min(5000, 400 + n * 120), 90000, { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object', required: ['word', 'pl', 'sentence'], properties: { word: STR, pl: STR, sentence: STR } } } } });
    return Array.isArray(j.items) ? j.items : [];
  }

  /* „Rozszerz temat”: krótkie omówienie + ćwiczenia poboczne + scenka do rozmowy */
  async function topicPack(c, levelName, focus) {
    const system = 'Jesteś nauczycielem angielskiego dla Artura — dorosłego Polaka (lubi technikę i naukę). Piszesz zwięźle i konkretnie. Odpowiadasz wyłącznie przez narzędzie.';
    const user = 'Artur chce rozszerzyć temat po tym ćwiczeniu:\n' + mistakeContextPub(c) + '\nPoziom Artura: ' + levelName + '\n\n' +
      (focus ? focus + ' Jeśli to pasuje, omów temat na przykładzie zdania z ćwiczenia. Przygotuj:\n' : 'Wybierz JEDEN najważniejszy temat z tego ćwiczenia (słowo/zwrot albo konstrukcję gramatyczną — zwłaszcza to, co sprawiło trudność) i przygotuj:\n') +
      '- title: krótka nazwa tematu (np. „expect” albo „Past Continuous: was doing”);\n' +
      '- about: 2–3 zdania po polsku, o co chodzi i kiedy tego używać;\n' +
      '- contrast: 1–2 zdania po polsku, czym to się różni od rzeczy podobnych, z którymi Polak może pomylić (pusty tekst, jeśli nie dotyczy);\n' +
      '- examples: 5 naturalnych zdań po angielsku (codzienność, praca, technika) z polskim tłumaczeniem;\n' +
      '- pitfalls: 2–3 typowe pułapki Polaków, krótko po polsku, z mini-przykładem;\n' +
      '- items: DOKŁADNIE 8 ćwiczeń na poziomie Artura: 3× kind "cloze", 2× "translate", 2× "order", 1× "dictation". Każde: en — pełne, poprawne, naturalne zdanie po angielsku (6–14 słów, z sensem logicznym, określenia czasu zgodne z czasem gramatycznym); answer — słowo lub zwrot z tematu, który występuje w en DOKŁADNIE w tej formie; answer_pl — polskie znaczenie tego słowa/zwrotu; pl — polskie tłumaczenie całego zdania;\n' +
      '- talk_role: po angielsku, krótki opis postaci i sytuacji do rozmowy, w której Artur będzie naturalnie musiał użyć tematu (postać zadaje pytania, które go do tego skłaniają);\n' +
      '- talk_goal: po polsku, cel Artura w tej rozmowie (np. „Użyj kilka razy expect, opowiadając o…”).';
    const IT = { type: 'object', required: ['kind', 'en', 'answer', 'answer_pl', 'pl'], properties: { kind: { type: 'string', enum: ['cloze', 'translate', 'order', 'dictation'] }, en: STR, answer: STR, answer_pl: STR, pl: STR } };
    const j = await callJSON(system, user + fmtJ('about, contrast, pitfalls'), 3000, 90000, { type: 'object', required: ['title', 'about', 'contrast', 'examples', 'pitfalls', 'items', 'talk_role', 'talk_goal'], properties: {
      title: STR, about: STR, contrast: STR, examples: { type: 'array', items: { type: 'object', required: ['en', 'pl'], properties: { en: STR, pl: STR } } },
      pitfalls: { type: 'array', items: STR }, items: { type: 'array', items: IT }, talk_role: STR, talk_goal: STR } });
    return {
      title: String(j.title || '').trim() || 'Temat', about: String(j.about || ''), contrast: String(j.contrast || ''),
      examples: (j.examples || []).filter(x => x && x.en).slice(0, 6).map(x => ({ en: String(x.en), pl: String(x.pl || '') })),
      pitfalls: (j.pitfalls || []).map(String).filter(Boolean).slice(0, 4),
      items: (j.items || []).filter(x => x && x.en && x.answer).map(x => ({ kind: x.kind, en: String(x.en).trim(), answer: String(x.answer).trim(), answer_pl: String(x.answer_pl || ''), pl: String(x.pl || '') })),
      talkRole: String(j.talk_role || ''), talkGoal: String(j.talk_goal || '')
    };
  }

  /* Krok po kroku: AI pisze krótkie „dlaczego teraz” do kroków planu i proponuje temat audycji */
  async function guidePlan(steps, ctx) {
    const system = 'Jesteś trenerem angielskiego Artura — dorosłego Polaka, który lubi technikę i naukę. Odpowiadasz wyłącznie jednym obiektem JSON.';
    const user = 'Program ułożył Arturowi plan nauki na dziś:\n' + steps.map((x, i) => (i + 1) + '. ' + x.title + ' — ' + x.why).join('\n') +
      '\n\nDane o Arturze:\n' + ctx + '\n\n' +
      'Zadania:\n1) Do KAŻDEGO kroku (w tej samej kolejności, dokładnie ' + steps.length + ' pozycji) napisz jedno krótkie zdanie po polsku (najwyżej 14 słów), w 2. osobie, dlaczego warto to zrobić właśnie teraz — konkretnie, na podstawie danych (jaki błąd wraca, co słabnie, czego dawno nie było). Bez pustych pochwał i bez wykrzykników.\n' +
      '2) Zaproponuj temat krótkiej audycji do słuchania: jedno konkretne zdanie po polsku (np. „jak działa ładowanie indukcyjne telefonu”), ciekawe dla Artura, w którym naturalnie mogą się pojawić ćwiczone słowa lub konstrukcje; oraz krótką nazwę tematu (2–4 słowa).\n' +
      'Zwróć: {"why": ["...", ...], "topic": "...", "topicName": "..."}';
    const j = await callJSON(system, user, 900, 30000, { type: 'object', required: ['why', 'topic', 'topicName'], properties: { why: { type: 'array', items: STR }, topic: STR, topicName: STR } });
    return { why: Array.isArray(j.why) ? j.why : [], topic: j.topic || '', topicName: j.topicName || '' };
  }

  /* Przetłumacz: polskie wersje angielskich zdań (paczką) */
  async function translateBatch(sentences) {
    const system = 'Jesteś tłumaczem angielsko-polskim. Odpowiadasz wyłącznie jednym obiektem JSON, bez żadnego innego tekstu.';
    const user = 'Przetłumacz każde zdanie na naturalny, potoczny polski (tak, jak powiedziałby to Polak). Zachowaj sens i czas gramatyczny, bez dopisków.\n\n' +
      sentences.map((x, i) => (i + 1) + '. ' + x).join('\n') +
      '\n\nZwróć dokładnie: {"items": ["tłumaczenie 1", "tłumaczenie 2", ...]} — tyle samo pozycji, w tej samej kolejności.';
    const j = await callJSON(system, user, Math.min(4000, 300 + sentences.length * 80), 60000, { type: 'object', required: ['items'], properties: { items: { type: 'array', items: STR } } });
    return Array.isArray(j.items) ? j.items.map(x => String(x || '').trim()) : [];
  }
  /* zapis bez znaczenia dla oceny: małe „i” jako zaimek, wielka litera na początku, spacja po przecinku — poprawiamy przed wysłaniem, żeby AI o tym nie pisało */
  function tidyEn(a) {
    let t = String(a || '').replace(/\s+/g, ' ').trim();
    t = t.replace(/(^|[^A-Za-z'’])i(?=('|’)(m|ve|d|ll)\b|[^A-Za-z'’]|$)/g, '$1I');
    t = t.replace(/,(?=\S)/g, ', ');
    return t ? t[0].toUpperCase() + t.slice(1) : t;
  }
  async function judgeTranslation(pl, reference, answer, focus, spoken, word, problem) {
    answer = tidyEn(answer);
    const system = 'Jesteś życzliwym nauczycielem angielskiego dla dorosłego Polaka. Liczy się to, czy Anglik zrozumie Artura. Odpowiadasz wyłącznie jednym obiektem JSON, bez żadnego innego tekstu.';
    const user =
      'Artur tłumaczył z polskiego na angielski.\nPolskie zdanie: "' + pl + '"\nPrzykładowe tłumaczenie: "' + reference + '"\nOdpowiedź Artura: "' + answer + '"\n\n' +
      'Oceń odpowiedź Artura (inne poprawne sformułowania są w porządku, drobne literówki nie przeszkadzają):\n' +
      '- "natural" — poprawne i naturalne, ten sam sens;\n- "understandable" — Anglik zrozumie bez problemu, ale są błędy albo brzmi nienaturalnie;\n- "wrong" — inny sens albo trudno zrozumieć.\n' +
      (focus ? 'WAŻNE: ' + focus + '\n' : '') +
      'ZASADY:\n- Całkowicie ignoruj wielkie/małe litery i interpunkcję (przecinki, kropki) — nie oceniaj ich i NIE wspominaj o nich.\n' +
      '- Porównuj dokładnie słowa, które Artur napisał. Nie pisz, że czegoś brakuje, jeśli to jest w jego odpowiedzi; nie przypisuj mu słów z przykładowego tłumaczenia. Jego sformułowanie (np. „When” zamiast „After”) jest w porządku, jeśli pasuje do sensu.\n' +
      '- W explanation wymień tylko rzeczywiste różnice, np. brakujące „the” albo zbędne słowo, cytując je. Zanim napiszesz, że czegoś brakuje albo coś jest źle, sprawdź to słowo po słowie w odpowiedzi Artura — jeśli tam jest, nie pisz o tym wcale.\n' +
      '- Odpowiedź niepełna (urwana, z „...”/„…” w miejscu słowa albo bez części sensu) to zawsze "wrong" — w explanation podaj brakujące słowo i jego znaczenie.\n' +
      '- Jeśli Artur użył słowa lub zwrotu, który istnieje, ale znaczy co innego albo pasuje do innej sytuacji (np. „get out” zamiast „get off”), w explanation napisz krótko: co znaczy zwrot Artura i kiedy się go używa, a kiedy ten właściwy — z jednym krótkim przykładem po angielsku (np. *get out of a taxi* = wysiąść z taksówki/samochodu; *get off the bus* = wysiąść z autobusu, pociągu, tramwaju).\n' +
      '- W explanation zawsze najpierw wskaż błędy gramatyczne i znaczeniowe (np. przyimek: „in school” zamiast „at school”, brak „the”), a dopiero na końcu literówki. Nie pomijaj żadnej różnicy między odpowiedzią Artura a poleceniem „better”.\n' +
      '- Słowo o innym znaczeniu niż w polskim zdaniu (np. „lesson” = lekcja zamiast „subject” = przedmiot) to błąd — nazwij go wprost i wyjaśnij różnicę.\n' +
      '- (upd482) Inny dzień tygodnia, miesiąc, liczba, godzina, imię, nazwa, osoba albo czas gramatyczny niż w polskim zdaniu to ZAWSZE błąd (kind "error") — nawet gdy reszta jest dobra, np. „Thursday” zamiast „Tuesday” (wtorek), „five” zamiast „four”.\n' +
      '- (upd482) Gdy zdanie Artura jest poprawne gramatycznie, ale znaczy co innego niż polskie, why zaczynaj od „poprawne, ale znaczy…” i podaj oba znaczenia, np. „poprawne, ale learn = przyswajam; mam angielski (zajęcia) = have”.\n' +
      '- (upd482) why pisz o POPRAWNEJ formie i różnicy, nigdy odwrotnie: najpierw co znaczy/robi właściwa forma, potem czym różni się forma Artura.\n' +
      '- (upd482) Wyjątek od ignorowania wielkich liter: nazwy języków, narodowości, dni i miesięcy po angielsku zawsze wielką literą (English, Polish, Tuesday, May). Jeśli Artur napisał małą, dodaj osobny punkt kind "style", why „wielka litera: English”. To nie obniża oceny.\n' +
      '- Częste, naturalne warianty używane przez rodzimych użytkowników (np. „Can I get…” zamiast „Can I have…”, „I am” zamiast „I\'m”) to "natural". "understandable" daj tylko za prawdziwy błąd gramatyczny, złe słowo albo wyraźnie nienaturalne sformułowanie — nie za wybór stylu.\n' +
      (spoken ? '- Artur PODYKTOWAŁ odpowiedź do mikrofonu — rozpoznawanie mowy mogło dodać, zgubić albo przekręcić krótkie słowo (np. „on”, „the”, „a”). Jeśli różnica wygląda na błąd rozpoznania, zaznacz to delikatnie („możliwe, że mikrofon usłyszał…”).\n' : '') +
      'Zwróć dokładnie: {"verdict": "natural" | "understandable" | "wrong", "better": "poprawiona, naturalna wersja zdania Artura (jak najbliżej jego słów)", "points": [{"wrong": "dokładny fragment Artura, 1–3 słowa", "right": "poprawny fragment, najwyżej 4 słowa", "why": "do 8 słów po polsku — sedno", "kind": "error" | "style"}], "explanation": "NAJWYŻEJ jedno krótkie zdanie po polsku — tylko gdy punkty nie wystarczą (np. co znaczy pomylony zwrot); zwykle pusty"' +
      '\nPOINTS (upd335): WSZYSTKIE różnice do poprawy jako osobne punkty, od najważniejszej do najdrobniejszej, maks. 8. kind = "error" przy błędzie (gramatyka, złe słowo, brak/zbędne słowo), "style" gdy jest poprawnie, ale naturalniej brzmi inaczej. Bez różnic — pusta lista. Nie powtarzaj całego poprawnego zdania.' +
      '\nUPD354 — BŁĄD czy WARIANT: jeśli wersja Artura też jest poprawna po angielsku (brytyjskim lub amerykańskim), np. „in the cinema” obok „at the cinema”, „film” obok „movie”, „Did you see” obok „Have you seen” — to NIE jest błąd: kind = "style" albo pomiń. "error" tylko wtedy, gdy rodzimy użytkownik uznałby to za błąd. Verdict wynika z błędów: same "style" → "natural"; błędy, ale sens jasny → "understandable"; "wrong" tylko przy innym sensie albo gdy trudno zrozumieć.' +
      (word ? ', "word_ok": true/false, "side": [{"wrong": "…", "right": "…", "why": "…"}]}' : '}') +
      (problem ? '\n\nTA KARTA ĆWICZY PROBLEM ARTURA (upd362): kiedyś napisał "' + problem.wrong + '" zamiast "' + problem.right + '"' + (problem.rule ? ' (zasada: ' + problem.rule + ')' : '') + '. Oceń OSOBNO, tylko na podstawie TEJ odpowiedzi Artura:\n- problem_ok = true, jeśli w tym zdaniu Artur zrobił TĘ konstrukcję dobrze (np. właściwy przyimek, forma, słowo) — inne błędy w zdaniu (literówki, liczba mnoga, szyk, inne słowa) NIE mają tu znaczenia; false, jeśli w tym miejscu znowu się pomylił albo pominął tę konstrukcję.\n- problem_note = przy false JEDNO krótkie zdanie po polsku do Artura (2. osoba): co napisał w tym miejscu (cytuj JEGO słowa) i jak poprawnie; przy true — pusty tekst. Nie przypisuj mu słów, których nie napisał.' : '') +
      (word ? '\n\nTo ćwiczenie ze SŁOWEM Z LEKCJI: "' + word + '". Oceń je OSOBNO:\n- word_ok = true, jeśli Artur użył "' + word + '" (albo równie dobrego odpowiednika w tym sensie) poprawnie — dobre słowo/zwrot, dobra forma; false, jeśli go brak, jest pomylony albo w złej formie.\n- side = błędy POZA tym słowem (np. przyimek po nim albo w innej części zdania, brak "the", pisownia innego słowa, szyk): każdy jako wrong (dokładnie fragment Artura, 1–3 słowa — NIGDY całe zdanie), right (poprawny fragment, najwyżej 4 słowa, np. „happy to see”, „the children”), why (do 10 słów po polsku, sedno zasady). Maks. 3, najważniejsze najpierw. Bez błędów — pusta lista. Nie wpisuj tu błędów samego słowa z lekcji.' : '');
    const props = { verdict: { type: 'string', enum: ['natural', 'understandable', 'wrong'] }, better: STR, explanation: STR, points: { type: 'array', items: { type: 'object', required: ['wrong', 'right', 'why', 'kind'], properties: { wrong: STR, right: STR, why: STR, kind: { type: 'string', enum: ['error', 'style'] } } } } };
    if (problem) { props.problem_ok = { type: 'boolean' }; props.problem_note = STR; }
    if (word) { props.word_ok = { type: 'boolean' }; props.side = { type: 'array', items: { type: 'object', required: ['wrong', 'right', 'why'], properties: { wrong: STR, right: STR, why: STR } } }; }
    const j = await callJSON(system, user + fmtJ('explanation'), 900, 30000, { type: 'object', required: (word ? ['verdict', 'better', 'points', 'explanation', 'word_ok', 'side'] : ['verdict', 'better', 'points', 'explanation']).concat(problem ? ['problem_ok', 'problem_note'] : []), properties: props });
    let v = ['natural', 'understandable', 'wrong'].includes(j.verdict) ? j.verdict : 'wrong';
    if (v !== 'natural' && Array.isArray(j.points) && j.points.length && j.points.every(x => x && x.kind === 'style')) v = 'natural'; // upd354: same warianty to nie błąd
    if (/\.\.\.|…|\?\?/.test(answer)) v = 'wrong'; // urwana odpowiedź nigdy nie jest trafieniem
    const side = word && Array.isArray(j.side) ? j.side.filter(x => x && x.wrong && x.right && U.norm(x.wrong) !== U.norm(x.right) && String(x.wrong).trim().split(/\s+/).length <= 4 && String(x.right).trim().split(/\s+/).length <= 5).slice(0, 3).map(x => ({ wrong: String(x.wrong).trim(), right: String(x.right).trim(), why: String(x.why || '').trim() })) : [];
    const points = Array.isArray(j.points) ? j.points.filter(x => x && x.right && U.norm(x.wrong || '') !== U.norm(x.right)).slice(0, 8).map(x => ({ wrong: String(x.wrong || '').trim(), right: String(x.right).trim(), why: String(x.why || '').trim(), kind: x.kind === 'style' ? 'style' : 'error' })) : [];
    return { verdict: v, better: String(j.better || ''), explanation: String(j.explanation || ''), wordOk: word ? j.word_ok === true : null, side, points, problemOk: problem && typeof j.problem_ok === 'boolean' ? j.problem_ok : undefined, problemNote: problem ? String(j.problem_note || '').trim() : '' };
  }
  /* uparty błąd: krótka zasada + 6 zdań PL→EN z poprawnym zwrotem (upd224) */
  async function stubDrill(wrong, right, examples) {
    const system = 'Jesteś nauczycielem angielskiego dla dorosłego Polaka (poziom A2–B1). Odpowiadasz wyłącznie przez narzędzie.';
    const user = (wrong ? 'Artur uparcie robi ten sam błąd: pisze "' + wrong + '" zamiast "' + right + '".' : 'Artur chce opanować i umieć użyć zwrot/konstrukcję: "' + right + '".') + (examples && examples.length ? '\nPrzykłady zdań, w których się pomylił: ' + examples.map(e => '"' + e + '"').join('; ') : '') +
      '\n\n1) rule: JEDNO krótkie zdanie po polsku — zasada, kiedy mówi się "' + right + '" (np. „w szkole” jako na lekcjach = at school, jak at work, at home). Jeśli to tylko literówka — podaj, jak zapamiętać pisownię.' +
      '\n2) items: 6 krótkich, codziennych zdań (5–9 słów), każde z innym kontekstem, w których poprawna wersja zawiera "' + right + '". Pole pl — naturalne, poprawne polskie zdanie; pole en — poprawne angielskie tłumaczenie. Nie używaj przykładów Artura dosłownie.';
    const j = await callJSON(system, user, 900, 30000, { type: 'object', required: ['rule', 'items'], properties: { rule: STR, items: { type: 'array', items: { type: 'object', required: ['pl', 'en'], properties: { pl: STR, en: STR } } } } });
    return { rule: String(j.rule || '').trim(), items: (j.items || []).filter(x => x && x.pl && x.en).slice(0, 6).map(x => ({ pl: String(x.pl).trim(), en: String(x.en).trim() })) };
  }
  /* nowe zdania do tłumaczenia z danym słowem — żeby nie uczyć się jednego zdania na pamięć (upd259) */
  async function trVariants(word, pl, levelName, avoid) {
    const system = 'Jesteś nauczycielem angielskiego dla dorosłego Polaka. Odpowiadasz wyłącznie przez narzędzie.';
    const user = 'Słowo/zwrot: "' + word + '"' + (pl ? ' (znaczenie: ' + pl + ')' : '') + '. Poziom: ' + levelName + '.\n' +
      'Ułóż 4 krótkie, naturalne, codzienne zdania (6–12 słów), każde w innej sytuacji (dom, praca, podróż, technika, zdrowie…), w różnych czasach i formach (twierdzenie, pytanie, przeczenie), ZAWSZE z tym słowem w tym samym znaczeniu. ' +
      'pl — naturalne polskie zdanie (tak, jak mówi Polak, nie kalka), en — poprawne, naturalne tłumaczenie z "' + word + '" (dopuszczalna odmiana: czas, liczba mnoga).' +
      (avoid && avoid.length ? '\nNie powtarzaj tych zdań: ' + avoid.map(x => '"' + x + '"').join('; ') : '');
    const j = await callJSON(system, user, 900, 30000, { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object', required: ['pl', 'en'], properties: { pl: STR, en: STR } } } } });
    return (j.items || []).filter(x => x && x.pl && x.en).slice(0, 4).map(x => ({ pl: String(x.pl).trim(), en: String(x.en).trim() }));
  }
  /* „Trudne” z opisem: Artur mówi, co dokładnie sprawia kłopot → zasada + 5 zdań PL→EN pod ten problem (upd256) */
  async function hardDrill(c) {
    const system = 'Jesteś cierpliwym, konkretnym nauczycielem angielskiego dla dorosłego Polaka (poziom ' + c.level + '). Mówisz do Artura w 2. osobie, rodzaj męski. Odpowiadasz wyłącznie przez narzędzie.';
    const user = 'Ćwiczenie (' + c.task + '). Zdanie: "' + c.sentence + '"' + (c.pl ? '\nZnaczenie po polsku: ' + c.pl : '') + (c.word ? '\nSłowo z lekcji: ' + c.word : '') +
      '\nArtur oznaczył to jako trudne. Co sprawia kłopot: ' + (c.cats.length ? c.cats.join(', ') : '(nie wybrał)') + '.' + (c.note ? '\nJego słowami: "' + c.note + '"' : '') +
      '\n\nNajpierw ustal JEDEN konkretny problem (np. „come to” — przyimek po come przy celu; szyk pytania z can; słowo, którego nie pamięta).' +
      '\ntitle — krótka nazwa problemu, 1–4 słowa (najlepiej sam angielski zwrot, np. "come to").' +
      '\nwhy — 2–4 krótkie zdania po polsku: dlaczego tak jest, porównanie z polskim (czym różni się od tego, jak mówimy po polsku), najważniejszy wyjątek, jeśli jest. Przy „nie pamiętam słowa” zamiast reguły daj obrazowe skojarzenie po polsku pomagające zapamiętać słowo.' +
      '\nitems — 5 krótkich, codziennych zdań (5–10 słów), każde w innym kontekście, ćwiczących DOKŁADNIE ten problem; pl — naturalne polskie zdanie, en — poprawne angielskie tłumaczenie. Jedno zdanie (ostatnie) może być pułapką: podobne, ale gdzie reguła nie działa (np. come home bez to) — wtedy w why wspomnij ten wyjątek. Nie powtarzaj zdania z ćwiczenia.';
    const j = await callJSON(system, user + fmtJ('why'), 1000, 30000, { type: 'object', required: ['title', 'why', 'items'], properties: { title: STR, why: STR, items: { type: 'array', items: { type: 'object', required: ['pl', 'en'], properties: { pl: STR, en: STR } } } } });
    return { title: String(j.title || '').trim(), why: String(j.why || '').trim(), items: (j.items || []).filter(x => x && x.pl && x.en).slice(0, 5).map(x => ({ pl: String(x.pl).trim(), en: String(x.en).trim() })) };
  }
  /* Audycja: krótki tekst do słuchania + 4 pytania */
  /* Szczegółowe wyjaśnienie błędu + krótka dyskusja */
  function mistakeContextPub(c) { return mistakeContext(c); }
  function mistakeContext(c) {
    if (c.free) return 'Artur rozmawiał z AI o angielskim (nie było ćwiczenia). Zapis rozmowy:\n' + c.free + '\n';
    return 'Ćwiczenie: ' + c.task + '\n' + (c.pl ? 'Podpowiedź / znaczenie po polsku: ' + c.pl + '\n' : '') +
      (c.sentence ? 'Poprawne zdanie: "' + c.sentence + '"\n' : '') + 'Oczekiwana odpowiedź: "' + c.correct + '"\n' +
      (c.options && c.options.length ? 'Opcje do wyboru: ' + c.options.map(o => '"' + o + '"').join(', ') + '\n' : '') +
      'Odpowiedź Artura: ' + (c.answer ? '"' + c.answer + '"' : c.ok ? '(poprawna)' : '(nie wiedział)') + '\n' +
      (c.ok ? 'Artur odpowiedział DOBRZE, ale chce lepiej zrozumieć (np. wahał się między opcjami). Nie traktuj tego jak błędu.\n' : '') +
      (c.note ? 'Krótki komentarz, który już dostał: ' + c.note + '\n' : '');
  }
  async function explainMistake(c, levelName) {
    const system = 'Jesteś cierpliwym, konkretnym nauczycielem angielskiego dla dorosłego Polaka (poziom ' + levelName + '). Tłumaczysz jasno, po polsku, bez lania wody. Artur lubi technikę i naukę.';
    const user = mistakeContext(c) + '\nWyjaśnij Arturowi dokładniej. Pola:\n' +
      'why — 2–4 zdania po polsku: dlaczego poprawna odpowiedź jest taka, jaka zasada albo znaczenie za tym stoi, i czym różni się wersja Artura (jeśli też jest poprawna lub prawie — powiedz to wprost). Jeśli Artur odpowiedział dobrze, a były opcje do wyboru — wyjaśnij krótko, dlaczego każda z pozostałych opcji tu nie pasuje (zwłaszcza ta najbardziej podobna);\n' +
      'examples — 2 inne naturalne zdania po angielsku z tym samym słowem lub konstrukcją, w innym kontekście (np. technika, praca, codzienność), z tłumaczeniem: {en, pl};\n' +
      'simpler — 1–2 prostsze albo alternatywne sposoby powiedzenia tego samego sensu, przydatne w rozmowie, gdy zapomni się trudniejszej formy: {en, pl};\n' +
      'watch — jedno zdanie po polsku: typowa pułapka Polaków przy tym błędzie (pusty tekst, jeśli nie ma);\n' +
      'key_ok — najpierw sprawdź samo ćwiczenie: true, jeśli zdanie z klucza jest poprawne, naturalne i ma sens; false tylko wtedy, gdy jest błędne, nienaturalne albo bez sensu (np. sprzeczne określenia czasu);\n' +
      'key_problem — tylko gdy key_ok = false: po polsku w 1 zdaniu, co jest źle w ćwiczeniu, i poprawna wersja; gdy key_ok = true — pusty tekst. Gdy key_ok = false, w why nie broń błędnego klucza. ' +
      'Jeśli odpowiedź Artura też jest poprawna i naturalna w tym zdaniu, powiedz to wprost w why.';
    const j = await callJSON(system, user + fmtJ('why, watch'), 1200, 30000, { type: 'object', required: ['why', 'examples', 'simpler', 'watch', 'key_ok', 'key_problem'], properties: {
      why: STR, watch: STR, key_ok: { type: 'boolean' }, key_problem: STR,
      examples: { type: 'array', items: { type: 'object', required: ['en', 'pl'], properties: { en: STR, pl: STR } } },
      simpler: { type: 'array', items: { type: 'object', required: ['en', 'pl'], properties: { en: STR, pl: STR } } } } });
    return { why: String(j.why || ''), examples: (j.examples || []).slice(0, 3), simpler: (j.simpler || []).slice(0, 2), watch: String(j.watch || ''), keyProblem: j.key_ok === false ? String(j.key_problem || '').trim() : '' };
  }
  /* „Zapytaj AI” — swobodne pytania o angielski, w dowolnym momencie */
  async function askFree(history, question, ctxSentence, levelName) {
    const s = Store.data.settings;
    const system = 'Jesteś cierpliwym, konkretnym nauczycielem angielskiego dla Artura — dorosłego Polaka (poziom ok. ' + levelName + '). Odpowiadasz po polsku, krótko (zwykle 2–6 zdań), z krótkimi przykładami po angielsku i ich tłumaczeniem, gdy pomagają. ' +
      'Bez nagłówków i list numerowanych; pogrubiaj **tak** tylko najważniejsze angielskie słowa, przykłady po angielsku pisz *kursywą*. Jeśli pytanie nie dotyczy angielskiego, odpowiedz krótko i wróć do nauki.';
    const msgs = [];
    (history || []).slice(-10).forEach(m => { msgs.push({ role: 'user', content: m.q }); msgs.push({ role: 'assistant', content: m.a }); });
    msgs.push({ role: 'user', content: (ctxSentence ? 'Dotyczy zdania z ćwiczenia: "' + ctxSentence + '"\n\n' : '') + question });
    const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 40000);
    try {
      const res = await aiFetch(URL, {
        method: 'POST', signal: ctrl.signal,
        headers: { 'content-type': 'application/json', 'x-api-key': s.apiKey.trim(), 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: pickModel(), max_tokens: 900, system: sys(system), messages: msgs })
      });
      if (!res.ok) { let msg = ''; try { const j = await res.json(); msg = (j.error && j.error.message) || ''; } catch (e) { } throw new AIError(res.status, msg); }
      const j = await res.json();
      return (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
    } finally { clearTimeout(timer); }
  }
  /* haczyk pamięciowy dla Polaka; ok=false, gdy nie ma naprawdę dobrego pomysłu */
  async function memHook(word, pl, sentence, levelName, avoid) {
    const system = 'Jesteś pomysłowym nauczycielem angielskiego dla dorosłego Polaka (poziom ' + levelName + '). Wymyślasz haczyki pamięciowe (mnemotechniki). Odpowiadasz wyłącznie przez narzędzie.';
    const user = 'Słowo/zwrot: "' + word + '" — znaczenie: ' + pl + '\nZdanie: "' + sentence + '"\n\n' +
      'Wymyśl JEDEN krótki haczyk (1–3 zdania po polsku), który pomoże Polakowi zapamiętać znaczenie. Wybierz najlepszą technikę:\n' +
      '- phrasal verbs: logika partykuły (np. off = z/od, up = do końca/w górę) + obraz sytuacji; dodaj, w jakich innych zwrotach działa ta sama partykuła;\n' +
      '- podobne polskie brzmienie lub skojarzenie (tylko jeśli naturalne, nie na siłę);\n' +
      '- obraz / mini-scenka;\n' +
      '- ostrzeżenie przed „fałszywym przyjacielem” (np. eventually ≠ ewentualnie).\n' +
      (avoid && avoid.length ? 'NIE powtarzaj tych pomysłów: ' + avoid.map(x => '„' + x + '”').join('; ') + '. Daj inny.\n' : '') +
      'Jeśli nie masz naprawdę dobrego, trafnego haczyka — ok=false i pusty hook. Słaby haczyk jest gorszy niż żaden.';
    const j = await callJSON(system, user + fmtJ('hook'), 500, 30000, { type: 'object', required: ['ok', 'hook'], properties: { ok: { type: 'boolean' }, hook: STR } });
    return { ok: !!j.ok && !!String(j.hook || '').trim(), hook: String(j.hook || '').trim() };
  }
  /* słowa i zwroty z rozmowy → propozycje do Moich słówek */
  async function chatWords(transcript, levelName) {
    const system = 'Jesteś nauczycielem angielskiego. Odpowiadasz wyłącznie przez narzędzie.';
    const user = 'Oto rozmowa Artura (poziom ' + levelName + ') z nauczycielem:\n' + transcript + '\n\nWybierz do 8 angielskich słów lub zwrotów z tej rozmowy, których warto się nauczyć (to, o co pytał, i najważniejsze nowe słowa z odpowiedzi). ' +
      'Dla każdego: word — słowo/zwrot w podstawowej formie, pl — krótkie polskie znaczenie, sentence — naturalne zdanie po angielsku (6–12 słów), w którym word występuje DOKŁADNIE w tej formie.';
    const j = await callJSON(system, user, 1200, 40000, { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object', required: ['word', 'pl', 'sentence'], properties: { word: STR, pl: STR, sentence: STR } } } } });
    return (j.items || []).filter(x => x && x.word && x.sentence);
  }
  async function discussMistake(c, levelName, data, chat, question) {
    const s = Store.data.settings;
    const system = 'Jesteś cierpliwym nauczycielem angielskiego dla dorosłego Polaka (poziom ' + levelName + '). Rozmawiacie krótko o jego błędzie z ćwiczenia. ' +
      'Odpowiadaj po polsku, konkretnie (zwykle 2–5 zdań), z krótkimi przykładami po angielsku, gdy pomagają. Jeśli Artur proponuje własną wersję zdania — oceń ją uczciwie: czy jest poprawna, naturalna, w jakiej sytuacji pasuje. ' +
      'Jeśli Artur ma rację, przyznaj to. Pamiętaj, że samo ćwiczenie (zdanie albo klucz odpowiedzi) mogło zostać źle napisane — jeśli tak jest, powiedz to od razu wprost, podaj poprawną wersję i dodaj, że może je poprawić przyciskiem „Zdanie jest złe” (klawisz X).\n\nKontekst:\n' + mistakeContext(c) + (data && data.why ? 'Wyjaśnienie, które już dostał: ' + data.why + '\n' : '');
    const msgs = [];
    (chat || []).slice(-8).forEach(m => { msgs.push({ role: 'user', content: m.q }); msgs.push({ role: 'assistant', content: m.a }); });
    msgs.push({ role: 'user', content: question });
    const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 30000);
    try {
      const res = await aiFetch(URL, {
        method: 'POST', signal: ctrl.signal,
        headers: { 'content-type': 'application/json', 'x-api-key': s.apiKey.trim(), 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: pickModel(), max_tokens: 700, system: sys(system + FMT_TXT), messages: msgs })
      });
      if (!res.ok) { let msg = ''; try { const j = await res.json(); msg = (j.error && j.error.message) || ''; } catch (e) { } throw new AIError(res.status, msg); }
      const j = await res.json();
      return (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
    } finally { clearTimeout(timer); }
  }

  /* Uprość zdanie, które nie wychodzi */
  async function simplifySentence(sentence, keep, levelName, keepNote) {
    const system = 'Jesteś nauczycielem angielskiego dla dorosłego Polaka. Upraszczasz zdania tak, żeby Artur mógł przećwiczyć ten sam element w łatwiejszej wersji.';
    const user = 'Zdanie, które Arturowi (poziom ' + levelName + ') kilka razy nie wyszło: "' + sentence + '"\n' +
      (keep ? 'Koniecznie zachowaj: "' + keep + '"' + (keepNote ? ' (' + keepNote + ')' : '') + '.\n' : '') +
      'Napisz wyraźnie prostszą wersję: krótsza (najlepiej 5–9 słów), prostsze słowa, jedno zdanie bez zdań podrzędnych, ten sam sens lub podobna sytuacja. ' +
      'Pola: sentence — prostsze zdanie po angielsku; pl — jego tłumaczenie na polski; note — krótko po polsku, co uprościłeś.';
    const j = await callJSON(system, user, 400, 20000, { type: 'object', required: ['sentence', 'pl', 'note'], properties: { sentence: STR, pl: STR, note: STR } });
    return { sentence: String(j.sentence || '').trim(), pl: String(j.pl || '').trim(), note: String(j.note || '').trim() };
  }

  /* Rozmowa z AI */
  const TALK_LEVEL = {
    A1: 'Mów bardzo prosto: zdania 4–8 słów, tylko najczęstsze słowa, czas teraźniejszy, jedno pytanie naraz. Mów powoli i jasno.',
    A2: 'Mów prosto: krótkie zdania (do 12 słów), codzienne słowa, proste czasy przeszłe i przyszłe, bez idiomów.',
    B1: 'Mów naturalnie, ale przystępnie: zdania do ok. 15 słów, typowe zwroty, nieliczne phrasal verbs.',
    B2: 'Mów naturalnie jak native speaker w codziennej rozmowie: phrasal verbs, kolokacje, normalne tempo.',
    C1: 'Mów w pełni naturalnie: idiomy, niuanse, szybkie tempo, swobodny rejestr.'
  };
  function talkTranscript(history) { return history.map(m => (m.role === 'ai' ? 'TY (postać): ' : 'ARTUR: ') + m.text).join('\n'); }
  async function talkTurn(scene, levelName, history) {
    const system = 'Prowadzisz ćwiczenie rozmowy po angielsku z dorosłym Polakiem uczącym się języka. Grasz postać ze scenki i zawsze odpowiadasz po angielsku, w roli. ' +
      (TALK_LEVEL[levelName] || TALK_LEVEL.B1) + ' Odpowiadaj krótko: 1–3 zdania, zwykle kończ pytaniem albo czymś, na co Artur może odpowiedzieć. ' +
      'Nie poprawiaj błędów Artura i nie oceniaj go — reaguj jak prawdziwy rozmówca. Jeśli nie rozumiesz, o co chodzi, dopytaj naturalnie. ' +
      'Jeśli Artur wtrąci polskie słowo, podaj naturalnie angielski odpowiednik (np. „Oh, you mean a warranty?”) i rozmawiaj dalej.';
    const user = 'Scenka: ' + scene.role + '\nCel Artura w tej scence: ' + scene.goal + '\n\n' +
      (history.length ? 'Dotychczasowa rozmowa:\n' + talkTranscript(history) + '\n\nNapisz następną wypowiedź postaci.' : 'Rozpocznij rozmowę jako postać (pierwsza wypowiedź).') +
      '\nPola: reply — wypowiedź postaci po angielsku; understood — czy ostatnia wypowiedź Artura była zrozumiała (true, gdy Artur jeszcze nic nie powiedział); goal_done — czy Artur osiągnął już cel scenki.';
    const j = await callJSON(system, user, 400, 25000, { type: 'object', required: ['reply', 'understood', 'goal_done'], properties: { reply: STR, understood: { type: 'boolean' }, goal_done: { type: 'boolean' } } });
    return { reply: String(j.reply || '').trim(), understood: j.understood !== false, goalDone: !!j.goal_done };
  }
  async function talkHint(scene, levelName, history) {
    const system = 'Pomagasz Polakowi w ćwiczeniu rozmowy po angielsku.';
    const user = 'Scenka: ' + scene.role + '\nCel Artura: ' + scene.goal + '\nPoziom Artura: ' + levelName + '\n\nRozmowa:\n' + talkTranscript(history) +
      '\n\nZaproponuj 3 krótkie, różne odpowiedzi, które Artur może teraz powiedzieć (na jego poziomie, naturalne, przybliżające do celu). Pola: suggestions — lista {en: zdanie po angielsku, pl: tłumaczenie}.';
    const j = await callJSON(system, user, 500, 25000, { type: 'object', required: ['suggestions'], properties: { suggestions: { type: 'array', items: { type: 'object', required: ['en', 'pl'], properties: { en: STR, pl: STR } } } } });
    return (j.suggestions || []).slice(0, 3).map(x => ({ en: String(x.en || ''), pl: String(x.pl || '') })).filter(x => x.en);
  }
  async function talkSummary(scene, levelName, history) {
    const system = 'Jesteś życzliwym, konkretnym nauczycielem angielskiego dla dorosłego Polaka. Oceniasz przede wszystkim, czy Artur dał się zrozumieć i osiągnął cel, a nie perfekcję.';
    const user = 'Scenka: ' + scene.role + '\nCel Artura: ' + scene.goal + '\nPoziom Artura: ' + levelName + '\n\nRozmowa:\n' + talkTranscript(history) + '\n\n' +
      'Przygotuj podsumowanie po polsku. Pola: score — zrozumiałość Artura 0–100; goal_done — czy osiągnął cel; summary — 2–3 zdania po polsku: co poszło dobrze, nad czym pracować; ' +
      'corrections — 3–5 najważniejszych poprawek: {you: dokładnie to, co Artur powiedział, better: naturalna poprawna wersja, why: krótko po polsku}; pomiń drobiazgi, jeśli nie ma błędów — pusta lista; ' +
      'phrases — 3–6 przydatnych zwrotów z tej rozmowy albo do takiej sytuacji, warte nauki: {phrase: zwrot po angielsku, pl: znaczenie, sentence: krótkie zdanie po angielsku zawierające DOKŁADNIE ten zwrot}.';
    const j = await callJSON(system, user + fmtJ('summary'), 1500, 45000, { type: 'object', required: ['score', 'goal_done', 'summary', 'corrections', 'phrases'], properties: {
      score: { type: 'integer' }, goal_done: { type: 'boolean' }, summary: STR,
      corrections: { type: 'array', items: { type: 'object', required: ['you', 'better', 'why'], properties: { you: STR, better: STR, why: STR } } },
      phrases: { type: 'array', items: { type: 'object', required: ['phrase', 'pl', 'sentence'], properties: { phrase: STR, pl: STR, sentence: STR } } } } });
    return { score: Math.max(0, Math.min(100, parseInt(j.score, 10) || 0)), goalDone: !!j.goal_done, summary: String(j.summary || ''), corrections: (j.corrections || []).slice(0, 5), phrases: (j.phrases || []).slice(0, 6) };
  }

  /* Czasy: nowe zdania do ćwiczeń danego czasu */
  async function makeTenseItems(tenseName, levelName, n, avoid) {
    const system = 'Jesteś nauczycielem angielskiego dla dorosłego Polaka. Tworzysz ćwiczenia na czasy gramatyczne.';
    const user = 'Napisz ' + n + ' nowych, naturalnych zdań po angielsku (6–14 słów) ćwiczących czas ' + tenseName + ', słownictwo na poziomie ' + levelName + '. ' +
      'Mniej więcej jedna trzecia zdań o technice lub nauce, reszta z życia codziennego i pracy. Każde zdanie ma jednoznacznie wymagać tego czasu — dodaj słowo-sygnał albo kontekst. Zdanie musi mieć sens logiczny (bez sprzeczności, określenia czasu zgodne z czasem gramatycznym, wiarygodna sytuacja). Błędne formy (wrong) nie mogą być w tym zdaniu również poprawne.\n' +
      'W każdym zdaniu jedna luka na formę czasownika. Podaj: before (tekst przed luką), after (tekst po luce), base (czasownik w formie podstawowej, z podmiotem gdy luka obejmuje pytanie, np. "you / go"), ' +
      'answer (poprawna forma w luce), wrong (3 błędne formy tego samego czasownika w innych czasach, każda inna), pl (polskie tłumaczenie całego zdania), signal (słowo-sygnał z zdania albo pusty tekst), why (krótko po polsku: dlaczego ten czas).' +
      (avoid && avoid.length ? '\nNie powtarzaj zdań: ' + avoid.slice(0, 40).join(' | ') : '');
    const j = await callJSON(system, user, 3500, 90000, { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object', required: ['before', 'after', 'base', 'answer', 'wrong', 'pl', 'why'], properties: { before: STR, after: STR, base: STR, answer: STR, wrong: { type: 'array', items: STR }, pl: STR, signal: STR, why: STR } } } } });
    return (Array.isArray(j.items) ? j.items : []).filter(x => x && x.answer && Array.isArray(x.wrong) && x.wrong.length >= 3 && x.base && x.pl && new Set([x.answer].concat(x.wrong.slice(0, 3))).size === 4);
  }

  /* Zmyłki do „wybierz z 4”: formy tego samego słowa + słowa o podobnym znaczeniu, ale tylko jedno pasuje */
  async function makeDistractors(items) {
    const system = 'Jesteś autorem testów z angielskiego dla dorosłego Polaka. Tworzysz trudne, ale uczciwe zmyłki do zadań wielokrotnego wyboru. Odpowiadasz wyłącznie przez narzędzie.';
    const user = 'Dla każdego zadania podaj dokładnie 3 błędne opcje do zdania z luką. Poprawna odpowiedź jest podana razem z polskim znaczeniem.\n' +
      'Zasady: 1–2 opcje to inne formy tego samego słowa (np. worried → worry, worrying, worries), które w tym zdaniu są gramatycznie złe; ' +
      '1–2 opcje to słowa o podobnym znaczeniu, łatwe do pomylenia albo podobnie wyglądające (np. nervous, upset), które gramatycznie pasują, ale NIE znaczą tego, co polskie znaczenie. ' +
      'Żadna zmyłka nie może być poprawną odpowiedzią w tym zdaniu przy tym polskim znaczeniu. Zmyłki mają mieć podobną długość (dla wyrażeń — tyle samo słów). Bez powtórzeń i bez poprawnej odpowiedzi.\n\n' +
      items.map((x, i) => (i + 1) + '. Zdanie: "' + x.sentence + '" · poprawna: "' + x.word + '" · znaczenie: ' + x.pl).join('\n') +
      '\n\nPola: items — lista w tej samej kolejności: {n: numer, wrong: [3 zmyłki]}.';
    const j = await callJSON(system, user, Math.min(3000, 200 + items.length * 90), 45000, { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object', required: ['n', 'wrong'], properties: { n: { type: 'integer' }, wrong: { type: 'array', items: STR } } } } } });
    const out = items.map(() => null);
    (j.items || []).forEach((r, k) => { const i = r.n >= 1 && r.n <= items.length ? r.n - 1 : k; if (i < items.length && !out[i] && Array.isArray(r.wrong)) out[i] = r.wrong.map(x => String(x || '').trim()).filter(Boolean); });
    return out;
  }

  /* Kontrola jakości: drugie, niezależne sprawdzenie zdań wygenerowanych przez AI, zanim trafią do nauki */
  const QC_RULES = 'Sprawdź każde zdanie jak bardzo dokładny native speaker i korektor. Zdanie jest OK tylko, gdy jednocześnie:\n' +
    '1) jest w 100% poprawne gramatycznie;\n2) brzmi naturalnie — tak powiedziałby native speaker;\n' +
    '3) ma sens logiczny: brak sprzeczności, określenia czasu pasują do czasu gramatycznego (np. „is valid until yesterday” — źle), fakty i sytuacja są wiarygodne;\n' +
    '4) wymagane słowo/wyrażenie jest użyte w podanym znaczeniu.\nBądź surowy — w razie wątpliwości oznacz jako błędne.';
  async function checkSentences(list) {
    const system = 'Jesteś surowym korektorem angielskich zdań do ćwiczeń dla uczących się. Odpowiadasz wyłącznie przez narzędzie.';
    const user = QC_RULES + '\n\nZdania:\n' + list.map((x, i) => (i + 1) + '. "' + x.s + '"' + (x.word ? ' — wymagane: "' + x.word + '"' : '') + (x.pl ? ' (znaczenie: ' + x.pl + ')' : '') + (x.note ? ' — ' + x.note : '')).join('\n') +
      '\n\nDla każdego zdania (w tej samej kolejności): n — numer; ok — true/false; problem — gdy błędne, krótko po polsku, co jest źle; fixed — gdy błędne: poprawiona, naturalna wersja, która zawiera wymagane słowo DOKŁADNIE w tej formie (pusty tekst, gdy ok).';
    const j = await callJSON(system, user, Math.min(6000, 300 + list.length * 110), 90000, { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object', required: ['n', 'ok', 'problem', 'fixed'], properties: { n: { type: 'integer' }, ok: { type: 'boolean' }, problem: STR, fixed: STR } } } } });
    const out = list.map(() => null);
    (j.items || []).forEach((r, k) => { const i = (r.n >= 1 && r.n <= list.length) ? r.n - 1 : k; if (i < list.length && !out[i]) out[i] = { ok: r.ok === true, problem: String(r.problem || ''), fixed: String(r.fixed || '').trim() }; });
    return out;
  }
  /* upd356: weryfikacja słów zaznaczonych w tekstach — czy to sensowna jednostka do nauki, pełna fraza, dobre znaczenie */
  async function vetWords(list) {
    const system = 'Jesteś surowym, doświadczonym nauczycielem angielskiego i leksykografem. Sprawdzasz słowa, które dorosły Polak zaznaczył w angielskim tekście (często transkrypcji z błędami), zanim trafią do nauki. Odpowiadasz wyłącznie przez narzędzie.';
    const user = 'Dla każdej pozycji: zaznaczenie Artura, zdanie źródłowe, polskie znaczenie zapisane przy nim.\n' +
      list.map((x, i) => (i + 1) + '. zaznaczenie: "' + x.sel + '" | zdanie: "' + x.src + '" | znaczenie: "' + x.pl + '"').join('\n') +
      '\n\nZasady:\n- unit — jednostka, której warto się uczyć, w formie słownikowej (np. zaznaczone "off" w "he freeloaded off his parents" → "freeload off"; "lived off" → "live off"; "make" w "make up your mind" → "make up your mind"). Jeśli zaznaczenie jest częścią phrasal verba, kolokacji albo idiomu — rozszerz do całości. Pojedyncze słowo samo w sobie sensowne — zostaw.' +
      '\n- form — DOKŁADNY fragment zdania źródłowego (te same litery i forma, kolejne słowa), który odpowiada unit i zawiera zaznaczenie; jeśli zdanie jest zepsute i nie da się — pusty tekst.' +
      '\n- pl — krótkie, poprawne polskie znaczenie unit w tym kontekście (1–4 słowa, np. "żyć na czyimś koszcie"), bez nawiasów i bez angielskich słów.' +
      '\n- ok — false, gdy nie warto się tego uczyć: imię/nazwa własna, wtrącenie (um, you know), błąd transkrypcji, ucięty fragment, słowo bez sensu w tym zdaniu, zdanie źródłowe tak zepsute, że nie da się z niego zrobić ćwiczenia. Inaczej true.' +
      '\n- problem — gdy ok=false albo gdy coś zmieniłeś: krótko po polsku, co było nie tak (np. „zaznaczone samo off — to część freeload off”).';
    const j = await callJSON(system, user, Math.min(6000, 300 + list.length * 120), 90000, { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object', required: ['n', 'ok', 'unit', 'form', 'pl', 'problem'], properties: { n: { type: 'integer' }, ok: { type: 'boolean' }, unit: STR, form: STR, pl: STR, problem: STR } } } } });
    const out = list.map(() => null);
    (j.items || []).forEach((r, k) => { const i = (r.n >= 1 && r.n <= list.length) ? r.n - 1 : k; if (i < list.length && !out[i]) out[i] = { ok: r.ok !== false, unit: String(r.unit || '').trim(), form: String(r.form || '').trim(), pl: String(r.pl || '').trim(), problem: String(r.problem || '').trim() }; });
    return out;
  }
  /* Zgłoszenie „Zdanie jest złe”: AI sprawdza jedno ćwiczenie i proponuje poprawkę */
  async function reviewSentence(c, why) {
    const system = 'Jesteś surowym, uczciwym korektorem angielskich ćwiczeń dla dorosłego Polaka. Sprawdzasz samo ćwiczenie (zdanie i klucz odpowiedzi), a nie odpowiedź Artura.';
    const user = QC_RULES + '\n\nĆwiczenie: ' + c.task + '\nZdanie w ćwiczeniu (z poprawną odpowiedzią wg klucza): "' + c.sentence + '"\n' +
      (c.word ? 'Ćwiczony element (musi zostać, dokładnie w tej formie): "' + c.word + '"\n' : '') + (c.pl ? 'Polskie znaczenie / tłumaczenie: ' + c.pl + '\n' : '') + (c.extra ? c.extra + '\n' : '') +
      (why ? 'Artur zgłasza: „' + why + '”\n' : 'Artur zgłasza, że zdanie wydaje mu się złe.\n') +
      '\nPola: ok — true, jeśli ćwiczenie jest w pełni poprawne i sensowne; problem — po polsku, 1–3 zdania: co jest źle albo dlaczego jest dobrze; ' +
      'fixed — gdy złe: poprawione, naturalne zdanie po angielsku, które zawiera ćwiczony element dokładnie w tej formie (pusty tekst, gdy ok); fixed_pl — polskie tłumaczenie poprawionego zdania (pusty, gdy ok).';
    const j = await callJSON(system, user, 700, 30000, { type: 'object', required: ['ok', 'problem', 'fixed', 'fixed_pl'], properties: { ok: { type: 'boolean' }, problem: STR, fixed: STR, fixed_pl: STR } });
    return { ok: j.ok === true, problem: String(j.problem || ''), fixed: String(j.fixed || '').trim(), pl: String(j.fixed_pl || '').trim() };
  }

  /* Audycja: krótki tekst do słuchania + 4 pytania — twarde zasady dla każdego poziomu */
  const LISTEN_SPEC = {
    A1: { words: '70–90', maxAvg: 9, text: 'Bardzo krótkie zdania (5–8 słów), jedna myśl w zdaniu. Tylko ok. 500 najczęstszych słów angielskich (I, you, have, like, go, big, small, day…). Tylko czas Present Simple (ewentualnie "there is/are", "can"). Żadnych idiomów, phrasal verbs ani słów fachowych — trudne pojęcie zastąp prostym opisem. Powtarzaj ważne słowa.',
      q: 'Pytania o proste fakty powiedziane wprost w tekście (kto, co, gdzie, ile). Błędne odpowiedzi wyraźnie różne od poprawnej.' },
    A2: { words: '100–120', maxAvg: 13, text: 'Krótkie zdania (8–12 słów). Codzienne słownictwo (ok. 1500 najczęstszych słów). Czasy: Present Simple, Past Simple, "going to"/"will". Proste spójniki: and, but, because, so, then. Bez idiomów; słowa fachowe tylko z prostym wyjaśnieniem.',
      q: 'Pytania o fakty powiedziane wprost w tekście. Błędne odpowiedzi pojawiają się w temacie, ale łatwo je odrzucić.' },
    B1: { words: '140–160', maxAvg: 17, text: 'Zdania średniej długości (do ok. 15 słów), czasem złożone. Szersze słownictwo codzienne i trochę tematycznego. Present Perfect, Past Continuous, pierwszy okres warunkowy, proste zdania względne (which, who). Kilka częstych phrasal verbs.',
      q: 'Pytania o szczegóły i główną myśl; jedno pytanie wymaga połączenia dwóch informacji. Błędne odpowiedzi wiarygodne.' },
    B2: { words: '170–190', maxAvg: 22, text: 'Zdania złożone, różnorodne. Słownictwo tematyczne i fachowe, kolokacje, phrasal verbs. Strona bierna, drugi i trzeci okres warunkowy, mowa zależna, konstrukcje typu "not only… but also". Naturalny styl dobrego podcastu popularnonaukowego.',
      q: 'Pytania o szczegóły, przyczyny i skutki oraz jedno o wniosek (czego można się domyślić). Błędne odpowiedzi bardzo wiarygodne, używają słów z tekstu.' },
    C1: { words: '190–220', maxAvg: 30, text: 'Długie, wielokrotnie złożone zdania, bogate i precyzyjne słownictwo, idiomy i wyrażenia potoczne, niuanse, ironia lub dystans autora, inwersja, konstrukcje imiesłowowe. Tempo i rejestr jak w prawdziwym podcaście dla native speakerów.',
      q: 'Pytania o wnioskowanie, intencję i postawę autora, znaczenie wyrażenia w kontekście. Błędne odpowiedzi subtelnie różne od poprawnej, parafrazowane.' }
  };
  function avgSentenceWords(text) {
    const ss = String(text).split(/(?<=[.!?…])\s+/).map(x => x.trim()).filter(x => x.split(/\s+/).length >= 2);
    if (!ss.length) return 0;
    return ss.reduce((a, x) => a + x.split(/\s+/).length, 0) / ss.length;
  }
  async function makeListening(levelName, topic, avoid, polishQuestions) {
    const sp = LISTEN_SPEC[levelName] || LISTEN_SPEC.B1;
    const system = 'Jesteś autorem materiałów do nauki angielskiego dla dorosłego Polaka. Ściśle trzymasz się poziomu CEFR — tekst na A1 ma być naprawdę prosty, a na C1 naprawdę trudny.';
    const prompt = extra =>
      'Napisz krótką audycję do słuchania (jak fragment podcastu albo radia) na poziomie ' + levelName + ' (CEFR), temat: ' + topic + '.\n' +
      'Długość: ' + sp.words + ' słów. Zasady językowe dla ' + levelName + ': ' + sp.text + '\n' +
      'Treść: ciekawe, konkretne fakty, naturalny język mówiony.' + (avoid && avoid.length ? ' Nie powtarzaj tematów: ' + avoid.join('; ') + '.' : '') + '\n' +
      'Pytania: 4 pytania sprawdzające rozumienie ze słuchu, każde z 4 odpowiedziami, dokładnie jedna poprawna. ' + sp.q + ' ' +
      'Pytania i odpowiedzi ' + (polishQuestions ? 'po polsku' : 'po angielsku') + '. ' +
      'Dla każdego pytania podaj "quote" — dokładny, dosłowny fragment tekstu (3–12 słów), w którym jest odpowiedź.\n' +
      'Pola: title — krótki tytuł po angielsku, title_pl — tytuł po polsku, text — tekst audycji, questions — 4 pytania (q, options: 4 odpowiedzi, answer: indeks poprawnej 0–3, quote).' + (extra || '');
    const schema = {
      type: 'object', required: ['title', 'text', 'questions'],
      properties: {
        title: STR, title_pl: STR, text: STR,
        questions: { type: 'array', items: { type: 'object', required: ['q', 'options', 'answer', 'quote'], properties: { q: STR, options: { type: 'array', items: STR }, answer: { type: 'integer', description: 'indeks poprawnej odpowiedzi 0–3' }, quote: STR } } }
      }
    };
    let j = await callJSON(system, prompt(), 2500, 60000, schema);
    const avg = avgSentenceWords(j.text || '');
    if (j.text && avg > sp.maxAvg) {
      // za trudne jak na poziom — jedna poprawka
      try {
        const j2 = await callJSON(system, prompt('\n\nUWAGA: poprzednia wersja była za trudna — średnio ' + Math.round(avg) + ' słów w zdaniu, a dla ' + levelName + ' ma być najwyżej ' + sp.maxAvg + '. Napisz nową, wyraźnie prostszą wersję: krótsze zdania, prostsze słowa.'), 2500, 60000, schema);
        if (j2.text && avgSentenceWords(j2.text) < avg) j = j2;
      } catch (e) { /* zostaje pierwsza wersja */ }
    }
    const qs = (Array.isArray(j.questions) ? j.questions : []).map(q => Object.assign({}, q, { answer: parseInt(q && q.answer, 10) })).filter(q => q && q.q && Array.isArray(q.options) && q.options.length === 4 && q.answer >= 0 && q.answer <= 3);
    if (!j.text || qs.length < 3) throw new Error('AI przygotowało niepełną audycję — spróbuj jeszcze raz.');
    return { title: String(j.title || topic), titlePl: String(j.title_pl || ''), text: String(j.text).trim(), avgWords: Math.round(avgSentenceWords(j.text) * 10) / 10, questions: qs.slice(0, 4).map(q => ({ q: String(q.q), options: q.options.map(String), answer: +q.answer, quote: String(q.quote || '') })) };
  }

  async function test() { await call('Odpowiadasz jednym słowem.', 'Napisz: OK', 10); return true; }

  /* upd494: Ścieżka zdań — ocena tłumaczenia PL→EN w 3 częściach (sens 0–40, konstrukcja etapu 0–40, reszta 0–20); zawsze mocniejszy model */
  async function pathGrade(o) {
    const sys = 'Jesteś egzaminatorem angielskiego dla dorosłego Polaka (poziom ' + o.lv + '). Oceniasz tłumaczenie zdania z polskiego na angielski w ćwiczeniu gramatycznym. Etap ćwiczy konstrukcję: „' + o.stage + '” (' + (o.rule || '') + ').\n' +
      'Przyznaj punkty:\n- sens (0–40): czy Anglik zrozumie dokładnie to samo co w polskim zdaniu; inny dzień, liczba, osoba, czas, zaprzeczenie lub pytanie zamiast twierdzenia = duża strata.\n' +
      '- konstrukcja (0–40): czy poprawnie użyto konstrukcji etapu („' + o.stage + '”). Jeśli zdanie da się powiedzieć poprawnie inaczej i Artur tak zrobił — pełne punkty i napisz to w uwagach („też tak można”).\n' +
      '- reszta (0–20): słownictwo, odmiana, przedimki, szyk, przyimki. Wielkie litery i interpunkcja nie odejmują punktów.\n' +
      'Poprawne, naturalne zdanie (także inne niż wzór) = 100. Nie bądź pobłażliwy: błąd w konstrukcji etapu musi kosztować.\n' +
      'fix: najbliższa poprawna wersja zdania Artura (zmień tylko to, co konieczne). wrong/right: fragmenty błędne i poprawione (maks. 3). why: jedno zdanie po polsku o najważniejszym błędzie albo pochwała.';
    const user = 'Kontekst: ' + o.ctx + '\nZdanie po polsku: ' + o.pl + '\nWzór: ' + o.en + (o.alts && o.alts.length ? '\nInne poprawne: ' + o.alts.join(' | ') : '') + '\nOdpowiedź Artura: ' + o.ans;
    const schema = { type: 'object', properties: { sens: { type: 'integer' }, konstrukcja: { type: 'integer' }, reszta: { type: 'integer' }, fix: { type: 'string' }, why: { type: 'string' }, alt_ok: { type: 'boolean', description: 'poprawne, ale inaczej niż wzór' },
      errors: { type: 'array', items: { type: 'object', properties: { wrong: { type: 'string' }, right: { type: 'string' } }, required: ['wrong', 'right'] } } }, required: ['sens', 'konstrukcja', 'reszta', 'fix', 'why'] };
    const r = await callJSON(sys, user, 600, 25000, schema);
    const cl = (v, m) => Math.max(0, Math.min(m, Math.round(+v || 0)));
    return { sens: cl(r.sens, 40), kon: cl(r.konstrukcja, 40), rest: cl(r.reszta, 20), fix: r.fix || '', why: r.why || '', alt: !!r.alt_ok, errors: (r.errors || []).slice(0, 3) };
  }
  /* upd517: zdania z Twoich słów — konstrukcje etapu + słowa, których Artur się uczy */
  async function pathWords(o) {
    const sys = 'Układasz zdania do tłumaczenia z polskiego na angielski dla dorosłego Polaka (gramatyka poziom ' + o.lv + '). Ułóż ' + o.n + ' krótkie (5–10 słów), naturalne, codzienne zdania. ' +
      'Każde zdanie: konstrukcja jednego z podanych etapów (najczęściej bieżącego) i 1–2 słowa z listy słów w nauce, użyte w ich znaczeniu z listy. Użyj każdego słowa z listy najwyżej raz. Pozostałe słowa proste (A1–A2). ' +
      'Polskie zdanie ma brzmieć naturalnie i jednoznacznie prowadzić do tej konstrukcji i tych słów. ctx: krótki kontekst po polsku (jak „Mówisz o pracy:”). en: najbardziej naturalna wersja (brytyjska pisownia), alts: inne w pełni poprawne wersje (0–3). ' +
      'words: id słów z listy użytych w zdaniu; pl: dokładny fragment polskiego zdania, który tłumaczy się na to słowo (do podkreślenia).';
    const user = 'Bieżący etap: ' + o.cur + '\nEtapy:\n' + o.stages.map(s => s.id + ' — ' + s.name + ' (' + (s.rule || '') + ')').join('\n') + '\nSłowa w nauce (id · angielski · polski):\n' + o.words.map(w => w.id + ' · ' + w.en + ' · ' + w.pl).join('\n');
    const schema = { type: 'object', properties: { items: { type: 'array', items: { type: 'object', properties: { stage: { type: 'string' }, ctx: { type: 'string' }, pl: { type: 'string' }, en: { type: 'string' }, alts: { type: 'array', items: { type: 'string' } }, words: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, pl: { type: 'string' } }, required: ['id'] } } }, required: ['stage', 'ctx', 'pl', 'en', 'words'] } } }, required: ['items'] };
    const r = await callJSON(sys, user, 1600, 40000, schema);
    return (r.items || []).filter(t => t && t.pl && t.en && t.words && t.words.length);
  }
  /* upd504: Egzamin poziomu — świeże zdania z całego poziomu, za każdym razem nowe */
  async function pathExam(o) {
    const sys = 'Układasz egzamin z tłumaczenia z polskiego na angielski dla dorosłego Polaka, poziom ' + o.lv + '. Ułóż dokładnie ' + o.n + ' NOWYCH zdań, które sprawdzają konstrukcje etapów podanych niżej — mniej więcej równo z każdego etapu, w losowej kolejności. ' +
      'Około ' + o.which + ' zdań ma być typu „który czas?”: polskie zdanie samo nie zdradza czasu, decyduje kontekst (np. „Pracuję w domu.” przy „Kolega dzwoni i pyta, gdzie jesteś” = Present Continuous). ' +
      'Zdania krótkie (4–10 słów), naturalne, codzienne, słownictwo z poziomu ' + o.lv + '; nie kopiuj przykładów. Polskie zdanie ma brzmieć naturalnie i jednoznacznie (z kontekstem) wymuszać jedną konstrukcję. ' +
      'stage: id etapu z listy. ctx: krótki kontekst po polsku (jak „Mówisz o pracy:”). en: najbardziej naturalna wersja (brytyjska pisownia), alts: inne w pełni poprawne wersje (0–3).';
    const user = 'Etapy:\n' + o.stages.map(s => s.id + ' — ' + s.name + ' (' + (s.rule || '') + ')').join('\n');
    const schema = { type: 'object', properties: { items: { type: 'array', items: { type: 'object', properties: { stage: { type: 'string' }, ctx: { type: 'string' }, pl: { type: 'string' }, en: { type: 'string' }, alts: { type: 'array', items: { type: 'string' } } }, required: ['stage', 'ctx', 'pl', 'en'] } } }, required: ['items'] };
    const r = await callJSON(sys, user, 3500, 60000, schema);
    return (r.items || []).filter(t => t && t.pl && t.en);
  }
  /* upd502: Ścieżka zdań — zdania-bliźniaki z błędu Artura (ta sama konstrukcja i pułapka, inne słowa) */
  async function pathTwins(o) {
    const sys = 'Układasz zdania do ćwiczenia tłumaczenia z polskiego na angielski dla dorosłego Polaka (poziom ' + o.lv + '). Etap ćwiczy: „' + o.stage + '” (' + (o.rule || '') + ').\n' +
      'Artur zrobił błąd. Ułóż ' + o.n + ' NOWE zdania-bliźniaki: ta sama konstrukcja etapu i ta sama pułapka, w której się pomylił, ale inne słowa, osoba i sytuacja (nie powtarzaj zdania wzoru). ' +
      'Krótkie (4–9 słów), naturalne, codzienne, słownictwo z poziomu ' + o.lv + '. Polskie zdanie ma brzmieć naturalnie po polsku i jednoznacznie wymuszać tę konstrukcję. ' +
      'en: jedna najbardziej naturalna wersja (brytyjska pisownia), alts: inne w pełni poprawne wersje (0–3, np. pełna forma, synonim), ctx: krótki kontekst po polsku (jak „Mówisz o pracy:”).';
    const user = 'Kontekst wzoru: ' + o.ctx + '\nPo polsku: ' + o.pl + '\nWzór: ' + o.en + '\nOdpowiedź Artura: ' + o.ans + '\nBłąd: ' + (o.why || '') + (o.errors && o.errors.length ? ' (' + o.errors.map(e => e.wrong + ' → ' + e.right).join('; ') + ')' : '');
    const schema = { type: 'object', properties: { twins: { type: 'array', items: { type: 'object', properties: { pl: { type: 'string' }, en: { type: 'string' }, alts: { type: 'array', items: { type: 'string' } } }, required: ['pl', 'en'] } } }, required: ['twins'] };
    const r = await callJSON(sys, user, 600, 25000, schema);
    return (r.twins || []).filter(t => t && t.pl && t.en).slice(0, o.n);
  }
  /* upd495: Ścieżka zdań — mini-lekcja na przykładzie odpowiedzi Artura */
  async function pathLesson(o) {
    const sys = 'Jesteś cierpliwym nauczycielem angielskiego dla dorosłego Polaka (poziom ' + o.lv + '). Piszesz po polsku, krótko i konkretnie, bez wstępów. Etap ćwiczy: „' + o.stage + '” (' + (o.rule || '') + '). ' +
      'Zrób mini-lekcję NA PRZYKŁADZIE odpowiedzi Artura: odnieś się do jego słów, nie ogólnikowo. Angielskie wstawki w cudzysłowach „…”.\n' +
      'twoja: 1–3 zdania — co w jego wersji działa, co nie i dlaczego; jeśli jest poprawna, ale inna niż wzór — czym się różni (ton, formalność, skrót vs pełna forma, co brzmi naturalniej).\n' +
      'regula: 1–3 zdania — reguła etapu pokazana na tym zdaniu.\npulapka: 1–2 zdania — typowy błąd Polaka przy tej konstrukcji (kalka z polskiego).\n' +
      'przyklady: 3 krótkie, nowe zdania z tą konstrukcją (pl, en), proste słowa z poziomu ' + o.lv + '.';
    const user = 'Kontekst: ' + o.ctx + '\nPo polsku: ' + o.pl + '\nWzór: ' + o.en + (o.alts && o.alts.length ? '\nInne poprawne: ' + o.alts.join(' | ') : '') + '\nOdpowiedź Artura: ' + (o.ans || '(nie wiedział)') + '\nWynik: ' + o.score + '%' + (o.why ? ' · uwaga egzaminatora: ' + o.why : '');
    const schema = { type: 'object', properties: { twoja: { type: 'string' }, regula: { type: 'string' }, pulapka: { type: 'string' }, przyklady: { type: 'array', items: { type: 'object', properties: { pl: { type: 'string' }, en: { type: 'string' } }, required: ['pl', 'en'] } } }, required: ['twoja', 'regula', 'pulapka', 'przyklady'] };
    return callJSON(sys, user, 900, 30000, schema);
  }
  return { enabled, punctLines, pathGrade: smart(pathGrade), pathLesson: smart(pathLesson), pathTwins: smart(pathTwins), pathExam: smart(pathExam), pathWords: smart(pathWords), guidePlan: smart(guidePlan), topicPack: smart(topicPack), askFree: smart(askFree), chatWords, memHook: smart(memHook), stubDrill: smart(stubDrill), hardDrill: smart(hardDrill), trVariants, checkAnswer: smart(checkAnswer), checkTypo: smart(checkTypo), checkSentence: smart(checkSentence), makeExamples, analyzeMistakes, explainPhrase: smart(explainPhrase), translateSentence, askAboutText: smart(askAboutText), trIntro: smart(trIntro), trJudge: smart(trJudge), trRetell: smart(trRetell), trBack, punctuate, newWords, translateBatch, judgeTranslation: smart(judgeTranslation), makeListening, makeTenseItems, makeDistractors, enDefs, simpleSentences, ygOptions: smart(ygOptions), checkSentences, vetWords: smart(vetWords), reviewSentence: smart(reviewSentence), talkTurn, talkHint, talkSummary: smart(talkSummary), explainMistake: smart(explainMistake), discussMistake: smart(discussMistake), simplifySentence, test, testSmart: async () => { smartErr = ''; await smart(test)(); if (smartErr) throw new AIError(400, smartErr); return true; }, smartErr: () => smartErr, bad: () => (Store.data.aiBad || null), lastModel: () => lastModel, lastAt: () => lastAt, humanError };
})();

/* ---------- Mowa (syntezator przeglądarki) ---------- */
window.Speech = (function () {
  let voices = [];
  const listeners = [];
  const supported = 'speechSynthesis' in window;
  function load() {
    if (!supported) return;
    voices = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang))
      .sort((a, b) => score(b) - score(a) || a.name.localeCompare(b.name));
    listeners.forEach(f => f());
  }
  /* naturalne głosy online (Edge) i głosy Google na górze listy */
  function score(v) { return (/Natural/i.test(v.name) ? 3 : 0) + (/Online|Google/i.test(v.name) ? 2 : 0) + (/en-US|en-GB/i.test(v.lang) ? 1 : 0); }
  if (supported) { load(); speechSynthesis.onvoiceschanged = load; }
  function voice() {
    const uri = Store.data.settings.voiceURI;
    return voices.find(v => v.voiceURI === uri)
      || voices.find(v => /en-US/i.test(v.lang) && /Google|Natural|Online/i.test(v.name))
      || voices.find(v => /en-US/i.test(v.lang))
      || voices[0];
  }
  /* ---- głos Google HD (Cloud Text-to-Speech) z pamięcią nagrań w przeglądarce (upd326) ---- */
  const GVOICES = [['en-GB-Chirp3-HD-Achernar', 'Achernar — kobieta, UK', 'UK · kobiety'], ['en-GB-Chirp3-HD-Aoede', 'Aoede — kobieta, UK', 'UK · kobiety'], ['en-GB-Chirp3-HD-Autonoe', 'Autonoe — kobieta, UK', 'UK · kobiety'], ['en-GB-Chirp3-HD-Callirrhoe', 'Callirrhoe — kobieta, UK', 'UK · kobiety'], ['en-GB-Chirp3-HD-Despina', 'Despina — kobieta, UK', 'UK · kobiety'], ['en-GB-Chirp3-HD-Erinome', 'Erinome — kobieta, UK', 'UK · kobiety'], ['en-GB-Chirp3-HD-Gacrux', 'Gacrux — kobieta, UK', 'UK · kobiety'], ['en-GB-Chirp3-HD-Kore', 'Kore — kobieta, UK', 'UK · kobiety'], ['en-GB-Chirp3-HD-Laomedeia', 'Laomedeia — kobieta, UK', 'UK · kobiety'], ['en-GB-Chirp3-HD-Leda', 'Leda — kobieta, UK', 'UK · kobiety'], ['en-GB-Chirp3-HD-Pulcherrima', 'Pulcherrima — kobieta, UK', 'UK · kobiety'], ['en-GB-Chirp3-HD-Sulafat', 'Sulafat — kobieta, UK', 'UK · kobiety'], ['en-GB-Chirp3-HD-Vindemiatrix', 'Vindemiatrix — kobieta, UK', 'UK · kobiety'], ['en-GB-Chirp3-HD-Zephyr', 'Zephyr — kobieta, UK', 'UK · kobiety'], ['en-GB-Chirp3-HD-Achird', 'Achird — mężczyzna, UK', 'UK · mężczyźni'], ['en-GB-Chirp3-HD-Algenib', 'Algenib — mężczyzna, UK', 'UK · mężczyźni'], ['en-GB-Chirp3-HD-Algieba', 'Algieba — mężczyzna, UK', 'UK · mężczyźni'], ['en-GB-Chirp3-HD-Alnilam', 'Alnilam — mężczyzna, UK', 'UK · mężczyźni'], ['en-GB-Chirp3-HD-Charon', 'Charon — mężczyzna, UK', 'UK · mężczyźni'], ['en-GB-Chirp3-HD-Enceladus', 'Enceladus — mężczyzna, UK', 'UK · mężczyźni'], ['en-GB-Chirp3-HD-Fenrir', 'Fenrir — mężczyzna, UK', 'UK · mężczyźni'], ['en-GB-Chirp3-HD-Iapetus', 'Iapetus — mężczyzna, UK', 'UK · mężczyźni'], ['en-GB-Chirp3-HD-Orus', 'Orus — mężczyzna, UK', 'UK · mężczyźni'], ['en-GB-Chirp3-HD-Puck', 'Puck — mężczyzna, UK', 'UK · mężczyźni'], ['en-GB-Chirp3-HD-Rasalgethi', 'Rasalgethi — mężczyzna, UK', 'UK · mężczyźni'], ['en-GB-Chirp3-HD-Sadachbia', 'Sadachbia — mężczyzna, UK', 'UK · mężczyźni'], ['en-GB-Chirp3-HD-Sadaltager', 'Sadaltager — mężczyzna, UK', 'UK · mężczyźni'], ['en-GB-Chirp3-HD-Schedar', 'Schedar — mężczyzna, UK', 'UK · mężczyźni'], ['en-GB-Chirp3-HD-Umbriel', 'Umbriel — mężczyzna, UK', 'UK · mężczyźni'], ['en-GB-Chirp3-HD-Zubenelgenubi', 'Zubenelgenubi — mężczyzna, UK', 'UK · mężczyźni'], ['en-US-Chirp3-HD-Achernar', 'Achernar — kobieta, US', 'US · kobiety'], ['en-US-Chirp3-HD-Aoede', 'Aoede — kobieta, US', 'US · kobiety'], ['en-US-Chirp3-HD-Autonoe', 'Autonoe — kobieta, US', 'US · kobiety'], ['en-US-Chirp3-HD-Callirrhoe', 'Callirrhoe — kobieta, US', 'US · kobiety'], ['en-US-Chirp3-HD-Despina', 'Despina — kobieta, US', 'US · kobiety'], ['en-US-Chirp3-HD-Erinome', 'Erinome — kobieta, US', 'US · kobiety'], ['en-US-Chirp3-HD-Gacrux', 'Gacrux — kobieta, US', 'US · kobiety'], ['en-US-Chirp3-HD-Kore', 'Kore — kobieta, US', 'US · kobiety'], ['en-US-Chirp3-HD-Laomedeia', 'Laomedeia — kobieta, US', 'US · kobiety'], ['en-US-Chirp3-HD-Leda', 'Leda — kobieta, US', 'US · kobiety'], ['en-US-Chirp3-HD-Pulcherrima', 'Pulcherrima — kobieta, US', 'US · kobiety'], ['en-US-Chirp3-HD-Sulafat', 'Sulafat — kobieta, US', 'US · kobiety'], ['en-US-Chirp3-HD-Vindemiatrix', 'Vindemiatrix — kobieta, US', 'US · kobiety'], ['en-US-Chirp3-HD-Zephyr', 'Zephyr — kobieta, US', 'US · kobiety'], ['en-US-Chirp3-HD-Achird', 'Achird — mężczyzna, US', 'US · mężczyźni'], ['en-US-Chirp3-HD-Algenib', 'Algenib — mężczyzna, US', 'US · mężczyźni'], ['en-US-Chirp3-HD-Algieba', 'Algieba — mężczyzna, US', 'US · mężczyźni'], ['en-US-Chirp3-HD-Alnilam', 'Alnilam — mężczyzna, US', 'US · mężczyźni'], ['en-US-Chirp3-HD-Charon', 'Charon — mężczyzna, US', 'US · mężczyźni'], ['en-US-Chirp3-HD-Enceladus', 'Enceladus — mężczyzna, US', 'US · mężczyźni'], ['en-US-Chirp3-HD-Fenrir', 'Fenrir — mężczyzna, US', 'US · mężczyźni'], ['en-US-Chirp3-HD-Iapetus', 'Iapetus — mężczyzna, US', 'US · mężczyźni'], ['en-US-Chirp3-HD-Orus', 'Orus — mężczyzna, US', 'US · mężczyźni'], ['en-US-Chirp3-HD-Puck', 'Puck — mężczyzna, US', 'US · mężczyźni'], ['en-US-Chirp3-HD-Rasalgethi', 'Rasalgethi — mężczyzna, US', 'US · mężczyźni'], ['en-US-Chirp3-HD-Sadachbia', 'Sadachbia — mężczyzna, US', 'US · mężczyźni'], ['en-US-Chirp3-HD-Sadaltager', 'Sadaltager — mężczyzna, US', 'US · mężczyźni'], ['en-US-Chirp3-HD-Schedar', 'Schedar — mężczyzna, US', 'US · mężczyźni'], ['en-US-Chirp3-HD-Umbriel', 'Umbriel — mężczyzna, US', 'US · mężczyźni'], ['en-US-Chirp3-HD-Zubenelgenubi', 'Zubenelgenubi — mężczyzna, US', 'US · mężczyźni']]; // wszystkie głosy Chirp 3 HD, UK i US (upd328)
  let audio = null, gFail = 0, gWarned = false, over = '', gBad = null;
  const gHealth = () => { try { window.dispatchEvent(new Event('g-health')); } catch (e) { } };
  /* upd490: dostawca głosu HD — Google albo ElevenLabs (ttsProv: 'g' | 'el') */
  const prov = () => { const s = Store.data.settings; return s.ttsProv === 'el' && (s.elKey || '').trim() ? 'el' : 'g'; };
  const EL_VOICES = [['JBFqnCBsd6RMkjVDRZzb', 'George · UK ♂'], ['Xb7hH8MSUJpSbSDYk0k2', 'Alice · UK ♀'], ['onwK4e9ZLuTAKqWW03F9', 'Daniel · UK ♂'], ['XB0fDUnXU5powFXDhCwa', 'Charlotte · UK ♀'], ['nPczCjzI2devNBz1zQrb', 'Brian · US ♂'], ['21m00Tcm4TlvDq8ikWAM', 'Rachel · US ♀']];
  const gOn = () => (prov() === 'el' ? !!(Store.data.settings.elKey || '').trim() : !!(Store.data.settings.gKey || '').trim()) && gFail < 3;
  function elCount(n) { const s = Store.data.settings, m = new Date().toISOString().slice(0, 7); if (s.elMonth !== m) { s.elMonth = m; s.elChars = 0; } s.elChars = (s.elChars || 0) + n; try { Store.save(); } catch (e) { } }
  async function elAudio(text) {
    const s = Store.data.settings, vid = (s.elVoice || EL_VOICES[0][0]).trim(), model = s.elModel || 'eleven_flash_v2_5';
    const k = 'el|' + vid + '|' + model + '|' + text;
    let b64 = await cacheGet(k);
    if (!b64) {
      const res = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + encodeURIComponent(vid) + '?output_format=mp3_44100_64', { method: 'POST', headers: { 'xi-api-key': s.elKey.trim(), 'content-type': 'application/json', accept: 'audio/mpeg' }, body: JSON.stringify({ text, model_id: model }) });
      if (!res.ok) { let m = ''; try { const j = await res.json(); m = (j.detail && (j.detail.message || j.detail.status || j.detail)) || ''; if (typeof m !== 'string') m = JSON.stringify(m); } catch (e) { } const why = res.status === 401 ? 'zły klucz albo brak uprawnienia Text to Speech' : res.status === 402 || /paid|free users|not available for free/i.test(m) ? 'ten głos wymaga płatnego planu ElevenLabs (głosy z biblioteki nie działają przez API w planie darmowym)' : res.status === 404 || /voice_not_found|not found/i.test(m) ? 'nie ma głosu o takim ID — sprawdź ID albo dodaj głos do „Moje głosy”' : res.status === 429 ? 'za dużo zapytań naraz albo skończyły się kredyty' : /quota|credits/i.test(m) ? 'skończyły się kredyty w tym miesiącu' : '';
        throw new Error('ElevenLabs ' + res.status + (why ? ': ' + why : '') + (m ? ' (' + String(m).slice(0, 120) + ')' : '')); } // upd493: zrozumiały powód
      const buf = new Uint8Array(await res.arrayBuffer()); if (!buf.length) throw new Error('ElevenLabs: puste nagranie');
      let bin = ''; for (let i = 0; i < buf.length; i += 32768) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 32768));
      b64 = btoa(bin); cachePut(k, b64); elCount(text.length);
    }
    gFail = 0; if (gBad) { gBad = null; gHealth(); } return 'data:audio/mpeg;base64,' + b64;
  }
  let dbp = null;
  function db() { if (!dbp) dbp = new Promise((res, rej) => { const r = indexedDB.open('angielski-tts', 1); r.onupgradeneeded = () => r.result.createObjectStore('a'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); return dbp; }
  async function cacheGet(k) { try { const d = await db(); return await new Promise(res => { const q = d.transaction('a').objectStore('a').get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); } catch (e) { return null; } }
  async function cachePut(k, v) { try { const d = await db(); d.transaction('a', 'readwrite').objectStore('a').put(v, k); } catch (e) { } }
  async function gAudio(text, rate) {
    if (prov() === 'el') return elAudio(text);
    const st = Store.data.settings, name = over || st.gVoice || 'en-GB-Chirp3-HD-Charon';
    const k = 'wav|' + name + '|' + text; // nagranie w normalnym tempie, bez kompresji; tempo zmieniamy przy odtwarzaniu (upd327)
    let b64 = await cacheGet(k);
    if (!b64) {
      const body = { input: { text }, voice: { languageCode: name.slice(0, 5), name }, audioConfig: { audioEncoding: 'LINEAR16', sampleRateHertz: 24000 } };
      const res = await fetch('https://texttospeech.googleapis.com/v1/text:synthesize?key=' + encodeURIComponent(st.gKey.trim()), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      if (!res.ok) { let m = ''; try { m = (await res.json()).error.message; } catch (e) { } throw new Error('Google ' + res.status + (m ? ': ' + m : '')); }
      b64 = (await res.json()).audioContent; if (!b64) throw new Error('Google: puste nagranie');
      cachePut(k, b64);
    }
    gFail = 0; if (gBad) { gBad = null; gHealth(); } return 'data:audio/wav;base64,' + b64;
  }
  function stopAudio() { if (audio) { const a = audio; audio = null; try { a.onended = a.onerror = null; a.pause(); } catch (e) { } } }
  let seq = 0;
  function gPlay(list, rate, onend) {
    const my = ++seq; let i = 0;
    const next = async () => {
      if (my !== seq) return;
      if (i >= list.length) { audio = null; if (onend) onend(); return; }
      const t = list[i++];
      try {
        const url = await gAudio(t, rate); if (my !== seq) return;
        const a = new Audio(url); audio = a; a.preservesPitch = true; a.playbackRate = rate || Store.data.settings.rate || 0.95; a.onended = next; a.onerror = next; await a.play();
      } catch (e) {
        gFail++; gBad = { msg: e.message, at: Date.now() }; gHealth(); if (!gWarned && window.toast) { gWarned = true; try { toast('Głos ' + (prov() === 'el' ? 'ElevenLabs' : 'Google') + ' nie działa (' + e.message + ') — czytam głosem przeglądarki.', 6000); } catch (x) { } }
        if (my !== seq) return; const rest = [t].concat(list.slice(i)); i = list.length; browserSpeak(rest, rate, onend);
      }
    };
    next();
  }
  if (supported) {
    const origCancel = speechSynthesis.cancel.bind(speechSynthesis);
    speechSynthesis.cancel = () => { seq++; stopAudio(); origCancel(); };
    try { const pd = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(speechSynthesis), 'speaking'); Object.defineProperty(speechSynthesis, 'speaking', { configurable: true, get: () => !!(audio && !audio.paused) || (pd ? pd.get.call(speechSynthesis) : false) }); } catch (e) { }
  }
  function browserSpeak(list, rate, onend) {
    if (!supported) { if (onend) setTimeout(onend, 0); return; }
    const v = voice(); let left = list.length; if (!left && onend) return onend();
    list.forEach(p => {
      const u = new SpeechSynthesisUtterance(p);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      u.rate = rate || Store.data.settings.rate || 0.95;
      u.onend = u.onerror = () => { if (--left === 0 && onend) onend(); };
      speechSynthesis.speak(u);
    });
  }
  function speak(parts, rate) {
    if (gOn()) { if (supported) speechSynthesis.cancel(); else { seq++; stopAudio(); } const list = (Array.isArray(parts) ? parts : [parts]).filter(p => p && p.trim()); return gPlay(list, rate); }
    if (!supported) return;
    speechSynthesis.cancel();
    const v = voice();
    (Array.isArray(parts) ? parts : [parts]).forEach(p => {
      if (!p || !p.trim()) return;
      const u = new SpeechSynthesisUtterance(p);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      u.rate = rate || Store.data.settings.rate || 0.95;
      speechSynthesis.speak(u);
    });
  }
  /* jedno zdanie z informacją o końcu — do czytania tekstu na głos */
  function speakOne(text, rate, onend) {
    if (gOn()) { if (supported) speechSynthesis.cancel(); let done = false; const fin = () => { if (!done) { done = true; if (onend) onend(); } }; gPlay([text], rate, fin); const my = seq; return () => { done = true; if (seq === my) { seq++; stopAudio(); } }; }
    if (!supported) { if (onend) setTimeout(onend, 0); return; }
    speechSynthesis.cancel();
    const v = voice();
    const u = new SpeechSynthesisUtterance(text);
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
    u.rate = rate || Store.data.settings.rate || 0.95;
    let done = false;
    const fin = () => { if (!done) { done = true; if (onend) onend(); } };
    u.onend = fin; u.onerror = fin;
    speechSynthesis.speak(u);
    return () => { done = true; speechSynthesis.cancel(); };
  }
  return { speak, speakOne, supported, onChange: f => listeners.push(f), get voices() { return voices; }, GVOICES, EL_VOICES, prov, gTest: async () => { gFail = 0; try { return await gAudio('Hello! This is your new English voice.'); } catch (e) { gBad = { msg: e.message, at: Date.now() }; gHealth(); throw e; } }, resetG: () => { gFail = 0; gWarned = false; gBad = null; gHealth(); }, gBad: () => gBad, setOver: v => { over = v || ''; }, gOn: () => gOn() };
})();

/* ---------- Delikatne dźwięki (syntezowane, bez plików) ---------- */
window.Sound = (function () {
  let ctx = null;
  const st = () => Store.data.settings;
  function on() { return st().sounds !== false && (st().volume == null ? 50 : st().volume) > 0; }
  function getCtx() {
    if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; ctx = new AC(); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(c, freq, start, dur, type, gain) {
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = freq;
    const t = c.currentTime + start;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  // [częstotliwość Hz, start s, długość s]
  const P = {
    ok:    [[659.25, 0, .22], [987.77, .09, .32]],
    combo: [[659.25, 0, .18], [830.61, .08, .18], [987.77, .16, .4]],
    uns:   [[587.33, 0, .26], [698.46, .11, .3]],
    bad:   [[349.23, 0, .26], [293.66, .13, .36]],
    idk:   [[440, 0, .4]],
    /* upd458 */
    recStart: [[1318.5, 0, .07]],
    recStop:  [[880, 0, .07]],
    level:    [[783.99, 0, .14], [987.77, .07, .14], [1174.66, .14, .16], [1567.98, .22, .42]],
    raceEnd:  [[659.25, 0, .16], [440, .14, .42]],
    goal:     [[880, 0, .2], [1318.5, .1, .5]],
    shield:   [[523.25, 0, .18], [783.99, .09, .18], [1046.5, .18, .45]],
    block: [[523.25, 0, .7], [659.25, .06, .7], [783.99, .12, .9]]
  };
  /* krótka fanfara trąbek: piłokształtny ton przez filtr, ta-da-daaa (upd234) */
  /* cel dzienny: ciepła marimba — arpeggio G–C–E–G i miękki akord, z lekkim pogłosem (upd260, zamiast fanfary) */
  function fanfare(c, base) {
    const out = c.createGain(); out.gain.value = 1; out.connect(c.destination);
    [[0.031, .35], [0.047, .28], [0.073, .22], [0.11, .15], [0.17, .1]].forEach(([dl, gg]) => { const d = c.createDelay(0.5), g = c.createGain(); d.delayTime.value = dl; g.gain.value = gg * 0.6; out.connect(d); d.connect(g); g.connect(c.destination); });
    const N = m => 440 * Math.pow(2, (m - 69) / 12);
    const hit = (f, st, dec, amp) => [[1, 1, 1], [4, .25, .15], [10, .06, .05]].forEach(([mul, a, dm]) => {
      const o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + st, tau = dec * dm;
      o.type = 'sine'; o.frequency.value = f * mul;
      g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(base * amp * a, t0 + 0.003); g.gain.setTargetAtTime(0.0001, t0 + 0.003, tau);
      o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + tau * 7 + 0.05);
    });
    [67, 72, 76, 79].forEach((m, k) => hit(N(m), k * 0.11, 0.35, 1.1));
    [72, 76, 79, 84].forEach(m => hit(N(m), 0.5, 0.5, 0.65));
  }
  /* upd497: kalimba z pogłosem — nagrody w Ścieżce zdań. nuty: [midi, start s, wygaszanie s, głośność] */
  function kal(c, base, notes) {
    const out = c.createGain(); out.gain.value = 1; out.connect(c.destination);
    [[0.037, .3], [0.061, .22], [0.097, .15], [0.149, .1], [0.23, .06]].forEach(([dl, gg]) => { const d = c.createDelay(0.5), g = c.createGain(); d.delayTime.value = dl; g.gain.value = gg; out.connect(d); d.connect(g); g.connect(c.destination); });
    const N = m => 440 * Math.pow(2, (m - 69) / 12);
    notes.forEach(([m, st0, dec, amp]) => [[1, 1, 1], [5.4, .12, .12], [11, .03, .05]].forEach(([mul, a, dm]) => {
      const o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + st0, tau = dec * dm;
      o.type = 'sine'; o.frequency.value = N(m) * mul;
      g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(base * amp * a, t0 + 0.004); g.gain.setTargetAtTime(0.0001, t0 + 0.004, tau);
      o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + tau * 7 + 0.05);
    }));
  }
  const K = {
    kTop:    [[76, 0, .1, 1], [79, .055, .1, .95], [84, .11, .2, 1]],
    kOk:     [[79, 0, .2, .9]],
    kStreak: [[72, 0, .1, .8], [76, .05, .1, .8], [79, .1, .1, .85], [84, .15, .12, .9], [88, .22, .3, 1], [84, .22, .3, .45]],
    kDot:    [[91, 0, .07, .4]]
  };
  function play(name) {
    if (!on()) return;
    const c = getCtx(); if (!c) return;
    if (K[name]) { kal(c, 0.12 * (st().volume == null ? 50 : st().volume) / 100, K[name]); return; }
    if (name === 'fanfare') { fanfare(c, 0.11 * (st().volume == null ? 50 : st().volume) / 100); return; }
    const base = 0.11 * (st().volume == null ? 50 : st().volume) / 100;
    const soft = name === 'bad' || name === 'idk';
    (P[name] || []).forEach(([f, s, d]) => {
      tone(c, f, s, d, soft ? 'sine' : 'triangle', soft ? base * 0.8 : base);
      tone(c, f * 2, s, d * 0.6, 'sine', base * 0.12);
    });
  }
  /* upd464: kliknięcie kafelka — niskie „tok” jak klawisz (240 Hz + 410 Hz, ok. 80 ms); zamiast drewnianego stuku, który brzmiał jak zegar */
  function click() {
    if (!on()) return; const c = getCtx(); if (!c) return;
    const v = (st().volume == null ? 50 : st().volume) / 100, t = c.currentTime;
    const part = (f, dur, amp) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, amp * v), t + .002); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + .02); };
    part(240, .085, .32); part(410, .05, .16);
  }
  /* upd458: tik — cichszy drewniany stuk (wyścig, przełącznik); hi=true wyższy */
  function tick(hi) { if (!on()) return; const c = getCtx(); if (!c) return; const v = (st().volume == null ? 50 : st().volume) / 100, t = c.currentTime, f = hi ? 1250 : 820;
    const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, .14 * v), t + .0008); g.gain.exponentialRampToValueAtTime(0.0001, t + .07);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + .09); }
  return { play, on, click, tick };
})();


/* ---------- Rozpoznawanie mowy (Chrome / Edge) ---------- */
window.Recog = (function () {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let active = null;
  function supported() { return !!SR; }
  /* słucha do końca wypowiedzi: tryb ciągły, koniec dopiero po ciszy (domyślnie 2,5 s po ostatnim słowie)
     albo po ponownym kliknięciu; krótkie przerwy na zastanowienie nie ucinają nagrania */
  function listen(h) {
    if (!SR) { h.onError('unsupported'); return; }
    const r = new SR();
    r.lang = h.lang || 'en-US'; r.interimResults = true; r.maxAlternatives = 3; r.continuous = true;
    const SILENCE = h.silenceMs || 2500, FIRST = h.firstMs || 8000;
    let segs = [], lastAlts = [], done = false, timer = 0, heard = false;
    const arm = ms => { clearTimeout(timer); timer = setTimeout(() => { try { r.stop(); } catch (e) { } }, ms); };
    r.onresult = e => {
      let interim = '';
      segs = []; lastAlts = [];
      for (let i = 0; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) { segs.push(res[0].transcript.trim()); lastAlts = Array.from(res).map(a => a.transcript.trim()); }
        else interim += res[0].transcript;
      }
      heard = true;
      const full = (segs.join(' ') + ' ' + interim).trim();
      if (full && h.onInterim) h.onInterim(full);
      arm(SILENCE);
    };
    r.onerror = e => { if (e.error === 'no-speech' && heard) return; if (done) return; done = true; clearTimeout(timer); h.onError(e.error); };
    r.onend = () => {
      active = null; clearTimeout(timer);
      if (done) return;
      done = true;
      if (!segs.length) { h.onError('no-speech'); return; }
      /* warianty: całe zdanie z najlepszych dopasowań + wersje z innymi dopasowaniami ostatniego fragmentu */
      const head = segs.slice(0, -1).join(' '), alts = [segs.join(' ')];
      lastAlts.slice(1).forEach(a => alts.push((head + ' ' + a).trim()));
      h.onResult(alts.filter((x, k) => x && alts.indexOf(x) === k));
    };
    try { r.start(); active = r; arm(FIRST); } catch (e) { done = true; h.onError('start'); }
  }
  function stop() { if (active) { try { active.stop(); } catch (e) { } } }
  return { supported, listen, stop };
})();

/* ---------- Automatyczna kopia w folderze (np. Dysk Google na komputerze) ---------- */
window.Sync = (function () {
  const supported = typeof window.showDirectoryPicker === 'function';
  const FILE = 'angielski-postepy.json';
  function idb() {
    return new Promise((res, rej) => {
      const r = indexedDB.open('angielski-codziennie', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function kv(mode, key, val) {
    const db = await idb();
    return new Promise((res, rej) => {
      const tx = db.transaction('kv', mode === 'get' ? 'readonly' : 'readwrite');
      const st = tx.objectStore('kv');
      const rq = mode === 'get' ? st.get(key) : mode === 'set' ? st.put(val, key) : st.delete(key);
      tx.oncomplete = () => res(rq.result);
      tx.onerror = () => rej(tx.error);
    });
  }
  async function handle() { if (!supported) return null; try { return (await kv('get', 'dir')) || null; } catch (e) { return null; } }
  async function choose() {
    const h = await window.showDirectoryPicker({ id: 'angielski-kopia', mode: 'readwrite' });
    await kv('set', 'dir', h);
    Store.data.settings.syncFolder = h.name || 'wybrany folder'; Store.save();
    return h;
  }
  async function forget() { try { await kv('del', 'dir'); } catch (e) { } Store.data.settings.syncFolder = ''; Store.save(); }
  async function perm(h, ask) {
    const o = { mode: 'readwrite' };
    let p = await h.queryPermission(o);
    if (p !== 'granted' && ask) p = await h.requestPermission(o);
    return p;
  }
  async function writeFile(dir, name, text) {
    const fh = await dir.getFileHandle(name, { create: true });
    const w = await fh.createWritable();
    await w.write(text); await w.close();
  }
  function payload() {
    const c = JSON.parse(JSON.stringify(Store.data));
    c.settings.apiKey = ''; c.settings.gKey = ''; c.settings.azKey = '';
    c.savedAt = new Date().toISOString();
    return JSON.stringify(c);
  }
  async function write(h) {
    const text = payload();
    await writeFile(h, FILE, text);
    const dir = await h.getDirectoryHandle('kopie', { create: true });
    await writeFile(dir, 'angielski-' + U.dayKey() + '.json', text);
    const names = [];
    for await (const [n, e] of dir.entries()) if (e.kind === 'file' && /^angielski-\d{4}-\d\d-\d\d\.json$/.test(n)) names.push(n);
    names.sort();
    for (const n of names.slice(0, Math.max(0, names.length - 14))) { try { await dir.removeEntry(n); } catch (e) { } }
    Store.data.lastSync = Date.now(); Store.save();
  }
  async function read(h) {
    try { const f = await (await h.getFileHandle(FILE)).getFile(); return JSON.parse(await f.text()); }
    catch (e) { if (e && e.name === 'NotFoundError') return null; throw e; }
  }
  return { supported, handle, choose, forget, perm, write, read };
})();

/* upd343: ocena wymowy — Azure Pronunciation Assessment (REST, krótkie nagrania). Klucz tylko w przeglądarce (settings.azKey), bez kopii. */
window.Pron = (function () {
  let bad = null;
  const st = () => Store.data.settings;
  const on = () => !!(st().azKey || '').trim() && !!(st().azRegion || '').trim();
  const region = () => String(st().azRegion || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const setBad = b => { bad = b; try { window.dispatchEvent(new Event('pron-health')); } catch (e) { } };
  /* nagranie z mikrofonu → WAV 16 kHz mono; kończy po ciszy (~0,9 s) albo po maxMs */
  function record(maxMs, onLevel, quietMs, onStart) {
    let stopFn;
    const p = new Promise(async (resolve, reject) => {
      let stream;
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 } }); }
      catch (e) { return reject(new Error('brak dostępu do mikrofonu')); }
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const src = ctx.createMediaStreamSource(stream), proc = ctx.createScriptProcessor(4096, 1, 1), chunks = [];
      let heard = false, quietSince = 0, done = false, floor = 0, nfl = 0, peak = 0; const t0 = Date.now();
      const finish = async () => {
        if (done) return; done = true;
        try { window.Sound && Sound.play('recStop'); } catch (e) { } // upd458: koniec nagrania
        try { proc.disconnect(); src.disconnect(); } catch (e) { }
        stream.getTracks().forEach(t => t.stop());
        const sr = ctx.sampleRate; try { await ctx.close(); } catch (e) { }
        const n = chunks.reduce((a, c) => a + c.length, 0), all = new Float32Array(n); let o = 0; chunks.forEach(c => { all.set(c, o); o += c.length; });
        if (!heard || n < sr * 0.3) return reject(new Error('nic nie usłyszałem'));
        const len = Math.max(1, Math.round(n * 16000 / sr)), off = new OfflineAudioContext(1, len, 16000), buf = off.createBuffer(1, n, sr);
        buf.copyToChannel(all, 0); const s = off.createBufferSource(); s.buffer = buf; s.connect(off.destination); s.start();
        const out = (await off.startRendering()).getChannelData(0);
        const dv = new DataView(new ArrayBuffer(44 + out.length * 2)), w = (o2, str) => { for (let i = 0; i < str.length; i++) dv.setUint8(o2 + i, str.charCodeAt(i)); };
        w(0, 'RIFF'); dv.setUint32(4, 36 + out.length * 2, true); w(8, 'WAVE'); w(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
        dv.setUint32(24, 16000, true); dv.setUint32(28, 32000, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); w(36, 'data'); dv.setUint32(40, out.length * 2, true);
        for (let i = 0; i < out.length; i++) { const v = Math.max(-1, Math.min(1, out[i])); dv.setInt16(44 + i * 2, v < 0 ? v * 0x8000 : v * 0x7FFF, true); }
        resolve(new Blob([dv.buffer], { type: 'audio/wav' }));
      };
      stopFn = finish;
      proc.onaudioprocess = e => {
        const d = e.inputBuffer.getChannelData(0); chunks.push(new Float32Array(d));
        let s = 0; for (let i = 0; i < d.length; i++) s += d[i] * d[i]; const rms = Math.sqrt(s / d.length);
        const now = Date.now();
        // upd346: próg mowy dopasowany do mikrofonu — szum tła z pierwszych ~0,25 s, potem mowa = 3× szum (min. 0,006) albo 35% szczytu
        if (now - t0 < 250) { floor += rms; nfl++; if (onLevel) onLevel(0, false); return; }
        const base = nfl ? floor / nfl : 0.004; peak = Math.max(peak, rms);
        const thr = Math.max(0.006, base * 3, heard ? peak * 0.12 : 0);
        if (onLevel) onLevel(Math.min(1, rms / Math.max(thr * 4, 0.02)), rms > thr);
        if (rms > thr) { heard = true; quietSince = 0; } else if (heard && !quietSince) quietSince = now;
        if ((heard && quietSince && now - quietSince > (quietMs || 900)) || now - t0 > maxMs) finish();
      };
      src.connect(proc); proc.connect(ctx.destination);
      try { window.Sound && Sound.play('recStart'); } catch (e) { } // upd458: pip — mów
      if (onStart) try { onStart(); } catch (e) { }
    });
    p.stop = () => stopFn && stopFn();
    return p;
  }
  /* upd455: wszystkie zapytania do Azure po kolei (darmowy plan F0: jedno naraz, ok. 20 na minutę); przy 429 czekamy 1,5 s, potem 3 s i próbujemy ponownie */
  let azQ = Promise.resolve();
  function azFetch(url, opt) {
    const run = async () => { let res; for (let k = 0; k < 3; k++) { res = await fetch(url, opt); if (res.status !== 429 || k === 2) return res; await new Promise(r => setTimeout(r, k ? 3000 : 1500)); } return res; };
    const p = azQ.then(run, run); azQ = p.catch(() => { }); return p;
  }
  /* ocena nagrania względem tekstu; zwraca { score, accuracy, fluency, completeness, prosody, words:[{w, score, err, ph:[{p,score}]}] } */
  async function assess(wav, ref, lang) {
    if (!on()) throw new Error('brak klucza Azure albo regionu');
    const cfg = { ReferenceText: ref, GradingSystem: 'HundredMark', Granularity: 'Phoneme', Dimension: 'Comprehensive', EnableMiscue: true, EnableProsodyAssessment: (lang || 'en-GB') === 'en-US' };
    let res;
    try {
      res = await azFetch('https://' + region() + '.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=' + (lang || 'en-GB') + '&format=detailed', {
        method: 'POST', body: wav,
        headers: { 'Ocp-Apim-Subscription-Key': st().azKey.trim(), 'Content-Type': 'audio/wav; codecs=audio/pcm; samplerate=16000', 'Accept': 'application/json', 'Pronunciation-Assessment': btoa(unescape(encodeURIComponent(JSON.stringify(cfg)))) }
      });
    } catch (e) { setBad({ msg: 'brak połączenia z Azure (sprawdź region)', at: Date.now() }); throw new Error('brak połączenia z Azure — sprawdź region'); }
    if (res.status === 401 || res.status === 403) { setBad({ msg: 'zły klucz albo region', at: Date.now() }); throw new Error('Azure odrzucił klucz (401/403) — sprawdź klucz i region'); }
    if (res.status === 429) throw new Error('limit Azure — za dużo nagrań' + ((Store.data.pronUsage || {}).sec > 4.5 * 3600 ? ': wykorzystany darmowy limit 5 h w tym miesiącu' : ', spróbuj za chwilę'));
    if (!res.ok) { setBad({ msg: 'błąd ' + res.status, at: Date.now() }); throw new Error('Azure: błąd ' + res.status); }
    const j = await res.json();
    if (j.RecognitionStatus && j.RecognitionStatus !== 'Success') { setBad(null); throw new Error(j.RecognitionStatus === 'NoMatch' || j.RecognitionStatus === 'InitialSilenceTimeout' ? 'nic nie rozpoznano — powiedz głośniej' : 'Azure: ' + j.RecognitionStatus); }
    const b = (j.NBest || [])[0] || {}, pa = b.PronunciationAssessment || b, num = v => v == null ? null : Math.round(v);
    setBad(null);
    try { // upd345: licznik sekund nagrań w miesiącu (darmowy limit F0 = 5 h)
      const ym = new Date().toISOString().slice(0, 7), u = Store.data.pronUsage = Store.data.pronUsage && Store.data.pronUsage.ym === ym ? Store.data.pronUsage : { ym, sec: 0 };
      const before = u.sec; u.sec += Math.max(0, (wav.size - 44) / 32000); Store.save();
      const lim = 5 * 3600; [0.8, 1].forEach(f => { if (before < lim * f && u.sec >= lim * f) window.dispatchEvent(new CustomEvent('pron-quota', { detail: f })); });
    } catch (e) { }
    return {
      score: num(pa.PronScore), accuracy: num(pa.AccuracyScore), fluency: num(pa.FluencyScore), completeness: num(pa.CompletenessScore), prosody: num(pa.ProsodyScore),
      heard: b.Display || '',
      words: (b.Words || []).map(x => { const q = x.PronunciationAssessment || x; return { w: x.Word, score: num(q.AccuracyScore), err: q.ErrorType || 'None', ph: (x.Phonemes || []).map(p => ({ p: p.Phoneme || p.phoneme || (((p.PronunciationAssessment || {}).NBestPhonemes || [])[0] || {}).Phoneme || '', score: num((p.PronunciationAssessment || p).AccuracyScore) })) }; })
    };
  }
  /* upd452: „ślepe” rozpoznanie — to samo nagranie bez tekstu wzorcowego (ocena wymowy dopasowuje słowa do wzorca i potrafi „usłyszeć” słowo, którego nie było) */
  async function recognize(wav, lang) {
    if (!on()) throw new Error('brak klucza Azure albo regionu');
    const res = await azFetch('https://' + region() + '.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=' + (lang || 'en-GB') + '&format=detailed', {
      method: 'POST', body: wav, headers: { 'Ocp-Apim-Subscription-Key': st().azKey.trim(), 'Content-Type': 'audio/wav; codecs=audio/pcm; samplerate=16000', 'Accept': 'application/json' } });
    if (!res.ok) throw new Error('Azure: błąd ' + res.status);
    const j = await res.json();
    try { const ym = new Date().toISOString().slice(0, 7), u = Store.data.pronUsage = Store.data.pronUsage && Store.data.pronUsage.ym === ym ? Store.data.pronUsage : { ym, sec: 0 }; u.sec += Math.max(0, (wav.size - 44) / 32000); Store.save(); } catch (e) { }
    if (j.RecognitionStatus && j.RecognitionStatus !== 'Success') return { text: '', alts: [] };
    const nb = j.NBest || [];
    return { text: (nb[0] && nb[0].Display) || j.DisplayText || '', alts: nb.map(x => x.Lexical || x.Display || '').filter(Boolean) };
  }
  const usedMin = () => { const u = Store.data.pronUsage, ym = new Date().toISOString().slice(0, 7); return u && u.ym === ym ? Math.round(u.sec / 60) : 0; };
  return { on, bad: () => bad, record, assess, recognize, usedMin, resetBad: () => setBad(null) };
})();
