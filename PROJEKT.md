# Angielski codziennie — notatka projektu

Notatka dla Claude'a (i Artura) przed każdą zmianą programu. **Przeczytaj w całości przed edycją kodu.** Aktualizuj po każdej zmianie (sekcje „Stan” i „Historia zmian”).

## Dla kogo i po co
- Użytkownik: Artur (Wrocław), uczy się angielskiego **dla siebie** (angielski ogólny), ok. 15 min dziennie, czasem do 30+.
- Program: adaptacyjna nauka w formie gry, w przeglądarce na komputerze (Windows). Postępy w przeglądarce + automatyczna kopia na Dysku Google.
- Artur: grafik z wykształcenia — dba o spójny, dopracowany wygląd. Lubi zestawienia i wykresy. Testuje od razu i daje konkretne uwagi.
- **Zasada współpracy: przed zmianami w programie zaproponuj i poczekaj na potwierdzenie.** Odpowiadaj po polsku, konkretnie.

## Jak uruchamiać
- Folder na komputerze: `D:\MOJE\ANGIELSKI NAUKA`.
- Zalecane: dwuklik `Uruchom.bat` → `serwer.ps1` (PowerShell, `System.Net.HttpListener`) serwuje folder na `http://localhost:8642/` i otwiera **Chrome** (fallback Edge, potem domyślna — Artur ma domyślnie Firefoxa, chce Chrome). Zminimalizowane okno „Angielski codziennie” musi zostać otwarte.
- Alternatywa: `index.html` z pliku — działa wszystko poza osadzonymi filmami YouGlish (YouTube nie gra na `file://`); wtedy „Zobacz w filmach” otwiera youglish.com w nowej karcie, a gra „Usłysz w filmie” jest wyłączona.
- `localStorage` jest osobny dla `file://` i `localhost` oraz dla każdej przeglądarki — dane przenosi się przez Dysk Google albo kopię w pliku.

## Pliki
- `index.html` — szkielet, ładuje Google Fonts (Quicksand, Atkinson Hyperlegible) i skrypty w kolejności: `words-extra.js`, `words.js`, `core.js`, `app.js`. **Bez modułów ES** (nie działają z `file://`).
- `js/words-extra.js` — rozszerzenie bazy: `WORDS_EXTRA`, `WORDS_EXTRA2` (ten sam format) i `GRAMMAR_EXTRA`. `words.js` łączy źródła; duplikaty id są pomijane (pierwsze wygrywa). **Nowe zdania gramatyczne zawsze dopisuj na końcu (nowy obiekt lub koniec poziomu w GRAMMAR_EXTRA po starych), bo id `err:` to indeks w tablicy GRAMMAR.**
- `js/words.js` — baza: `WORDS_RAW` (A1–C1, linia `odpowiedź[/wariant]|polskie|zdanie z _`), `GRAMMAR_RAW` (`zdanie z _|poprawna|błędna|błędna|błędna#wyjaśnienie`). Buduje `window.WORDS = {list, byId, LEVELS}` i `window.GRAMMAR`. Id słowa = slug pierwszej odpowiedzi — **nie zmieniaj istniejących odpowiedzi/zdań bez potrzeby, bo id kart w danych użytkownika na nich polegają.** Nowe słowa można dopisywać.
- `js/core.js` — `U` (narzędzia: daty, `norm`, `lev` z przestawieniem liter = 1 błąd, `align`), `Store` (localStorage, klucz `angielski-codziennie.v1`, `defaults()` + `merge` dla migracji), `FSRS` (FSRS-4.5, oceny 1/2/3, opcja `cap`), `AI` (Claude API z przeglądarki, nagłówek `anthropic-dangerous-direct-browser-access`), `Speech` (lektor), `Sound` (syntezowane dźwięki), `Recog` (rozpoznawanie mowy), `Sync` (File System Access API + IndexedDB na uchwyt folderu).
- `js/home2.js` + `css/home2.css` + `css/fonts/` (od upd365, v1.064) — nowy design „Siatka 4×8”, strona główna. home2.js tylko układa HTML z danych podanych przez `homeNewCtx()` w app.js (nie czyta/nie zapisuje danych); CSS działa tylko przy `html[data-ui=new][data-scr=home]`. Podgląd: adres z `?ui=new`. Czcionki Literata/Montserrat lokalnie (woff2).
- `js/app.js` — jedna funkcja-zamknięcie z ekranami: powitanie, test poziomu, ekran główny, sesja (5 typów ćwiczeń), rozgrzewka, wynik, ustawienia, Graj, „Usłysz w filmie”, Dziennik błędów, Moje słówka, Statystyki. Nawigacja `go(nazwa, arg)`.
- `css/style.css` — neumorfizm; style dopisywane sekcjami „Etap 2”, „Etap 3”.
- `Uruchom.bat`, `serwer.ps1` — tylko ASCII, końce linii CRLF.

## Dane użytkownika (Store.data) — nie łam zgodności
- index.html ładuje: words-extra.js, words-pv.js, tenses.js, words.js, core.js, app.js.
- `profile` {name, levels{vocab,grammar,listening,speaking} (0–4 = A1–C1), placementDone, hist{skill:[0/1…ostatnie 50]}}.
- `settings` {apiKey (nigdy w kopiach), model `claude-haiku-5-5`, newPerDay 8, newExtraPerDay 6, blockMin 5, goalMin 15, slowSec 20, maxReviewsPerDay 150, voiceURI, rate, speakAfter, sounds, volume, syncFolder, ygAccent, games{race,order,error,dictation,speak}}.
- `cards` {id: {s,d,due,last,reps,lapses,ivl,state:'review'|'known',added,knownAt}}. Id: słowo = `slug`, własne = `c-slug`, z tekstu = `t-slug`, od AI = `a-slug`, `ord:<słowo>`, `dic:<słowo>`, `say:<słowo>`, `err:<indeksGRAMMAR>-<indeksBłędnejOpcji>`, tłumaczenie PL→EN: `tr:<słowo>` i `ttr:<idTekstu>:<nrZdania>` (4–14 słów), zdania z tekstów: `tord:<idTekstu>:<nrZdania>` (Ułóż, 5–16 słów) i `tdic:<idTekstu>:<nrZdania>` (Dyktando, 4–22 słowa).
- `texts` {id: {id:'x'+base36, title, added, sents:[{t, p=nr akapitu}], marks:{'s:a-b': {s,a,b (indeksy tokenów), phrase, pl, id karty, at}}, cache:{'s:a-b': {pl,base,explanation,example}, 't:s': {text}}, qa:[{s,phrase,q,a,at}] (≤150), pos}}. `custom[id]` może mieć `textId`, `textTitle` (słowo z tekstu) albo `ai:true` (dobrane przez AI — wchodzą do nauki wg poziomu, nie przed bazą). `topUpDay` = dzień ostatniego automatycznego dobierania.
- Etap 5: `plCache` {id: polskie zdanie} (od AI paczkami po 20, raz na zdanie); `levelHist` [{at, kind:'start'|'placement'|'promo'|'test', levels{4 umiejętności}, test?, before?}] — wykres poziomu, test miesiąca co 30 dni od ostatniego testu; `audio` [{at,title,topic,lvl,score,n,plays}] (≤200); `lastReportWeek` (poniedziałek tygodnia, w którym pokazano raport). `settings.games.translate`.
- `days` {YYYY-MM-DD: {sec,xp,newCount,newExtra,reviews,correct,total,quick,race,sk{skill:[ok,wszystkie]}}} — `sk` zbierane od 10.10.2026.
- Inne: `xp, bestCombo(+At), raceBest(+At), custom{}, mistakes[] (≤600: at,id,cat,d), badges{id:czas}, boss{poniedziałek:{won,clean,hits,max}}, typesPlayed{}, mistakeTips, lastBackup, lastSync, progressAt` (progressAt = ostatni realny postęp; służy do wykrywania nowszej kopii na Dysku).
- Nowe pola zawsze dodawaj do `defaults()` w core.js (merge uzupełni stare dane).

## Ustalenia (zachowanie programu)
- **Wygląd:** neumorfizm wg zdjęcia od Artura — tło #E3E0DC, wypukłe/wklęsłe karty, akcent różowy gradient (#D96A8C→#EBA3B5, tekst #B9456B), bursztyn #E8A33D (dziś/niepewne), stonowana zieleń/czerwień dla wyniku. Nagłówki Quicksand, treść Atkinson Hyperlegible. Bez emoji w UI, ikony SVG. Podpis pod powitaniem: „Angielski codziennie.”
- **Klawiatura wszędzie**, skróty podpisane na przyciskach (`K()`), lewy Alt + litera (AltGr zostaje dla polskich znaków). Ćwiczenie: Enter sprawdź, Shift+Enter = niepewnie, Alt+N niepewny, Alt+P podpowiedź, Alt+S odsłuchaj, Alt+U umiem to, Alt+W nie wiem, Esc przerwij; po sprawdzeniu Enter/S/U/V, Ctrl+Z cofa „Umiem to”. Pusty Enter dwa razy = „Nie wiem”. Ekran główny: Enter, S, O, G, T, D, M, B.
- **Oceny do FSRS:** źle/nie wiem = 1 (wraca w sesji i jutro); „nie jestem pewien” = 2 z limitem 2 dni; literówka, podpowiedź lub długa odpowiedź = 2; dobrze = 3; „Umiem to” = wypada z powtórek (do przywrócenia w Ustawieniach).
- **Literówki:** porównanie bez wielkości liter i interpunkcji; słowa ≥5 liter — 1 błąd, ≥10 — 2; krótsze — każdy błąd = źle. Pokazywane podświetlenie. Z AI: literówka tworząca inne słowo = błąd.
- **AI (opcjonalne):** uznaje inne poprawne odpowiedzi, wyjaśnia błędy po polsku, sprawdza zdania (Ułóż/Znajdź błąd), robi zdania do Moich słówek, analizuje dziennik błędów. Bez klucza wszystko inne działa.
- **Sesja:** bloki po `blockMin` minut, cel dzienny `goalMin`; seria dni liczy dzień z ≥5 min lub ukończoną szybką sesją. Kolejka: powtórki przemieszane typami, nowe co 3. Po dłuższej przerwie limit `maxReviewsPerDay`.
- **Typy ćwiczeń:** Słowo do zdania (vocab), Ułóż zdanie i Znajdź błąd (grammar), Dyktando (listening), Powiedz to (speaking). Zdaniowe odblokowują się dla słów z reps≥2. Poziomy grammar/listening/speaking rosną przy ≥85% z 30 ostatnich; vocab przy 80% opanowania poziomu.
- **Graj:** bez limitu; **dobre odpowiedzi nie zmieniają planu powtórek**, błędy → `due` najpóźniej jutro. XP/combo/minuty liczą się.
- **XP:** 10 za dobrą, 15 od combo 3, ×2 u bossa, 5 za trafienie w wyścigu. Poziom gracza: progi 100, potem +50 na poziom.
- **Boss tygodnia:** ≥6 trudnych elementów (błędy z 14 dni, lapses, niska stabilność), raz na tydzień (klucz = poniedziałek), wygrana = każdy element trafiony.
- **Kopia na Dysku:** folder wybrany raz (np. `G:\Mój dysk\Angielski`), zapis po każdej sesji do `angielski-postepy.json` + `kopie/angielski-RRRR-MM-DD.json` (14 ostatnich); przy starcie propozycja wczytania nowszej (porównanie `progressAt`).
- **YouGlish:** widżet `https://youglish.com/public/emb/widget.js`, `YG.Widget`, akcent z ustawień; wymagane widoczne „Powered by YouGlish.com” + linki do warunków YouTube i prywatności Google. Tylko do użytku prywatnego.
- **Statystyki:** porównania uczciwe (te same dni poprzedniego tygodnia/miesiąca), zakres najgorszy–najlepszy z pełnych okresów (średnie dzienne). Paleta umiejętności sprawdzona walidatorem: słownictwo #C2407A, gramatyka #3F5FD0, słuchanie #B06A00, mówienie #008C7A.

## Stan i plan
- [x] Etap 1 — test poziomu, Słowo do zdania, FSRS, wynik, ustawienia, kopia w pliku.
- [x] Etap 2 — rozgrzewka, Ułóż zdanie, Znajdź błąd, Dyktando, Powiedz to, kopia na Dysku Google, dźwięki, lektor, klawiatura.
- [x] Etap 3 — Graj, poziom gracza, odznaki, boss, YouGlish + Uruchom.bat, Moje słówka, Dziennik błędów, Statystyki.
- [x] Rozbudowa bazy: 1499 słów/zwrotów (A1 261, A2 324, B1 377, B2 313, C1 224), z większym udziałem techniki i nauki (życzenie Artura), oraz 140 zdań gramatycznych.
- [x] Automatyczne dobieranie słów przez AI: raz dziennie przy ekranie głównym, gdy na poziomie słownictwa zostaje <30 nieznanych słów (30 nowych, ~1/3 technika i nauka); ręcznie przyciskiem w „Moje słówka”. Słowa już będące w bazie są pomijane.
- [x] **Etap 4 — Moje teksty** (11.10.2026; AI testowane na atrapie, do sprawdzenia na prawdziwym kluczu): wklejanie tekstu / transkrypcji YouTube / plików .txt .srt .vtt (czyszczenie znaczników czasu); czytnik zdanie po zdaniu z lektorem; klik/zaznaczenie słowa lub zwrotu → panel AI (znaczenie w kontekście, tłumaczenie zdania, własne pytania); podkreślenia znane/w nauce/zaznaczone, % zrozumienia; zaznaczone słowa → karty z oryginalnym zdaniem; zdania tekstu → Ułóż/Dyktando/Powiedz to; „Ucz się tylko z tego tekstu”; postęp na tekst; teksty w kopii na Dysku. Zrobione bez „Powiedz to” ze zdań tekstu i bez % zrozumienia (zamiast tego: do nauki / w nauce / opanowane). Klawisz K na ekranie głównym. Czytnik: ←→ słowo, ↑↓ zdanie, Shift+strzałki zwrot, Enter wybierz, D dodaj/usuń, T tłumacz, S odsłuchaj, Q pytanie, Spacja czytaj na głos, L nauka, Esc.
- [ ] Wersja online / iPad — **odłożona** (11.10.2026). Artur ma PC + starego iPada Pro; podgląd jako artefakt na claude.ai nie otworzył się na iPadzie („przeglądarka nieobsługiwana”). Opcje na przyszłość: własny hosting (GitHub Pages/Netlify) + logowanie Google i zapis na Dysku; albo artefakt claude.ai (capability `db` na wspólne postępy, `sample` = AI bez klucza; ale blokuje YouTube, zewnętrzne API i mikrofon). Najpierw sprawdzić wersję iPadOS.
- [x] **Etap 5** (11.10.2026; AI testowane na atrapie): **Przetłumacz** (PL→EN, typ `translate`, umiejętność gramatyka; ocena: dokładnie = OK, inaczej AI: natural → dobrze, understandable → „zrozumiałe” (ocena 2), wrong → źle; Alt+M dyktowanie z mikrofonu; wymaga klucza; w sesjach, Graj (klawisz 7), tekstach). **Audycja** (kafelek, klawisz A): AI pisze 130–170 słów na poziomie słuchania + 4 pytania A–D (po polsku dla A1–A2), lektor czyta zdanie po zdaniu, Wolniej/Pokaż pytania, wynik do Słuchania, XP 10/pyt. +10 za komplet, tekst z zaznaczonymi odpowiedziami, „Dodaj do Moich tekstów”. **Test miesiąca** (co 30 dni, klawisz P na głównym; zaczyna od obecnego poziomu, pomija słowa w nauce; podnosi poziom, obniżenie tylko na żądanie) + wykres „Poziom w czasie” w Statystykach. **Raport tygodnia**: przy pierwszym otwarciu w nowym tygodniu (jeśli w poprzednim było ≥1 min), porównanie z poprzednim i rekordowym tygodniem; archiwum 12 tygodni w Statystykach, ←→ między tygodniami. Odznaki: Uważny słuchacz, Stały słuchacz, Sprawdzian.
- [x] Rozmowa z AI (scenki) — 11.10.2026.
- [ ] Później (pomysły): shadowing, pułapki dla Polaków, dziennik z poprawkami AI, mnemotechniki, przypomnienia, tryb ciemny.

## Baza pomysłów (do rozwinięcia — nie wdrażać bez decyzji Artura)
- **[WAŻNE — do zrobienia] Interfejs angielski (PL/EN)** (5.12.2026): przełącznik PL | EN obok zębatki ustawień (wybrany wypukły), zapamiętywany w ustawieniach. Etapami: 1) strona główna + przyciski w ćwiczeniach (~100 napisów), 2) komunikaty po odpowiedzi, 3) reszta (ustawienia, statystyki, okienka). Wyjaśnienia AI, polskie tłumaczenia i podpowiedzi zostają po polsku. Napisy do jednego słownika. Audycja = „Radio show” (nie dubluje „Listening”). Makieta strony głównej zaakceptowana (home_en.png).
- **[WAŻNE — do zrobienia] Moduł Wymowa z oceną Azure** (7.12.2026, plan zaakceptowany): „Powiedz to” zostaje w zwykłych ćwiczeniach (sprawdza tylko słowa, przeglądarka); osobny moduł Wymowa z oceną Azure Pronunciation Assessment, wzór brytyjski (en-GB), Free F0 (5 h/mies.), klucz tylko w przeglądarce jak klucz Google. Ocena po mówieniu = wersja B z makiety: kolorowe słowa (zielone/pomarańczowe/czerwone, klik = wskazówka) + jedna liczba w kółku + werdykt i lista słów do szlifu; ≥80 trafienie, 60–79 trafienie z wcześniejszym powrotem, <60 jeszcze nie; źle wymawiane słowa → Moje błędy jako „wymowa”. Poziomy W1 dźwięki · W2 krótkie zdania · W3 łączenie słów/słabe formy · W4 akcent i intonacja · W5 czytanie akapitu · W6 mówienie swobodne; awans: średnia ≥80 z 20 prób i żaden dźwięk <70; spadek <60. Test startowy ~5 min, od łatwych do trudnych: 12 słów (2 na trudny dźwięk) → 4 zdania (3–10 słów) → 3 zdania z intonacją → akapit ~30 s; adaptacyjny (stop przy <50, skrót przy >85); poziom = najwyższa część ≥70; test co miesiąc tym samym układem, inne słowa. Statystyki → zakładka Wymowa: poziom W, wykres tygodniowy (ogólny + dokładność/płynność/intonacja), mapa dźwięków, historia testów, minuty mówienia; kolumna „Mówienie” na starcie pokaże poziom W; w module pasek „3 najsłabsze dźwięki”. Krok po kroku: 3 min wymowy dziennie, najpierw najsłabszy dźwięk. Etapy: 1) klucz Azure + ocena jednego słowa (pole w Ustawieniach, kreska Wymowy zielona), 2) test startowy + poziom W, 3) ćwiczenia W1–W3 + ocena po mówieniu, 4) zakładka Wymowa w Statystykach + krok 3 min, 5) W4–W6 + test miesięczny. Czeka na klucz Azure od Artura.
- **[PLAN — zaakceptowany 8.12.2026] Kierunek: nauka zamiast wyglądu.** Zasada: zmiany wyglądu tylko gdy przeszkadzają w nauce, reszta raz w miesiącu zbiorczo. Słuchania nie rozbudowujemy (Artur słucha podcastów); swobodne mówienie odłożone; moduły zostają wszystkie. Etap 0 — tydzień próby (8–15.12): codziennie Krok po kroku + Wymowa, tylko poprawki zgłoszonych błędów, na koniec zrzut Statystyk. Etap 1 — fundamenty: (1) pomiar pamięci — zapis `retLog` od 8.12 (upd353), wykres retencji „pamiętasz X% po 1/7/30 dniach” w Statystykach gdy będą dane; (2) częstość słów — ranking NGSL (2800 słów, ~92% tekstów, CC BY-SA, GitHub) przy każdym słowie, nowe słowa od najczęstszych, w Statystykach „znasz N z 1000/2000 najczęstszych” i „pokrycie typowego tekstu X%” (liczą się słowa znane + utrwalone); (3) uzupełnienie bazy o brakujące częste słowa B1/B2 (baza ~1644, pokrywa < połowę Oxford 3000), zdania AI + kontrola AI; (4) poziom przy słowach — słowo dnia pokazuje poziom (np. „SŁOWO DNIA · B1”, dla własnych „z tekstu”); przy dodawaniu słowa z tekstu AI ustala prawdziwy poziom (A1–C1) albo „rzadkie (poza listą)”, jednorazowo też dla już dodanych; poziom widoczny wszędzie (ćwiczenie, Moje słówka); słowa rzadkie tylko na rozpoznawanie (EN→PL), bez pisania i luk; przy okazji tłumaczenie samego słowa, nie całej frazy (np. contemptuous = pogardliwy). Etap 2 — mówienie stopniowo: „Powiedz inaczej” (parafraza pisemna→mówiona, ocena AI, 2–3 inne wersje); słowo dnia (trudne słowa z Wymowy, bez powtórek 7 dni, bez transkrypcji); zejście krok niżej przy ≥4 błędach w zdaniu. Etap 3 — porządki zbiorczo: [8.12] ZASADY (lista kontrolna przy każdej zmianie): każda informacja raz; nic się nie przewija, plansza nie skacze; kolor = funkcja; stan ≠ przycisk (wypukłe klik, wklęsłe wpis, płaskie info); krótko, szczegóły na żądanie. EKRAN ĆWICZENIA ujednolicić: jeden sposób oznaczania poprawki (zielone podkreślenie) i błędu (czerwone przekreślenie) zamiast różowego słowa/miodowego tła; usunąć „Było:” w Znajdź błąd; jeden wygląd głośnika; dopiski techniczne (Długo to trwało, Następnym razem łatwiej) jako jeden mały szary znacznik; +XP miodowe; etykieta Twoja odpowiedź wyśrodkowana; makieta 3 stanów przed wdrożeniem. USTAWIENIA (makieta zaakceptowana do wdrożenia później): górny rząd Nauka | Lektor i dźwięk | Klucze i usługi (Claude, Google, Azure + modele, region, pasek nagrań, kropki stanu, Sprawdź wszystkie), dolny Ćwiczenia w sesjach | Kopie zapasowe (data raz, przyciski Zapisz teraz/Wczytaj/Folder…/Plik…, Odłącz w okienku Folder…) | Dane (jasne podpisy: Słów w bazie, Ćwiczeń w nauce, Zdobyte XP, Najlepsze combo); przyciski zawsze w prawym dolnym rogu, Usuń dane osobno po lewej; bez różowych napisów na przyciskach; etykiety UK/US płaskie; Lektor podstawowy; „Zatwierdzaj automatycznie” → „Sprawdzaj po pauzie w mówieniu”; zostawić czas przy Rozgrzewce (60 s) jeśli Artur zechce. zaległe punkty audytu (kolory Wolniej/miodowe podświetlenia, zegar wypukły, widoczne skróty, 2 systemy zakładek w Statystykach, kontrast zaznaczenia w czytniku, Graj 1–9/0, Moje słówka pół pustego panelu, 2 rzędy kropek), stała wysokość karty w pozostałych ćwiczeniach, wymowa w Moich błędach. Odłożone: swobodne mówienie W6, interfejs EN, „Sprawdź transkrypcję”, słowa z tematów Artura (ew. 20% nowych słów), dyktowanie Windows, when+Present Simple, „Który czas?”, gęstszy układ Mac.
- 2026-12-08 (upd354, v. 1.052): ocena tłumaczenia w okienku nad planszą (kolor wg wyniku: zielony/miodowy/różowy, bez obramowania, cień w kolorze tła); w okienku zdanie wzorcowe z poprawkami podkreślonymi na zielono, linia Ty z przekreśleniami, wszystkie punkty (do 6) bez powtórzeń i bez linii AI, przyciski; plansza pod spodem bez zmian (pole z odpowiedzią). AI: wariant poprawny (np. in/at the cinema) to styl, nie błąd; same style = dobrze.
- 2026-12-08 (upd355, v. 1.053): sprawdzanie AI słowa w luce ocenia całe zdanie z wpisaną odpowiedzią (było: I lived freeloaded... uznane za dobre); uznane tylko gdy zdanie jako całość poprawne (acceptable i fits). Etap 3: w Znajdź błąd ta sama informacja 3 razy (podświetlenie, Było:, ago → since) — zostawić 2; decyzja czy okienko oceny we wszystkich ćwiczeniach.
- 2026-12-08 (upd356, v. 1.054): okienko oceny we wszystkich ćwiczeniach (poza tłumaczeniem bez zdania w okienku — plansza zostaje nad nim, lżejsze przyciemnienie). Weryfikacja słów zaznaczonych w tekstach (vetTextWords, AI.vetWords, mocniejszy model): pełna jednostka do nauki (np. off → freeload off, z dokładną formą ze zdania), poprawne polskie znaczenie, odrzucenie imion/wtrąceń/błędów transkrypcji/zepsutych zdań (blockFix, do przywrócenia w Dzienniku błędów); działa przed uproszczeniem zdania, przy dodaniu i jednorazowo dla wszystkich już dodanych; znacznik c.vet.
- **Rozbiór AI tekstu** (27.11.2026, makieta: upd255/rozbior_ai.png): w czytniku „Moje teksty” przełącznik Czytaj / Rozbiór AI. AI (lepszy model, raz na tekst, wynik zapisany przy tekście) zaznacza kolorami fragmenty w danych czasach (legenda nad tekstem) i podkreśla phrasal verbs. Po najechaniu okienko „jak nauczyciel”: co to za czas i czemu tu, budowa, uwaga dla Polaka; przyciski „Lekcja …” / „Ćwicz ten czas” (przy phrasal verb: „Dodaj do słówek”). Do decyzji: co zaznaczać (czasy + phrasal verbs; ewentualnie idiomy, kolokacje) i kolor podkreślenia phrasal verbs (zamiast różowego — grafitowe kropkowane).

## Zasada układu (27.11.2026, decyzja Artura)
- **Każdy ekran mieści się w jednym oknie bez przewijania** (sprawdzać na 1366×768). Gdy treści jest więcej — gęstszy układ (kolumny), krótsze teksty, zakładki albo rozwijanie, a nie przewijanie.

## Jak wprowadzać zmiany
1. Przeczytaj ten plik i potrzebne fragmenty kodu (folder podłączony w rozmowie).
2. Zaproponuj zmianę Arturowi, poczekaj na potwierdzenie.
3. Pracuj na kopii w środowisku roboczym; sprawdź składnię (`node -e "new Function(src)"`).
4. Testuj w Chromium (Playwright) przez lokalny serwer HTTP: klikanie/klawiatura, brak błędów w konsoli, zrzuty ekranu. Rozpoznawanie mowy, YouGlish i wybór folderu da się tylko zasymulować — powiedz o tym Arturowi.
5. Wgrywanie na komputer: `device_commit_files`. **Uwaga:** ponowne wgranie z tej samej ścieżki potrafi wysłać starą wersję — kopiuj plik do nowego katalogu (np. `outputs/upd2/`) przed wgraniem i porównuj rozmiary przez `device_list_dir`.
6. Zaktualizuj ten plik.

## Historia zmian
- 13.10.2026 — czytnik: panel AI nie ma już własnego przewijania (był „uwięziony” w wysokości ekranu) — przewija się cała strona; po odpowiedzi AI (czytnik i „Dopytaj”) strona przewija się do początku nowej odpowiedzi.
- 13.10.2026 — „czas myślenia”: przerwy < 2 s między klawiszami w polu odpowiedzi to pisanie (`S.typeMs`, `thinkElapsed()`), nie liczą się do oceny szybkości (wolno/szybko, drabinka). Wyścig: zegar stoi, gdy piszesz (`typingNow()`, przygaszony), długość 60/90/120 s (`settings.raceSec`, wybór w Graj), rekordy osobno dla 90/120 (`raceBestBy`), odznaki liczą tylko 60 s.
- 13.10.2026 — limit rundy w „Graj”: `settings.playMin` (domyślnie 10) i `playQ` (25), 0 = bez; kończy się to, co nastąpi pierwsze (`S.lim`, `limitDone()` w next()/ygNext, liczy pierwsze odpowiedzi S.total). Zegar odlicza w dół, pasek rundy, licznik w nagłówku. Ekran „Runda zakończona”: Enter = kolejna runda, Esc = wróć. W menu pigułki czasu/liczby pytań, L = wł./wył. (pamięta poprzednie, `playLimPrev`). Wyścig bez zmian (60 s).
- 28.10.2026 — Poprawka: rozgrzewka (wyścig przed sesją) nie pokazuje już słów 5/5 (opanowanych) — wcześniej miała własną listę bez tego filtra.
- 02.11.2026 — Limit „Długo to trwało” rośnie z długością zdania: +3 s za każde słowo powyżej 5 (ułóż zdanie, dyktando, mówienie, tłumaczenie, czasy-tłumaczenie; `lenBonus`). Klikanie kafelków dalej liczy się jako myślenie (decyzja Artura).
- 02.11.2026 — Statystyki: trzeci zakres „Od początku” (klawisz 3, `statsData('all')`): podsumowanie od pierwszego dnia, KPI bez porównań (łącznie + średnio dziennie), wykres czasu po miesiącach (ostatnie 12), trafność umiejętności po miesiącach.
- 02.11.2026 — Ułóż zdanie: długie zdania (>10 słów) łączą słowa w kafelki wg sensu (`joinCost`): nie przez przecinek, nie z początkiem nowej części zdania (so, where, because…), chętnie „the show”, „we look up”, nazwy własne razem. Wcześniej łączyło po prostu najkrótsze sąsiednie słowa.
- 03.11.2026 — Statystyki → „Poziom w czasie”: rozwijany panel „Skąd ten poziom?” (`levelWhyHtml`, tylko odczyt): historia zmian poziomu każdej umiejętności, postęp do awansu, a z nowego logu `D().skLog[skill]` (`pushHist(skill, ok, meta)`, `histMeta`: e=łatwa wersja, r=powtórka, h=podpowiedź/niepewne, l=poziom zadania; max 200) — udział łatwych/powtórek/podpowiedzi i trafność „uczciwa”. Cel: sprawdzić, czy poziomy są zawyżone; potem ewentualnie zaostrzyć liczenie.
- 03.11.2026 — Poziomy uczciwiej (gramatyka pokazywała C1 przy realnym A1/A2): (1) w „Skąd ten poziom?” ręczne ustawienie A1–C1 (`data-setlv`, `recordLevels('manual')`); (2) awans gramatyki/słuchania/mówienia tylko przez `promoteReady`: 40 uczciwych odp. (bez łatwych, bez podpowiedzi/niepewnych, zadanie z poziomu lub wyżej) od ostatniej zmiany poziomu, ≥85%, z ≥5 różnych dni, min. 14 dni od ostatniej zmiany — dotyczy finishSession, audycji i rozmowy; (3) `estimate` (test startowy/miesiąca): poziom uznany przy ≥2 dobrych i ≥60% trafności.
- 04.11.2026 — Słowa zawsze w kontekście: `exSentHtml(w, gap)`. Wyścig/rozgrzewka: pod polskim słowem angielskie zdanie z luką ___, po odpowiedzi luka wypełniona. Listy słów (wyniki sesji „Wróci wkrótce”, lista „Umiem to” w ustawieniach — przez `itemLabel`): przykładowe zdanie pod słowem. CSS `.ex-s`, `.race-ex`.
- 06.11.2026 — Dyktando: literówki są teraz zaznaczone (wcześniej „Prawie — zaznaczone słowa” bez żadnego zaznaczenia, bo `wordEq` uznawał je za zgodne). `wordDiff` zwraca `aNear/bNear`; w zdaniu jaśniejsze tło `mark.near`, w „Ty:” falista linia `u.near`; tekst „Zaznaczone słowa mają literówki…”.
- 06.11.2026 — „Jeszcze jeden blok” po sesji nie działał, gdy plan na dziś był zrobiony (startSession kończył się tylko krótkim komunikatem). Teraz w takiej sytuacji blok dostaje 5 dodatkowych nowych (+3 ćwiczenia) — `startSession(false, 5)`.
- 06.11.2026 — Mówienie („Powiedz to”): „Dobrze” tylko gdy ≥90% zdania się zgadza (wcześniej 70% — „I did expect” przechodziło za „I didn't expect”). W ocenie: „Usłyszałem” z przekreślonymi słowami i „Wzór” z zaznaczonymi brakami. Przycisk „Powiedz jeszcze raz” (M, `retrySpeak`) — kolejne próby to trening, nie zmieniają wyniku; przy pełnej zgodności „Teraz się zgadza!” (`speakMatch`).
- 07.11.2026 — Wygląd, krok 1: tło o ton ciemniejsze (`--bg #D8D4CE`, cienie mocniejsze, `.kbd #CAC5BE`). Zasada: wypukłe tylko to, co się klika; informacje płaskie. Ekran główny: nowy panel „Dziś” (`.today2`): dzień/data/seria + pasek minut | „Plan na dziś” (lista) | przyciski — „Zacznij sesję” pełny róż (`.t2-go`), „Szybka sesja” szary błękit (`--slate #5E7898`, `.t2-quick`); „Dawno nie było” jako stopka panelu. Krok 2 (kafelki w grupach, dolna część) zrobiony i na prośbę Artura cofnięty (07.11) — nie robić bez wyraźnej zgody. Paski „Cel dzienny” i „Słownictwo” wyrównane (ta sama wysokość nagłówka, odstęp, pasek 30 px).
- 07.11.2026 — „Krok po kroku” (L, przycisk pod „Szybką sesją”): program sam układa plan 3–6 kroków (`buildGuide`): powtórki → nowe słowa (tryb SRS), najsłabsza umiejętność (najniższa `accuracy`), najczęstszy błąd z 14 dni (`mistakeGroups`), to co dawno nie było (`staleList`, Audycja przy AI), min. trochę dyktanda i mówienia; bloki gier po 6–8 zadań w trybie „graj” (nie zmieniają planu powtórek). Ekran `guide` (`renderGuide`): „Teraz: …” + dlaczego, Enter = dalej, P = pomiń krok, Esc = zakończ plan; w ćwiczeniu nagłówek „Krok po kroku · krok x z n”. Krok kończy się po kolejce (max 2× długość przy powtarzanych błędach, `guideMax`), bez okna „Blok ukończony”; `finishSession` → `guideStepDone`. Audycja: „Dalej w planie”. Na stronie głównej „Wróć do planu”, gdy plan trwa. Kafelki: Czasy nad Audycją, Statystyki i Dziennik błędów po prawej z delikatnym szarym błękitem (`.nav-tile.tint`).
- 07.11.2026 — Zasada wyglądu (Artur): wypukłe = to, co się klika; wklęsłe = to, co się wypełnia (paski celu, słownictwa itp.); informacje płaskie. „Krok po kroku” to różowy kwadrat z lewej strony przycisków startu, bok = wysokość obu przycisków (`.t2-guide`, aspect-ratio 1); „Zacznij sesję” szary (neutralny), „Szybka sesja” szary błękit. Słupki umiejętności (Słownictwo/Gramatyka/Słuchanie/Mówienie) wklęsłe (`.skill.inset`), bo się wypełniają. Wypełnienie w „korytku” `.fillbox` (odsunięte 9 px, zaokrąglone). Statystyki i Dziennik błędów: węższa 5. kolumna oddzielona cienką pionową linią (`.nav-sep`), bez opisów, tylko ikona w szarym błękicie.
- 07.11.2026 — Kalendarz na stronie głównej płaski (`.cal-flat`). „Krok po kroku” z AI (gdy włączone): `AI.guidePlan(steps, ctx)` w core.js pisze krótkie „dlaczego teraz” do każdego kroku (na podstawie poziomów, najczęstszych błędów, ostatnich słów) i proponuje temat audycji; Audycja wchodzi do planu, jeśli nie było jej od 2 dni, i startuje od razu z tematem od AI (bez ekranu wyboru). Bez AI plan działa z opisami programu.
- 07.11.2026 — Statystyki: moduły w cienkich obwódkach (wariant B wybrany przez Artura, `.stats-flat`), bez wypukłości; wypukłe tylko przyciski, wklęsłe paski/suwaki. Kolejne ekrany (Ustawienia, ćwiczenia) — tylko po porównaniu i zgodzie.
- 24.10.2026 — Mikrofon słucha do końca wypowiedzi: `Recog.listen` w trybie ciągłym, koniec po ciszy (2,5 s po ostatnim słowie; tłumaczenie i Rozmowa 3 s) albo po ponownym kliknięciu; do 8 s na rozpoczęcie; składa wszystkie fragmenty w jedno zdanie. Gdy program otwarty jako plik (file://), podpowiedź, żeby uruchamiać przez Uruchom.bat (Chrome zapamięta zgodę na mikrofon tylko na localhost).
- 20.10.2026 — Ekran po sesji: „Co dalej?” — 3 kafelki z tym, czego najdawniej nie robiłeś (`nextIdeasHtml`, `staleList(0, true)` z Wyścigiem), klawisze 1–3; gry startują od razu, moduły (Czasy, Audycja, Rozmowa, Teksty) otwierają się.
- 20.10.2026 — Licznik czasu nauki: stop od razu, gdy okno programu nie jest aktywne (`document.hasFocus`, inny program kliknięty) i po 15 s bez ruchu myszą / klawiatury (`IDLE_SEC`; filmy 60 s), także w wyścigu; dalej liczy, gdy mówi lektor, słucha mikrofon albo AI odpowiada. Zegar wyścigu staje przy nieaktywnym oknie.
- 20.10.2026 — Ułóż zdanie: AI ocenia tylko kolejność słów (`ORDER_TASK`: kafelki małymi literami, bez przecinków — nie liczy wielkich liter ani interpunkcji); uznana inna kolejność zapamiętana w `altOrd` {id: [zdania]} i przy kolejnym razie uznawana bez AI.
- 20.10.2026 — Ułóż zdanie: kursor wstawiania (`S.ins`): klik w odstęp między słowami albo ←/→ (Home/End) ustawia miejsce, następny kafelek wskakuje tam; Backspace/Cofnij usuwa słowo przed kursorem; domyślnie kursor na końcu.
- 20.10.2026 — Czasy (lista): niższe wiersze mapy czasów i kafelki lekcji (bez min-height 104) — ekran 1512 → 1340 px.
- 20.10.2026 — Kalendarz i kafelki umiejętności tej samej wysokości (stretch, kalendarz kompaktowy: dni 34 px), mniejsze odstępy na stronie (gap 26, góra 30) — dolne panele wyżej o ok. 130 px.
- 20.10.2026 — „Dawno nie było” jako niski pasek (111 → 56 px): tylko tytuł i przyciski, szczegóły (ile dni) w podpowiedzi po najechaniu myszą.
- 20.10.2026 — Karta dnia niższa o ok. 27% (254 → 186 px): dzień i data w jednej linii (`.wd-row`), trzy liczniki w jednym rzędzie (`.chips-row`), mniejsze odstępy, bez zmniejszania treści. Cel minut „/10” o połowę mniejszy. (Próba układu strony głównej na jednym ekranie — wycofana na życzenie.)
- 19.10.2026 — „Wyjaśnij” po każdej odpowiedzi, także dobrej: przycisk „Dlaczego tak? Zapytaj AI” (E). `mistakeCtx` przekazuje `ok` i opcje do wyboru (czasy, wybór z 4, partykuły); AI wyjaśnia, dlaczego pozostałe opcje nie pasują, i można dopytać.
- 19.10.2026 — Literówka liczona po słowach (`isTypoOf`): te same słowa, w 1–2 słowach drobny błąd (słowa ≥ 4 litery, 1 litera; ≥ 10 liter — 2), a wpisane słowo nie jest innym słowem z bazy (`vocabSet`). „was started” zamiast „had started” = błąd, „huose” = literówka, „horse” = błąd. Dotyczy wpisywania słów, Znajdź błąd, czasów (wpisz formę), partykuł i wyścigu.
- 19.10.2026 — „Znajdź błąd”: w informacji zwrotnej widać Twoją odpowiedź („Ty: …”, przy literówce z zaznaczonymi literami).
- 19.10.2026 — Skala 0–5 także dla zdań: „Znajdź błąd” (klucz `g:<nr>`, 3 wersje błędu liczą się razem), Czasy (`ts:<id>`, wybierz/wpisz/przetłumacz razem) i zdania z Moich tekstów i Audycji (`tx:<tekst>:<n>`, ułóż/dyktando/przetłumacz razem; migracja `wscV3`) — `scaleKey`, `scaleFamily`, `scaleName`; te same zasady, 5/5 = sprawdzian za 60–90 dni, zdania 5/5 nie wchodzą do nowych ćwiczeń. Migracja `wscV2` z kart (największe s w rodzinie).
- 19.10.2026 — Wyścig: po odpowiedzi czas stoi i widać wynik z kropkami skali. Dobrze → błysk 0,7 s i dalej, literówka → 1,3 s i dalej, błąd/pominięcie → zatrzymanie z poprawną odpowiedzią, Enter = następne słowo (`raceNext`). Kropki pod słowem, odpowiedź liczy się do skali jak w ćwiczeniach (pierwsza dnia; literówka = bez zmian; pominięcie/błąd = −1 od 2).
- 19.10.2026 — **Skala znajomości słowa 0–5** (`wsc` {id: {lv, day}}): punkt tylko za pierwszą odpowiedź dnia w dowolnym ćwiczeniu ze słowem (bez podpowiedzi i „nie jestem pewien”) → +1; literówka/podpowiedź → bez zmian; błąd → −1 od poziomu 2. 5/5 → konfetti + toast, „opanowane”: wszystkie karty słowa przesunięte o 60–90 dni (`scheduleCheck`), poprawny sprawdzian = znów 60–90 dni, błąd = 4/5. Słowa 5/5 nie wchodzą do nowych ćwiczeń ani wyścigu, liczą się w Mapie słownictwa jako opanowane. Kropki: w ćwiczeniu pod tagiem (+1/−1/„dziś już liczone”), lista „Wróci wkrótce”, Moje słówka. Migracja `wscV1` z wyników FSRS (s ≥ 30 → 4, ≥ 10 → 3, ≥ 4 → 2, powtarzane → 1).
- 15.10.2026 — **Czas nauki**: wspólny licznik (`TIME_MOD`, `addSec`) liczy też Moje teksty (reader), lekcje Czasów, testy; Rozmowa i Audycja przeniesione do niego (wcześniej osobne liczniki). Aktywny = ruch ≤ 90 s albo mówi lektor / mikrofon / AI odpowiada. Podział na dzień `days[k].secBy` {ex, talk, listen, texts, tenses, test}. `fmtDur`: do 60 min „45 min”, potem „5 h 20 min”, od 100 h „127 h” (KPI „Czas nauki”, rekordy). Statystyki: panel „Czas nauki” — razem, tydzień, miesiąc, średnio na dzień nauki, orientacyjne godziny Cambridge do następnego poziomu, podział na moduły z 30 dni (czas sprzed podziału jako szary „Wcześniej”).
- 15.10.2026 — **Mapa słownictwa** (`vocabMap`, `vocabMapHtml`): baza bez własnych słów, dla każdego poziomu A1–C1 opanowane (s ≥ 10 lub mastered) / znane / w nauce / nie było; łącznie „znasz X z 1644”; etap = poziom słownictwa i % (opanowane+znane); szacunek końca poziomu i bazy z tempa nowych słów z 14 dni (≥0,3/dzień). Panel w Statystykach pod KPI; na stronie głównej pasek „Słownictwo” zamiast paska poziomu gracza (poziom gracza w małym tekście), klik → Statystyki.
- 15.10.2026 — Zmyłki w „wybierz z 4” (słowa do 2 wyrazów): `AI.makeDistractors` — 1–2 inne formy tego słowa (gramatycznie złe) + 1–2 słowa o podobnym znaczeniu (nie to znaczenie), paczki do 10, z wyprzedzeniem (`ensureDistr` na 14 kolejnych kart), zapis `distr` {id: [3]}; gdy AI liczy — „Przygotowuję opcje…”. Bez AI `offlineDistr`: rodzina słowa (wspólny początek) + ta sama końcówka (ied/ed/ing/ly/ful/ous…). Z 4 propozycji (cloze, particle) w górę już po 2 dobrych z rzędu (wcześniej 3).
- 15.10.2026 — Wybór z 4 (`choiceOpts`): zawsze 4 opcje — dla wyrażeń z ≥3 słów 2 opcje to te same słowa w złym szyku (zamiana sąsiednich / przetasowanie), reszta: wyrażenia o tej samej liczbie słów (poziom ±0, ±1, dowolny), potem przestawienia, potem ±1 słowo. Wcześniej przy długich wyrażeniach mogła zostać tylko 1 opcja.
- 15.10.2026 — **Urozmaicenie sesji**: licznik użycia na dzień `days[k].ty` {rodzaj: n} (`bumpUse`: każda pierwsza odpowiedź wg `useKey` — tense_c/w/t → tense, choice → cloze, pvwrite → particle; moduły: race, listen, talk, texts, yg). `usage(k, 14 dni)`, `daysSinceUse(k)`. Nowe ćwiczenia: `byUsage` — najrzadsze rodzaje pierwsze, dwa najrzadsze po 2 miejsca na rundę. Powtórki: wszystkie, grupy od najrzadziej używanego rodzaju. Rozgrzewka: wyścig, chyba że był wczoraj i dziś → na początek do 5 zadań najrzadszego rodzaju (toast). Strona główna: pasek „Dawno nie było” (≥4 dni lub brak, max 2, `staleList`/`goStale`, klawisz N). Graj: znaczek „polecane” przy 2 najrzadziej używanych grach.
- 15.10.2026 — Ekran po sesji: przyciski (Jeszcze jeden blok / Zakończ) od razu pod nagłówkiem; „Umiem to” na liście „Wróci wkrótce” oznacza całą rodzinę ćwiczeń słowa. Kontrola jakości słów (`qcOldAiWords`) przy każdym starcie obejmuje niesprawdzone słowa od AI i z Rozmowy (`fromTalk`).
- 15.10.2026 — Wybór z 4 (słowo, partykuła) i wpisz partykułę: odpowiedź inna niż klucz → AI sprawdza, czy też pasuje w zdaniu (`judgeAlt` → `AI.checkAnswer`); jeśli tak — „Też dobrze!”, zapis w `altOk` {id: [frazy]}, ta fraza nie pojawia się już jako błędna opcja. `explainMistake` ma `key_ok` — ostrzeżenie o złym ćwiczeniu tylko przy key_ok = false (wcześniej pojawiało się też przy „ćwiczenie w porządku”).
- 15.10.2026 — Wyścig z czasem: przycisk „Umiem to — nie pokazuj więcej” (Alt+U, `raceKnown`): cała rodzina ćwiczeń słowa → znane, słowo znika z wyścigu, Cofnij w powiadomieniu.
- 14.10.2026 — **Zatwierdzaj automatycznie** (Ustawienia, `autoOk`, domyślnie wł.): odpowiedź identyczna z wzorcem (`isExactAnswer`: wpisz słowo, partykuła, poprawka w Znajdź błąd, czasy wpisz/tłumacz, tłumaczenie, dyktando) zatwierdza się sama po 0,3 s bez pisania (`autoCheck` w oninput). Inne sformułowania i literówki — nadal Enter.
- 13.10.2026 — **jakość zdań**: (1) prompty mówią o „Arturze”, nie „uczniu”, a `VOICE` zabrania pisania o nim w 3. osobie. (2) `AI.checkSentences` = drugie, niezależne sprawdzenie (gramatyka, naturalność, sens logiczny, zgodność określeń czasu) przed dodaniem zdań od AI: dobieranie słów (`maybeTopUp` → `qcWordItems`), „Wymyśl zdanie z AI”, dodawanie hurtem, „Więcej zdań” w Czasach (12 pisze, przepuszcza tylko poprawne, max 10; błędne opcje nie mogą też pasować). Słowa od AI sprzed kontroli sprawdzane raz w tle (`qcOldAiWords`, flaga `qcOldDone`, karta słowa `qc:1`). (3) **„Zdanie jest złe?”** (X po odpowiedzi): `AI.reviewSentence` ocenia samo ćwiczenie, proponuje poprawkę (pole do edycji, musi zawierać ćwiczone słowo/formę) albo „Wyłącz zdanie”. Zapis `fixes` {klucz: {status fixed|blocked, s, cz, pl, orig, problem, label, kind, at}}; klucze `w:<id>` (słowo — wszystkie typy), `ts:<id>` (czasy, nakładane w `tenseItems` przez `tenseFix`), `g:<nr>` (Znajdź błąd), `tx:<tekst>:<n>` (zdanie z Moich tekstów — zmieniane w miejscu), `simp:<k>`. Bazowe słowa i gramatyka nakładane przez `applyFixes` (w `registerCustom`, oryginał w `BASE_ORIG`); własne słowa zmieniane w `custom`. Wyłączenie = karty rodziny zawieszone (`susp`, termin +100 lat). Jeśli ćwiczenie było źle ocenione, karta i dziennik wracają do stanu sprzed odpowiedzi (`S.snap`). Lista „Poprawione zdania” w Dzienniku błędów z „Przywróć oryginał”. „Wyjaśnij dokładniej” ma pole `key_problem` — ostrzega, gdy błędny jest sam klucz. (4) Przegląd zdań bazowych: poprawione 8 zdań słów (m.in. *pick up me* → *pick up the kids*, *drop off you*, *take for granted*), 13 zdań w Czasach (niejednoznaczne opcje i brak sygnału), 5 w gramatyce; `fullSentence` zaczyna wielką literą; migracja `baseFixV1` czyści stare tłumaczenia poprawionych zdań.
- 13.10.2026 — **drabinka trudności** dla każdej karty: `STEPS` (cloze −1 wybór z 4 / 0 wpisz / +1 bez polskiego; order −1 część kafelków ułożona / 0 / +1 pisz z polskiego (AI-PL); dictation −1 pierwsze litery / 0 / +1 szybciej, raz; speak −1 przeczytaj / 0 / +1 z pamięci z polskiego; error −1 błąd zaznaczony / 0; particle −1 wybór / +1 wpisz (`pvwrite`); tense_c 0/+1 wpisz; tense_w −1 wybór/0; tense_t −1 wpisz formę/0; translate −1 kafelki/0). Stopień w karcie: `st`, seria `sk`, szybkie na górze `ft`. 3 dobre pierwsze odpowiedzi z rzędu (bez podpowiedzi, nie wolno) → w górę; błąd → w dół; na górnym stopniu 2× szybko (≤ połowa limitu czasu) → `masterCard` (powtórka za 21–28 dni). Widok liczony raz na kartę (`curView`/`viewItem`), znaczek stopnia w tagu, komunikat w feedbacku, podsumowanie „Postępy w trudności” na ekranie wyniku. Nowe typy widoków: `choice`, `pvwrite`.
- 13.10.2026 — AI zwraca się do Artura bezpośrednio („napisałeś…”, rodzaj męski): dopisek `VOICE` do każdego promptu systemowego w core.js (`sys()`).
- 12.10.2026 — adaptacyjna trudność zdań: `sentDifficulty` 1–5 (długość, poziom słów — 80. percentyl, zdania podrzędne/przecinki, trudne czasy); typy zdaniowe `SENT_TYPES`. `sentLvl` 1–5 (start = ogólny poziom 0–4 → o stopień niżej), `sentHist` pierwszych odpowiedzi: ≥85% z 20 → +1, ≤55% z 15 → −1, historia `sentLvlHist` (wykres w Statystykach). Nowe ćwiczenia zdaniowe sortowane `sortByDiff` (trudniejsze niż poziom+1 czekają), gry filtrują. Znaczek „ZDANIE ŁATWE/ŚREDNIE/TRUDNE”. **Uprość zdanie** (Z po błędzie/„nie wiem”; przy ≥3 błędach `sentFails` wyróżnione): `AI.simplifySentence` → tymczasowe ćwiczenie `simp:<k>` (order/dictation/translate) wstawiane jako następne, bez karty FSRS i bez dziennika; `simple` ≤60.
- 12.10.2026 — poprawka „Umiem to”: obejmuje całą rodzinę kart słowa (`knownFamily`: słowo, ord:, dic:, say:, tr:, pv:; dla czasów tnc/tnw/tnt), znane słowa nie trafiają już do nowych ćwiczeń, rozgrzewki ani gier; jednorazowa migracja starych danych (`knownFamilyV1`). Przywrócenie w ustawieniach przywraca całą rodzinę.
- 12.10.2026 — „Wyjaśnij dokładniej” (klawisz E po błędzie / „prawie” / „Też dobrze”, wszystkie typy ćwiczeń): `AI.explainMistake` → dlaczego tak, 2 przykłady w kontekście, prościej/inaczej, uważaj (pułapka Polaków); pod spodem „Dopytaj” = krótka dyskusja (`AI.discussMistake`, wielowątkowa, do 20 wiadomości). Zapis w `explains` {id|odpowiedź: {at,title,type,ctx,data,chat}} ≤150; lista „Zapisane wyjaśnienia” w Dzienniku błędów.
- 11.10.2026 — wszystkie oceny AI zwracające dane (checkAnswer, checkTypo, checkSentence, makeExamples) też przez `callJSON` — koniec błędów „nieczytelna odpowiedź” w ćwiczeniach.
- 11.10.2026 — moduł **Rozmowa** (kafelek, klawisz R): `TALK_SCENES` (8 scenek z celem + dowolny temat), AI gra postać (`AI.talkTurn` → reply/understood/goal_done; poziom wg `TALK_LEVEL` w core.js), głos (Spacja/Alt+M, opcja „wysyłaj od razu” = `talkAutoSend`) lub pisanie, pomoce: Podpowiedź (`AI.talkHint`, Alt+P), Powtórz wolniej (Alt+S), Co powiedział? (Alt+T). Koniec (Esc) → `AI.talkSummary`: zrozumiałość 0–100, cel, poprawki, zwroty → „Dodaj do nauki” (addCustom, `fromTalk`). Statystyki: XP 5/wypowiedź (max 100) +20 za cel, każda wypowiedź do umiejętności Mówienie (zrozumiana/niezrozumiana), minuty. `convos` [{at,id,title,lvl,turns,avgWords,hints,goal,score,msgs (tylko ostatnie 20)}] ≤100. Odznaki: Pierwsza rozmowa, Dogadam się.
- 11.10.2026 — dział **Czasy** (kafelek, klawisz C): js/tenses.js (`TENSES` 11 czasów z opisem/budową/sygnałami/osią czasu, `TENSE_PAIRS` 5 porównań, `TENSE_RAW` 147 zdań w formacie `tekst [podstawa=poprawna/alt|błędna|błędna|błędna]|pl|sygnał|dlaczego`, dopisywać na końcu czasu). Ćwiczenia: `tnc:` wybierz (1–4), `tnw:` odmień (wpisz; skróty n't/'ll itd. rozwijane), `tnt:` przetłumacz (AI z naciskiem na czas). Kolejność: tnc → po 2 powtórkach tnw → potem tnt. Dane: `tenseOpen` (otwarte lekcje — ich zdania wchodzą do codziennych sesji), `tenseHist` {czas:[0/1]}, `tenseExtra` {czas:[zdania od AI]} (`AI.makeTenseItems`). Mapa czasów = opanowane/w nauce/nowe + trafność. `window.__app` = haki do testów.
- 11.10.2026 — phrasal verbs: js/words-pv.js (`WORDS_PV`, 145 nowych, razem ok. 195), format `take off#clothes|…` = drugie znaczenie (id `take-off-clothes`); nowa gra/ćwiczenie „Dobierz partykułę” (typ `particle`, id `pv:<słowo>`, umiejętność słownictwo, klawisze 1–4, Graj klawisz 8, YouGlish → 9). Baza: 1644 słów.
- 11.10.2026 — poziomy słów sprawdzone z Oxford 3000/5000 (github.com/ittuann/The-Oxford-5000-Word-Lists): 468 zmian przez `WORD_LEVEL_FIX` na końcu words-extra.js (id → poziom), stosowane w words.js. Wynik: A1 407, A2 309, B1 227, B2 302, C1 254. 363 słowa spoza listy bez zmian. Przy rozbudowie bazy uzupełniać głównie B1.
- 11.10.2026 — AI zwraca dane przez narzędzie ze schematem (`AI.callJSON`, tool_choice) zamiast tekstu JSON — naprawia „nieczytelną odpowiedź”. Audycja: twarde zasady na poziom (`LISTEN_SPEC` w core.js: długość, max średnia długość zdania A1 9 / A2 13 / B1 17 / B2 22 / C1 30 słów — przy przekroczeniu jedna poprawka), tempo lektora A1–C1: 0,8 / 0,9 / 1 / 1,05 / 1,1×.
- 11.10.2026 — etap 5: Przetłumacz, Audycja, test miesiąca z wykresem poziomu, raport tygodnia.
- 11.10.2026 — etap 4 „Moje teksty” + automatyczne dobieranie słów przez AI; `AI.call` ma parametr limitu czasu (dłuższe zadania 25–90 s).
- 10.10.2026 — rozbudowa bazy do 1499 słów i 140 zdań gramatycznych (words-extra.js).
- 10.10.2026 — etapy 1–3; poprawki: obsługa klawiatury, „Nie wiem” (2× Enter), literówki (przestawienie = 1 błąd, podświetlenie, AI), dźwięki i tempo lektora, lista głosów odświeżana, zapis trafności umiejętności dzień po dniu, Uruchom.bat otwiera Chrome.
- 08.11.2026 — Ocena tłumaczenia przez AI (`judgeTranslation`): całkowicie ignoruje wielkie litery i interpunkcję (nie wspomina o nich), porównuje dokładnie słowa Artura (nie twierdzi, że czegoś brakuje, jeśli jest; jego sformułowanie, np. „When” zamiast „After”, jest OK), wymienia tylko rzeczywiste różnice. Gdy odpowiedź była podyktowana (`S.spoken`), AI wie, że krótkie słowa mógł przekręcić mikrofon.
- 09.11.2026 — Strona główna: powiadomienia na dole (Zabezpiecz postępy, Test miesiąca, Boss tygodnia) są krótkie i stoją obok siebie w jednej linii (`.notes-row`); pełny opis w podpowiedzi po najechaniu.
- 09.11.2026 — Nowe słowa: niższe poziomy (A1) przeplatane po jednym ze słowami bieżącego poziomu (`newPool`, roundRobin), zamiast na samym końcu kolejki. Znane słowa Artur oznacza „Umiem to” (cała rodzina słowa). Wyższe poziomy po wyczerpaniu tych.
- 09.11.2026 — „Przegląd A1” (ekran `sweep`, `startSweep(lvl, from)`): porcje po 40 jeszcze nieznanych słów poziomu (bez karty), polskie słowo + zdanie z luką, wpisujesz; dobrze/literówka → Enter = „Umiem — nie pokazuj” (cała rodzina słowa jako znana), N = do nauki (`playMiss`); źle/nie wiem → do nauki. Wejście: Graj (klawisz P) i przycisk „Przegląd” przy niższych poziomach na mapie słownictwa w Statystykach. Czas liczy się jak ćwiczenia.
- 10.11.2026 — „Rozszerz temat” (R po odpowiedzi, przy włączonym AI): `AI.topicPack` (core.js) wybiera temat z ćwiczenia (słowo/konstrukcja) i daje: omówienie (about, contrast), 5 przykładów (z odsłuchem), pułapki, 8 ćwiczeń (3 cloze, 2 translate, 2 order, 1 dictation; po kontroli jakości `qcWordItems`) i scenkę rozmowy. Dane w `D().topics[tid]` (max 40), elementy jako `tp:<tid>:<n>` (`topicItem`). Ekran `topic`: Enter = ćwiczenia (tryb „graj”, błędy → powtórki, max 2× długość), G = rozmowa z AI (scenka tematu; po rozmowie „Wróć do tematu” T), Esc = powrót do przerwanego ćwiczenia (sesja wstrzymana i wznowiona).
- 10.11.2026 — Ułóż zdanie: ułożone kafelki znikają (bez dziur), numerki w kafelku, krótsza podpowiedź o strzałkach; pod kreską (`.ctl-sep`, z odstępem) jeden rząd przycisków `.ctl-row`: Zgaduję | Cofnij ⌫ · Podpowiedź · Umiem to · Nie wiem | Sprawdź (delikatnie różowy). „Umiem to” = Alt+Enter (Alt+U dalej działa) we wszystkich ćwiczeniach.
- 10.11.2026 — Ułóż zdanie: gdy wszystkie kafelki są ułożone dobrze, sprawdza samo po 0,35 s (`orderAutoCheck`, to samo ustawienie „Zatwierdzaj automatycznie”). Przy złym ułożeniu czeka na Enter (można poprawić).
- 10.11.2026 — Karta ćwiczenia: rodzaj ćwiczenia („SZYK ZDANIA · A2 · …”) jako płaski tytuł z lewej u góry, kropki znajomości z prawej (`.ex-top`); w innych ekranach z `.tag.inset` (test, audycja, filmy) też płaski tytuł z lewej.
- 10.11.2026 — Wspólny dolny rząd przycisków we wszystkich ćwiczeniach (`unifyControls` po wyrenderowaniu fazy odpowiedzi): przenosi Zgaduję + przyciski z wierszy z #known/#idk/#check/#undo/#skip do `.ctl-row` pod kreską; Sprawdź na końcu, delikatnie różowy. Przyciski odsłuchu/wolniej itp. zostają przy treści.
- 10.11.2026 — Ekran oceny: pod kreską jeden rząd równych przycisków (`.ctl-row.eq`, 158 px): Wyjaśnij (E) · Uprość (Z, różowa kropka po ≥3 nieudanych próbach zamiast podświetlenia i osobnego zdania) · Filmy (V) · Umiem to (Alt+Enter, U dalej działa) · Dalej (Enter, delikatnie różowy). „Rozszerz temat” przeniesione na dół panelu Wyjaśnij (R dalej działa od razu). „Zdanie jest złe?” = czerwona chorągiewka w prawym dolnym rogu karty (X). Literówka: od 6 liter dopuszczalne 2 pomyłki (`isTypoOf`), o ile wpisane słowo nie jest innym prawdziwym słowem.
- 10.11.2026 — Rozszerz temat: po R najpierw wybór (`renderTopicPick`): 1 = słowo z ćwiczenia, 2 = gramatyka tego zdania (czas + konstrukcja na tym przykładzie), 3 = własny temat (pole). `AI.topicPack(ctx, lvl, focus)`. Każdy wybór to osobny temat (`topicIdFor(id|klucz)`), gotowe oznaczone „✓ już przygotowany”. Na ekranie tematu „Inny temat z tego zdania” (I). R działa w ocenie od razu (przycisk jest w panelu Wyjaśnij).
- 10.11.2026 — „Trudne” (T w ocenie, przełącznik `toggleHard`): karta dostaje `hard` — jeśli było „Dobrze”, odpowiedź przeliczona jak „Prawie” (g=2, bez awansu, ze snapshotu `S.snap`); przerwy o połowę krótsze (`hardProgress`); znacznik schodzi sam po 3 dobrych odpowiedziach w różne dni (bez podpowiedzi/Zgaduję), zerowany przy błędzie. Trudne idą pierwsze do Bossa tygodnia, w „Krok po kroku” jest krok „Trudne” (≥3), w Dzienniku błędów lista „Oznaczone jako trudne” z „Ćwicz trudne” i „Zdejmij”.
- 10.11.2026 — Przegląd przy każdym poziomie na mapie słownictwa (kolumna po prawej). Poziomy niższe niż bieżący: nieznane → do nauki (`playMiss`); bieżący i wyższe: nieznane zostają w zwykłej kolejce nowych słów i są zapamiętane w `D().swept`, żeby nie wracały w kolejnych przeglądach.

### 10.11.2026 — Aktywność narastająca
- Mapa aktywności w Statystykach startuje od pierwszego tygodnia nauki i rośnie tydzień po tygodniu; kratki dopasowują się do szerokości bloku (max 26px), nad nimi nazwy miesięcy.
- Po roku: ostatnie 12 miesięcy + przyciski z latami („12 mies.”, 2025, 2026…).
- Kratki dni mają cienki szary obrys (puste dni przezroczyste z obrysem), tygodnie oddzielone cienką pionową kreską.

### 10.11.2026 — Phrasal verbs w mapie słownictwa
- Pod poziomami (za cienką kreską) wiersz „PV”: pasek postępu phrasal verbs (opanowane/znane/w nauce), licznik, przyciski „Ćwicz” (gra Dobierz partykułę) i „Przegląd” (przesiew samych phrasal verbs; nieznane z poziomów niższych niż bieżący → do nauki).
- Phrasal verbs nadal liczą się też w swoich poziomach.
- Zamiast kresek między tygodniami: schodkowa granica miesięcy (biegnie po granicy dni, bo miesiąc zaczyna się w środku tygodnia).

### 10.11.2026 — Wersja online + stan Dysku na stronie głównej
- Program na GitHub Pages: https://arturszygulski.github.io/angielski2/ (repo arturszygulski/angielski2; wysyłane tylko index.html, css, js, .nojekyll). Każda poprawka idzie na dysk D i na GitHub.
- Wczytywanie kopii z Dysku pokazuje przyczynę błędu (brak angielski-postepy.json w folderze / plik nieczytelny).
- Strona główna: przycisk „Dysk Google” z kropką — zielona = synchronizacja działa (w podpowiedzi folder i czas ostatniego zapisu), czerwona = niepodłączony / brak zgody („Połącz z Dyskiem”) / błąd zapisu / przeglądarka nie obsługuje.

### 10.11.2026 — Dwa modele AI
- `settings.model` (szybki, domyślnie claude-haiku-5-5): sprawdzanie odpowiedzi, literówki, rozmowa (talkTurn/talkHint), zdania do słówek, tłumaczenia, audycje, czasy, uproszczenia.
- `settings.modelSmart` (domyślnie claude-sonnet-5-5; puste = wszystko na szybkim): explainMistake, discussMistake, askAboutText, explainPhrase, topicPack, judgeTranslation, talkSummary, reviewSentence, guidePlan. Mechanizm: `smart(fn)` w core.js ustawia flagę tylko na synchroniczny start zapytania (`pickModel()`).
- Ustawienia: pola „Model szybki” i „Model do wyjaśnień”; „Sprawdź połączenie” testuje oba.
- Szacunek kosztu przy codziennej nauce: ok. 2–4 $/mies. (Haiku 0,10/0,50 $, Sonnet 2/10 $ za 1M tokenów).

### 10.11.2026 — Opisy pod ikonką „i”
- Akapity z klasą `.desc` są ukryte; w prawym górnym rogu modułu (`.set-card`, `.panel`, `.list-card`) pojawia się okrągła wypukła ikonka „i” (`.info-btn`, wciśnięta = różowa), która pokazuje/chowa opis. Robi to `infoize()` przez MutationObserver na #app — wystarczy dodać klasę `desc` do akapitu.
- Na razie: Ustawienia (Dysk, AI ×2, Filmy, Kopia w pliku — data ostatniej kopii zostaje widoczna), Moje słówka (Dodaj wiele naraz, Twoje słowa), Moje teksty (Dodaj tekst).

### 10.11.2026 — Płaskie moduły wszędzie + głośnik przy zdaniu
- Zasada wizualna rozszerzona: `.set-card`, `.ex-card`, `.list-card` (Ustawienia, ćwiczenia, Moje słówka/teksty, Audycja itd.) płaskie z obrysem 1.5px #BDB6AD; Combo w nagłówku ćwiczenia to sam różowy napis.
- „Odsłuchaj zdanie” → mała okrągła ikonka głośnika na początku zdania (`speakIcon()` po renderze; klawisz S / Alt+S bez zmian, w podpowiedzi).
- Trudne po „Dobrze” cofa kropkę dnia (D().wsc z S.snap) i komunikat o trudności.

### 10.11.2026 — Mówienie: powtórka przed oceną
- „Powiedz to”: po nagraniu program najpierw pokazuje „Usłyszałem: …” (przekreślone/podkreślone różnice) — Spacja/M = nagraj jeszcze raz (próba się nie liczy), Enter/„Sprawdź” = oceń ostatnią próbę. Gdy całe zdanie się zgadza — ocena od razu. `S.spPend`, `confirmSpeak()`; czas odpowiedzi liczony od pierwszej próby.
- Tłumaczenie mówione już wcześniej tylko wpisywało tekst w pole (bez oceny) — można poprawić ręcznie lub nagrać ponownie, potem Enter.

### 10.11.2026 — Trzy miejsca na program
- Każda zmiana idzie do: D:\MOJE\ANGIELSKI NAUKA (komplet), GitHub arturszygulski/angielski2 (tylko index.html, css, js — repo publiczne) i G:\Mój dysk\postepy angielski app\program (komplet, zapas na Dysku Google; obok leżą kopie postępów).

### DO ZROBIENIA (odłożone 11.11.2026 — decyzja Artura po poważnych testach)
1. **PWA** — manifest, ikonka, service worker (praca offline): instalacja jako aplikacja na iPadzie (Safari → „Do ekranu początkowego”, przy okazji brak kasowania danych po 7 dniach), Androidzie i PC (Chrome/Edge „Zainstaluj”). Koszt 0 zł, ok. 1 h.
2. **Synchronizacja przez konto Google** (Google Drive API, logowanie Google) — wspólne postępy na PC, iPadzie (iPad Pro 2. gen 12,9", Safari), Androidzie i w każdej przeglądarce (Firefox/Brave nie mają zapisu do folderu). Wymaga od Artura założenia projektu w Google Cloud (~10–15 min, prowadzę krok po kroku). Obecna kopia do folderu zostaje jako zapas.
3. **Angielski interfejs (odłożone 15.11.2026)** — przełącznik w Ustawieniach „Interface language: Polski / English”. Po angielsku napisy interfejsu (przyciski, menu, nagłówki, statystyki, ustawienia, komunikaty); po polsku zostają tłumaczenia słów/zdań, objaśnienia gramatyki i komentarze AI. Skróty klawiszowe bez zmian. Ustalone nazwy: „Krok po kroku” → **Step by step**; „Listening” może być dwa razy (Audycja i umiejętność); „Umiem / Umiem to” → **I know it** wszędzie; „Nowe słowa” w planie ewentualnie „New words to learn”. Etapy: 1) strona główna, nawigacja, nagłówki; 2) ćwiczenia i sesja; 3) Statystyki, Moje słówka, Moje teksty, Tłumacz z AI; 4) Ustawienia, gry, Czasy, Rozmowa, Audycja.
- Odrzucone na razie: natywne aplikacje ze sklepów (Apple 99 $/rok, Mac, recenzje) — za dużo zachodu dla programu na własny użytek.
- Na iPadzie sprawdzić: mikrofon w Safari (dyktowanie Siri musi być włączone), wygląd na 12,9".

### 11.11.2026 — Zapas na wypadek błędu modelu do wyjaśnień
- „Nieznany model” przy Wyjaśnij: gdy model do wyjaśnień zwróci 400/404, `aiFetch` w core.js ponawia to samo zapytanie na szybkim modelu (Haiku) — wyjaśnienie zawsze przychodzi. „Sprawdź połączenie” pokazuje dokładną odpowiedź API dla modelu do wyjaśnień; komunikaty błędów modelu zawierają treść błędu z API.

### 11.11.2026 — Który model odpowiedział
- Znaczek AI pokazuje model: „AI · Sonnet” / „AI · Haiku” (szary dopisek, pełna nazwa w podpowiedzi). Miejsca: komentarze AI w ocenie odpowiedzi, panel Wyjaśnij (+ każda odpowiedź na dopytanie), nagłówek Rozszerz temat, Ocena po rozmowie. `AI.lastModel()`/`AI.lastAt()` z `aiFetch` (uwzględnia zapas na szybkim modelu); `aiTag(m)`, `mdlTag(m)` w app.js. Stare zapisane wyjaśnienia nie mają znacznika.
- 11.11.2026: przełącznik „Lepszy model do wyjaśnień” w Ustawieniach → AI (`settings.smartOn`, domyślnie włączony). Wyłączony: wszystko na modelu szybkim, pole „Model do wyjaśnień” ukryte, ale nazwa zapamiętana.

### 11.11.2026 — Nowy Dziennik błędów
- Błędy „otwarte” / „opanowane”: `mistakeOpen(m)` — zamknięty, gdy element dostał dobrą odpowiedź (kind ok) innego, późniejszego dnia (`D().okAt[id]`, ustawiane w applyOutcome). Stare wpisy bez okAt: heurystyka z karty (powtórka innego dnia z odstępem > 1 dzień albo „Umiem to”).
- Góra: liczba otwartych, opanowanych, zakres; duży przycisk „Powtórz otwarte” (Enter, max 20).
- Zakładki: Wzorce | Trudne (N) | Wyjaśnienia (N, bez duplikatów, do 30) | Poprawione zdania (N); zakres 7 dni / 30 dni / wszystko (`mzTab`, `mzRange`).
- Wzorce w zwartych wierszach (otwarte / wszystkie elementy, trend, pasek otwartych, „Ćwicz” 1–9 tylko z otwartych). Klik rozwija listę elementów z datą, rodzajem ćwiczenia, Twoją odpowiedzią przekreśloną i znaczkiem otwarte/opanowane ✓. Grupy: „Konkretne wzorce” (Mylisz/Gramatyka/Czasy/Phrasal) i „Obszary”.
- logMistake: przy mylonych słowach i złym słowie zapisuje „Twoja odpowiedź → poprawna (pl)”.
- Płaskie moduły, klikalne wyjaśnienia wypukłe (`.mz` w CSS).

### 11.11.2026 — Zapytaj AI
- Okrągły przycisk „AI” w prawym dolnym rogu na każdym ekranie (poza powitaniem i testem poziomu); skrót Alt+Q (albo „?”, gdy kursor nie jest w polu). Panel z prawej (`#qaPanel`, `QA`, `renderQA`), ekran pod spodem zostaje; Esc zamyka; gdy panel otwarty, skróty programu nie działają; czas w panelu nie liczy się do czasu odpowiedzi.
- Kontekst domyślnie wyłączony: w ćwiczeniu przycisk „+ dołącz bieżące zdanie” (przed odpowiedzią zdanie z luką, AI ma nie zdradzać słowa; po odpowiedzi pełne), znaczek z × odłącza.
- `AI.askFree` (model do wyjaśnień), mikrofon po polsku (Alt+M; `Recog.listen` przyjmuje `lang`).
- „Dodaj słowa do nauki”: `AI.chatWords` (szybki model) → lista z ptaszkami → nowe słowa do Moich słówek (`addCustom`, fromChat), słowa z bazy → `playMiss` (najbliższa sesja).
- „Zrób z tego ćwiczenia”: Rozszerz temat z rozmową jako kontekstem (`mistakeContext` obsługuje `c.free`); powrót do przerwanego ćwiczenia.
- Rozmowy zapisują się w `D().aiChats` (max 50); Dziennik → zakładka „Rozmowy z AI” (rozwijane, „Kontynuuj”).
- Poprawka: znaczek modelu w Rozszerz temat brał model z kontroli jakości (Haiku) zamiast z topicPack.
- 11.11.2026: formatowanie odpowiedzi AI wszędzie — **pogrubienie** i *kursywa* (qaFmt) w: komentarzach AI przy ocenie, panelu Wyjaśnij (why, watch, dopytywanie), Wskazówkach od AI, pytaniach o tekst (Moje teksty), Rozszerz temat (about, contrast, pitfalls), Ocenie po rozmowie. W promptach: `FMT_TXT` (odpowiedzi tekstowe) i `fmtJ(pola)` (JSON — formatowanie tylko w polach z wyjaśnieniem, nigdy w zdaniach do ćwiczeń).
- 11.11.2026: Filmy po odpowiedzi → mała okrągła wypukła ikonka (jak głośnik) w lewym dolnym rogu karty (`.yg-ic`, id ygBtn, klawisz V bez zmian), naprzeciw flagi; rząd przycisków krótszy. Przycisk „AI” w rogu ekranu → dymek z napisem AI (bez znaku zapytania).
- 11.11.2026: poprawka — po teście miesiąca od razu wracało do strony głównej: Enter z ostatniego pytania (słuchanie) „przechodził” na ekran wyniku i zamykał go. Pole odpowiedzi w teście zatrzymuje teraz propagację Entera, a ekran wyniku ignoruje klawisze przez pierwsze 0,6 s.
- 11.11.2026: Statystyki → „Wynik ostatniego testu” (obok „Zrób test teraz”) pokazuje ponownie ekran wyniku testu miesiąca z historii poziomów (`showLastTest`); % poprawnych zapisuje się od teraz (`acc` w levelHist). „Obniż” dostępne tylko, gdy po teście nie było innych zmian poziomu.

### 11.11.2026 — Kolumny umiejętności z pasami A1–C1
- Strona główna: każda kolumna (Słownictwo, Gramatyka, Słuchanie, Mówienie) ma 5 pasów A1–C1 oddzielonych cienkimi liniami; pełne pasy do bieżącego poziomu, w bieżącym pasie postęp. U góry: nazwa, poziom, krótki opis; szczegóły w podpowiedzi (title).
- Słownictwo: % słów bieżącego poziomu (mastery). Gramatyka/Słuchanie/Mówienie: postęp do awansu = najsłabszy z warunków (odpowiedzi /40, trafność /85%, dni nauki /5, 14 dni od zmiany); „najwyższy poziom” na C1. Bez C2 (brak treści C2).
- 11.11.2026: pasy wypełniają się KAŻDY OSOBNO. Słownictwo: % słów danego poziomu (znane + opanowane, jak w Mapie słownictwa). Gramatyka/Słuchanie/Mówienie: `D().skLv[sk][poziom] = [odpowiedzi, dobrych]` (tylko „uczciwe”: bez łatwiejszych wersji i podpowiedzi), pełny pas = 40 odpowiedzi × trafność/85%. Liczniki trwałe (pushHist), na start z historii skLog (`skLvInit`). Przy pasie widać „A1 · 31%”.

### 12.11.2026 — Nowa strona główna
- Nagłówek: zamiast logo i „Cześć, Artur” moduł **Słowo dnia** (`wodPick/wodHtml/wodPractice`): słowo z otwartych błędów albo oznaczone jako trudne („sprawia Ci trudność”), inaczej najsłabsze z nauki („warto utrwalić”) albo nowe z poziomu; stałe przez dzień (`D().wod`). Tłumaczenie, zdanie z pogrubionym słowem, głośnik, „Ćwicz” (W) = krótka sesja: zdanie, dyktando, mówienie, tłumaczenie, szyk.
- Usunięty chip „Poziom B1”. Dysk Google i AI jako przełączniki on/off jeden pod drugim (`.sw`, zielony = działa, czerwony = nie; wklęsła ścieżka bez poświaty, gałka z cieniem); kliknięcie jak dotąd.
- Zamiast dnia/daty/minut: **„Twój tydzień vs poprzedni”** (`weekHtml`): minuty, nowe słowa, zamknięte błędy — ostatnie 7 dni vs 7 wcześniej, ze strzałkami; wyrównane z „Planem na dziś”.
- „Dawno nie było” jako linki pod przyciskami startu (od lewej krawędzi Krok po kroku), klawisz N bez zmian.
- **Cel dzienny** na całą szerokość: „Cel dzienny 15 min” + pasek jasnoniebieski→niebieski (postęp w podpowiedzi).
- Usunięte: rząd pasków „Cel dzienny %” i „Słownictwo 94 z 1644…”, notka „Zabezpiecz postępy” (to samo mówi przełącznik Dysku).
- Szybka sesja z niebieskim obrysem (słabsza niż Zacznij sesję). Kafelki nawigacji bez podpisów (opis w podpowiedzi po najechaniu).
- Kalendarz: Pn–Pt szare, So–Nd różowe; dzisiaj — pełne niebieskie kółko.

### 12.11.2026 — Haczyk pamięciowy
- Po błędzie / „Nie wiem” przy słowach (cloze, choice, particle, pvwrite) przy poprawnej odpowiedzi mała ikonka żarówki (`hookIcon`; cień w odcieniu tła komunikatu, nie szary). Klik albo H → okienko z dzióbkiem (`hookToggle/hookRender`): haczyk (qaFmt), znaczek modelu, „Inny” (AI daje nowy, nie powtarza poprzednich), „Mój” (własne skojarzenie, ma pierwszeństwo). Esc / × / klik obok zamyka.
- `AI.memHook` (model do wyjaśnień): logika partykuły, polskie skojarzenie, obraz albo „fałszywy przyjaciel”; ok=false, gdy brak dobrego pomysłu → ikonka znika. Generowany w tle zaraz po błędzie, zapamiętany w `D().hooks[wordId]` (raz na słowo).
- Słowo dnia: ta sama ikonka obok „Ćwicz”.
- 12.11.2026: Filmy (YouTube) przeniesione z rogu karty na początek zdania, przed głośnik (`speakIcon` przenosi #ygBtn, klasa `spk-ic yg-in`, ikona 22 px). Klawisz V bez zmian.
- 12.11.2026: ikonka Filmów — czerwony prostokąt (#C2584A) z białym trójkątem w środku przycisku, żeby odróżniała się od głośnika.
- 12.11.2026: żarówka haczyka także po DOBREJ odpowiedzi (słowa, choice, phrasal verbs) — po kliknięciu AI przygotowuje haczyk. Od razu w tle tylko po błędzie, „Nie wiem”, „Prawie”, „Zgaduję” albo „Trudne”.

### 12.11.2026 — Nowy ekran końca sesji
- Kolejność: nagłówek (cel ✓ / ile zostało) → komunikaty Boss/awans/odznaka → płaski moduł wyniku w jednej linii (minuty, XP, % poprawnych, combo, nowe słowa + ćwiczenia, „Umiem to”, trafienia w rozgrzewce, seria) + niebieski pasek celu dziennego z podpisem → „Z czym był kłopot” (etykieta rodzaju ćwiczenia, żarówka haczyka przy słowach, „Umiem to”) → „Dziś nowe” (nowe słowa z tłumaczeniem; oznaczone „Umiem to” w sesji i na tym ekranie z „cofnij” — słowo wraca do nauki od jutra; trudniej następnym razem; opanowane) → przyciski (Jeszcze jeden blok B / Zakończ Enter) → linijka „Albo spróbuj: …” (klawisze 1–3).
- `S.knownIds` liczone w markKnown (cofnięcie z toastu usuwa). Płaskie moduły z obrysem (`.rs`), bez pomarańczowego płomyka.

### 12.11.2026 — Poziom gracza: droga do Mistrza
- Statystyki → „Poziom gracza” (`playerLevelHtml`): duży poziom + ranga (co 10 poziomów: Nowicjusz, Uczeń, Bywalec, Znawca, Ekspert, Mistrz = 50), pasek całej drogi 1→50 (równo po poziomach) z kreskami 1/10/20/30/40/50 i datami osiągnięcia, znacznik „Ty”, „Za Tobą: XP · poziomy”, „Przed Tobą do Mistrza: ~XP · poziomy”, pasek do następnego poziomu, rozwijana „Historia poziomów” z datą każdego poziomu.
- Daty: `D().plDates[level]` — przy pierwszym uruchomieniu odtworzone z XP zapisanego w dniach (`days[].xp`; XP sprzed zapisywania liczony do pierwszego dnia), potem zapisywane na bieżąco (`progress()`). Moduł płaski, pasek różowy (zamiast pomarańczowego).
- 12.11.2026: droga poziomów jako KROPKI zamiast paska — rząd na rangę (Nowicjusz 1–9, Uczeń 10–19, Bywalec 20–29, Znawca 30–39, Ekspert 40–49, Mistrz 50); kropka osiągnięta = różowa, bieżąca z obwódką; najechanie (albo Tab) → dymek „Poziom N — data”.
- 12.11.2026: usunięta rozwijana „Historia poziomów” (daty są w dymkach kropek).

### 12.11.2026 — Statystyki: nowy układ (upd128)
- `renderStats` przebudowane na 3 sekcje z nagłówkami: **Ten tydzień/miesiąc/Od początku** (zależne od zakładek), **Postęp**, **Historia**. Wszystkie moduły płaskie (`.st-f`, obrys 1.5px #BDB6AD).
- Sekcja okresu: zdanie-wniosek + 5 KPI w jednym module (`kpiFlat`, `kpiTotal`: czas, XP, trafność, nowe słowa, „Razem od początku”/„Dni nauki”) z pigułką zmiany i „poprzednio X”; bez suwaków. Obok wykresu minut: trafność wg umiejętności jako 4 paski (`skillAccHtml`), przełącznik „w czasie” pokazuje dawny wykres linii (`accBoxHtml`, `stAccLines`).
- Postęp: Mapa słownictwa; „Poziom w czasie” + poziom zdań + test miesiąca + „Skąd ten poziom?” obok Poziomu gracza; „Powtórki w najbliższych dniach” jako jedna linia (`forecastLine`, „brak…” gdy pusto).
- Historia: Aktywność obok Rekordów (`recordsFlat` — tylko rekordy z wartością); Raporty jako kompaktowa tabela (`reportsTable`, 4 ostatnie + „pokaż wszystkie”, `stRepAll`); Odznaki (`badgesFlat`, `badgeChip`, `badgeProg`): zdobyte jako jednakowe płaskie różowe kafelki 58px, „Następne do zdobycia” 3 najbliższe z postępem, „wszystkie” rozwija resztę (`stBdAll`).
- Usunięty osobny moduł „Czas nauki” (`timeHtml` zostaje w kodzie, nieużywany). Mobile: nagłówek z zakładkami się zawija.

- 12.11.2026 (upd129): strona główna — „Szybka sesja” bez obrysu.
- 12.11.2026 (upd130): mówienie — przycisk „Pomiń” bez dopisku (dopisek w dymku), większe odstępy między przyciskami pod kartą (gap 24px).
- 12.11.2026 (upd131): odstępy między przyciskami pod kartą 72px (poziomo), zawijanie przy wąskim ekranie.
- 12.11.2026 (upd132): odstęp 72px między przyciskami „Umiem to / Nie wiem / …” we wszystkich rodzajach ćwiczeń.
- 12.11.2026 (upd133): poprawka odstępów — przyciski ćwiczeń są przenoszone przez `unifyControls` do `.ctl-row`, więc odstęp ustawiony tam: 18px (5+ przycisków, mieści się w jednym rzędzie), 48px gdy mniej przycisków (np. mówienie); zawijanie gdy brak miejsca. Inline gap w wierszach przywrócony do 14px.
- 12.11.2026 (upd134): po limicie (Graj z limitem) i po końcu czasu Szybkiej sesji — „Poprawka błędów”: słowa źle wpisane w tej sesji, które jeszcze nie wróciły poprawnie, wracają raz każde (`startFinishing`, `S.finishing`, `S.finN`); ponowny błąd nie dokłada powtórki (wróci w SRS). Nagłówek „Poprawka błędów · n/N”.
- 12.11.2026 (upd135): Poziom gracza — nazwa rangi (np. Bywalec) antracytowa bold zamiast różowej, także w wierszu kropek.
- 12.11.2026 (upd136): przygaszone kolory umiejętności i akcentów wszędzie: Słownictwo #C8607F (było #C2407A), Słuchanie #C39046 (#B06A00), Mówienie #789E66 (#008C7A), Gramatyka #5E7898 (#3F5FD0); też #A9B8EC→#AEBBCB, #2B4296→#3E5677, „w nauce” #E0A145→#D3A35C.
- 12.11.2026 (upd137): Statystyki — pod KPI dwa moduły: „Minuty” 1/3 (barsHtml z `sd.h`=118) i „Trafność według umiejętności” 2/3 (`.acc2`): paski okresu z przerywaną kreską = średnia od początku (`skillAccHtml`, ukryta w „Od początku”) | wykres „w czasie” (`linesHtml(mode, true)` — kompaktowy, bez podpisów końców). Przełącznik „w czasie” usunięty.
- 12.11.2026 (upd138): wykres minut — cienkie pionowe kreski między dniami/okresami.
- 12.11.2026 (upd139): kreski między dniami mocniejsze (1.5px #A9A29A).

### 13.11.2026 — Poziom gracza: rangi za wytrwałość + powiązanie z poziomem angielskiego (upd140)
- Rangi: Początkujący (1–9), Regularny (10–19), Wytrwały (20–29), Zaprawiony (30–39), Niezłomny (40–49), Maratończyk (50).
- Bramki: `engLevel()` = średnia (w dół) z 4 umiejętności; `plCap()`: Wytrwały wymaga A2, Zaprawiony B1, Niezłomny B2, Maratończyk C1; `plLevel()` = min(poziom z XP, cap). Przy bramce XP zbiera się dalej, moduł pokazuje `.pl-gate` z wymaganym poziomem; po awansie poziom doskakuje.
- XP za dobrą odpowiedź w ćwiczeniach (`xpBase(it)`): 10 + 2×poziom materiału (A1 10 … C1 18); materiał 2 poziomy niżej niż Twój poziom umiejętności — ×0,5, 3+ niżej — ×0,25; bez poziomu — 10. Combo +5 i boss ×2 bez zmian. Inne źródła XP (wyścig, audycja, rozmowy, filmy) bez zmian.
- Dotychczasowe XP i daty poziomów bez zmian. `plPoz(n)` — odmiana „poziom/poziomy/poziomów”.
- 13.11.2026 (upd141): przełączniki Dysk/AI — stan „wyłączony” przygaszony róż #C68A92 zamiast czerwieni.
- 13.11.2026 (upd142): przełączniki Dysk/AI — wersja A: cień w kolorze przełącznika (wył. #D295A0, wł. #7FA889).
- 13.11.2026 (upd143): kolumny umiejętności na stronie głównej — wklęsłość z rozmytą krawędzią (::before z box-shadow inset + filter: blur(4px)), bez ostrego kantu.
- 13.11.2026 (upd144): Test miesiąca na stronie głównej (`.note.mt-note`) — belka z delikatnym niebieskim gradientem, niebieskie napisy, niebieskie cienie belki, ikonki i przycisku „Zrób test” (jasnoniebieski gradient). Bez animacji.
- 13.11.2026 (upd145): Boss tygodnia na stronie głównej (`.note.bs-note`) — miodowa belka w stylu belki testu (gradient, napisy i cienie w kolorze, jasny przycisk „Walcz”); dotyczy stanów aktywny / zablokowany (przygaszony) / pokonany.
- 13.11.2026 (upd146): Boss zablokowany — sama ramka (1.5px #BDB6AD), bez koloru i cieni.
- 13.11.2026 (upd147): po pokonaniu Bossa jego belka znika z strony głównej do poniedziałku (bez „Boss pokonany”); pusty `.notes-row` ukryty.
- 13.11.2026 (upd148): „Boss pokonany” wraca, ale jako nieaktywna belka — sama ramka jak zablokowany (klasy `locked bs-note`), ikonka pucharu.
- 13.11.2026 (upd149): „Szybka sesja” — napis antracytowy (var(--ink)) jak na innych przyciskach.
- 13.11.2026 (upd150): jednolity font przycisków — wszystkie `.btn` Quicksand 700 (`:where(.btn)`, niska specyficzność); wyjątki w Atkinson 400: przyciski z treścią do nauki (odpowiedzi w .options/.lopts/.pvopts, kafelki słów .tile/.etok, chipy, karty gier/lekcji/tematów/scenek, wiersze raportów). Przełączniki i linki bez zmian.
- 13.11.2026 (upd151): Słowo dnia — pod „Ćwicz” przycisk „Umiem” (`wodKnown`): słowo z rodziną ćwiczeń do znanych (zdejmuje „trudne”), od razu nowe słowo dnia, toast z „Cofnij”; `wodPick` pomija znane. Poprawka upd150: reguła fontu przycisków przegrywała z `button { font: inherit }` — teraz `.btn` (zwykła specyficzność), wyjątki przez `:is(...)`.
- 13.11.2026 (upd152): Przegląd — przycisk „Challenge — AI sprawdzi” (C) po odpowiedzi uznanej za złą (`sweepChallenge`, `AI.checkAnswer`): AI ocenia i wyjaśnia; uznane → odpowiedź jak dobra (Umiem / Jeszcze poćwiczę) i zapisana w `D().altOk` (akceptowana też później); nieuznane → wyjaśnienie, słowo idzie do nauki. Przegląd uwzględnia `altOk` przy sprawdzaniu.
- 13.11.2026 (upd153): Challenge w Przeglądzie — okrągły przycisk „?!” (`.chal-btn`, łupkowy niebieski), opis w podpowiedzi, klawisz C bez zmian.

### 14.11.2026 — Mój słownik: książka z zakładkami A–Z (upd154)
- „Moje słówka” ma dwie zakładki (`wTab`): **Mój słownik** (domyślna) i **Moje własne** (dotychczasowy ekran dodawania słów).
- Mój słownik (`bookHtml`, `bookTop`, `bindBook`, stan `BK`): wszystkie słowa z bazy i własne, które mają kartę; sortowanie alfabetyczne po słowie bez „to/a/an/the” (`bkHead`); stan (`bkStat`): opanowane / znane („Umiem to”) / w nauce — kolorowa kropka; głośnik przed słowem; kliknięcie słowa rozwija wiersz (obrys, bez rozjaśnienia): data, zdanie, „Przywróć do nauki” (znane → powtórki jak w Ustawieniach; opanowane → due teraz).
- Zakładki A–Z po prawej z liczbą słów, puste wyszarzone; strony po 40 słów (‹ strona n z m ›, strzałki ← →); wyszukiwarka (angielski i polski) w całym słowniku, Esc czyści.
- Ustawienia → „Oznaczone jako znane”: znane słowa przeniesione do słownika (link „Otwórz słownik”); w Ustawieniach zostały tylko znane zdania/ćwiczenia (nie-słowa).
- 14.11.2026 (upd155): Mój słownik v2 — stały układ obu zakładek (ta sama szerokość `.bk-wrap`, Moje własne w `.own-col`); strona o stałej wysokości 820px, 30 słów na stronę, kolumny wypełniane jak w książce; zakładki A–Z na całą wysokość, zaznaczona szara jak kartka (łączy się ze stroną), pozostałe ciemniejsze z cieniem od kartki, puste przerywane; duża litera jako para „Ss”.
- 14.11.2026 (upd156): Moje własne mieści się na ekranie — dwie kolumny (lewa: Dodaj słowo / Dodaj wiele naraz / Nowe słowa od AI, prawa: Twoje słowa z przewijaniem w środku); wysokość książki i „Moje własne” dopasowana do okna (`--bkH`, 540–820px), bez przewijania strony.
- 14.11.2026 (upd157): Moje własne — lewa kolumna wyrównana do dołu z prawą; „Twoje słowa” jako płaska lista jak w słowniku (`ownListHtml`: kropka stanu, głośnik, słowo — znaczenie, źródło, zdanie, poziom, × usuń), strony po 14 (‹ ›).

### 14.11.2026 — Tłumacz z AI: praca z tekstem zdanie po zdaniu (upd158, etap 1)
- Wejście: „Moje teksty” → przy każdym tekście przycisk „Tłumacz z AI” (klawisz T dla najnowszego; przy rozpoczętym „— dalej od zdania N”), przyciski pod ramką karty; przy dodawaniu „Dodaj i tłumacz z AI”. Ekran `trx` (`renderTrx`, stan `TR`, dane w `T.tr`: intro, mode, part, list, pos, done{si:{v,ans,think,better,learn,at,back}}). Czas liczy się jak Moje teksty (`TIME_MOD.trx = 'texts'`).
- Wprowadzenie (`AI.trIntro`, Sonnet): o czym jest tekst, poziom, kluczowe słowa, zdania trudne gramatycznie, lista słów spoza Twojego słownika (kandydaci liczeni lokalnie `trCandidates`); wybór trybu klikiem: „Tylko trudne zdania” / „Wszystkie zdania”. Długie teksty w częściach po 30 zdań (`TR_PART`), intro czyta do ~5000 słów.
- Zdanie: pasek postępu części, poprzednie zdanie, klikanie słów (czerwony nie znam → żółty domyślam się → znam), tłumaczenie + „Jak to zrozumiałeś?” (oba z dyktowaniem PL), „Tłumaczę w głowie — pokaż” (Alt+G) z samooceną.
- Komentarz (`AI.trJudge`, Sonnet): werdykt, Twoje vs lepsze tłumaczenie, komentarz odnoszący się do Twojego toku myślenia, „Warto zapamiętać” (gramatyka/słowo/użycie), słowa: czerwone od razu do nauki (`trAddWord` — zwrot zamiast pojedynczego słowa, z tym zdaniem jako przykładem, podkreślenie w czytniku), żółte i źle przetłumaczone — Znam / Do nauki; „Zapytaj o to zdanie” (Alt+E).
- Powtórzone zdanie już dobrze przetłumaczone — pokazane szare z Twoim tłumaczeniem, Enter dalej. Komunikat (zielony, przyciski z zielonym cieniem), gdy do końca części nie ma słów spoza słownika: „Tylko N trudne” / „Czytaj resztę”.
- Koniec części: podsumowanie + „Przeczytaj całość z lektorem” (czytnik z autoodtwarzaniem), „Streszczenie po angielsku” (`AI.trRetell`, dyktowanie EN), następna część / Zakończ.
- Tłumaczenie wsteczne (`AI.trBack`): przycisk „Tłumaczenie wsteczne (n)” przy tekście, gdy są zdania przetłumaczone przed dzisiaj — do 5 naraz: polskie zdanie → piszesz po angielsku → porównanie z oryginałem i komentarz.
- Na później (etap 2): dopasowanie trudności (% znanych słów), gramatyka pod słabe strony + Dziennik błędów, objaśnianie po angielsku od B2, krok w „Krok po kroku”.
- 15.11.2026 (upd159): strona główna — po zrobionym planie dnia zamiast szarego „Na dziś wszystko zrobione” zielona belka `.t2-done` (bez obrysu): ptaszek w zielonym kółku, „Plan na dziś zrobiony”, podsumowanie dnia (min · powtórki · nowe słowa, każda pozycja bez łamania), przycisk „Więcej słów” (Enter) z zielonym cieniem.
- 15.11.2026 (upd160): Moje teksty — jeden przycisk „Dodaj tekst” (zamiast „Dodaj i czytaj” / „Dodaj i tłumacz z AI”); po dodaniu zostajesz na liście, nowy tekst wyróżniony różowym obrysem, komunikat „wybierz: Czytaj albo Tłumacz z AI”.
- 15.11.2026 (upd161): Moje teksty — „Usuń” zamienione na czerwoną ikonkę kosza po lewej stronie rzędu przycisków.
- 15.11.2026 (upd162): Moje teksty — przyciski po lewej, kosz po prawej; wyjście z sesji „Ucz się z tego tekstu” (także przerwanej) wraca do Moich tekstów, nie na stronę główną.
- 15.11.2026 (upd163): Moje teksty — nowy układ (wariant A): lista zwijanych pasków (tytuł, słowa, data, mini-postęp); po kliknięciu rozwija się ramka ze statystykami i przyciskami (Tłumacz z AI / Czytaj / Ucz się, kosz po prawej; klawisze T/C/U, 1–9 otwiera tekst); tytuł nadawany automatycznie, edycja ołówkiem; formularz dodawania schowany pod „+ Dodaj tekst” (N); po sesji tekst zostaje otwarty.
- 15.11.2026 (upd164): Edycja tekstu (przycisk „Edytuj tekst”, klawisz E): klik wyrzuca zdanie, Shift+klik zakres, „wyrzuć przed/po zaznaczonym”, podwójny klik poprawia zdanie (Enter w środku dzieli), „Połącz z następnym”, ↵/⤒ między zdaniami — nowa linia/połączenie linii. Postęp pozostałych zdań przenoszony (zaznaczenia, Tłumacz z AI, karty ćwiczeń); zapis z cofnięciem; automatyczny tytuł odświeżany.
- 15.11.2026 (upd165): Usunięte „Ucz się z tego tekstu” (lista tekstów i czytnik, klawisze U/L) oraz ćwiczenia ze zdań tekstów (ułóż/dyktando/tłumacz) — jednorazowo usunięte ich karty z powtórek; słowa zaznaczone w tekstach zostają w zwykłej nauce.
- 15.11.2026 (upd166): Usunięta edycja tekstu (upd164) — Artur edytuje teksty w innym programie przed wklejeniem; zostaje zmiana tytułu ołówkiem.
- 15.11.2026 (upd167): Tłumacz z AI — ocena dotyczy tylko pokazanego fragmentu (urywki wersów bez interpunkcji nie są karane za brak dalszej części zdania); punkty „warto zapamiętać” bez ogólników.
- 15.11.2026 (upd168): Interpunkcja dla tekstów w wersach (piosenki, napisy): AI nie przepisuje tekstu, tylko dla każdej linii podaje zakończenie (. , ? ! itd.) i czy zacząć małą literą; program sam łączy wersy w zdania i stawia wielkie litery na początku zdań.
- 15.11.2026 (upd169): Moje słówka — trzecia zakładka „Przegląd” z Mapą słownictwa (jak w Statystykach); Przegląd poziomu i PV po zakończeniu wraca do tej zakładki.
- 15.11.2026 (upd170): Statystyki — Mapa słownictwa tylko do oglądania (bez przycisków Przegląd/Ćwicz), link „Przejrzyj słowa →” do Moje słówka → Przegląd.
- 15.11.2026 (upd171): Statystyki — kompozycja Mapy słownictwa po usunięciu przycisków: paski dłuższe, liczby wyrównane do prawej krawędzi, PV wyrównane z resztą, link „Przejrzyj słowa →” po prawej.
- 15.11.2026 (upd174): Boss tygodnia (aktywny) — cień pod belką szary jak pod innymi modułami (belka leży na szarym tle); cienie przycisku na belce zostają miodowe.
- 15.11.2026 (upd175): Krok po kroku — nowy układ (wariant C, oś na dole): bieżący krok w ramce z obrysem (ikona kroku, „Teraz · krok i z n”, tytuł, uzasadnienie, liczba kart), pod ramką „Pomiń” (P) i „Zaczynamy/Dalej”, na dole oś kroków (zrobione zielone z wynikiem, bieżący różowy). Ekran końca planu w tym samym układzie.
- 15.11.2026 (upd176): Krok po kroku — oś kroków niżej o ok. 1 cm.
- 17.11.2026 (upd177): Strona główna — pod „Cel dzienny” linijka „dzisiaj X min” (od 60 min: „1 h 15 min”).
- 17.11.2026 (upd178): Cel dzienny — zamiast linijki „dzisiaj…” wklęsłe kółko za paskiem z dzisiejszym czasem nauki (szare, sama liczba: „45”, od godziny „1:50”).
- 17.11.2026 (upd179): Statystyki → Aktywność: podpisane wszystkie dni tygodnia, sobota i niedziela pogrubione.
- 17.11.2026 (upd180): Aktywność — kratki zawsze kwadratowe (zaokrąglenie proporcjonalne 22%), przy roku nie zamieniają się w kropki.
- 17.11.2026 (upd181): Boss tygodnia (aktywny) w stylu „Plan na dziś zrobiony”: płaska miodowa belka bez gradientu i cienia, pełne miodowe kółko z białym pucharem, wypukły tylko „Walcz” (miodowy cień).
- 18.11.2026 (upd182): Ocena AI (tłumaczenie, zdania, tłumaczenie wsteczne): przed wysłaniem program sam poprawia zapis odpowiedzi (małe „i” → „I”, wielka litera na początku, spacja po przecinku), więc AI nie komentuje wielkich liter; AI ma sprawdzać słowo po słowie, zanim napisze, że czegoś brakuje; częste naturalne warianty (np. „Can I get…”) = „natural”, „understandable” tylko za prawdziwe błędy.
- 19.11.2026 (upd183): Ocena tłumaczenia — odpowiedź urwana („...”, „…”) zawsze liczona jako błąd (nie trafienie); AI ma podać brakujące słowo i nazywać słowa o innym znaczeniu (np. lesson ≠ subject).
- 21.11.2026 (upd184): Kamienie milowe — trzy ścieżki z uzasadnieniem i źródłem: Słowa (100/500/1000/2000/3000 — pokrycie rozmowy wg badań częstości, P. Nation), Godziny nauki (50/100/200/400/600 h — Cambridge guided learning hours), Dni nauki (7/30/66/100/365 — nawyk wg Lally i in. 2010; 365 — spacing effect). Karta po sesji/na stronie głównej w pastelu ścieżki (miód/błękit/zieleń), Enter = dalej; przy pierwszym uruchomieniu zdobyte kamienie odtwarzane z historii bez kart. Statystyki → moduł „Kamienie milowe”: łańcuchy medali z datami, najbliższy z licznikiem i szacunkiem terminu. Dane: D().miles {w,h,d}.
- 21.11.2026 (upd185): Słowa (uzupełnianie zdania) zawsze najpierw do wpisania — automatyczny „wybór z 4” usunięty (stopień -1 dla cloze zniesiony). „Podpowiedź” (Alt+P) zamienia ćwiczenie na 4 propozycje; odpowiedź z podpowiedzią liczona jako „z pomocą” (słowo wraca wcześniej, bez awansu stopnia).
- 21.11.2026 (upd186): Krok po kroku — kolory zamienione: „Zaczynamy/Dalej” w mocnym różu z białym napisem, bieżący krok na osi w jasnym różu z ciemnoróżową cyfrą.
- 21.11.2026 (upd187): Phrasal verbs — tak samo jak słowa: zawsze wpisujesz partykułę sam, „Podpowiedź” (Alt+P) pokazuje 4 propozycje (odpowiedź z pomocą). Stopień „4 propozycje” zniesiony.
- 21.11.2026 (upd188): Zasada „najpierw z pamięci” wszędzie: program sam nie ułatwia po błędach (zniesione stopnie: wybór z 4, czasy wybór formy, kafelki w Przetłumacz, pierwsze litery w dyktandzie, zaznaczony błąd, czytanie w Mówieniu). Pomoc tylko na żądanie, 2 poziomy (Alt+P): słowa — litera/długość → 4 słowa; PV — litera → 4 partykuły; czasy — nazwa czasu → 4 formy (tłumaczenie z czasem → wpisz formę); Przetłumacz — słowo z lekcji → kafelki; dyktando — wolniej → pierwsze litery; Znajdź błąd — połowa zdania → zaznaczony błąd; Powiedz to — pierwsze słowa → przeczytaj. XP: 1. poziom ×0,6, 2. poziom ×0,3 i element wraca jeszcze w tej sesji; FSRS „hard”. Ułóż zdanie i Audycja bez zmian.
- 21.11.2026 (upd189): Phrasal verbs — start od pustej luki na cały zwrot (wpisujesz np. „get off”); 1. pomoc = podany czasownik (dopisujesz partykułę), 2. pomoc = 4 partykuły. Przy dobrym czasowniku i złej partykule komunikat „Czasownik dobry — pomyliła się partykuła”.
- 21.11.2026 (upd190): Krok po kroku — kółka kroków na osi płaskie (bez cienia, nie są klikalne); przyszłe kroki tylko z obrysem.
- 21.11.2026 (upd191): Phrasal verbs — po odpowiedzi bez pomocy w luce cały zwrot (np. „take off”), a nie sama partykuła.
- 21.11.2026 (upd192): Ustawienia na jednym ekranie — siatka 3×2 z równymi modułami (płaskie z obrysem): Nauka | Lektor i dźwięk (z YouGlish i przełącznikami) | Sztuczna inteligencja; Ćwiczenia w sesjach (2 kolumny) | Kopie zapasowe (Dysk + plik) | Inne. Przyciski na dole modułów; opisy pod „i”; znane zdania (jeśli są) w okienku „Znane zdania (n)”. Wszystkie funkcje zachowane.
- 21.11.2026 (upd193): Ustawienia — „i” w prawym górnym rogu modułów (tytuł z odstępem, nie nachodzi na pola); przyciski z ikonkami; „Usuń dane” czerwone, osobno po lewej; „Test poziomu” w module Nauka; „Odłącz” jako link; Inne w 2 wierszach.
- 21.11.2026 (upd194): Statystyki bez przewijania — jedna kartka z 9 zakładkami u góry (jak w Moim słowniku, poziomo): Minuty (większy wykres + podsumowanie + powtórki na 7 dni; w trybie Tydzień trzeci słupek: średnia wszystkich takich dni tygodnia od początku, dni bez nauki liczone jako 0, przezroczysty z przerywanym obrysem) · Trafność · Mapa słownictwa · Kamienie milowe · Poziom w czasie · Poziom gracza (2 kolumny + ostatnie awanse) · Aktywność i rekordy · Raporty (wszystkie tygodnie z paskami, nowe słowa, trafność) · Odznaki (wszystkie). Podsumowanie okresu (KPI) na dole. Strzałki ← → zmieniają zakładkę; ostatnia zapamiętana (settings.stTab).
- 21.11.2026 (upd195): Statystyki → Minuty: średnia dnia tygodnia liczy też dzisiejszy dzień (rośnie na bieżąco); w podpowiedzi „średnio X min (z N dni)”.
- 21.11.2026 (upd196): Statystyki — 8 zakładek w 3 grupach: Minuty · Umiejętności · Aktywność i rekordy | Mapa słownictwa · Kamienie milowe | Raporty · Poziom gracza · Odznaki. W każdej tytuł z odstępem, treść wyśrodkowana w pionie. Minuty: + „Ostatnie 4 tygodnie” (miesiące w innych trybach). Umiejętności = Trafność + Poziom w czasie + poziom zdań + test miesiąca; „Skąd ten poziom?” w okienku (z ręcznym ustawianiem). Aktywność: większe kratki, rekordy w wierszach (combo, rozgrzewka). Poziom gracza: drabina z dużymi kropkami i zakresami poziomów. Odznaki: wszystkie 25 jako kafelki 6 w rzędzie.
- 21.11.2026 (upd197): Krok po kroku — plan zapisany na cały dzień (D().guide): po wyjściu lub zamknięciu programu wracasz do tego samego kroku, nowy plan następnego dnia; „Wróć” nie kasuje planu. Strona główna: w trakcie „Wróć do planu · krok N z M” + kropki; po skończeniu płaski zielony „Plan zrobiony · N z N · X min” (nieklikalny). Ekran końcowy: minuty, XP, trafność, nowe słowa, powtórki, lista kroków z wynikami (pominięte oznaczone), „Jutro czeka: N powtórek” i porównanie z tym samym dniem tydzień temu.
- 22.11.2026 (upd198): Strona główna wg zasady 60-30-10 — róż tylko na głównej akcji („Krok po kroku”). Dni nauki w kalendarzu niebieskie (kolor danych jak pasek celu), So/Nd pogrubione antracytowe, wyłączone przełączniki szare (włączone zielone), ikona AI antracytowa; „Seria” z dużą niebieską cyfrą.
- 22.11.2026 (upd199): Kolory wg ról w Ustawieniach, Statystykach i Raporcie: niebieski = dane (słupki „ten tydzień”, ostatnie 4 tygodnie, mapa aktywności, kropki i pasek poziomu gracza, pasek minut w raporcie, suwaki), miodowy = nagrody (zdobyte odznaki i ich postęp), zielony = włączone (checkboxy), antracyt = wybrany stan (B1, US), róż tylko dla akcji.
- 22.11.2026 (upd200): Strona główna — tło z miękkim światłem z lewej góry (radialny gradient, środek w kolorze --bg); moduły i przyciski na tej stronie z przezroczystym tłem, żeby gradient przechodził pod nimi. Ekran zapisany w html[data-scr]. Inne ekrany na razie bez zmian.
- 22.11.2026 (upd201): Tło z miękkim światłem z lewej góry na wszystkich ekranach (powierzchnie w #app przezroczyste); przycisk AI w rogu półprzezroczysty.
- 22.11.2026 (upd202): Kolor danych C — żywszy niebieski z gradientem (#7BA3D6→#43699C): słupki, ostatnie 4 tygodnie, mapa aktywności, poziom gracza, paski XP/celu/raportów, kalendarz i seria. Średnia dnia jako trzeci słupek w jasnoniebieskie prążki. Słupki o 20% węższe; każdy dzień na osobnym jasnym pasie (co drugi ciemniejszy) zamiast cienkich linii.
- 22.11.2026 (upd203): Minuty dzień po dniu — pasy dni jasne, bez obrysu; sobota i niedziela jasnoszare (też w Raporcie tygodnia).
- 22.11.2026 (upd204): Przegląd słów — „Nie wiem” ma skrót Alt+W (jak w sesjach); Enter przy pustym polu działa dalej.
- 22.11.2026 (upd205): Wszystkie paski wypełnienia jak w Mapie słownictwa — płaski, pełny kolor bez gradientu: cel dzienny, XP/„Do poziomu”, raporty (niebieski #5A84BC); postęp sesji, kroki, mini-paski (róż); życie bossa, postęp tłumaczenia, zrozumiałość w raporcie (pełne kolory).
- 22.11.2026 (upd206): Pasek celu dziennego na stronie głównej z powrotem z gradientem C; pozostałe paski wypełnienia płaskie.
- 22.11.2026 (upd207): Słupki wykresów minut (i raportu) z zaokrągloną górą.
- 23.11.2026 (upd208): Boss tygodnia aktywny — cały moduł wypukły (klikalny) w kolorze tła, miodowa ikona i „Walcz (B) ›” po prawej; zablokowany i pokonany zostają płaskie z obrysem.
- 23.11.2026 (upd209): Statystyki — nieaktywne zakładki bez obrysu (lekko ciemniejsze), aktywna zakładka i cały moduł z jednym gradientem (jasny lewy górny róg → szary prawy dolny), bez granicy między nimi.
- 23.11.2026 (upd210): Aktywność — cały rok kalendarzowy w 2 rzędach (sty–cze, lip–gru), kratki stałe 18 px, przyszłe dni blade; duże okrągłe strzałki ‹ rok › do zmiany roku (myszką), nieaktywne poza latami z nauką.
- 23.11.2026 (upd211): Mapa słownictwa — bieżący poziom bez różowego obrysu paska; wyróżniony większą, pogrubioną antracytową etykietą, pozostałe poziomy jaśniejsze.
- 23.11.2026 (upd212): Poziom gracza — bez obrączki wokół kropki bieżącego poziomu (bieżący = ostatnia wypełniona kropka; ranga wyróżniona etykietą).
- 23.11.2026 (upd213): Pola do wpisywania (odpowiedzi, wyszukiwarka, tłumacz, teksty) — bez różowej ramki przy fokusie; aktywne pole tylko głębiej wklęsłe.
- 24.11.2026 (upd214): Nowa gra „Wymowa: pary dźwięków” (Graj → 0): 12 kart — 6 „ucho” (lektor mówi jedno słowo z pary, wybierasz 1/2; „Powtórz wolniej” R i „Posłuchaj obu” P = podpowiedź, mniej XP) + 6 „usta” (mówisz słowo, ocena wg najbardziej prawdopodobnego odczytania; pomyłka na parę → wskazówka jak ułożyć usta). 8 zestawów trudnych dla Polaków (/æ/–/ʌ/, /æ/–/e/, /iː/–/ɪ/, th, /w/–/v/, końcówki, /ɜː/–/ɔː/, /ŋ/–/ŋk/) + Twoje pary zbierane automatycznie z „Powiedz to” (D().pron). Krok po kroku dostaje krok „Wymowa”, gdy są ≥2 Twoje pary. Graj: 10 gier w 2 równych rzędach po 5, klawisze 1–0; krótkie słowa (z, do, i…) nie zostają na końcu linii. „Powiedz to”: uczciwsza ocena — liczy się najbardziej prawdopodobne odczytanie, szukane słowo dopiero w dalszym = „prawie”.
- 24.11.2026 (upd215): Haczyk — „Inny” zawsze daje informację: gdy AI nie znajdzie innego dobrego haczyka, gdy zapytanie się nie uda, albo gdy lepszy model (Sonnet) odmówił i użyto szybkiego (z treścią błędu i wskazówką do Ustawień).
- 24.11.2026 (upd216): Wymowa — „Posłuchaj obu” mówi słowa po kolei (lewe, przerwa, prawe) i podświetla na niebiesko to, które lektor właśnie mówi; w kroku „usta” pokazuje oba słowa jako małe etykiety.
- 24.11.2026 (upd217–218): Wymowa — słowo mówione przez lektora wyróżnione tylko niebieskim obrysem. Panel „Różnica i wymowa” (płaski z obrysem): dla każdego słowa z pary symbol dźwięku i jak ułożyć usta/szczękę/język z odniesieniem do polskich głosek + „Typowy błąd Polaka”; pojawia się sam po złej/„prawie” odpowiedzi, na żądanie „Jak wymówić? (J)” (przed odpowiedzią w „usta” = podpowiedź, mniej XP). Omówienia do 8 zestawów; dla Twoich par spoza zestawów — ogólna wskazówka.
- 24.11.2026 (upd219): Minuty dzień po dniu — kolejność słupków: ten tydzień (niebieski gradient) · poprzedni (półprzezroczysty szary, lekko ciemniejszy od tła) · średnia (jednolity jasny niebieski); poprzedni i średnia o połowę węższe; nazwy dni niżej, So/Nd pogrubione; tło weekendu tylko odrobinę ciemniejsze.
- 24.11.2026 (upd220): Strona główna — oba moduły „Plan zrobiony” (Krok po kroku i sesja) w jasnej zieleni z gradientem, bez obrysu, z tym samym checkiem w zielonym kółku z gradientem; „Więcej słów” wypukły z zielonym cieniem.
- 25.11.2026 (upd221): Ułóż zdanie — zamienione miejscami dwie nazwy własne/liczby (np. Warsaw ↔ Gdańsk) uznawane za poprawne bez AI; gdy AI zwróci błąd (np. zły klucz), inna kolejność liczy się jako „niepewne”, bez kary (wcześniej: błąd).
- 25.11.2026 (upd222): Przełączniki na stronie głównej — zielony = działa, czerwony = nie działa. AI: czerwony gdy brak klucza albo ostatnie zapytanie zwróciło błąd klucza (401/403/402) lub brak połączenia (D().aiBad, opis w podpowiedzi); wraca na zielony przy pierwszym udanym zapytaniu (np. „Sprawdź połączenie”). Dysk: czerwony gdy niepodłączony, bez zgody albo błąd zapisu. Bez automatycznego sprawdzania w tle.
- 25.11.2026 (upd223): Przy każdym uruchomieniu program sam sprawdza AI (krótkie zapytanie testowe) i Dysk (zgoda + próbny zapis kopii) — przełączniki od razu zielone/czerwone.
- 25.11.2026 (upd224): Uparte błędy — w tłumaczeniach odpowiedź porównywana słowo po słowie z poprawioną wersją; ten sam błąd 3× (np. in school → at school, favourie → favourite) = karta „Uparty błąd” (D().stub): po jednym krótkim zdaniu dziennie w sesji i jako pierwszy krok w Krok po kroku; zdania i zasada od AI (bez AI — zdania z błędów); znika po 4 różnych dniach bez błędu, błąd = od nowa. Przy wejściu policzone z dotychczasowego dziennika. Dziennik błędów → sekcja „Twoje uparte błędy” + „Ćwicz teraz”. AI w ocenie tłumaczeń najpierw wskazuje błędy gramatyczne/znaczeniowe, potem literówki. Poprawione polskie zdanie „to była przyroda”.
- 25.11.2026 (upd225): Paski postępu z kreseczek — wszystkie jednokolorowe paski (cel dzienny, postęp sesji, Do poziomu, raporty, kamienie milowe, dziennik błędów, wymowa) zamieniane na rząd zaokrąglonych kreseczek 10×14 px (mniejsze paski 8 px), odstęp 3 px; zgaszone wklęsłe, zapalone w kolorze paska (cel dzienny z gradientem), przy wzroście zapalają się po kolei (60 ms), bez świecenia. Mapa słownictwa (wielokolorowa) bez zmian.
- 25.11.2026 (upd226): Paski z kreseczek pamiętają ostatni stan — po przerysowaniu ekranu (np. kolejne słowo w sesji) nie wypełniają się od zera, tylko dopalają nowe kreseczki.
- 25.11.2026 (upd227): Raporty — zgaszone kreseczki były „rozmazane” (dostawały kolor z reguły paska raportu); teraz zawsze puste, wklęsłe.
- 25.11.2026 (upd228): Statystyki → Minuty — „Ostatnie 4 tygodnie” i „Powtórki w najbliższych dniach” w osobnych płaskich ramkach z obrysem, podpis w środku ramki.
- 25.11.2026 (upd229): Strona główna → moduły umiejętności: zamiast wypełnień pod napisami — każdy poziom w wierszu: etykieta · cienki wklęsły pasek · procent; paski w kolorach umiejętności (Słownictwo różowe, Gramatyka niebieska, Słuchanie miodowe, Mówienie zielone); bieżący poziom pogrubiony.
- 25.11.2026 (upd230): Statystyki → Minuty — aktywna zakładka bez kreski od modułu; podsumowanie (Razem, Średnio, Dni z celem, Najlepszy dzień) w ramce z obrysem jak dwa moduły pod nim; wykres dzień po dniu wysokością równy kolumnie 3 modułów po prawej.
- 25.11.2026 (upd231): Statystyki — aktywna zakładka naprawdę zakrywa kreskę modułu (wcześniej zakrywka była obcinana); zakładki przesunięte w prawo, żeby pierwsza nie stała na zaokrąglonym rogu modułu.
- 25.11.2026 (upd232): Ocena tłumaczeń — przy pomylonym słowie/zwrocie (np. get out zamiast get off) AI pisze, co znaczy zwrot Artura i kiedy się go używa, a kiedy właściwy, z krótkim przykładem (explanation 2–4 zdania).
- 26.11.2026 (upd233): Pasek dni bez wejścia dookoła ikon — strona główna (Moje teksty, Graj = dowolna gra, Czasy, Moje słówka, Rozmowa, Audycja) i Graj (każda gra osobno): 1 dzień = 1/12 okręgu, 1–3 zielony, 4–6 żółty, 7–9 pomarańczowy, 10–12 czerwony, po wejściu zeruje się; niedostępne gry bez paska. Usunięte „Dawno nie było” ze strony głównej i znaczki „polecane”. Graj: ikonki gier zamiast numerów, skrót na dole po prawej, tytuły na środku, opisy tylko w podpowiedzi po najechaniu.
- 26.11.2026 (upd234): Cel dzienny zaliczony — raz dziennie, przy pierwszym wejściu na stronę główną po przekroczeniu celu: zielone okienko (cały panel w gradiencie), kółko z checkiem z jednorazową animacją (wyskok, fala, rysowanie checka ~1 s), „Cel dzienny zaliczony”, dziś X min · N dni z rzędu z celem, krótka fanfara trąbek (syntezowana, wg głośności; wyłączona razem z dźwiękami). Lekcja nie jest przerywana. Kółko z minutami przy pasku celu po zaliczeniu zielone, płaskie.
- 26.11.2026 (upd235): Wciśnięcie przycisku bez wewnętrznych cieni (na kolorowych wyglądało na rozmyte) — przycisk traci cień, lekko się zmniejsza (97%) i przyciemnia. Stan wybrany (.pressed, np. B1, 10 min) bez zmian.
- 26.11.2026 (upd236): Krok po kroku — pod pominiętym krokiem przycisk „Zrób jednak”: krok wraca jako następny (np. przypadkowo pominięte powtórki).
- 26.11.2026 (upd237): Krok po kroku — bez przycisku „Zrób jednak”; każdy zrobiony (zielony) lub pominięty krok na osi jest klikalny: od razu go uruchamia jeszcze raz (wraca jako bieżący). Po najechaniu kropka wypukła, nazwa podkreślona.
- 26.11.2026 (upd238): Krok po kroku — ikona kroku znów widoczna (styl okienka „Cel dzienny zaliczony” przypadkiem nadpisywał ikonę: biała, ucięta); okienko celu ma teraz własne klasy (gdo-ic).
- 26.11.2026 (upd239): Koszyki (system Leitnera) — nauka (5 kropek, max 1 dziennie) → 5/5 = koszyk „tydzień” (sprawdzenie po 7 dniach) → dobrze = „miesiąc” (po 30 dniach) → dobrze = „znam” (kontrola po 180 dniach). Błąd: z tygodnia do nauki na 3/5, z miesiąca do tygodnia, ze „znam” do miesiąca; niepewnie/z podpowiedzią = sprawdzenie za 3 dni bez zmiany. Dane D().wsc[k].b/bd; terminy ustawiane na kartach rodziny słowa. Gry i Krok po kroku (tryb gry) pomijają słowa w koszykach 1–3 — wracają tylko w terminie. Jednorazowe przeliczenie: 5/5 sprzed >7 dni → miesiąc, świeże → tydzień. Karta ćwiczenia: ścieżka 1·tydzień·miesiąc·znam przy kropkach + komunikat o zmianie koszyka. Moje słówka → zakładka „Koszyki” (4 ramki + lista). Mapa słownictwa: nauka (jasnoniebieski), tydzień, miesiąc (granat), znam (zielony); „znasz X% · w drodze Y%”. Dane o powtórkach zachowane.
- 26.11.2026 (upd240): Audycja — gdy ten sam temat był w ostatnich 14 dniach (też powtórzony krok w Krok po kroku), AI dostaje tytuły i pytania poprzednich audycji i musi wybrać inny podtemat, inne fakty i pytania. Zapisywane pytania audycji (D().audio[].qs).
- 26.11.2026 (upd241): Mapa słownictwa — „znam” jaśniejszy zielony (#8CC79A), żeby nie zlewał się z niebieskimi koszykami.
- 26.11.2026 (upd242): Słowo do zdania — AI uznaje każde słowo, którego rodzimy użytkownik użyłby naturalnie w tym samym sensie (np. proof zamiast evidence), i krótko wyjaśnia różnicę; ocena na lepszym modelu.
- 26.11.2026 (upd243): Etykieta „AI · model” przy wyjaśnieniach — pokazuje model, który faktycznie napisał wyjaśnienie; zapytania w tle na szybkim modelu (np. przygotowanie kolejnych zdań) jej nie nadpisują (wcześniej często błędnie „Haiku”).
- 26.11.2026 (upd244): Kółko z minutami przy pasku celu po zaliczeniu — niebieski gradient jak dzisiejsza data w kalendarzu (zamiast zielonego).
- 27.11.2026 (upd245): Czerwony zamieniony na róż „Krok po kroku” — pasek 10–12 dni wokół ikon oraz przełączniki AI/Dysk, gdy nie działają.
- 27.11.2026 (upd246): Paski postępu — zamiast kreseczek okrągłe kropeczki (11 px, mniejsze 8 px, odstęp 4 px); zgaszone wklęsłe, zapalone w kolorze paska.
- 27.11.2026 (upd247): Ustawienia — pola liczbowe bez systemowych prostokątnych przycisków (Mac/Safari), zamiast nich same strzałki ˄˅ w polu.
- 27.11.2026 (upd248): Zasada: wybrana opcja (nie da się jej kliknąć ponownie) = płaska z antracytowym obrysem 2 px, pogrubiony tekst; pozostałe opcje wypukłe. Dotyczy: poziomy i akcent w Ustawieniach, zakładki Moje słówka i Dziennik błędów, zakres w Statystykach i Dzienniku, limity w Graj, poziom w Audycji, rok w Aktywności. Segmenty bez wklęsłej rynny. Wyjątki: „Trudne” i „Zgaduję” (stany przełączane).
- 27.11.2026 (upd249): Zamiast „nowość” (gdy w poprzednim okresie było 0) — różnica w liczbach, np. ▲ +1 min, ▲ +36 XP (Statystyki, kafelki KPI, raport tygodnia).
- 27.11.2026 (upd250): Seria z dniami ochrony — moduł z obrysem nad kalendarzem: liczba dni z rzędu (różowa ★ przy rekordzie, inaczej „rekord: N dni”), tarcze 0–5 dni ochrony. Co 10 dni bez przerwy +1 ochrona, co 30 dni +1 dodatkowo, max 5. Dzień bez nauki zużywa ochronę (seria trwa, nie rośnie), dzień chroniony w kalendarzu z niebieską obwódką. Liczone z historii dni (streakInfo); streak() i maxStreak() korzystają z nowych zasad.
- 27.11.2026 (upd251): dni chronione w kalendarzu jako niebieska tarcza z numerem dnia (zamiast obwódki); po wejściu okienko „Ochrona uratowała Twoją serię” z listą zużytych dni (raz na dzień, D().shSeen), także po zamknięciu kamieni milowych.
- 27.11.2026 (upd252): tarcze ochrony miodowe (#E8A33D, kolor nagród) bez obrysu — w kalendarzu, module serii i okienku; obrys tylko na pustych tarczach.
- 27.11.2026 (upd253): pełne tarcze ochrony powiększone o 2px (kalendarz 32, moduł 21, okienko 58), by bez obrysu nie wydawały się mniejsze.
- 27.11.2026 (upd254): seria przeniesiona obok nazwy miesiąca — wąski moduł z obrysem: liczba (★ tylko przy rekordzie), „dni serii” w 2 linijkach, 5 tarcz; stała szerokość (mieści Październik i 3 cyfry); szczegóły w podpowiedzi. Kalendarz wraca na miejsce.
- 27.11.2026 (upd255): Czasy — sekcja „Czasy i formy” (same lekcje, 5 kolumn, bez znaczków „nowa”; Be going to = „forma przyszła — plan, zamiar”), pod kreską „Dodatki” z rejestrem TENSE_ADDONS (na start: Porównania → osobny ekran z 5 porównaniami, ikona ⇄; Esc wraca do listy). Przerywana ramka usunięta.
- 27.11.2026 (upd256): „Trudne” z opisem problemu — T otwiera okienko: co trudne (1–5: słowo / przyimek / szyk / czas / wymowa) + własny opis (Alt+M dyktowanie); „Tylko oznacz” (Esc) jak dawniej; „Przygotuj ćwiczenia” (Enter) → AI.hardDrill (lepszy model): nazwa problemu, wyjaśnienie z porównaniem do polskiego i wyjątkiem, 5 zdań PL→EN. Problem zapisany jako karta w D().stub (klucz hd:…, mine=1) — śledzony jak uparty błąd (4 dni bez błędu); „Ćwicz teraz” wstawia 5 zdań zaraz po bieżącym, „Później” = po jednym dziennie w sesjach. Etykieta „TWÓJ PROBLEM”, lista w Dzienniku błędów.
- 27.11.2026 (upd257): Tłumaczenie ze słowem z lekcji — AI.judgeTranslation(…, word) ocenia osobno word_ok i błędy poza słowem (side: wrong/right/why, maks. 3). Gdy słowo dobre: kropki/koszyk słowa liczone jak dobra odpowiedź (scaleUpdate ok), błędy poza słowem liczone jak uparte błędy (stubDetectSide, 3× = karta); w informacji zwrotnej dwa pola: „Słowo … — dobrze” i „Do poprawy poza słowem” + przycisk „Ćwicz … — mój problem” (P) → okienko Trudne z gotowym opisem i od razu ćwiczenia AI (bez oznaczania słowa jako trudne).
- 27.11.2026 (upd258): Wyścig z czasem (rozgrzewka/Graj) uznaje synonimy jak inne ćwiczenia — najpierw lista wcześniej uznanych (D().altOk), potem AI.checkAnswer; czas stoi podczas sprawdzania; „Też dobrze! proof — w tym zdaniu wzorcowo: evidence”, liczone do kropek jak dobra odpowiedź.
- 27.11.2026 (upd259): Tłumaczenie z polskiego jako obowiązkowy etap słowa. (1) trQueue: po 2 dobrych odpowiedziach słowo dostaje własne „Przetłumacz” (do 4 nowych dziennie, poza pulą dodatków; tłumaczenia słów usunięte z newExtraPool), w Krok po kroku osobny krok „Tłumaczenia”. (2) 5. kropka tylko za tłumaczenie — inne ćwiczenia zatrzymują na 4/5 i wstawiają tłumaczenie do bieżącej sesji. (3) Sprawdzenia koszyków (tydzień/miesiąc/znam) tylko tłumaczeniem; inne karty słowa przesunięte o 7 dni za termin koszyka. (4) Warianty zdań: D().trVar[wid] {list, i}, AI.trVariants daje 4 nowe zdania PL/EN; itemFor(tr:) bierze kolejny wariant (vw = słowo z lekcji dla oceny osobnej).
- 27.11.2026 (upd260): dźwięk celu dziennego — zamiast fanfary (sawtooth) ciepła marimba: arpeggio G4–C5–E5–G5 + miękki akord C–E–G–C, sinusy z alikwotami 4× i 10×, krótki pogłos (wybrana wersja B z propozycji).
- 27.11.2026 (upd261): Statystyki — znacznik zmiany (▲/▼) zawsze pod liczbą, jednakowo we wszystkich kafelkach; „poprzednio” w jednej linii.
- 27.11.2026 (upd262): „Plan zrobiony” — zielone tło (gradient #8EBE9B→#4F8A60), jasne kółko z zielonym checkiem, białe napisy.
- 27.11.2026 (upd263): Przycisk „Wróć” jako kółko 60 px bez napisu i bez „Esc” (Esc dalej działa): domek, gdy prowadzi na stronę główną; strzałka ‹, gdy do poprzedniego ekranu (Porównania, lekcja czasu, czytnik, audycja w trakcie). Zamiana automatyczna (MutationObserver na #back, rozpoznanie celu po funkcji onclick); „Przerwij”, „Dalej”, „Pomiń rozgrzewkę” bez zmian; podpowiedź po najechaniu.
- 27.11.2026 (upd264): Kopia na Dysku — gdy przeglądarka nie ma uchwytu folderu (np. inna przeglądarka/adres albo dane wczytane z pliku), „Zapisz teraz” od razu prosi o wskazanie folderu; jasny komunikat zamiast cichej porażki; limit 25 s na zapis (Dysk Google potrafi zawiesić zapis); w Ustawieniach widać „Zapisuję…” i wynik; toast z przyczyną błędu. Start bez uchwytu nie czyści już ustawienia folderu, tylko pokazuje błąd.
- 27.11.2026 (upd265): Kopia na Dysku — limity czasu także na odczyt uchwytu (8 s) i zgodę przeglądarki (60 s); po 40 s zawieszony zapis można ponowić; w Ustawieniach widać etap („Czekam na zgodę przeglądarki…” / „Zapisuję… N s”) odświeżany co sekundę.
- 27.11.2026 (upd266): Kopia na Dysku — sprawdzenie zgody przeglądarki z limitem 10 s (na niektórych dyskach potrafi się zawiesić); po „Zmień folder” zapis od razu, bez ponownego pytania o zgodę (świeży dostęp), z komunikatem o wyniku.
- 27.11.2026 (upd267): Przełącznik „Dysk Google” zielony TYLKO po udanym zapisie w tym uruchomieniu i gdy ostatni zapis jest młodszy niż 26 h; w trakcie zapisu, przed pierwszym udanym zapisem i przy starym zapisie — czerwony z opisem. (Wcześniej zawieszony zapis przy starcie zostawiał stan „zapisuję…” liczony jako zielony — dlatego od 23.11 świecił na zielono bez zapisu.)
- 27.11.2026 (upd268): Czasy — moduły „Mapa czasów” i „Ćwicz” płaskie z obrysem 1.5px #BDB6AD (informacja, nie przycisk).
- 27.11.2026 (upd269): Moduły informacyjne płaskie z obrysem także w Raporcie (kafelki, panele, notka), Graj (notka Przegląd A1), czytniku (tekst i panel boczny) i Rozmowie (okno rozmowy, pole pisania); przyciski w środku bez zmian, dymki podpowiedzi z cieniem.
- 27.11.2026 (upd270): Czasy — nowy układ na jeden ekran bez przewijania: po lewej „Czasy i formy” (11 czasów w grupach poziomów, polski podpis, pasek, trafność, małe kółko › do lekcji; wiersze rozłożone na całą wysokość), po prawej „Ćwicz” (2 płaskie wiersze z kółkiem ▶, różowe przy głównej akcji, Enter) i „Dodatki” (płaskie wiersze z ikonką, licznikiem i kółkiem ›; do 10 w jednej kolumnie, powyżej — wiersz „Wszystkie dodatki”). Usunięte zdublowane kafelki lekcji i stara mapa.
- 27.11.2026 (upd271): Porównania przeniesione do lekcji czasu — w panelu Przykłady sekcja „Porównaj z — czym się go myli” (wiersz z kółkiem ›); z lekcji porównania Wróć/Esc cofa do lekcji czasu, z której przyszedłeś. Dodatki na ekranie Czasy pokazują się dopiero, gdy będzie pierwsze nowe ćwiczenie (rejestr TENSE_ADDONS pusty).
- 27.11.2026 (upd272): Lekcja czasu — „Ćwicz ten czas” jako różowy przycisk na szerokość modułu Przykłady, pod nim; prawa kolumna przyklejona przy przewijaniu (sticky); w porównaniu „Ćwicz oba czasy” na całą szerokość na dole. Płasko: przykłady oddzielone kreskami, liczniki bez ramek, obrysy przy Budowie, słowach-sygnałach i „Uwadze dla Polaków”. Górny pasek bez przycisku.
- 27.11.2026 (upd273): Porównanie czasów na jeden ekran — u góry obok siebie „Jak odróżnić?”, „Para przykładów” i różowy kafelek „Ćwicz oba czasy” (Enter, jak Krok po kroku); pod spodem oba czasy obok siebie z wyrównaną „Budową” i „Słowami-sygnałami”. Zasada „każdy ekran bez przewijania” zapisana w notatce.
- 27.11.2026 (upd274): 3 nowe porównania w tenses.js: Present Continuous czy going to? (A2), When/if + Present Simple, nie will (A2), Past Perfect czy Past Simple? (B2) — w lekcjach obu czasów. Na liście Czasów przy czasie z porównaniami niebieska ikonka ⇄ (z liczbą, gdy więcej niż 1; podpowiedź z nazwami porównań).
- 27.11.2026 (upd275): Lekcje z błędów. Po tłumaczeniu przy każdym błędzie poza słowem: „Ucz mnie tego” (L) → karta w D().stub (state active, mine, fromErr; AI.stubDrill: zasada + zdania), „Literówka” → nie liczy (zmniejsza licznik upartego błędu). Zdanie złe + słowo dobre → słowo bez zmian (wordKeep). AI: błąd poza słowem tylko krótki fragment (≤4 słowa), dłuższe odrzucane. Dziennik błędów → „Moje błędy”: zakładki Do nauki (lekcje z 4 kropkami i ▶, „Ćwicz wszystkie”, Enter) i Opanowane + dotychczasowe; kafelek na stronie głównej z licznikiem „N do nauki”; krok w Krok po kroku „Moje błędy”. Uparte błędy (3×) i „Trudne” z opisem też trafiają do Do nauki.
- 27.11.2026 (upd276): Czyszczenie transkrypcji YouTube — usuwa też polskie (i angielskie) opisy czasu z interfejsu YT („5 sekund”, „1 minuta, 2 sekundy”, „1 godzina, 2 minuty i 3 sekundy”, „1 minute, 5 seconds”), także sklejone z tekstem w jednej linii, znaczniki na końcu linii i nagłówki „Rozdział/Chapter”.
- 27.11.2026 (upd277): stripYtTimes — usuwa znacznik czasu YouTube sklejony z polskim/angielskim opisem i tekstem w środku linii („get 0:099 sekundyou guys” → „get you guys”; odmiana sekunda/sekundy/sekund wg liczby, by nie zjeść liter następnego słowa); zwykłe godziny w tekście („at 10:30”) zostają. Jednorazowo (D().ytFix1) czyści już zapisane teksty i przelicza zaznaczenia słów po frazie.
- 28.11.2026 (upd278): Tłumacz z AI — przy każdym punkcie „Warto zapamiętać” przycisk „Do nauki” (L) → lekcja w Moje błędy → Do nauki (D().stub lrn:…, AI.stubDrill obsługuje zwrot bez błędu); AI zwraca w learn pole phrase. Tryb „Tłumaczę w głowie”: komentarz AI objaśnia zdanie zamiast pisać o braku tłumaczenia; jaśniejsze pytanie samooceny („Czy w głowie przetłumaczyłeś to tak samo jak niżej?”, podpowiedź: Tak liczy się do dobrych zdań).
- 28.11.2026 (upd279): Tłumacz z AI — powrót do dowolnego zdania (klikalne kreski postępu, Alt+←/→); przetłumaczone zdanie pokazuje zapisaną ocenę (tr.done[si].fb); po powrocie Dalej przechodzi do następnego nieprzetłumaczonego. W ocenionym zdaniu klik słowa (Shift — kilka) → znaczenie z AI (explainPhrase, cache trw:) → Do nauki (D); dodane słowa podkreślone. „Słowa z tego tekstu” (W, przycisk w nagłówku; także w Moich tekstach): słowa (T.marks) i lekcje z Moich błędów powiązane z tekstem, z kropkami, numerem zdania i datą; klik → zdanie, ✕ → słowo do znanych / usunięcie lekcji.
- 28.11.2026 (upd280): Tłumacz z AI — „Do nauki” jako małe różowe kółko + (Warto zapamiętać i Słowa z tego zdania), ✓ po dodaniu; usunięte „Znam”, samoocena Tak/Nie całkiem (tryb w głowie) i „Zapytaj o to zdanie” — pytania przez asystenta AI (Alt+E / przycisk AI), który dostaje bieżące zdanie i tłumaczenie jako kontekst.
- 28.11.2026 (upd281): Łuk „dawno nie było” przy Moich tekstach — liczy się także dodanie tekstu, Tłumacz z AI (start i każde zdanie), nie tylko otwarcie czytnika.
- 28.11.2026 (upd282): SŁOWO i ZDANIE oceniane osobno. Słowo: kropki 1–5 i koszyki tylko z ćwiczeń na słowo (luka, wybór, wyścig, dyktando, mówienie); cofnięta bramka tłumaczenia z upd259 (trGate=false, trQueue tylko wprowadza zdania). Zdanie (karta tr:słowo, it.sen): 5 kroków — kafelki → kafelki z 3 pułapkami → pierwsze litery → piszesz sam → nowe zdanie (wariant AI); 2× dobrze z rzędu = krok wyżej, błąd = krok niżej; po kroku 5 koszyki zdania (card.sb: 7/30/180 dni); kropki zdania w nagłówku („zdanie · krok n/5”), nie ruszają kropek słowa. Karty ord: słowa wycofane z powtórek (krok zdania). Migracja D().senV1: dobrze tłumaczone od kroku 3, reszta od 1 (kopia D().senV1bak). W Krok po kroku krok „Zdania”.
- 2026-11-28 (upd283): rząd przycisków ćwiczenia — pomocnicze jako ikonki ze skrótem w środku (Zgaduję=kostka, Cofnij, Podpowiedź, Umiem to, Nie wiem, Pomiń), nazwa w dymku; Sprawdź zawsze ostatni po prawej, jeden rząd (iconControls).
- 2026-11-28 (upd284): krok „bez polskiego” w Słowo do zdania — zamiast „?” krótka definicja po angielsku (AI.enDefs, cache D().enDef) + pierwsza litera; inne słowo, które pasuje do zdania (checkAnswer.fits) = „Pasuje, ale chodziło o…” bez kary, wraca w tej sesji.
- 2026-11-28 (upd285): Ułóż zdanie — mniejsze kafelki (16px, 40px wys.), numer mały bez tła, wybrany kafelek zostawia puste miejsce, ułożone słowa jako tekst z niebieskim podkreśleniem, większy odstęp nad rzędem przycisków.
- 2026-11-29 (upd286): luka w zdaniu (Słowo do zdania itp.) — outline 1.5px zamiast wklęsłości; wklęsłe zostaje tylko pole do wpisania.
- 2026-11-29 (upd287): Ułóż zdanie — usunięta linijka „←/→ wstawiaj w środek · klik zdejmuje” (układ nie skacze; strzałki nadal działają).
- 2026-11-29 (upd288): polska podpowiedź bez angielskiego nawiasu zdradzającego odpowiedź (plNoLeak); długie podpowiedzi (>22/>40 znaków) i zdania (>70) mniejszą czcionką (fitPrompt).
- 2026-12-01 (upd289): kolorowe ikonki modułów na stronie głównej (bez bańki i gradientu): teksty niebieski, Graj ceglasty, Czasy morski, Słówka zielony, Rozmowa fiolet, Audycja miodowy; Statystyki i Moje błędy bez zmian.
- 2026-12-02 (upd290): Prawdziwe nagrania (YouGlish) — dla krótkiej partykuły (off, up…) szuka całego zwrotu ze zdania, np. „freeloaded off” (ygQuery); brak nagrań → samo słowo.
- 2026-12-02 (upd291): strona główna — kolumna „Od początku” (Umiem słów = opanowane+znane, Czas nauki w h, Pokonane błędy od początku) między „Twój tydzień” a „Plan na dziś” (allTimeHtml).
- 2026-12-02 (upd292): „Od początku” — cyfry wyrównane do prawej, jednostka (h/min) mała, nie bold, wystaje poza wyrównanie.
- 2026-12-02 (upd293): „Od początku” szerszy (min 220px), etykiety bez łamania.
- 2026-12-02 (upd294): kreska i cała kolumna „Plan na dziś” (z cyframi) przesunięte 10px w lewo — przerwa przed przyciskami.
- 2026-12-02 (upd295): Wyścig z czasem (rozgrzewka i Graj) i drugie uzupełnianie — polska podpowiedź bez angielskiego nawiasu zdradzającego odpowiedź (plNoLeak).
- 2026-12-04 (upd296): nowa góra strony głównej — mocniejszy gradient tła; Słowo dnia: zdanie → kreska → duże słowo (44px), tekst 35px w prawo, Ćwicz/Umiem z większym odstępem; ikonki chmurka/iskierki po lewej przełączników zamiast napisów; Krok po kroku jako okrągły różowy przycisk (gradient) z rowkiem celu dziennego (płaski niebieski #5A84BC, 360° = cel), zawsze klikalny (po zrobieniu planu układa nowy), w środku cel w min; usunięte „Zacznij sesję” i poziomy pasek celu; obok „Dokończ tekst” (F, ostatni niedokończony tekst, bez niego Wyścig z czasem) i „Szybka sesja” (S); Enter = Krok po kroku; statystyki po prawej.
- 2026-12-04 (upd297): jednolite rowki pasków jak w Mapie słownictwa — wklęsły rowek (cień jak .inset, mniejszy dla cienkich), wypełnienie płaskie na całą wysokość bez szczeliny (.bar bez paddingu 18/14px, sa-bar, sk-trk, mini, pr-bar, st-rpb, prog, rowek Kroku po kroku).
- 2026-12-04 (upd298): Krok po kroku — Pomiń po lewej, Zaczynamy/Dalej po prawej; „Wróć” jako kółko z domkiem także tutaj; ikonka listy dla kroku Moje błędy (było gamepad).
- 2026-12-04 (upd299): seria zadań (Krok po kroku, lekcje z tematem) jako kropki pod nazwą ćwiczenia zamiast „x/y” (serDots: zrobione niebieskie, bieżąca z obwódką); pasek czasu bloku w ćwiczeniu jako ciągły wklęsły rowek z płaskim niebieskim (bez kropek).
- 2026-12-04 (upd300): w Kroku po kroku kropki = kroki planu (np. 6 pustych, wypełniają się po kolejnych krokach), napis „krok x z y” usunięty; w lekcjach z tematem kropki = zadania.
- 2026-12-04 (upd301): [+ Od początku: liczby bliżej prawej, 14px na jednostkę] Szybka sesja tym samym tłem co Dokończ tekst; kolumny statystyk na stronie głównej uporządkowane — etykieta po lewej, liczby równo do prawej w każdej kolumnie, zmiany tygodnia w stałej szerokości, nagłówki bez nachodzenia.
- 2026-12-04 (upd302): słowa z Twoich tekstów — AI zamienia wycinek transkrypcji na proste, pełne, logiczne zdanie (6–12 słów, kontekst oryginału, dokładnie ta forma słowa; AI.simpleSentences, fixTextSentences w tle po wejściu na stronę główną i po dodaniu słowa; oryginał w srcS, kasuje stare tłumaczenie/warianty zdania); etykieta „Z TEKSTU” zamiast poziomu.
- 2026-12-04 (upd303, v. 1.001): kropki pod nazwą ćwiczenia = zadania w tej serii (zrobione / bieżące / do zrobienia) we wszystkich sesjach (do 40 zadań), już nie kroki planu; na dole strony głównej cienka kreska i numer wersji programu (APP_VER). ZASADA: każda aktualizacja podnosi APP_VER o 0.001.
- 2026-12-04 (upd304, v. 1.002): „Nie mogę teraz mówić” (Pomiń w Powiedz to) — przez 10 min program nie pokazuje ćwiczeń z mówieniem (usuwa je z bieżącej serii, nie dobiera do nowych, plan Krok po kroku je pomija).
- 2026-12-04 (upd305, v. 1.003): ćwiczenia z luką w zdaniu (Słowo do zdania, Wybierz słowo, Partykuła, Powiedz to, wyścig) — polska podpowiedź małą linijką u góry („Uzupełnij zdanie słowem: **odkryć**”), zdanie pogrubione w tej samej wielkości, głośniczek zawsze u góry po lewej, luka z czerwonych kropeczek bez ramki.
- 2026-12-04 (upd306, v. 1.004): ocena zdania innego niż klucz (Ułóż zdanie, Znajdź błąd) — mocniejszy model (Sonnet), inny akcent/kolejność przy tej samej informacji = poprawne bez kary („Inna poprawna kolejność”), AI zawsze omawia obie wersje (Twoją i wzorcową), bez wymyślonych braków i obcych liter.
- 2026-12-04 (upd307, v. 1.005): gra „Usłysz w filmie” → „Co on powiedział?”: fragment z YouGlish bez napisów, AI (Sonnet, AI.ygOptions) daje poprawne polskie tłumaczenie + 2 podchwytliwe (podobnie brzmiące słowa, przeczenie, czas, osoba); wybór 1–3, po odpowiedzi napisy z zaznaczonym słowem z nauki; Alt+W nie wiem, Alt+K inny film.
- 2026-12-04 (upd308, v. 1.006): Co on powiedział? — tylko jedno zdanie: film staje po pierwszym zdaniu (YouGlish onCaptionConsumed → pause), odpowiedzi AI dla tego zdania (kolejne napisy ignorowane), Powtórz odtwarza to samo zdanie, Inny film = nowe zdanie.
- 2026-12-04 (upd309, v. 1.007): Co on powiedział? — zasłona na dolną część filmu (napisy YouTube) do czasu odpowiedzi, ucięty panel YouGlish pod filmem; AI.ygOptions z polami wrong1/wrong2 i dłuższym czasem; humanError nie myli błędów kodu/timeoutu z brakiem internetu.
- 2026-12-04 (upd310, v. 1.008): Co on powiedział? — błędne odpowiedzi różnią się tylko jednym miejscem, które brzmi prawie tak samo (can/can't, I'll/I'd, thirteen/thirty, towel/trowel…); AI najpierw tworzy angielską wersję do pomylenia, po złym wyborze widać „to byłoby: …”.
- 2026-12-04 (upd311, v. 1.009): Co on powiedział? — gdy polskie tłumaczenia wychodzą identyczne (różnica nie do oddania po polsku), wybór z trzech wersji angielskich; AI ma obowiązek widocznej różnicy w polskich zdaniach.
- 2026-12-04 (upd312, v. 1.010): Co on powiedział? — tylko po angielsku: wybór z 3 angielskich wersji (oryginał + 2 do pomylenia ze słuchu), po odpowiedzi polskie tłumaczenie jako dodatek.
- 2026-12-04 (upd313, v. 1.011): kółko Krok po kroku — „Krok po kroku” 18px, kreska, duże dzisiejsze minuty (wszystkie ćwiczenia), pod spodem cienko „z N min” (cel), L po prawej na środku.
- 2026-12-05 (upd314, v. 1.012): kółko celu dnia bez przycisku — wklęsła tarcza z podziałką minut: u góry dzień tygodnia i godzina (odświeżane), pod kreską niebieskie minuty dziś i „z N min”; Krok po kroku jako różowy panel (L, Enter) nad Szybką sesją; „Dokończ tekst” zdjęty ze strony głównej (dostępny w Moich tekstach).
- 2026-12-05 (upd315, v. 1.013): zdanie w ćwiczeniu jako jeden tekst (mniejsza interlinia 1.28, bez dziur między częściami); po odpowiedzi wpisane słowo wyróżnione kolorem bez odstępów; przycisk YouTube na stałe obok głośniczka u góry po lewej.
- 2026-12-05 (upd316, v. 1.014): zdanie w ćwiczeniu zawsze w polu na 2 wersy (stała wysokość, wyśrodkowane w pionie) — karta nie skacze między zdaniami; dłuższe zdanie automatycznie mniejszą czcionką (fitSentence, min. 17px).
- 2026-12-05 (upd317, v. 1.015): kolory funkcji przycisków (jeden kolor = jedna funkcja, tło delikatne, napis/ikona/skrót ciemny tego samego koloru): Sprawdź niebieski, Dalej żółty, Umiem to zielony, Nie wiem czerwony, Trudne pomarańczowy, Wyjaśnij fiolet, Ucz mnie tego/Przygotuj ćwiczenia morski, Podpowiedź biały, Zgaduję szary; reszta bez koloru.
- 2026-12-05 (upd318, v. 1.016): zamiana kolorów — Sprawdź biały (najmocniejszy, Enter), Podpowiedź niebieska.
- 2026-12-05 (upd319, v. 1.017): ZASADA: biały = Enter, który prowadzi dalej w trakcie nauki — Sprawdź, Dalej (ćwiczenia, Tłumacz z AI, gry, słuchanie, raport, test), Zaczynamy w Kroku po kroku, Wyślij (asystent, Rozmowa), Kolejna runda. Różowe kafle startowe i przyciski decyzji w okienkach bez zmian. Żółty wolny.
- 2026-12-05 (upd320, v. 1.018): ZASADA: przed i po odpowiedzi ta sama ramka i te same miejsca — karta ćwiczenia min. 650px, rząd przycisków zawsze na dole; po odpowiedzi ikonki w tych samych slotach co przed (Zgaduję→Wyjaśnij, Cofnij→puste, Podpowiedź→Trudne, Umiem to→Umiem to), Dalej w miejscu i rozmiarze Sprawdź (fbControls, keepCardFrame).
- 2026-12-05 (upd321, v. 1.019): druga szansa w uzupełnianiu zdania — gdy odpowiedź pasuje do zdania (AI fits), ale to nie szukane słowo: „Blisko!” + podpowiedź pierwszej litery, bez błędu; poprawna druga próba = dobrze z podpowiedzią (bez awansu). Wyjaśnij otwarte = przycisk wciśnięty (bez napisu Zwiń).
- 2026-12-05 (upd322, v. 1.020): ZASADA zmieniona: Enter, który prowadzi dalej (Sprawdź, Dalej, Zaczynamy, Wyślij, Kolejna runda…) = różowy gradient jak Krok po kroku z białym napisem (zamiast białego). Biały i żółty wolne.
- 2026-12-05 (upd323, v. 1.021): okno „Cel dzienny zaliczony” bez przycisku Dalej — znika po Enter, Esc, spacji lub kliknięciu; mała podpowiedź na dole.
- 2026-12-05 (upd324, v. 1.022): przyciski pomocnicze w ćwiczeniach = ikona + opis (Zgaduję, Cofnij, Podpowiedź, Umiem to, Nie wiem, Wyjaśnij, Trudne), równa szerokość 118px, stałe miejsca; skróty klawiszowe i pełny opis tylko w dymku po najechaniu (data-tip). Sprawdź/Dalej zostają ze skrótem Enter.
- 2026-12-05 (upd325, v. 1.023): linijka z podpowiedzią w ćwiczeniu z marginesami 150px (nie wchodzi pod głośnik/YouTube), długa łamie się na 2 wersy (stałe miejsce na 2 wersy).
- 2026-12-05 (upd326, v. 1.024): głos Google HD (Cloud Text-to-Speech, Chirp 3 HD) — w Ustawieniach pole „Głos Google HD” (klucz tylko w przeglądarce, settings.gKey, nie trafia do kopii/plików) + Posłuchaj + wybór lektora (Aoede/Charon/Kore/Puck US, Aoede/Charon UK); nagrania zapamiętywane w IndexedDB (to samo zdanie = bez opłaty); błąd Google → komunikat i powrót do głosu przeglądarki.
- 2026-12-05 (upd327, v. 1.025): głos Google bez metalicznego brzmienia — nagranie bez kompresji (LINEAR16 24 kHz) w normalnym tempie, tempo przy odtwarzaniu (playbackRate, preservesPitch); stare MP3 pobierane na nowo; Posłuchaj jako ikonka głośnika.
- 2026-12-05 (upd328, v. 1.026): lista lektorów Google — wszystkie 30 głosów Chirp 3 HD w wersji UK i US (60), pogrupowane: UK kobiety / UK mężczyźni / US kobiety / US mężczyźni.
- 2026-12-05 (upd329, v. 1.027): przełączanie lektorów w ćwiczeniu — każde kolejne kliknięcie głośnika (Alt+S) = inny lektor z czwórki UK ♂ / UK ♀ / US ♂ / US ♀ (wybieranej w Ustawieniach → Przełączanie lektorów), pod głośnikiem etykieta aktualnego; nowe ćwiczenie i czytanie po odpowiedzi = lektor główny.
- 2026-12-05 (upd330, v. 1.028): głośnik w ćwiczeniu (przy głosie Google) jako owal: UK/US + ikonka z obwódką (różowa = kobieta, niebieska = mężczyzna), zmienia się przy przełączaniu lektora; YouTube obok owalu; w Ustawieniach te same znaczniki UK/US z obwódką; wyraźniejsze strzałki w polach wyboru.
- 2026-12-05 (upd331, v. 1.029): strona główna — trzecia kontrolka pod chmurką i iskierkami: głośnik = głos Google HD (zielony działa, różowy brak klucza/błąd Google, dymek z powodem, klik → Ustawienia).
- 2026-12-05 (upd332, v. 1.030): audyt UX — przycisk Dom i tytuł w tym samym miejscu na każdym ekranie (wspólna szerokość nagłówka 1180 px); ramka ćwiczenia nie rośnie po odpowiedzi (komunikat przewija się w środku; pomiar po dopasowaniu zdania); różowe „idź dalej”: Dodaj tekst, Słuchaj, Rozmawiaj, Przeglądaj.
- 2026-12-05 (upd333, v. 1.031): „Umiem to” zawsze tuż przy Sprawdź/Dalej po prawej (to samo miejsce przed i po odpowiedzi i w każdym rodzaju ćwiczenia; gdy brak Sprawdź — niewidoczne miejsce); pomoc po lewej.
- 2026-12-05 (upd334, v. 1.032): Zdanie z polskiego / kafelki — polskie zdanie nie wchodzi pod głośnik UK/US i YT (linia polecenia w wierszu głośnika, jak w Słowie do zdania).
- 2026-12-06 (upd335, v. 1.033): ocena tłumaczenia zdania krótko w punktach (werdykt w 1 linii + maks. 3 punkty „było → ma być — powód”, AI: points z kind error/style); bez „Wzorcowo” i długiego opisu; w linii „Ty:” błąd przekreślony na czerwono, „do poprawy” podkreślone; przycisk „Dopytaj” (E) otwiera od razu pole pytania do AI, bez długiego wyjaśnienia.
- 2026-12-06 (upd336, v. 1.034): przy wielu błędach — AI podaje do 8 punktów; werdykt liczy wszystkie (1 błąd / 2–4 błędy / 5+ błędów); w karcie 3 punkty (przy „Jeszcze nie” 2) i „+ N drobniejsze — Dopytaj E” w linii werdyktu; Dopytaj pokazuje pełną listę; w „Ty:” zaznaczone wszystkie; „Wróci w tej sesji” i „Następnym razem łatwiej” w jednej linii.
- 2026-12-06 (upd337, v. 1.035): kontrola AI także dla zdań z Twoich tekstów (po uproszczeniu; błędne poprawia albo wyłącza → Dziennik błędów → Poprawione zdania; istniejące sprawdzi raz przy starcie); ćwiczenia słowne: uwaga AI najwyżej 1 krótkie zdanie, przycisk „Dopytaj” (pole pytania od razu + „Pełne wyjaśnienie z przykładami”); „wróci w tej sesji” w linii werdyktu zamiast osobnej; cienki pasek przewijania w komunikacie.
- 2026-12-06 (upd338, v. 1.036): komunikat po odpowiedzi mieści się bez przewijania — żarówka (haczyk) w prawym rogu zamiast w tekście; w Słowie do zdania bez powtórzonego polskiego znaczenia (jest w poleceniu); przy dłuższym tekście najpierw ciaśniejsza czcionka (2 stopnie), przewijanie dopiero na końcu.
- 2026-12-06 (upd339, v. 1.037): bez powtórzeń w komunikacie — przy podobnej pisowni zamiast zdania AI różnica liter (Ty: contenpus → contemptuous); AI nie powtarza poprawnej odpowiedzi ani znaczenia, pisze tylko nową informację albo nic.
- 2026-12-06 (upd340, v. 1.038): „Zdanie jest złe” — pole „Poprawione zdanie” nie przyjmuje komentarza po polsku (wcześniej komentarz mógł zastąpić zdanie w ćwiczeniu).
- 2026-12-06 (upd341, v. 1.039): kosz po odpowiedzi (ikona obok flagi, klawisz Delete) — w ćwiczeniu słowa usuwa słowo z całego programu (wszystkie ćwiczenia, także „umiem”), w ćwiczeniu zdania usuwa to zdanie; pytanie w karcie (Enter usuń / Esc zostaw); przywracanie w Dzienniku błędów → Poprawione zdania.
- 2026-12-07 (upd342, v. 1.040): strona startowa — kafelki 4×2 (u góry: Moje teksty, Moje słówka, Czasy, Moje błędy; na dole: Rozmowa, Wymowa, Audycja, Graj); nowy kafelek Wymowa (U, na razie gra „pary dźwięków”); Statystyki jako okrągły przycisk pod zębatką (T); zamiast przełączników płaskie kontrolki stanu: szara ikona + kreska w rowku (zielona działa, czerwona błąd, szara wyłączone) dla Dysku, AI, Lektora i Wymowy; opis w dymku; Dysk wypukły (klikalny) tylko gdy przeglądarka czeka na zgodę.
- 2026-12-07 (upd343, v. 1.041): Wymowa etap 1 — Ustawienia → Lektor i dźwięk: pola „Wymowa (Azure)” (klucz, tylko w przeglądarce, bez kopii/eksportu) i „Region Azure” + test mikrofonem („Think about it”, wynik i ocena słów); moduł Pron w core.js (nagranie WAV 16 kHz, Azure Pronunciation Assessment REST, en-GB); kreska Wymowy na starcie: szara bez klucza, zielona z kluczem, czerwona po błędzie.
- 2026-12-07 (upd344, v. 1.042): Wymowa etap 2 — kafelek Wymowa (U) otwiera ekran Wymowy: bez klucza → info + pary dźwięków; bez testu → zaproszenie na test; po teście → wynik. Test startowy (ok. 5 min, Azure): 12 słów (2 na dźwięk: th, æ/ʌ, iː/ɪ, w/v, końcówki, ŋ) → 4 zdania (W2/W3) → 3 zdania intonacji (wzór US, prozodia) → akapit; mikrofon sam startuje i kończy po ciszy; lektor dopiero po próbie (S); Spacja jeszcze raz, Alt+K pomiń; adaptacja: >85 po 4 słowach → skrót do najtrudniejszych, <50 po części 1 lub 2 → koniec. Poziom W = najwyższa kolejna część ≥70. Wynik: kółko, poziom i czego brakuje, mapa dźwięków (paski), dokładność/płynność/kompletność/intonacja, najsłabszy dźwięk z wskazówką; zapis w D().pronLab.tests.
- 2026-12-07 (upd345, v. 1.043): licznik nagrań Azure — sekundy nagrań w miesiącu (D().pronUsage), w Ustawieniach „Nagrania w tym miesiącu: X min z 300”; ostrzeżenie przy 80% i 100% darmowego limitu (5 h); przy 429 komunikat o wykorzystanym limicie.
- 2026-12-07 (upd346, v. 1.044): test wymowy — wyraźny stan mikrofonu: szary „CZEKAJ… jeszcze nie mów” do chwili, gdy mikrofon naprawdę nagrywa, potem różowy pulsujący „MÓW TERAZ” i słupki głośności (zielone, gdy słyszy mowę), „NAGRANO · Oceniam…”; próg mowy dopasowany do mikrofonu (szum tła z pierwszych 0,25 s), dłuższa cisza przed końcem (słowa 1,1 s, zdania 1,4 s, akapit 2,5 s); ostrzeżenie przy kompletności <70 („powtórz: Spacja”); opis poziomu: czego brakuje wynika z części testu (np. „krótkie zdania co najmniej 70 (masz 64)”); treść karty nie skacze.
- 2026-12-07 (upd347, v. 1.045): Wymowa etap 3 — pierwszy test (ucięte nagrania) usunięty z historii; wynik testu: wariant A („Do utrwalenia: …” przy dźwiękach <70); „Ćwicz 3 min” (Enter): 2 najsłabsze dźwięki ×2 nagrania + trudne słowo + 3 zdania z intonacją (W4+, wzór US) albo zdania z Twoich słówek + akapit (W5); ocena po nagraniu (kolorowe słowa, kółko, werdykt, ile słów do szlifu); „Jak wymówić?” (J): najsłabsze słowo, głoski z ocenami (←→), usta/język/dźwięk, częsty błąd Polaków (baza ~23 głosek, bez AI, bez rysunków); „Łańcuch” (L) przy wyniku <70: słowo — od rozgrzewki głoski (her → were → world), zdanie — od końca; max 3 próby na krok; „Wolno” (S) lektor 0,75; zapis prób (pronLab.att), średnie dźwięków z ćwiczeń, trudne słowa (≥2 razy <60) na ekranie Wymowy i w kolejnych ćwiczeniach; awans poziomu: średnia ≥80 z 20 prób i żaden dźwięk <70 (max raz na tydzień); dźwięk /ɜː/ (world, bird) w bazie ćwiczeń.
- 2026-12-07 (upd348, v. 1.046): czas w Wymowie (test i ćwiczenia) liczy się do minut dnia i celu (także podczas nagrywania bez ruchu myszą); w Statystykach osobna pozycja „Wymowa”.
- 2026-12-08 (upd349, v. 1.047): dzień serii = co najmniej 5 min nauki; ukończona Szybka sesja krótsza niż 5 min już nie zalicza dnia (dni sprzed 8.12 bez zmian, żeby nie psuć historii serii).
- 2026-12-08 (upd350, v. 1.048): kółko celu na starcie — pasek jasnoniebieski do zaliczenia dnia (5 min), potem cały niebieski; początek równo na 12, końce zaokrąglone; pełny zamknięty pierścień po osiągnięciu celu; ciemna kreska podziałki w miejscu 5 min (przesuwa się z celem dziennym, znika przy celu ≤5 min); cyfra minut jasnoniebieska do 5 min; dymek: „do zaliczenia dnia: N min” / „dzień zaliczony ✓”.
- 2026-12-08 (upd351, v. 1.049): Wymowa — Azure nie podaje nazw głosek dla en-GB: przy „Jak wymówić?” program raz ocenia to samo nagranie w en-US i bierze nazwy głosek (wskazówki działają); Łańcuch (L) dostępny także gdy całość ≥70, ale jedno słowo <60 — wtedy: słowo → od niego do końca zdania → całe zdanie; poprawiony komunikat bez nazwy głoski.
- 2026-12-08 (upd352, v. 1.050): Wymowa etap 4 — Statystyki → zakładka „Wymowa” (zakres tydzień=14 dni/miesiąc=30/od początku): wynik dzienny z ćwiczeń + testy (kółka), KPI (poziom, 7 dni ±, ostatni test ±, nagrania, dni z wymową), dźwięki teraz vs test startowy (kreska + różnica), dokładność/płynność/intonacja, minuty wymowy dziennie (cel 3 min), trudne słowa opanowane/do ćwiczenia; ekran Wymowy: mały wykres 14 dni (od 3 dni ćwiczeń); Krok po kroku: krok „Wymowa 3 min” gdy jest klucz Azure i test, a dziś jeszcze nie było wymowy (zastępuje grę par dźwięków).
- 2026-12-08 (upd353, v. 1.051): zapis pamięci (bez zmian wyglądu) — przy każdej pierwszej odpowiedzi na kartę w powtórce D().retLog dostaje [czas, dni od ostatniej nauki, pamiętał bez pomocy 0/1, typ]; podstawa przyszłego wykresu retencji.
- 15.11.2026 (upd172): Strona główna — kafelki „Moje teksty” i „Rozmowa” zamienione miejscami; podpis Moich tekstów: „czytaj i tłumacz z AI”.

### 09.12.2026 — upd357: informacja bez wypukłości
- Audyt (Playwright, wszystkie ekrany + wstrzyknięte elementy) wypukłych cieni na elementach nieklikalnych. Poprawione na płaskie (z obrysem): okienko oceny nad planszą (.fb-pop, obrys w kolorze tła: zielony/czerwony/żółty), pierścień zegara na ekranie głównym (.kring .mid), ekran powitalny (.modal, .logo), zdobyte odznaki (.medal), kafelki wyniku testu poziomu (.skill.raised), okno „krok zrobiony” (.gd-card), dymek słowa w transkrypcji (.tr-wpop), okienko haczyka (.hk-pop), panel AI (.qa-panel), podpowiedzi [data-tip]. Wszystko w jednej sekcji na końcu style.css.
- 2026-12-09 (upd357, v. 1.055): numer wersji podbity po audycie wypukłości.
- 2026-12-09 (upd358, v. 1.056): zegar celu na starcie — zamiast kreski w miejscu 5 min niebieska kropka (#5A84BC, wersja A z makiety); do 5 min liczba minut i pasek jasnoczerwone (#DC766F, zamiast jasnoniebieskiego), od 5 min niebieskie jak dotąd.
- 2026-12-09: MAKIETA USTAWIEŃ v3 zaakceptowana do wdrożenia po tygodniu próby (15.12) — zastępuje opis z 8.12. Układ: rząd 1 = Nauka | Lektor i dźwięk | (Ćwiczenia w sesjach + Dane); rząd 2 = Klucze i usługi (2 kolumny, trzy jednakowe panele Claude/Google/Azure: ikona, nazwa + krótki opis, kropka stanu, pola jedno pod drugim, „Testuj” na dole; „Sprawdź wszystkie” w stopce) | Kopie zapasowe (2 panele: Dysk Google — folder, stan zapisu, „Zmień folder”/„Zapisz teraz”; Plik na komputerze — data, „Wczytaj z pliku”/„Zapisz do pliku”; 4 przyciski tej samej wielkości, siatka 2×2). Dane: 4 liczby w rzędzie z pionowymi kreskami. Pola wyboru zaokrąglone (wklęsłe puste, zielone z ✓). Wszystkie wklęsłości przezroczyste (bez wypełnienia). „Zatwierdzaj automatycznie” → „Sprawdzaj po pauzie w mówieniu”. US/UK/oba wypukłe (klikalne). Mieści się bez przewijania na 1500×950. Skrypt makiety: test/setmock2.py (sesja 09.12).
- 2026-12-09: makieta Ustawień v4 (makiety/ustawienia_v4.png) — jak v3, plus: oczko „Pokaż klucz” w polu przy każdym z trzech kluczy (bez przycisku kopiowania), kółka „i” przezroczyste, „Sprawdź wszystkie” w jednej linii z dolnymi przyciskami Kopii.
- 2026-12-09: makieta Ustawień v5 — „Akcent w filmach”: bez przycisku „oba”; US i UK to dwa niezależne przełączniki (oba wciśnięte = oba akcenty, czyli dotychczasowe "all"); co najmniej jeden musi zostać wciśnięty — próba wyłączenia ostatniego nic nie zmienia.
- 2026-12-09 (upd359, v. 1.057): WDROŻONE nowe Ustawienia wg makiety v5 — rząd 1: Nauka | Lektor i dźwięk | Ćwiczenia w sesjach + Dane (4 liczby z kreskami); rząd 2: Klucze i usługi (3 jednakowe panele Claude/Google/Azure: kropka stanu włączone/wyłączone/błąd, pola jedno pod drugim, oczko w polu klucza, „Testuj”; głosy do przełączania w panelu Google; „Sprawdź wszystkie” = Claude + Google) | Kopie zapasowe (panel Dysk Google: stan w nagłówku, folder + linki zmień/odłącz, „Wczytaj z Dysku”/„Zapisz teraz”; panel Plik: „Wczytaj z pliku”/„Zapisz do pliku”; 4 przyciski równe). Akcent US/UK niezależnie (oba = 'all', jeden musi zostać). Zaokrąglone pola wyboru, wklęsłości przezroczyste, „i” przezroczyste (globalnie). Rekord rozgrzewki zniknął z Ustawień. CSS: sekcja upd359 na końcu style.css (klasy sn-*).
- ZASADA (9.12.2026, Artur): zmiany, które niczego nie psują w nauce (np. Ustawienia, Statystyki), wdrażamy od razu, także w tygodniu próby — Claude pilnuje, czy zmiana nie dotyka nauki/pomiaru, i zawsze pokazuje wynik i czeka na potwierdzenie przed wgraniem.
- 2026-12-09 (upd360): przycisk Filmy (YouTube) zawsze na górze planszy — obok głośnika, a gdy głośnik jest w okienku oceny albo go nie ma, na jego miejscu (ygTop, klasy yg-top / yg-solo); nigdy w okienku oceny.
- 2026-12-09 (upd361, v. 1.059): „Powiedz to” ocenia Azure zamiast rozpoznawania Google (Google poprawiało słowa z kontekstu — pomiar niewiarygodny). Nagranie Pron.record → Pron.assess(zdanie wzorcowe, en-GB); azSpeakJudge: 80+ i szukane słowo ≥60 bez pominięcia = Dobrze, 60–79 = Prawie, reszta = Jeszcze nie; słowa kolorowane (zielone/żółte/czerwone/przekreślone). Powtórka po ocenie (M) też przez Azure, bez zmiany wyniku. Bez klucza Azure „Powiedz to” wypada z sesji (typeEnabled), w Ustawieniach „Powiedz to · Azure” wyłączone, w Graj komunikat. Rozmowa nie liczy się już do poziomu ani trafności Mówienia (tylko XP). Jednorazowo wyczyszczona historia Mówienia z Google (D().spkAz), poziom bez zmian.
- 2026-12-10 (upd362, v. 1.061): „Twój problem / Uparty błąd” — licznik liczy tylko sam problem, nie całe zdanie (wcześniej literówka albo liczba mnoga zerowały licznik i pokazywały starą zasadę, choć problem był zrobiony dobrze). AI.judgeTranslation dostaje 7. parametr problem {wrong,right,rule} i zwraca problem_ok + problem_note (jedno zdanie o TEJ odpowiedzi) — to samo zapytanie, bez dodatkowego kosztu. Bez AI: zapas mechaniczny (różnica błąd→poprawka, np. at→on, + containsTarget, z pominięciem side-poprawek obejmujących problem). Gdy problem źle: notatka AI zamiast zapisanej zasady; zasada tylko jako „Przypomnienie zasady” w trybie bez AI.
- 2026-12-10 (upd363, v. 1.062): „Powiedz to” — przywrócony przebieg nagrania jak w Wymowie (zgubiony przy przejściu na Azure w upd361): CZEKAJ… (mikrofon się włącza) → MÓW TERAZ ze słupkami głośności (#spLvl, zielone przy głosie) → NAGRANO / Oceniam. S.azPh = prep/rec/busy, azPhaseHtml(), azLevel(); także w „Powiedz jeszcze raz” (M).
- 2026-12-10 (upd364, v. 1.063): odsłuch własnego nagrania — pod każdym wynikiem Azure (Wymowa: ćwiczenia i test; „Powiedz to”) przycisk „Moje nagranie” (klawisz O) odtwarza dokładnie WAV wysłany do oceny, obok długość nagrania i „Azure usłyszał: …” (r.heard). keepWav()/myWavHtml()/playMyWav(). Powód: pojedyncze słowa oceniane ~60, a zdania ~100 — sprawdzić, czy nagrywanie nie ucina krótkich słów (ciche p/d); jeśli tak → poprawić próg/oczekiwanie na ciszę przy krótkich słowach; jeśli nie → próg „dobrze” dla pojedynczych słów ~70 + wskazanie głoski.


## Nowy design „Siatka 4×8” — zasady (makieta zatwierdzona 13.12.2026, przed wdrożeniem)

Makiety: `makiety/nowy_design_strona_glowna.png` (1440 px), `makiety/nowy_design_ekran_1280.png`, `makiety/nowy_design_ekran_waski.png`, `makiety/nowy_design_stany.png`, `makiety/nowy_design_dlugie_slowo.png`, żywa: `makiety/nowy_design_interaktywna.html`.

**ZASADA NADRZĘDNA: wszystkie kolejne strony (ćwiczenia, statystyki, ustawienia, moduły) projektujemy w tym samym wymiarze — siatka 8 kolumn × 4 rzędy, moduł 170×170 px, max szerokość 1360 px — składając je z modułów (1×1, 2×1, 2×2, 3×1, 4×1).**

- **Siatka:** 8×4, moduły stykają się krawędziami, bez odstępów, zaokrąglone tylko rogi całej siatki (28 px).
- **Stały moduł w prawym górnym rogu na KAŻDEJ planszy:** Statystyki (T), Ustawienia (O), AI (Alt+Q / ?) i 4 anonimowe kropki stanu 12 px (Dysk, AI, Głos Google, Ocena wymowy Azure; wszystkie zielone #74B23F = OK, szara = wyłączona, ceglasta = błąd; kropka Dysku klikalna, gdy przeglądarka czeka na zgodę). Na stronie głównej pływający przycisk AI ukryty.
- **Kolor = funkcja:** rzędy z działaniami kolorowe; rzędy informacyjne (góra i dół strony głównej) jedno kremowe tło, pola rozdzielone cienkimi kreskami.
- **Te same kolory nigdy się nie stykają krawędzią** (sprawdzać skryptem przy każdym układzie). Każdy moduł nawigacyjny ma inny kolor.
- **Płasko:** bez cieni, bez wypukłości i wklęsłości. Stara zasada „wypukłe = klikalne” NIE obowiązuje w nowym designie. Klikalny jest cały moduł albo pigułka/kółko; kursor-łapka.
- **Paleta:** krem tło #F7F3E3 · ciemna zieleń tekst #0F3B2E · żółty #F9D56E · jasny żółty #FBE6A6 · szałwia #C7D9A7 · jasna szałwia #E3EED3 · oliwka #8E9E6B · mięta #CFEDE6 · lawenda #D6CDEB · morela #F5C49B · biel #FFFFFF · ceglasty (uwaga/za mało) #B5523B · zielony wzrost (tekst ▲) #3E7D52 · zielona dioda kontrolek #74B23F · ciemniejszy krem pod ikonami #EAE4D0. Różu nie używamy.
- **Żółty** = najważniejsze w danym miejscu (np. tłumaczenie słowa dnia).
- **Ceglasty** = „za mało / uwaga”: pierwsze 5 min celu (łuk i liczba), spadki ▼ w Tygodniu.
- **Czcionki:** Literata 800–900 (nagłówki, liczby, nazwy modułów) + Montserrat 400–700 (drobne teksty, przyciski, etykiety wersalikami). Dołączone lokalnie (offline).
- **Bez zbędnych napisów:** brak etykiet „Słowo dnia”, „Cel na dziś”, „Poziomy”, „Kalendarz”; opisy i stany w podpowiedziach po najechaniu (ciemny dymek po 0,4 s).
- **Liczby w modułach informacyjnych:** pogrubiona liczba po lewej, opis po prawej, wiersze rozdzielone pojedynczą ciągłą kreską poziomą.
- **Animacje:** tylko delikatny ruch ikony po najechaniu (kiwanie jak puchar Bossa); w Kroku po kroku rusza się tylko strzałka. Brak efektów kliknięcia — zmiana ekranu jest potwierdzeniem. Informacja zwrotna tylko tam, gdzie zostajemy na ekranie (Umiem → komunikat z Cofnij, głośnik → pulsujący okrąg, Skojarzenie → okienko). prefers-reduced-motion wyłącza animacje.
- **Długie słowo dnia:** czcionka zmniejsza się, aż słowo zmieści się w swojej szerokości (min. połowa rozmiaru).
- **Ekrany:** ≥1440 px pełny rozmiar; 1100–1440 px cała siatka skalowana proporcjonalnie; <1100 px układ 4 kolumny × 8 rzędów (te same moduły, kolejność: słowo dnia, informacje+ikony, cel+krok, 8 modułów, poziomy, kalendarz+Boss), poziome kreski między neutralnymi rzędami.

**Strona główna — ustalenia szczegółowe:**
- Słowo dnia 4×1: etykieta „trudne” nad głośnikiem (powód wyboru), zdanie z pogrubionym słowem, słowo, tłumaczenie w całości na żółtym; Ćwicz (W) szałwiowa pigułka, Umiem (obrys), Skojarzenie (żarówka). Bez kropki po słowie. Gdy brak słowa: słowo z największą liczbą powtórek po błędach.
- Rząd 1: Plan na dziś · Tydzień (porównanie ▲ zielone / ▼ ceglaste / = szare, małe, pod liczbą) · Od początku · moduł ikon.
- Cel na dziś 2×2: zegar (godzina nad dniem tygodnia), liczba minut, „z 30 minut”, kreski minutowe na zewnątrz pierścienia, kropka w miejscu 5. minuty.
- Krok po kroku 2×2 lawenda: okrągły napis wokół kropki „Start” + mała strzałka, skrót L w rogu, Szybka sesja (S) jako pigułka na dole modułu (osobne kliknięcie). Stan planu tylko w podpowiedzi.
- 8 modułów 1×1 (K M C D R U A G): ikona z pierścieniem „ile dni bez” (ciemnozielony, grubszy, bez kolorów), nazwa, skrót; Moje błędy z plakietką „n do nauki”. Podtytuły w podpowiedziach. Kolory: Teksty szałwia, Słówka mięta, Czasy morela, Błędy jasny żółty, Rozmowa biel, Wymowa oliwka, Audycja żółty, Graj jasna szałwia.
- Poziomy 4×1: 4 umiejętności, pasy C1–A1 z procentami, bieżący poziom wyróżniony tylko pogrubieniem, podpis pod spodem, Mówienie wyszarzone gdy wyłączone. Bez dużego „B1”.
- Kalendarz 3×1: „Grudzień” jasnozielony, seria (★ przy rekordzie, „dni z rzędu”, rekord), małe tarcze ochrony pod serią, siatka dni (weekend pogrubiony, dni nauki szałwia, dziś ciemne, dzień chroniony = tarcza).
- Boss 1×1 (B): stany gotowy / zablokowany (kłódka, „trudnych: x z 6”) / pokonany; Test miesiąca (P) zastępuje pole Bossa, gdy dostępny (pierwszeństwo przed Bossem).
- Numer wersji małym drukiem pod siatką.

**Wdrożenie (po tygodniu próbnym 15.12):** przełącznik w Ustawieniach „Wygląd: klasyczny / nowy”, nowa strona w osobnej funkcji i osobnym CSS, stara nietknięta; element po elemencie, test automatyczny (wszystkie kliknięcia i skróty, liczby statystyk identyczne), zrzut + potwierdzenie przed każdym wgraniem.

**ZASADA PROJEKTOWANIA KOLEJNYCH STRON (13.12.2026):** zanim powstanie makieta strony w nowym designie, najpierw robimy spis wszystkich jej funkcji z kodu (każdy element → funkcja w app.js → klawisz → stany: pusty / zablokowany / błąd / długi tekst). Makieta musi pokrywać 100% spisu; braki wypisujemy i uzupełniamy przed zatwierdzeniem. Spis służy potem jako scenariusz automatycznego testu przy wdrożeniu (stara i nowa wersja muszą robić to samo).

### Plan bezpieczeństwa wdrożenia nowego designu (małe etapy, 13.12.2026)

1. **Przed pierwszą zmianą:** znacznik w GitHubie na v1.063 (punkt powrotu jednym poleceniem); test bazowy na obecnej wersji — zapis wszystkich liczb strony głównej (plan, tydzień, od początku, poziomy, seria) i mapy: każde kliknięcie i skrót → dokąd prowadzi; przed każdym wgraniem sprawdzić, że ostatni zapis na Dysk się udał.
2. **Izolacja:** nowa strona w osobnym pliku (js/home2.js) i osobnym CSS działającym tylko przy włączonym nowym wyglądzie (nie może zmienić starych ekranów). W istniejącym kodzie zmienia się jedna linijka — przełącznik klasyczny/nowy. Nowa strona tylko czyta dane; wszystkie działania wołają istniejące funkcje; te same identyfikatory elementów (#guide, #quick, #wodGo, data-nav, #kClock, kontrolki), żeby obsługa kliknięć, skrótów i odświeżania działała bez zmian. Automatyczne sprawdzenie przed wgraniem, że home2 nie zapisuje danych sama.
3. **Podgląd zamiast przełączenia:** w trakcie budowy nowy wygląd tylko przez dopisek w adresie (np. `?ui=new`); na co dzień klasyczny, nietknięty. Każdy etap = jeden moduł w podglądzie, nowy numer wersji, potwierdzenie Artura.
4. **Bezpiecznik awaryjny:** błąd przy rysowaniu nowej strony → automatycznie klasyczny widok + komunikat „nowy wygląd chwilowo wyłączony”; błąd trafia do dziennika w Ustawieniach. Nauka nigdy się nie blokuje.
5. **Test po każdym etapie (automatycznie, przed pokazaniem):** kliknięcia i skróty prowadzą tam, gdzie w starej wersji; liczby identyczne jak w klasycznej; zero błędów w konsoli; nic się nie ucina; te same kolory się nie stykają; zrzuty 1440 / 1280 / wąskie okno; test bez internetu (czcionki lokalne); stara wersja działa identycznie.
6. **Przełączenie na stałe etapami:** wszystkie moduły w podglądzie → 2–3 dni używania podglądu → nowy domyślny, klasyczny w Ustawieniach jako powrót jednym kliknięciem → po 2 tygodniach bez problemów usunięcie starego kodu strony głównej.
7. **Kolejne ekrany tym samym schematem:** spis funkcji → makieta → podgląd → moduł po module → przełączenie. Zawsze tylko jeden ekran naraz.

### Ekran ćwiczenia — nowy design (makieta zatwierdzona 13.12.2026)

Makiety: `makiety/nowy_design_cwiczenie_odpowiedz.png`, `makiety/nowy_design_cwiczenie_wyniki.png` (dobrze / literówka / błąd), `makiety/nowy_design_cwiczenie_typy.png` (wnętrze karty dla 11 typów).

**Siatka 8×4 (faza odpowiedzi):**
- Rząd 1 (neutralny, kreski): Przerwij (Esc) 1×1 · tytuł 3×1 (podtytuł: Krok po kroku · krok x z n / temat / Poprawka błędów n/N; nazwa ćwiczenia lub „Boss tygodnia”; plakietka typu: SŁOWNICTWO / TWÓJ PROBLEM / UPARTY BŁĄD / PROSTSZA WERSJA / ZDANIE Z POLSKIEGO) · postęp 2×1 (czas do końca bloku lub czas gry, pasek bloku / Bossa / limitu gry, Combo ×n) · Słowo 1×1 · stały moduł Statystyki/Ustawienia/AI/kropki.
- **Skala słowa:** 5 kropek + dwa zaokrąglone prostokąty: tydzień (2× wysokość kropki) i miesiąc (3×); napis n/5 i zmiana (+1 · dziś liczone / −1 · wróci wcześniej); „znam” = wszystko wypełnione + napis „znam”. Dni „Twojego problemu” w tym samym module.
- Rzędy 2–3: karta ćwiczenia 6×2 (biała) — polecenie zawsze NA GÓRZE karty, zdanie i pole odpowiedzi wyśrodkowane w pozostałym miejscu (miejsce na dłuższe zdania). Z boku 2×2: Odsłuchaj (Alt+S, mięta; kliknięcie znowu = inny lektor UK♂/UK♀/US♂/US♀) · Podpowiedź (Alt+P, jasny żółty; w Dyktandzie „Wolniej”, w Czasach „Który czas?”) · Nie wiem (Alt+W, szałwia) · Umiem to (Alt+Enter, bez koloru; ukryte przy „Twoim problemie”).
- Rząd 4: Zgaduję (Alt+N) przełącznik 2×1 bez koloru · skróty (Enter / Enter Enter przy pustym = nie wiem / Shift+Enter = sprawdź jako zgaduję / Alt+S) · Sprawdź (Enter) 2×1 żółty; w trakcie oceny AI: „AI sprawdza…”. W typach z wyborem 1–4 Sprawdź wyszarzone z podpowiedzią „wybierz 1–4”.

**Faza oceny:** karta w kolorze wyniku — dobrze = mięta, literówka / zgaduję = jasny żółty, błąd = biała karta + ceglasty pasek u góry, ceglasta ikona ✕ i tytuł. W karcie: wynik + krótki opis, poprawne zdanie z wyróżnionym słowem (żółte), „Ty:” z zaznaczonym błędem (ceglasty), miejsce na wyjaśnienie AI. Z boku: Wyjaśnij/Dopytaj/Zwiń (E, lawenda) · Uprość (Z, mięta; kropka-rekomendacja po 3 nieudanych) · Trudne (T, szałwia, przełącznik) · Filmy (V, biel). Rząd 4: ikony Odsłuchaj (S), Haczyk (H), Zdanie złe (X), Usuń z nauki (Del) · Umiem to 3×1 bez koloru · Dalej (Enter) 2×1 żółty. Kolory sprawdzone skryptem we wszystkich trzech wynikach (żadne takie same się nie stykają).

**Wnętrze karty dla typów:** wybór 1–4 (Wybierz słowo, Partykuła, Czasy-wybierz) = 4 równe przyciski z numerami, wybór od razu ocenia · Phrasal verb z pamięci = dwie luki + pole · Ułóż zdanie = pole ułożonych słów (ciemne kafelki, kreska wstawiania, Cofnij ⌫ w karcie) + kafelki 1–0 (użyte bledną) · Znajdź błąd = klikane słowa z numerami (krok 2: zaznaczony fragment + pole „popraw”) · Dyktando = duży ciemny przycisk odtwarzania + pole na całe zdanie · Powiedz to = zdanie na całą szerokość, mały ceglasty mikrofon wyśrodkowany na dole + „MÓW TERAZ” z paskami głosu (CZEKAJ/MÓW/NAGRANO jak w v1.062), po nagraniu Moje nagranie (O) i Powiedz jeszcze raz (M) · Przetłumacz / Czasy-przetłumacz = duże polskie zdanie + pole „wpisz albo powiedz” z mikrofonem (Alt+M) · Czasy-odmień = zdanie z nawiasem + „Po polsku” + pole.
**Pomiń (Alt+K):** w „Powiedz to” zajmuje miejsce Zgaduję; w Przetłumacz tylko gdy nie udało się przygotować polskiego zdania (razem ze „Spróbuj ponownie”).
**Stany przejściowe w karcie:** „Przygotowuję opcje…”, „Przygotowuję polskie zdanie…”, „Blisko!” przy drugiej próbie, „Nic nie wpisano — Enter jeszcze raz”.

**ZASADA OGÓLNA — DOLNY RZĄD (13.12.2026):** na każdej planszy dolny rząd jest bez koloru (kremowe tło, pola rozdzielone kreskami); kolor ma tylko główne działanie ekranu (żółte: Sprawdź / Dalej / Zakończ na dziś). Pozostałe działania w dolnym rzędzie (Zgaduję, Umiem to, Jeszcze jeden blok, zapis na Dysku, narzędzia) — bez koloru.
**Podsumowanie sesji:** bez podpowiedzi „Albo spróbuj” (Wymowa, Czasy, Graj itp.) — po zakończonej sesji ich nie pokazujemy.
**ZASADA OGÓLNA — SKRÓT KLAWISZOWY (13.12.2026):** literka skrótu klawiaturowego modułu zawsze w prawym górnym rogu modułu (także w głównym działaniu: Sprawdź, Dalej, Zakończ na dziś). W pigułkach wewnątrz modułu (Ćwicz W, Szybka sesja S) skrót zostaje w pigułce.
**Podsumowanie sesji — dolny rząd:** zapis na Dysku 5×1 · Jeszcze jeden blok (B) 1×1 bez koloru · Zakończ na dziś (Enter) 2×1 żółty.

### Podsumowanie sesji — nowy design (makieta zatwierdzona 13.12.2026)

Makiety: `makiety/nowy_design_podsumowanie.png` (z wydarzeniami), `makiety/nowy_design_podsumowanie_bez_wydarzen.png`, `makiety/nowy_design_przewijanie.png`.
- Rząd 1: tytuł 3×1 („Sesja zakończona” / „Runda zakończona”, komunikat o celu, pasek celu, seria) · liczby 2×1 (minuty, +XP, % poprawnych) · liczby 2×1 (najdłuższe combo, nowe słowa [+ ćwiczenia], „Umiem to”, trafienia w rozgrzewce) · stały moduł.
- Rzędy 2–3: wydarzenia 2×2 żółty — tylko gdy są (Awans!, Boss pokonany / Boss jeszcze stoi, Nowa odznaka); „Z czym był kłopot” biała lista (typ, słowo lub zdanie, Haczyk, Umiem to — drugie kliknięcie cofa); „Dziś nowe” miętowa (nowe słowa, „Umiem to” z cofnij, Następnym razem trudniej, Opanowane). Bez wydarzeń listy po 4×2.
- Rząd 4: zapis na Dysku 5×1 (przy błędzie „Zapisz ponownie”) · Jeszcze jeden blok (B) 1×1 bez koloru · Zakończ na dziś (Enter) 2×1 żółty. Warianty napisów: gry z limitem → Wróć (Esc) / Kolejna runda (Enter); Czasy / teksty / gry → „Jeszcze raz…”, „Wróć do…”.
- Bez „Albo spróbuj” (funkcja wyboru najdawniej używanych modułów zostaje — korzystają z niej pierścienie na stronie głównej).

**ZASADA OGÓLNA — PRZEWIJANIE W MODULE (13.12.2026):** gdy treść modułu się nie mieści, moduł przewija się w środku (strona się nie przesuwa), a po prawej stronie modułu jest delikatna pionowa kreska (1,5 px, 20% ciemnej zieleni) z ciemną kropką (9 px) pokazującą położenie. Bez systemowego paska przewijania. Kreska tylko wtedy, gdy jest co przewijać.

### Statystyki — nowy design (makieta zatwierdzona 13.12.2026)

Makiety: `makiety/nowy_design_statystyki.png` (plansza działów), `makiety/nowy_design_statystyki_minuty.png`, `makiety/nowy_design_statystyki_dzialy.png` (8 pozostałych działów). Dane i treść działów — wiernie według oryginału (renderStats i funkcje zakładek), bez dodatków.

**Plansza działów:** rząd 1: domek (strona główna, Esc) na środku modułu 1×1 · „Statystyki” (bez opisu) · stały moduł. Środkowy pas wypełniony w całości kafelkami działów (zamiast zakładek), tylko ikona + nazwa, bez liczb i bez skrótów: Minuty, Umiejętności, Wymowa, Mapa słownictwa, Aktywność i rekordy, Kamienie milowe, Poziom gracza — 2×1; Raporty, Odznaki — 1×1. Bez kafelka „Test miesiąca” (test jest na stronie głównej w polu Bossa, a jego data / „Zrób test” / ostatni wynik — w dziale Umiejętności). Rząd 4: zakres 1×1 (Tydzień / Miesiąc / Od początku jeden pod drugim, kreski, wybrany pogrubiony z kropką, bez skrótów) + liczby okresu: czas nauki, XP, trafność, nowe słowa (ze zmianą ▲▼) i razem od początku.
**Otwarty dział:** moduł 1×1: domek (strona główna) · kreska · strzałka ‹ (powrót do Statystyk, Esc). Obok kafelek działu w jego kolorze: u góry na środku strzałki ‹ | › (poprzedni / następny dział, także klawisze ← →), nazwa na dole, bez ikony. Reszta planszy (neutralna) na treść działu. Zakres 1×1 w lewym dolnym rogu tylko w działach, w których zmienia dane (Minuty, Umiejętności).
- Minuty: wykres dzień po dniu (ten tydzień / poprzedni / średnio w ten dzień tygodnia — trzeci, żółty słupek; linia celu ceglasta), osie X i Y, podziałka i delikatne linie co 15 min (przy większych zakresach odpowiednio większa); z boku razem / średnio na dzień nauki / dni z celem / najlepszy dzień; ostatnie 4 tygodnie (obrys, liczby nad słupkami); powtórki w najbliższych dniach 2×1 w prawym dolnym rogu (obrys, liczby nad słupkami).
- Umiejętności: trafność w okresie z kreską średniej + „skąd ten poziom?”; poziom w czasie (A1–C1); poziom zdań; następny test / Zrób test / Ostatni wynik.
- Wymowa: Twoje pary (z „Powiedz to”) i Dźwięki trudne dla Polaków (8 zestawów z PRON_SETS, z przykładem).
- Mapa słownictwa: znane słowa z ogółu, etap, prognoza, Powtórz słowa; paski A1–C1 + PV (nauka / tydzień / miesiąc / znam).
- Aktywność i rekordy: mapa roku (skala od jasnej szałwii do ciemnej zieleni, weekendy pogrubione, zmiana roku), rekordy (najlepszy dzień, najdłuższa seria, najlepszy tydzień, rekord rozgrzewki, najlepsze combo), obecna seria, dni z nauką.
- Kamienie milowe: łańcuchy Słowa / Godziny / Dni nauki wg MILES (zdobyte z datą, następny z postępem).
- Raporty: tygodnie (zakres, pasek, minuty, ▲▼ %, nowe słowa i trafność) — kliknięcie otwiera raport.
- Poziom gracza: rangi PL_RANKS z kropkami poziomów, do następnego poziomu, za Tobą, do rangi Maratończyk, ostatnie awanse, zasada XP.
- Odznaki: siatka (zdobyte z gwiazdką i datą, reszta z postępem); więcej niż się mieści — przewijanie w module.

**ZASADY OGÓLNE dopisane przy Statystykach (13.12.2026):**
- domek zawsze na środku swojego modułu;
- kafelki działów / sekcji 2×1; gdy się nie mieszczą — rzadziej używane 1×1; środkowy pas zawsze wypełniony w całości;
- sobota i niedziela zawsze pogrubione (wykresy, kalendarze);
- liczby zawsze nad słupkami wykresu; wykresy z osiami X i Y;
- nie powtarzamy tej samej informacji dwa razy na planszy;
- nie dodajemy informacji, których nie było w oryginale (pustych pól nie trzeba wypełniać).

## Ustawienia — nowy design (zatwierdzone 14.12.2026)

Makieta: `makiety/nowy_design_ustawienia.png`. Jedna strona, bez drugiego poziomu i bez przewijania.

**Układ (siatka 8×4):**
- Rząd 1: domek (c1) · żółty kafelek „Ustawienia” z polem Imię u góry i tytułem na dole (c2) · 5 ustawień liczbowych w wierszach: Nowe słowa dziennie, Nowe ćwiczenia dziennie, Cel dzienny (min), Blok (min), Długa odpowiedź po (s) — przyciski − / + (c3–5) · Poziom słownictwa: pigułki A1–C1 + przycisk Test poziomu z dopiskiem „ustawi od nowa poziomy wszystkich umiejętności” (c6–8).
- Rząd 2 (cztery kafelki 2×1): Głos lektora (lista lektora głównego + Tempo) · Głośność (suwak + wartość) i Akcent w filmach · Dźwięk i mówienie (Dźwięki włączone, Czytaj zdanie po odpowiedzi, Zatwierdzaj automatycznie + Test głosu, Posłuchaj dźwięków) · Ćwiczenia w sesjach (8 checkboxów jak w oryginale).
- Rząd 3: Kopia 2×1 (lewa kolumna Dysk Google: folder, zmień folder / odłącz, Wczytaj / Zapisz; prawa kolumna Plik: data ostatniej kopii, Wczytaj / Zapisz; oddzielone kreseczką) · Claude · asystent AI (klucz + oko, Model szybki, ☑ Do wyjaśnień = „Lepszy model do wyjaśnień”, Sprawdź połączenie) · Google · lektor HD (klucz, 4 listy lektorów UK♂ UK♀ US♂ US♀, Posłuchaj głosu) · Azure · ocena wymowy (klucz, region, nagrania w tym miesiącu X z 300 min, Test oceny wymowy).
- Rząd 4: Dane na całą szerokość — 5 dużych liczb (w nauce, w bazie, XP, najlepsze combo, rekord rozgrzewki) oddzielonych pionowymi kreseczkami + po prawej Znane zdania (n), Otwórz słownik (podpowiedź: znane słowa przywrócisz w Moim słowniku), Usuń dane (ceglasty, z potwierdzeniem jak w oryginale).

**Ustalenia:**
- WYJĄTEK: na Ustawieniach nie ma stałego modułu w prawym górnym rogu (Statystyki/Ustawienia/AI/kontrolki). Powrót tylko domkiem (i Esc).
- Tytuły kafelków: Literata 800, 17 px, bez wersalików. Etykiety pojedynczych kontrolek (Tempo, Akcent w filmach, Dysk Google, Plik) — małe wersaliki Montserrat.
- ZASADA OGÓLNA: tytuł kafelka na górze, treść komponowana od dołu (wyraźny odstęp pod tytułem, dolne krawędzie treści w jednej linii).
- Brak linii oddzielającej obok kolorowego kafelka.
- Akcent w filmach: dwa przyciski US i UK — wciśnięty jeden = ten akcent, oba = „oba” (mapowanie na ygAccent us / uk / all); nie da się odznaczyć obu.
- Paski stanu usług (Kopia/Dysk, Claude, Google, Azure): pasek szerokości 3 kropek, ZAWSZE w prawym górnym rogu kafelka. Bez napisów. Stany: zielony #74B23F = działa · szary = wyłączone (brak klucza / odłączone) · ceglasty #B5523B = klucz jest, ale nie działa (zły klucz, brak połączenia, limit, wygasłe uprawnienie Dysku). Te same 3 kolory dla 4 kontrolek na pozostałych planszach.
- NOWA FUNKCJA (nie ma w oryginale): program sam testuje usługi przy starcie i po zmianie klucza i raportuje w paskach/kontrolkach. Azure testowany bez nagrania (tylko czy klucz+region są przyjmowane — nie zużywa limitu). Wdrożyć osobnym małym krokiem po przeniesieniu wyglądu.
- „Sprawdź wszystkie usługi” — odrzucone.
- Przyciski testu przy usługach zostają z nazwami z oryginału (Sprawdź połączenie, Posłuchaj głosu, Test oceny wymowy).
- Opisy z oryginału → podpowiedzi (tooltip): opis nowych ćwiczeń i długiej odpowiedzi, „Bez klucza działa wszystko poza…”, instrukcja folderu Dysku Google, uwaga YouGlish / Uruchom.bat, liczba dostępnych głosów (voiceNote), „blisko limitu” przy ≥240 min (ceglasty dopisek), powody wyłączenia Powiedz to / Przetłumacz.
- Bez klucza Google: zamiast listy lektora Google lista głosów przeglądarki (jak w oryginale); kafelek Google z szarym paskiem.

## Moje słówka — nowy design (zatwierdzone 14.12.2026)

Makiety: `makiety/nowy_design_moje_slowka_slownik.png`, `_wlasne.png`, `_koszyki.png`.

**Szkielet (wspólny dla 4 zakładek):** rząd 1 — domek (c1) · żółty tytuł „Moje słówka” na dole kafelka (c2) · 4 zakładki 1×1: Mój słownik, Moje własne (z liczbą), Koszyki, Przegląd (c3–6); aktywna pełnym kolorem z kreską pod spodem, nieaktywne przygaszone · c8 stały moduł (Statystyki/Ustawienia/AI/kontrolki). Esc = domek.

**Mój słownik:** lewa kolumna: liczba słów w słowniku + „+N w tym tygodniu” (zielony), legenda 3 stanów, wyszukiwarka na dole (ang. i pol., Esc czyści) · środek 6×3: strona książki — duża litera „B b”, „N słów na literę B”, strony ‹ › (← →), 3 kolumny po 10 słów (kropka stanu, głośnik, słowo — tłumaczenie, poziom); kliknięcie rozwija: od kiedy w nauce/znane, zdanie z tym słowem, „Przywróć do nauki” / „już w nauce” · prawa kolumna: litery A–Z w 2 kolumnach z liczbami, wybrana ciemna, puste przygaszone. Licznik w zakładce Mój słownik usunięty (powtarzał dużą liczbę).
- Kolory stanów (zamiast zielony/niebieski/pomarańczowy z oryginału): opanowane #0F3B2E · znane („Umiem to”) #8E9E6B · w nauce #F9D56E · nowe (Moje własne) #D9D2BE.

**Moje własne:** lewo góra 3×2 Dodaj słowo (Po angielsku, Po polsku „opcjonalnie — AI uzupełni”, Zdanie „opcjonalnie — AI wymyśli”, link Wymyśl zdanie z AI Alt+G, żółty Dodaj Enter) · lewo dół: Dodaj wiele naraz 2×1 (pole + Dodaj wszystkie) i Nowe słowa od AI 1×1 (liczba nieznanych na poziomie + Dobierz 30 nowych) — bez klucza AI jak w oryginale (tylko informacja) · prawo 5×3: Twoje słowa (N) w 2 kolumnach, 14 na stronę, legenda 4 stanów w nagłówku, wiersz: kropka, głośnik, słowo — tłumaczenie, etykieta źródła (z tekstu: …, od AI), zdanie, poziom, × (usuwanie z Cofnij). Opisy z oryginału → podpowiedzi przy tytułach.

**Koszyki:** środkowy pas 4 kafelki 2×1: 1 · Nauka (lawenda) · 2 · Tydzień (jasnożółty) · 3 · Miesiąc (miętowy) · Znam ✓ (szałwiowy) — zasada koszyka, duża liczba, dziś wraca · najbliższe / w tym N z „Umiem to”. Przy Nauce bez „w nauce: N” (powtórzenie). Dół 8×2: lista do 60 słów (jak oryginał) — STRONY po 20 (4 kolumny × 5), ‹ strona 1 z 3 ›, bez przewijania; wiersz: słowo, tłumaczenie, 5 kropek postępu, „koszyk · wraca D.MM” / „nauka · N/5”.

**Przegląd:** = zatwierdzona Mapa słownictwa ze Statystyk (z przyciskami powtórek poziomów i phrasal verbs), tylko w szkielecie Moich słówek. Bez osobnej makiety.

## Moje teksty — nowy design (zatwierdzone 14.12.2026)

Makiety: `makiety/nowy_design_moje_teksty.png` (lista + otwarty tekst), `_dodaj.png` (tryb dodawania).

- Rząd 1: domek · żółty tytuł „Moje teksty” · pusty moduł (oddech) · **Nowy tekst** 1×1 (+, klawisz N; w trybie dodawania kreska jak aktywna zakładka) · w trybie dodawania dalej: **Wczytaj plik…** 1×1 (.txt · .srt · .vtt) i **Zapisz tekst** 1×1 szałwiowy #C7D9A7 (dawne „Dodaj tekst” — zmiana tylko napisu) · c8 stały moduł.
- „Anuluj” usunięte — z trybu dodawania wychodzi się klikając tekst na liście / 1–9, Esc lub domek. NOWE: niedokończony wklejony tekst jest zapamiętywany do powrotu w tryb dodawania.
- Lewa kolumna 3×3: „Twoje teksty · N” — 9 wierszy (= klawisze 1–9): numer-skrót, tytuł, „N słów · data”, mini pasek postępu; otwarty tekst podświetlony #E3EED3. Więcej niż 9 tekstów → strony ‹ ›, klawisze 1–9 dotyczą widocznej strony.
- Otwarty tekst (prawa część 5×3): r2 duży tytuł + ołówek (zmień tytuł, Enter) + kosz (usuń, z Cofnij) + pasek postępu · r3 liczby w rzędzie: zdań, X z Y zdań w Tłumaczu z AI, dobrze, zaznaczone do nauki, w nauce, opanowane (liczba słów i data NIE powtarzane — są na liście) · r4: **Tłumacz z AI** 2×1 żółty (T, „dalej od zdania N”), Czytaj (C), Tłumaczenie wsteczne (tylko gdy są zdania z wczoraj, „N zdania z wczoraj”), Słowa z tekstu (N).
- Tryb dodawania (prawa część 5×3): duże pole na tekst (instrukcja YouTube/plik w podpowiedzi), checkbox „Tekst nie ma kropek ani przecinków — popraw interpunkcję z AI” (pokazuje się tylko gdy potrzebny, jak w oryginale), licznik słów w prawym dolnym rogu.
- Wyjątek: kolorowy przycisk w górnym rzędzie (Zapisz tekst) — bo to główna akcja trybu dodawania.

## Czytnik — nowy design (zatwierdzone 14.12.2026)
Makiety: `nowy_design_czytnik.png` (zaznaczony zwrot), `nowy_design_czytnik_start.png` (bez zaznaczenia).
- r1: domek + strzałka do Tekstów (Esc) · żółty tytuł tekstu 2×1 · Czytaj na głos (Spacja) · legenda podkreśleń.
- Tekst 5×3, Literata 18 px, przewijanie (kreseczka + kropka); bieżące zdanie jasnozielone tło, wybrany zwrot żółte.
- Podkreślenia: do nauki = ciemna przerywana · w nauce = żółta · opanowane = ciemnozielona ciągła.
- Panel 3 moduły: (1) zwrot + zdanie, Odsłuchaj S, Całe zdanie, Tłumacz zdanie T (tłumaczenie pojawia się tu) · (2) wyjaśnienie AI: znaczenie, forma podstawowa, wyjaśnienie, przykład · (3) Znaczenie po polsku + Dodaj do nauki D (jasnozielony) + Zapytaj AI Q (pytania/odpowiedzi w tym module, przewijane).
- Bez zaznaczenia: Jak czytać (opis w podpowiedzi, skróty na planszy) · 3 liczby · Zaznaczone w tym tekście (chipy, klik = przejście).

## Tłumacz z AI — nowy design (zatwierdzone 14.12.2026)
6 widoków, wspólny nagłówek: domek + strzałka (Teksty) · żółty „Tłumacz z AI” · tytuł / „zdanie N z M · trudne” + pasek postępu zdań (zrobione ciemne, bieżące żółte z obwódką, trudne ceglaste, łatwe pominięte jasne) · Słowa z tego tekstu (W).
1. Start: O czym jest tekst (AI) · poziom, zdań, trudnych, słów spoza słownika · Warto znać przed lekturą · tryby: Tylko trudne (1) jasnozielony, Wszystkie (2).
2. Zdanie: poprzednie zdanie małe, bieżące duże, klik słowa nie znam (ceglaste) / domyślam się (żółte) / znam · Posłuchaj S · Twoje tłumaczenie + mikrofon · Jak to zrozumiałeś? (opcjonalnie) + mikrofon · Tłumaczę w głowie — pokaż Alt+G · Sprawdź Enter (jasnozielony).
3. Wynik: zdanie (klik słowa = do nauki) · Twoje / Lepiej · werdykt w kolorze wyniku (Dobrze mięta, Prawie jasnożółty, Nie całkiem biały + ceglasty pasek) · Komentarz AI · Warto zapamiętać (+ / ✓) · Słowa z tego zdania (+ / ✓) · Zapytaj Alt+Q · Dalej Enter.
4. Podsumowanie: zdań, dobrze, prawie, nowych słów · Gramatyka, która się pojawiła · Przeczytaj z lektorem L · Streszczenie R · Zakończ (albo Następna część).
5. Streszczenie: O czym był tekst + mikrofon EN · Poprawione (AI, poprawki miętowe) + komentarz · Zwroty z tekstu · Wróć do podsumowania · Zakończ.
6. Tłumaczenie wsteczne: wczorajsze zdanie PL · pole EN + mikrofon · werdykt (Dobrze / Inaczej niż w oryginale) · Oryginał · przed sprawdzeniem Pomiń + Sprawdź, po — Dalej.

## ZASADY OGÓLNE — kolory akcji (14.12.2026)
- ŻÓŁTY #F9D56E tylko dla tytułu planszy (i kafelka Start na stronie głównej). Akcje nie mogą konkurować z żółtym nagłówkiem.
- Akcje (Sprawdź, Dalej, Zakończ, Dodaj, Zapisz, Tłumacz z AI, Dodaj do nauki, tryb Tylko trudne) = JASNOZIELONY #E3EED3.
- „Zakończ” (też „Zakończ na dziś”) ZAWSZE 1×1 w prawym dolnym rogu (c8 r4), jasnozielony.
- Kolory wyniku zostają (Dobrze mięta, Prawie jasnożółty, Źle biały + ceglasty pasek).
- Poprawione wcześniej zatwierdzone plansze: Ćwiczenie (Sprawdź/Dalej jasnozielone; Nie wiem i Trudne bez koloru, żeby zielenie się nie stykały), Podsumowanie sesji (Zakończ na dziś 1×1 c8, Jeszcze jeden blok c7, zapis na Dysku c1–6), Moje słówka (Dodaj), Moje teksty (Tłumacz z AI, Zapisz tekst).

## Czasy — nowy design (zatwierdzone 14.12.2026)
Makiety: `nowy_design_czasy.png`, `_lekcja.png`, `_porownanie.png`.
- Lista: r1 domek · żółty „Czasy” · legenda paska (opanowane ciemnozielony, w nauce żółty, nowe jasny, % trafność) · c8 stały moduł. r2–4: 3 kolumny 2×3 wg grup A1–A2 / B1 / B2–C1; wiersz: nazwa, ⇄ gdy są porównania (nazwy w podpowiedzi), polska nazwa, pasek, trafność; klik = lekcja. Prawo: Ćwicz czasy z mojego poziomu (do poziomu gramatyki) · Ćwicz otwarte czasy (Enter, jasnozielony, „otwórz lekcję, żeby zacząć” gdy brak). Dodatki — pusta lista w kodzie, nie pokazywane.
- Lekcja: r1 domek + strzałka (Czasy / lekcja, z której przyszło porównanie) · żółty tytuł 2×1 z polską nazwą i poziomem · **Ćwicz ten czas** (Enter) obok tytułu, BEZ koloru · r2 Oś czasu (TERAZ ceglaste, zdarzenia ciemnozielone) + opis · r3 Kiedy używamy, Budowa · r4 Słowa-sygnały, Uwaga dla Polaków (jasnożółta) · prawo: Przykłady (3, odsłuch) + opanowane/w nauce/nowe (+ „Dobierz 10 nowych zdań z AI” gdy nowych 0) · Porównaj z — czym się go myli (3 moduły).
- Porównanie: r1 jak w lekcji, **Ćwicz oba czasy** (Enter) obok tytułu, bez koloru · r2 Jak odróżnić? · Para przykładów · r3–4 dwa czasy obok siebie (oś, kiedy, budowa, sygnały).
- ZASADA: akcja rozpoczynająca coś (Nowy tekst, Ćwicz ten czas, Ćwicz oba czasy) — w górnym rzędzie obok tytułu, bez koloru. Wszystkie tytuły kafelków jednym stylem (Literata 17 px).

## Moje błędy — nowy design (zatwierdzone 14.12.2026)
Makiety: `nowy_design_bledy.png` (Do nauki), `_wzorce`, `_opanowane`, `_trudne`, `_wyjasnienia`, `_poprawione`.
- r1: domek · żółty „Moje błędy” · akcja zakładki obok tytułu bez koloru (Do nauki: Ćwicz wszystkie Enter · Wzorce: Powtórz otwarte Enter · Trudne: Ćwicz trudne) · c8 stały moduł.
- Lewa kolumna c1 r2–4: 7 zakładek w pionie z liczbami: Do nauki, Opanowane, Wzorce, Trudne, Wyjaśnienia, Poprawione zdania, Rozmowy z AI (tylko gdy są). Aktywna podświetlona.
- Do nauki: lekcje — błąd przekreślony → poprawnie, reguła · N zdań · od daty, 4 kropki (dni bez błędu), ▶. Bez osobnego „N do nauki · M opanowanych” (powtarzało liczby zakładek); liczby nie w przyciskach.
- Opanowane: jak wyżej + data opanowania, bez ▶, strony ‹ ›.
- Wzorce: r1 dodatkowo „N otwartych · M opanowanych” + „Najwięcej otwartych: …” i wybór okresu 7 dni / 30 dni / wszystko · Konkretne wzorce + Obszary (otwarte/wszystkie, trend ▲ częściej ceglasty / ▼ rzadziej zielony / nowe / bez zmian, pasek, Ćwicz 1–9, rozwinięcie do 30) · Wskazówki od AI (A) z datą i Odśwież.
- Trudne: element, tłumaczenie · rodzaj, Zdejmij. Wyjaśnienia / Rozmowy z AI: lista rozwijana (tytuł, rodzaj, data, pytania; treść, Q&A, Kontynuuj). Poprawione zdania: oryginał przekreślony, poprawka, tłumaczenie, problem, „wyłączone” (ceglasta etykieta), Przywróć oryginał.
- Opisy z oryginału → podpowiedzi przy tytułach.

## Rozmowa — nowy design (zatwierdzone 14.12.2026)
Makiety: `nowy_design_rozmowa.png` (wybór), `_czat.png`, `_podsumowanie.png`.
- Wybór: r1 domek · żółty „Rozmowa” · Poziom rozmówcy A1–C1 · c8 · r2–3 Wybierz scenkę: 8 kart (1–8) tytuł + cel · r4 Dowolny temat (pole + Rozmawiaj jasnozielony) + checkbox „Wysyłaj od razu po wypowiedzi” · prawo r2–4 Ostatnie rozmowy: wykres śr. słów na wypowiedź (12) + lista (data · poziom · wypowiedzi · śr. słów, zrozumiałość %). Bez klucza / mikrofonu — komunikaty jak w oryginale.
- Czat: r1 żółty tytuł scenki (poziom rozmówcy · Twoje wypowiedzi) · Cel (po osiągnięciu „Cel osiągnięty ✓”) · r2–3 czat 6×2 (rozmówca kremowy + głośnik + tłumaczenie, Ty jasnozielony, niezrozumiane z dopiskiem) · Podpowiedź Alt+P 2×2 (propozycje do wstawienia) · r4 mikrofon (Spacja) · pole · Wyślij Enter (jasnozielony) · Powtórz wolniej Alt+S / Co powiedział? Alt+T · Zakończ Esc (jasnozielony, c8).
- Podsumowanie: r1 żółty „Rozmowa zakończona” (scenka · cel ✓ · XP · awans) · Nowa rozmowa Enter + Ta sama scenka R obok tytułu bez koloru (+ Wróć do tematu T gdy z tematu) · r2 4 liczby: zrozumiałość (pasek), wypowiedzi (niezrozumiane), średnio słów, podpowiedzi · r3 Ocena AI · Poprawki (powiedziałeś przekreślone → poprawnie + głośnik) · r4 Zwroty do nauki (Dodaj do nauki / Dodaj wszystkie D) · Zapis rozmowy (rozwijany) · Zakończ (dawne „Wróć”, Esc) c8.

## Wymowa — nowy design (zatwierdzone 14.12.2026)
Makiety: `nowy_design_wymowa.png` (start z wynikiem), `_cwiczenie`, `_test`, `_pary_ucho`, `_pary_usta`.
- Start: r1 akcje obok tytułu bez koloru — Ćwicz 3 min (Enter), Powtórz test / Test miesięczny po 25 dniach (T), Pary dźwięków (P) · data testu i czas · r2 pierścień średniej + „Poziom W3 — …” + czego brakuje do W+1, poprzedni test · Ostatnie 14 dni (linia, próg 80, ○ test, 7 dni + zmiana) · r3 Dźwięki (6, pasek ≥80 ciemnozielony / ≥60 żółty / <60 ceglasty) · dokładność, płynność, kompletność, intonacja (wzór US) · r4 Najsłabszy dźwięk + wskazówka + Do utrwalenia · Twoje trudne słowa. Stany: bez klucza Azure (info + Pary + Ustawienia), przed 1. testem (opis + Zaczynamy test).
- Ćwiczenie 3 min: r1 domek + strzałka (Przerwij) · żółty tytuł · rodzaj zadania + pasek rundy w kolorach wyników · r2–3 zdanie duże, słowa podkreślone kolorem oceny · r4 pierścień + „Dobrze / Zrozumiałe / Jeszcze nie — N słów do szlifu” · Wolno S · Jak wymówić? J · Łańcuch L (przy słabym) · Jeszcze raz Spacja · Dalej Enter (jasnozielony). Nagrywanie: mikrofon MÓW TERAZ + poziom, Gotowe Enter.
- Test: „Test wymowy · część N z 4” + licznik · 4 części (Słowa, Zdania, Intonacja, Akapit) + pasek · tekst + tłumaczenie (słowa: IPA) · nagrywanie: ceglasty mikrofon MÓW TERAZ + poziom · Pomiń Alt+K · Gotowe Enter; po ocenie Posłuchaj S, Jeszcze raz Spacja, Dalej.
- Pary — ucho: para + postęp · Posłuchaj i wybierz, głośnik (Spacja), 2 słowa z tłumaczeniem (1/2) · Powtórz wolniej R, Nie słyszę różnicy Alt+W, Jak wymówić? J; po odpowiedzi Posłuchaj obu P, Dalej.
- Pary — usta: „Powiedz słowo — nie »X«!”, słowo, dźwięk · tłumaczenie, Usłyszałem · kafelek wyniku w kolorach ćwiczeń + wskazówka + oba słowa · Powiedz jeszcze raz M, Posłuchaj obu P, Dalej. Koniec rundy: X/10 · XP, Jeszcze raz / Dalej w planie.

## Audycja — nowy design (zatwierdzone 14.12.2026)
Makiety: `nowy_design_audycja.png`, `_sluchanie`, `_pytanie`, `_wynik`.
- Wybór: r1 Poziom A1–C1 + opis (tempo lektora, Twój poziom, język pytań, tekst na końcu) · r2–3 6 tematów (1–6) · r4 Albo własny temat + Słuchaj (jasnozielony) · prawo Ostatnie audycje (do 8; tytuł, data · temat · poziom, kropki, X/4) + średnio % poprawnych.
- Słuchanie: r1 strzałka (Przerwij) · tytuł z tematem i poziomem · kropki 4 pytań · r2–3 duży przycisk, postęp zdań, odsłuchano N× · r4 Odtwórz/Zatrzymaj Spacja · Wolniej W · Pokaż pytania P (lista w kafelku) · Przejdź do pytań Enter (aktywne po odsłuchu).
- Pytanie: „Pytanie N z 4” + kropki w kolorach wyników · pytanie duże · 4 odpowiedzi (1–4; dobra mięta, zła biały + ceglasty pasek) · przed odpowiedzią Odsłuchaj jeszcze raz + Nie wiem Alt+W · po odpowiedzi kafelek Dobrze!/Jeszcze nie. + „W nagraniu: …” · Następne pytanie / Wynik Enter.
- Wynik: tytuł zależny od wyniku + X z 4 · XP · odsłuchano · poziom · słów · Nowa audycja Enter obok tytułu · tekst z zaznaczonymi odpowiedziami (1–4) + Odsłuchaj z tekstem S + Dodaj do Moich tekstów / Otwórz T · Pytania (Twoja / poprawna) · Zakończ (dawne Wróć, Esc).

## ZASADA TYPOGRAFICZNA (14.12.2026)
- Krótkie spójniki i przyimki (i, a, o, u, w, z, do, na, od, po, za, we, ze, ku) nie zostają na końcu wersu — łączone z następnym słowem twardą spacją (&nbsp;). W oryginale była już funkcja nbspPl — używać jej wszędzie w nowym designie (tytuły kafelków, nazwy, opisy).

## Graj — nowy design (zatwierdzone 14.12.2026)
Makieta: `nowy_design_graj.png`.
- r1 domek · żółty „Graj” · c8. r2–3 c1–5: 10 gier 1×1 (2×5, klawisze 1–0), bez zaokrąglonych prostokątów — tylko linie modułów; ikona z łukiem dni bez gry (pełny = 12+ dni, ceglasty), nazwa Literata 22 px na dole; „N twoje pary” pod ikoną Wymowy; opis i „kiedy ostatnio” w podpowiedzi; wyłączone przygaszone. r2 c6–8 opis rundy · r3 c6–8 Przegląd A1 (P, tylko gdy zostały słowa). r4: Limit rundy — Czas (L), Pytania, Wyścig.
- (typografia) Liczba łączy się z jednostką twardą spacją: „3 min”, „25 s”, „+12 XP”.

## Krok po kroku — nowy design (zatwierdzone 14.12.2026)
Makieta: `nowy_design_krok_po_kroku.png`.
- r1 domek (Esc — plan zapisany) · żółty „Krok po kroku” + min · XP · c8. r2–3 bieżący krok 8×2: duża ikona rodzaju, „Teraz · krok N z M”, tytuł, uzasadnienie (AI/stałe), liczba kart; temat audycji od AI; „AI dopasowuje plan…” / „AI niedostępne — plan i tak działa”. r4: oś kroków 1×1 (✓ + wynik „17/20 dobrze · +51 XP” / bieżący żółta cyfra / przyszłe przygaszone; klik zrobionego/pominiętego = uruchom ponownie) · Pomiń P · Dalej / Zaczynamy Enter (jasnozielony, c8). Koniec: „Gotowe · N z M kroków · data” + Wróć na stronę główną Enter.

## Raport tygodnia — nowy design (zatwierdzone 14.12.2026)
Makieta: `nowy_design_raport_tygodnia.png`.
- r1 domek + strzałka (Wróć / „Dalej” gdy otwarty z głównej, Esc) · żółty „Raport tygodnia” 2×1 + zakres dat (· w toku) z nawigacją tygodni ‹ | › (← →) na środku u góry kafelka · zdanie-podsumowanie (Literata) · c8.
- r2 4 liczby 2×1: minuty (▲/▼ vs tydzień wcześniej, pasek vs rekord), dni nauki, trafność, nowe słowa (powtórek · XP).
- r3–4 lewo: Minuty dzień po dniu (ten tydzień ciemny, poprzedni jasny, cel przerywaną; osie, linie co 15, cyfry nad słupkami, So/Nd pogrubione). Prawo r3 Umiejętności (jeden kolor, zmiana pkt) · r4 Wyróżnienia · Szło najtrudniej + Dziennik błędów D.
- ZASADA: nawigacja między stronami/okresami w kafelku tytułu zawsze jak w Statystykach — ‹ | › grube trójkąciki na środku u góry, oddzielone kreseczką, bez ramek klawiszy (klawisze w podpowiedzi).

## ZASADA — kolory serii na wykresach (14.12.2026)
- Gdy wykres ma kilka serii, każda ma WŁASNY kolor (nie wzór linii) — inaczej się zlewają. Stałe kolory umiejętności WSZĘDZIE (wykresy, paski, legendy): Słownictwo zielony #4A9A3B · Gramatyka fiolet #7B5CC4 · Słuchanie złoty #E3A21A (na wykresach liniowych KROPKOWANA) · Mówienie niebieski #2F6FA8. Linie wykresów: 6,5 px (kropkowana 9 px, kropki rozsunięte).
- Porównanie okresów (ten / poprzedni tydzień) — ciemny vs jasny tego samego koloru (#0F3B2E / rgba .15) jest OK.
- Poprawione: Raport tygodnia (paski umiejętności), Test miesiąca (Poziom w czasie). Sprawdzić przy wdrożeniu Statystyki → Umiejętności.

## Test miesiąca / Test poziomu — nowy design (zatwierdzone 14.12.2026)
Makiety: `nowy_design_test_miesiaca.png` (pytanie), `_wynik.png`.
- Pytanie: r1 strzałka Przerwij (Esc) · żółty tytuł 2×1 „Test miesiąca / Test poziomu” + część (Słownictwo 10 · Gramatyka 8 · Słuchanie 6) · „Pytanie N z M” + pasek (bieżące żółte) · r2–3 polecenie + zdanie z luką + pole (Gramatyka: 4 opcje 1–4; Słuchanie: odtwórz Alt+S + pole) · r4 zasada testu (bez podpowiedzi i ocen) · Nie wiem Alt+W · Dalej Enter (jasnozielony).
- Wynik miesięczny: r1 żółty tytuł + data · zdanie podsumowania · r2 3 umiejętności 2×1 (poziom w teście duży, było · % poprawnych, „podniesiono” mięta / „bez zmian” / link „Obniż do X”) · „Test niczego nie kasuje…” · r3–4 Poziom w czasie (kolory umiejętności, Słuchanie kropkowane) · Gotowe Enter (jasnozielony, c8).
- Wynik testu poziomu na start: „Twój poziom” — 3 umiejętności + „Zacznij naukę” (ten sam szkielet, bez porównań i wykresu).

## Okienka — nowy design (zatwierdzone 14.12.2026)
Makiety: `nowy_design_okno_zapytaj_ai.png`, `_okno_potwierdzenie.png`, `_okno_komunikat.png`.
- ZASADA: okno = wycinek siatki (2 lub 4 moduły szer.), kremowe tło, zaokrąglone tylko zewnętrzne rogi, plansza pod spodem przyciemniona (rgba(15,59,46,.42)). Górny panel: ikona + tytuł + GŁÓWNY TEKST większy (Literata 19 px). Dolny panel: DOPISKI małe po lewej + przyciski; główny przycisk jasnozielony w prawym dolnym rogu okna (Enter). Przy rzeczach nieodwracalnych głównym jest bezpieczny wybór (Anuluj / Zostaw obecne), ryzykowny ma ceglasty napis.
- Zapytaj AI: panel z prawej 3 moduły × pełna wysokość · r1 „Zapytaj AI”, Esc, Nowa rozmowa, Przenieś do nauki (Dodaj słowa do nauki / Zrób z tego ćwiczenia) · r2–3 rozmowa (Ty jasnozielone + 📎 zdanie; AI kremowe + etykieta AI) · r4 dołączone zdanie (×), pole, Mów Alt+M, Wyślij Enter. Lista słów do zaznaczenia (Anuluj / Dodaj zaznaczone N) w tym samym panelu.
- Potwierdzenia (Usunąć wszystkie dane?, Wczytać kopię?, Postępy na Dysku Google) i komunikaty (Ochrona uratowała serię, Koniec wyścigu, Rozgrzewka zakończona, Skąd ten poziom?, Słowa z tego tekstu, Znane zdania) — ten sam szkielet 4×2.

## STAN 14.12.2026: WSZYSTKIE EKRANY MAJĄ ZATWIERDZONE MAKIETY.


### 14.12.2026 — upd365 (v1.064): nowa strona główna w podglądzie `?ui=new`
- Kopia przed zmianą: gałąź `kopia-v1.063` na GitHubie (tagów serwer nie przyjmuje) + `kopia-v1.063\` na D: (app.js, index.html).
- Test bazowy v1.063 (Playwright, przykładowe dane, stała data): 15 skrótów i 14 kliknięć strony głównej → zapisane cele; po zmianie klasyczny wygląd identyczny (skróty, kliknięcia, id elementów, tekst; zrzut różni się tylko numerem wersji).
- Nowa strona: `js/home2.js`, `css/home2.css`, czcionki w `css/fonts/`. Zmiany w app.js: `UI_NEW`/`HN`, `homeNewCtx()`, `homeNewBind()`, `uiNewFail()`; w renderHome tylko wybór HTML (`hn || klasyczny`) i `skData` wydzielone z kafelków umiejętności; `stInd()` rysuje kropki stanu, gdy nowa strona jest na ekranie. Te same id (#guide, #quick, #wodGo, #wodKnown, #wodSay, #wodHook, #settings, data-nav, #bossGo, #mTest, #kClock, #kDay, *ChipBox) → obsługa kliknięć i skrótów bez zmian.
- Bezpiecznik: błąd rysowania → klasyczna strona + komunikat „Nowy wygląd chwilowo wyłączony”, opis błędu w localStorage `angielski-ui-err` (osobny klucz, nie dane nauki). Sprawdzone przez zablokowanie home2.js.
- Sprawdzone: dane po wejściu na nową stronę identyczne jak po klasycznej; zero błędów w konsoli; nic się nie ucina; te same kolory się nie stykają; 1366×768 i 1440×900 bez przewijania; wąskie okno 4×8; czcionki z plików lokalnych.
- Decyzje wykonawcze (do potwierdzenia przez Artura): gdy jest Test miesiąca, w polu Bossa jest Test, a Boss działa nadal klawiszem B; Wymowa i Moje błędy mają sam szary okrąg (w oryginale nie liczą „dni bez”); słowo dnia „warto utrwalić” → plakietka „do utrwalenia”.
- upd366 (v1.065): uwagi Artura do podglądu — małe liczby porównań ▲▼ +30% (13–13,5 px); tłumaczenie słowa dnia odsunięte od słowa (nie zasłania ogonków liter); zegar celu +15% (253 px) i górą wyrównany do napisu „Krok po kroku”.
- upd367 (v1.066): decyzje Artura 1–3 zatwierdzone. Wymowa i Moje błędy liczą „dni bez wejścia” (wejście do modułu raz dziennie: `bumpUse('pronlab')` w renderPronLab, `bumpUse('mistakes')` w renderMistakes; Wymowa = pronlab lub ćwiczenie par 'pron'). Pierścienie tylko w nowym designie — klasyczne kafelki bez zmian (NAV_IDLE nietknięte, rozszerzenie w homeNewCtx). Boss: Test miesiąca zajmuje pole tylko do zrobienia testu. „do utrwalenia” zostaje.
- upd368 (v1.067): przełącznik Ustawienia → Dane → „Wygląd: klasyczny / nowy” (`settings.ui`, domyślnie 'classic', dodane do defaults() w core.js). Adres `?ui=new` / `?ui=old` wygrywa z ustawieniem. Na razie nowy wygląd obejmuje stronę główną. Ustawienia na 1366×768 przewijały się już przed zmianą (942 px), teraz 966 px — do naprawy przy Ustawieniach w nowym designie.
- GitHub: 1.066 wgrane 14.12 wieczorem (commit 9bfb153).
- upd369 (v1.068): EKRAN ĆWICZENIA w nowym designie — podgląd TYLKO z adresu `?ui=new` (przełącznik w Ustawieniach go jeszcze nie włącza). `js/ex2.js` (ExNew.layout): app.js rysuje ćwiczenie jak zawsze, potem elementy wyświetlające (#timer, #combo, pasek, skala słowa, karta main.ex-card) są przenoszone do siatki 8×4, a przyciski (#speak, #hint, #idk, #known, #unsure, #skip, #check; po odpowiedzi #exBtn, #simpBtn, #hardBtn, #ygBtn, #repBtn, #trashBtn, #known, #next) mają w polach „zastępców”, którzy klikają ukryty oryginał; #hkBtn przenoszony w całości (okienko haczyka). Klasa główna `.xn` (uwaga: stary kod ma własną klasę `hx` przy poleceniu). Błąd układu → EXN_OFF, klasyczny ekran + komunikat.
- Test: ta sama seria 14 kroków (błąd / Nie wiem / Podpowiedź / Zgaduję) w Szybkiej sesji — karty, dzień, błędy, XP identyczne w obu wyglądach; typy Słowo do zdania, Ułóż, Znajdź błąd, Dyktando, Phrasal verb bez błędów; klasyczny ekran ćwiczenia bez zmian (zrzut).
- Do zrobienia w kolejnych krokach: dopracowanie wnętrza karty dla pozostałych typów (Przetłumacz, Powiedz to, Czasy, wybór 1–4), stany „AI sprawdza”, Wyjaśnij (panel w karcie), przyciski Statystyki/Ustawienia w trakcie sesji wyszarzone (w klasycznym ekranie ich nie ma).
- upd370 (v1.069): uwagi Artura — karta po odpowiedzi układana od góry (nic się nie ucina), zdanie w ocenie 32 px; cyfry zegara i pasek bloku delikatnie ciemniejsze od tła (#DCD4BB); Sprawdź / Dalej 40% mniejsze (31 px).
- upd371 (v1.070): boki ćwiczenia — kolor na przekątnej: Odsłuchaj mięta (u góry z lewej), Umiem to jasny żółty (na dole z prawej); Podpowiedź i Nie wiem bez koloru.

### 14.12.2026 — upd372 (v1.071): OCHRONA KOPII NA DYSKU
- Zdarzenie: 14.12 o 20:38 wersja online (github.io, stare dane z 10.11: 540 kart, 103 „umiem słów”) po sesji zapisała się na Dysk i nadpisała `angielski-postepy.json` oraz `kopie/angielski-2026-12-14.json`. Program na komputerze uznał starszą kopię za nowszą (porównanie tylko po `progressAt`) i dane zostały wczytane. Przywrócono z `kopie/angielski-2026-12-13.json` (3683 karty, 741 słów, 19 h) — utracona tylko nauka z 14.12 (jeśli była).
- Poprawka: `progSize()` (karty, łączny czas, dni nauki). `syncNow()` przed zapisem czyta kopię z Dysku; gdy tam jest więcej (karty +20, czas +10 min albo dni +1) — NIE zapisuje, okienko „Nie zapisałem kopii na Dysku” (Wczytaj z Dysku [Enter] / Zostaw / Zapisz mimo to). `offerRemote()` pokazuje rozmiar obu wersji; gdy kopia na Dysku jest mniejsza — ostrzeżenie i domyślny przycisk „Zostaw obecne”.
- Test (symulacja Dysku): stara przeglądarka → 0 zapisów + ostrzeżenie; zwykły zapis → zapisuje; propozycja wczytania mniejszej kopii → ostrzeżenie, Enter = Zostaw.
- upd373 (v1.072): ćwiczenie — po odpowiedzi Uprość bez koloru (kolory na przekątnej: Wyjaśnij lawenda, Filmy biel); wnętrze karty: Przetłumacz / Ułóż z polskiego (polskie zdanie Literata 30 px do lewej, kafelki mieszczą się w karcie, Cofnij w prawym dolnym rogu karty), Powiedz to (ceglasty okrągły mikrofon wyśrodkowany na dole, ciemny podczas nagrywania), Czasy-odmień sprawdzone; pole Sprawdź bez koloru, gdy nie ma czego sprawdzać.
- upd374 (v1.073): PODSUMOWANIE SESJI w nowym designie (podgląd ?ui=new): ExNew.result() w ex2.js — tytuł 3×1 z celem i serią, liczby 2×1 + 2×1, moduł ikon; wydarzenia 2×2 żółte (Awans, Boss, Nowa odznaka — tylko gdy są), Z czym był kłopot (biała), Dziś nowe (mięta); dół: zapis na Dysku 6×1, Jeszcze jeden blok (B) 1×1, Zakończ na dziś (Enter) 1×1 jasnozielony; gry z limitem: Wróć (Esc) / Kolejna runda (Enter). Bez „Albo spróbuj”. Oryginalne przyciski zostają ukryte (skróty klikają te same).
- upd375 (v1.074): STATYSTYKI w nowym designie (podgląd ?ui=new), etap 1: ExNew.stats() — plansza działów (wejście do Statystyk; 9 kafelków w kolorach wg makiety, zakres + liczby okresu na dole), otwarty dział (domek · ‹ powrót do planszy, kafelek działu z ‹ | › i nazwą, treść działu z oryginału spłaszczona w nowej palecie; zakres + liczby tylko w Minutach i Umiejętnościach). Esc: dział → plansza → strona główna; ← → między działami; 1/2/3 zakres. ST_BOARD ustawiane w go() przy wejściu. Etap 2 (do zrobienia): wykresy działów wiernie wg makiet (Minuty: 3 serie, osie, liczby nad słupkami, powtórki w rzędzie 4 itd.).
- upd376 (v1.075): Statystyki → Minuty wg makiety: stMinNew() w app.js (SVG: poprzedni szary #D3D3C7 · ten okres ciemna zieleń · średnio w ten dzień tygodnia żółty #E3B53A · cel ceglasty przerywany; osie X/Y, liczby nad słupkami bieżącego okresu, weekend pogrubiony); z boku liczby z minSideHtml (wartość z lewej), ostatnie 4 tygodnie/miesiące (obrys, bieżący żółty), dół: zakres + powtórki w najbliższych dniach (2×1, dziś żółty). Dane z tych samych obliczeń co klasyczne.
- upd377 (v1.076): Statystyki → Umiejętności wg makiety: trafność 4×2 (paski ciemnozielone, żółta kreska średniej, „skąd ten poziom?”), poziom w czasie 4×2 (kolory serii wg zasady 14.12: Słownictwo #4A9A3B, Gramatyka #7B5CC4, Słuchanie #E3A21A kropkowana, Mówienie #2F6FA8), dół: zakres · poziom zdań 3×1 · test miesiąca / Ostatni wynik 4×1. Oryginalne elementy przeniesione (przyciski działają).
- upd378 (v1.077): Statystyki → Wymowa i Mapa słownictwa w nowym designie. UWAGA: w kodzie są dwie funkcje pronStatsHtml — wyświetlana jest druga (ocena Azure: wynik w czasie, dźwięki teraz/start, dokładność·płynność·intonacja, minuty wymowy, trudne słowa); makieta z 13.12 opisywała starszą (pary + dźwięki dla Polaków), która jest martwym kodem. Nowy design przenosi treść faktycznie wyświetlaną (wynik 4×2, dźwięki 4×2, dół 3+2+3). Mapa: liczba/etap/prognoza/Przejrzyj słowa 2×3, poziomy 6×3; kolory: znam #0F3B2E, miesiąc #4E8B6A, tydzień #9CCBB9, nauka #F9D56E.
- upd379 (v1.079): Statystyki — pozostałe działy w nowym designie: Aktywność i rekordy (mapa roku 6×3, skala jasna szałwia → ciemna zieleń przez CSS, działa po zmianie roku; rekordy 2×2, seria i dni 2×1), Kamienie milowe (zdobyte ciemne z żółtą liczbą, następny przerywany, reszta obrys; „zdobyte x z y” jako etykieta), Raporty (pełny ciemny pasek, ▲▼ jako kolorowy tekst, ›), Poziom gracza (duża liczba, kropki: zdobyte ciemne, obecny żółty, reszta obrys), Odznaki (zdobyte jasna szałwia + ciemne kółko z żółtą gwiazdką, reszta obrys z postępem). Długie nazwy działu w kafelku zawijają się w 2 linie. Wszystkie 9 działów gotowe.
- upd380 (v1.080): USTAWIENIA w nowym designie (podgląd ?ui=new): ExNew.settings() — oryginalne kontrolki przeniesione do siatki wg makiety (rząd 1: domek · żółty kafelek z imieniem · 5 liczb z −/+ (klikają oryginalne strzałki) · poziom słownictwa + Test poziomu; rząd 2: Głos lektora · Głośność + akcent · Dźwięk i mówienie · Ćwiczenia; rząd 3: Kopia · Claude · Google · Azure z paskiem stanu w prawym górnym rogu; rząd 4: Dane + Wygląd + Usuń dane / Otwórz słownik). Opisy z oryginału jako podpowiedzi. „Sprawdź wszystkie” ukryte (odrzucone w makiecie). Bez przewijania. Test: −/+, poziom, checkbox, akcent zapisują się; Esc → strona główna.
- upd381 (v1.081): WSPÓLNY UKŁAD MODUŁU ExNew.module() + nmod() w app.js (domek · żółty tytuł · główne akcje 1×1 · pole informacji · moduł ikon; zakładki pionowo w c1 r2–4 z liczbami; treść c2–8 r2–4 z przewijaniem w module). stInd: kropki zawsze, gdy HN. Pierwszy moduł: MOJE BŁĘDY (Do nauki z kropkami i ▶, Opanowane, Wzorce z info i okresem w r1, Trudne, Wyjaśnienia, Poprawione zdania, Rozmowy z AI); akcje: Ćwicz wszystkie / Powtórz otwarte / Ćwicz trudne; opis z Do nauki → podpowiedź przy tytule.

### upd382 (v1.082, 14.12.2026) — Ustawienia wg uwag Artura
- Pole imienia pod napisem „Imię”, wysokość ≈2× napisu (30 px); naprawiony flex-basis 190 px, który je rozciągał.
- Poziom słownictwa 1×1 (c6 r1); opis „Test poziomu ustawi od nowa…” przeniesiony do dymka.
- Dane 2×1 w prawym górnym rogu (c7–8 r1): 4 liczby w rzędzie, pod nimi Wygląd + Usuń dane / Otwórz słownik.
- Kopia (Dysk Google + Plik na komputerze, jedno pod drugim) 2×2 (c1–2 r3–4); Claude, Google, Azure po 2×2 (r3–4).
- Klasyczny wygląd bez zmian (sett.py), test funkcji setf.py OK, brak błędów.

### upd383 (v1.083, 14.12.2026) — kompozycja kafelków Ustawień
- Poziom słownictwa: kółeczka A1–C1 (30 px, 3 w rzędzie), bez ucinania.
- Dane: 4 liczby w siatce 2×2 po lewej; po prawej linki u góry, Wygląd na dole po prawej.
- API (Claude, Google, Azure): etykieta nad polem, pole na całą szerokość, oczko nad polem po prawej; bez przewijania; „Testuj” jako jasnozielony przycisk na dole kafelka.
- Kopia 2×2: dwa bloki po pół wysokości (Dysk Google / Plik na komputerze), przyciski jasnozielone na pełną szerokość na dole bloków.
- Testy: setf.py, oczko pokazuje klucz, region się zapisuje, klasyczny bez zmian.

### upd384 (v1.084, 14.12.2026) — Ustawienia: kreska między rzędami, Azure pod Google, Dane 2×2
- Pozioma kreska między rzędem 2 (Głos lektora…) a rzędem 3 (Kopia, Claude, Google, Dane).
- Google 2×1 (c5–6 r3) i Azure 2×1 (c5–6 r4), oddzielone krótką kreseczką; „Testuj” obok pola klucza; w Azure pod kluczem: Region | Nagrania w tym miesiącu.
- Dane 2×2 (c7–8 r3–4) w miejscu Azure: 4 duże liczby 2×2, pod kreską Wygląd, na dole Usuń dane / Otwórz słownik. Prawy górny kafelek (c7–8 r1) pusty.
- Testy: setf/seti (oczko, region), sett (klasyczny) bez błędów.

### upd385 (v1.085, 14.12.2026) — Poziom 2×1, Wygląd 1×1, większe liczby w Danych
- Poziom słownictwa 2×1 (c6–7 r1): 5 kółeczek w jednym rzędzie, pod spodem Test poziomu.
- Wygląd osobny kafelek 1×1 (c8 r1): klasyczny / nowy jeden pod drugim (zapis działa).
- Dane 2×2 bez Wyglądu: liczby 46 px, pod kreską Usuń dane / Otwórz słownik.

### upd386 (v1.086, 14.12.2026) — Moje słówka w nowym designie (?ui=new)
- `renderWords` = `renderWords0` (bez zmian) + `wordsNew()` → `nmod` z nowymi opcjami ExNew.module: `htabs` (zakładki poziomo c3–6, kolejność Mój słownik · Moje własne · Koszyki · Przegląd, liczba tylko przy Moje własne), `cells` (własne pola: selektor albo '§tytuł sekcji'), `after`.
- Mój słownik: c1 liczba + legenda + szukaj; c2–8 książka (litera, „N słów na literę X” — podpowiedź „kliknij słowo…” tylko w klasycznym), 3 kolumny × 10, strony ‹ ›, litery A–Z 2 kolumny. Kolory stanów: opanowane #0F3B2E, znane #8E9E6B, w nauce #F9D56E, nowe #D9D2BE.
- Moje własne: Dodaj słowo 3×2, Dodaj wiele 2×1, Nowe słowa od AI 1×1, Twoje słowa 5×3 (2 kolumny, legenda 4 stanów); opisy w podpowiedziach.
- Koszyki: 4 kafelki 2×1 (lawenda, jasnożółty, mięta, szałwia), lista 8×2 stronami po 20 (`ExNew.pageList`, tylko widok).
- Przegląd: Mapa słownictwa na całą treść.
- Testy: klasyczny piksel w piksel jak 1.085 (4 zakładki, rozwinięte słowo, szukanie); nowy: zakładki, litery, strony, usuń + Cofnij, Esc → dom, bez błędów.

### upd387 (v1.087, 14.12.2026) — strona główna: drobne poprawki Artura
- Etykieta „Trudne” (powód słowa dnia) na wysokości angielskiego zdania.
- Plan na dziś / Tydzień / Od początku: liczby 15 px niżej (etykiety bez zmian).
- Kalendarz: dni jako kółka 20×20 (nie elipsy).
- Okrąg z napisem „Krok po kroku” 226 px (było 236).
- Obrys „Umiem” i „Szybka sesja” wyraźnie jaśniejszy (rgba .28).

### upd388 (v1.088, 15.12.2026) — strona główna: 8 modułów jasnozielonych (szachownica)
- 8 kafelków modułów: #E3EED3 i co drugi delikatnie ciemniejszy #D9E6C6 (szachownica), cienkie kreski między kafelkami (inset rgba .16).
- Wszystkie ikony i napisy ciemnozielone (Wymowa bez wersji jasnej). Kolory modułów w nagłówkach ich ekranów bez zmian.

### upd389 (v1.089, 15.12.2026) — Krok po kroku w nowym designie (?ui=new)
- Decyzja Artura (15.12): kafelek Wymowa w Statystykach zostaje w wersji z oceną Azure.
- `renderGuide` bez zmian + `nmod` (cells): r1 domek (Esc, plan zapisany) · żółty „Krok po kroku” + „N min · +X XP” (nowa opcja `sub`) · c8. r2–3 bieżący krok 8×2: ikona w jasnozielonym kole, „Teraz · krok N z M”, tytuł Literata 54 px, uzasadnienie, liczba kart, temat audycji / stan AI. r4: oś kroków c1–6 (✓ ciemnozielone + wynik, bieżący żółty, przyszłe przygaszone; klik zrobionego/pominiętego = ponownie), Pomiń P c7, Dalej/Zaczynamy Enter c8 jasnozielony.
- Koniec planu: „Gotowe · N z M kroków · data”, liczby, lista kroków w 2 kolumnach, „Jutro czeka”; Wróć na stronę główną (Enter) c7–8 r4.
- Testy: klasyczny bez zmian, nowy: L → plan, P pomija, koniec planu, Enter → strona główna, bez błędów.

### upd390 (v1.090, 15.12.2026) — Wymowa (moduł) w nowym designie (?ui=new)
- `renderPronLab` bez zmian + `nmod({ fn: 'pron', mode })` → `ExNew.pron` (nmod przyjmuje `fn`).
- Start: r1 akcje Ćwicz 3 min (Enter) · Powtórz test / Test miesięczny (T) · Pary dźwięków (P) [· Ustawienia bez klucza] · data testu; r2 pierścień + „Poziom W…” + czego brakuje + poprzedni test | Ostatnie 14 dni (linia ciemnozielona); r3 dźwięki (pasek ≥80 ciemnozielony / ≥60 żółty / <60 ceglasty) | dokładność, płynność, kompletność, intonacja; r4 najsłabszy dźwięk + wskazówka + Do utrwalenia | Twoje trudne słowa. Bez powtórzenia poziomu w żółtym kafelku.
- Ćwiczenie / test: r1 rodzaj zadania + kropki rundy (test: części + pasek); r2–3 zdanie/słowo duże (kolory oceny jako podkreślenia); r4 stan mikrofonu / wynik c1–3, przyciski od prawej (Dalej/Gotowe jasnozielony c8).
- Pary dźwięków (gra) — jeszcze w starym wyglądzie.
- Testy: klasyczny piksel w piksel jak 1.089 (start, ćwiczenie, test); nowy: U → start, Enter ćwiczenie, Esc, T test, Esc Esc → dom, bez błędów.

### upd391 (v1.091, 15.12.2026) — Wymowa: linie, kropki, paski części testu; poprawka „Ćwiczenie zakończone”
- Poprawka błędu (też w klasycznym): napis „Ćwiczenie zakończone: średnio X z N nagrań” (i „Awans na W…”) nie pokazywał się — szukana była zła nazwa elementu (`pl-res` zamiast `pl-res pl-res3`).
- ExNew.module: opcje `sepActs` (pionowe kreski między akcjami w r1) i `hlines` (ciągłe poziome linie nad wskazanymi rzędami). Wymowa: kreski między Ćwicz 3 min · Powtórz test · Pary dźwięków · info; ciągła linia pod r1 i pod r3 na wszystkich widokach Wymowy.
- Kropki rundy płaskie (bez wklęsłości): kolory wyników, bieżąca ciemnozielona, przyszłe beżowe.
- Test: zamiast jednej kreski pod nazwami części — 4 części, każda z własnym paskiem (zrobione pełne ciemnozielone, bieżąca żółta wg „słowo k z n”, przyszłe puste).

### upd392 (v1.092, 15.12.2026) — kreski tylko z funkcją; zasada linii na wszystkich modułach
- Wymowa (ćwiczenie/test): pionowa kreska tylko między przyciskami w r4; puste pola i skrajny lewy przycisk bez kresek.
- Zasada linii rozszerzona: Moje błędy — kreski między akcjami r1 + ciągła linia pod r1; Moje słówka — ciągła linia pod r1 (pod r3 nie, bo słownik zajmuje r2–4); Krok po kroku — ciągła linia pod r1 i pod r3 (koniec planu tylko pod r1), oś kroków bez własnej górnej kreski.

### upd393 (v1.093, 15.12.2026) — Krok po kroku: bieżący krok bez żółtego tła
- Bieżący krok na osi oznaczony tylko żółtym kółkiem z numerem (bez żółtego kwadratu — za dużo kolorowych pól na planszy).
- Kreski między krokami skrócone jak wszystkie inne (odstęp 22 px od góry i dołu), za ostatnim krokiem bez kreski.

### upd394 (v1.094, 15.12.2026) — Moje słówka: koszyki jasnozielone na przemian
- 4 kafelki koszyków zamiast lawendy/żółtego/mięty/szałwii: #E3EED3 i #D9E6C6 na przemian (jak moduły na stronie głównej), cienkie kreski między nimi.

### upd395 (v1.095, 15.12.2026) — ZASADA: szachownica jasnej zieleni; kolorowy kafelek bez kresek
- [ZASADA, Artur 15.12] Kafelki z kolorem: tam, gdzie się da, szachownica jasnej zieleni #E3EED3 / #D9E6C6 (na przemian). Kafelek z kolorem nie ma kresek ani obrysu — kolor sam oddziela. Kolor zostaje dla funkcji: żółty tytuł, zielone przyciski akcji, kolory wyników, zegar i Krok po kroku na stronie głównej.
- Statystyki: 9 działów na planszy w szachownicy (kolejne w rzędzie na przemian, rzędy przesunięte), kafelek działu w widoku szczegółów w tym samym kolorze; bez wersji ciemnej Wymowy.
- Strona główna (moduły) i Moje słówka (koszyki): kreski między kolorowymi kafelkami usunięte; ogólnie kolorowe pola nie dostają pionowej kreski `hx-sep`.

### upd396 (v1.096, 15.12.2026) — linie omijają kolorowe kafelki; zakładki Moich słówek wyrównane
- Ciągłe poziome linie (`hlines`) rysowane odcinkami — z przerwą tam, gdzie dotykają kolorowego kafelka (żółty tytuł, koszyki, Dalej itp.). Koszyki bez linii pod r1.
- Zakładka obok żółtego tytułu bez pionowej kreski.
- Zakładki Moich słówek: nazwy na środku pola, w jednej linii i na tej samej wysokości; liczba (Moje własne) pod nazwą, kreska aktywnej zakładki pod spodem.

### upd397 (v1.097, 15.12.2026) — szachownica w ćwiczeniu i podsumowaniu
- Ćwiczenie: Odsłuchaj #E3EED3 (lewy górny), Umiem to #D9E6C6 (prawy dolny) zamiast mięty/żółtego; kolor karty po odpowiedzi (wynik) bez zmian.
- Podsumowanie sesji: Nowa odznaka / wydarzenia #E3EED3 (było żółte), Z czym był kłopot #D9E6C6 (było białe), Dziś nowe #E3EED3 (była mięta).

### upd398 (v1.098, 15.12.2026) — Pary dźwięków w nowym designie (?ui=new)
- `renderPron` bez zmian + `nmod({ fn: 'pairs' })` → `ExNew.pairs`; wspólna funkcja `btnRow` (przyciski w r4 od prawej, główny jasnozielony c8, kreski tylko między przyciskami) — używa jej też Wymowa.
- r1: żółty „Pary dźwięków” + „ucho/usta · i/n” · rodzaj i para + kropki rundy (płaskie). Linie pod r1 i r3 (z przerwą przy kolorowych polach).
- Ucho: r2–3 c1–4 „Posłuchaj i wybierz…” + głośnik (Spacja), c5–6 i c7–8 dwa słowa jako duże pola (1/2) w szachownicy; po odpowiedzi trafne pole miętowe (kolor wyniku jak w ćwiczeniu), błędne ceglaste słowo, reszta przygaszona; „Jak wymówić?” pod głośnikiem.
- Usta: r2–3 „Powiedz słowo — nie »X«!”, słowo, dźwięk · tłumaczenie, mikrofon, Usłyszałem; po ocenie/„Jak wymówić?” wskazówka w c5–8 r2–3. r4: komunikat wyniku c1–3 + przyciski.
- Koniec rundy wg makiety: duże „X / 12 · dobrze · +XP” + Wróć do gier / Jeszcze raz (Dalej w planie). Statystyki wymowy (pronStatsHtml) w nowym wyglądzie nie są tu powtarzane — są w Statystykach → Wymowa.
- Testy: cała runda ucho+usta do końca, Esc → Graj; klasyczny bez błędów.

### upd399 (v1.099, 15.12.2026) — okienka (potwierdzenia i komunikaty) w nowym designie
- `modal()` bez zmian dla klasycznego; gdy ekran jest w nowym wyglądzie (`data-ui=new`), `modalNew` przebudowuje okno: górny panel (tytuł Literata 28 px, główny tekst Literata 19 px, treść płaska — bez wypukłych kart, poziomy jako płaskie pigułki), dolny panel 4 moduły: dopiski po lewej, przyciski jako pola 1×1 od prawej, główny (`primary`) jasnozielony w prawym dolnym rogu; ryzykowny (np. „Usuń wszystko”) ceglasty napis. Szerokość 680 px (4 moduły), tło pod spodem rgba(15,59,46,.42). Te same przyciski i skróty (Enter/Esc).
- Dotyczy wszystkich okien z `modal()`: Usunąć wszystkie dane?, Wczytać kopię?, Postępy na Dysku Google, Nie zapisałem kopii, Ochrona uratowała serię, Koniec wyścigu, Rozgrzewka zakończona, Skąd ten poziom?, Słowa z tego tekstu, Znane zdania.

### upd400 (v1.100, 15.12.2026) — Zapytaj AI w nowym designie
- `renderQA` bez zmian; w nowym wyglądzie panel dostaje klasę `xqa`: kremowy panel z prawej (510 px ≈ 3 moduły, pełna wysokość), nagłówek „Zapytaj AI” Literata + Nowa rozmowa / Zamknij (Esc) płaskie; Ty — jasnozielone dymki z 📎 zdaniem, AI — kremowe z etykietą modelu; „Przenieś rozmowę do nauki” płaskie przyciski; pole beżowe, Mów (Alt+M), Wyślij (Enter) jasnozielony. Lista słów do zaznaczenia w tym samym panelu.
- Testy: otwarcie zapisanej rozmowy z Moich błędów, Nowa rozmowa, Esc zamyka; klasyczny bez zmian, bez błędów.

### upd401 (v1.101, 15.12.2026) — „Skąd ten poziom?” szersze
- Okno z dużą treścią (Skąd ten poziom?) ma 6 modułów szerokości (1020 px); 4 umiejętności w siatce 2×2 — mieści się bez przewijania. Przyciski dolnego panelu liczone od prawej w 6 kolumnach.

### upd402 (v1.102, 15.12.2026) — Moje teksty w nowym designie (?ui=new)
- `renderTexts` bez zmian dla klasycznego; w nowym `nmod({ fn: 'texts' })` → `ExNew.texts` (dane listy i otwartego tekstu liczone w app.js, przyciski = zastępcy oryginałów).
- r1: domek · żółty „Moje teksty” · pusty moduł · Nowy tekst (N; w trybie dodawania kreska jak aktywna zakładka) · w trybie dodawania Wczytaj plik… (.txt · .srt · .vtt) i Zapisz tekst (jasnozielony) · c8. Bez „Anuluj” — z dodawania wychodzi się wybierając tekst (1–9), Esc albo domek.
- Lista c1–3 r2–4: „Twoje teksty · N”, 9 wierszy (1–9: numer, tytuł, „N słów · data”, pasek), otwarty podświetlony jasnozielono, >9 strony ‹ ›. W nowym wyglądzie zawsze jest otwarty tekst (domyślnie najnowszy); Esc → strona główna.
- Otwarty tekst c4–8: r2 tytuł + ołówek + kosz + pasek · r3 liczby: zdań, X z Y w Tłumaczu z AI, dobrze, zaznaczone do nauki, w nauce, opanowane · r4 Tłumacz z AI 2×1 jasnozielony (T, „dalej od zdania N”), Czytaj (C), Tłumaczenie wsteczne (gdy są zdania z wczoraj), Słowa z tekstu (N).
- Tryb dodawania c4–8: duże pole, interpunkcja z AI (gdy potrzebna), licznik słów w prawym dolnym rogu; opis YouTube/plik w podpowiedzi. NOWE: niedokończony wklejony tekst zapamiętany do powrotu w tryb dodawania (w pamięci programu, do zamknięcia karty).
- Testy: pusty stan, dodanie 3 tekstów, 2 → otwarcie, szkic wraca po Esc, Esc → dom; klasyczny bez błędów.

### upd403 (v1.103, 15.12.2026) — Moje teksty: kafelki akcji jednakowe
- Wszystkie kafelki akcji (Nowy tekst, Wczytaj plik…, Zapisz tekst, Tłumacz z AI, Czytaj, Tłumaczenie wsteczne, Słowa z tekstu): ikona w lewym górnym rogu, klawisz w prawym górnym, nazwa do lewej i do dołu (do 2 wierszy), ta sama wysokość linii bazowej. Nowy tekst wygląda tak samo w obu trybach (w dodawaniu tylko kreska pod nazwą).
- Dopiski (.txt · .srt · .vtt, „dalej od zdania N”, „N zdania z wczoraj”, liczba słów) pojawiają się tylko po najechaniu kursorem (lub fokusie z klawiatury) — nie przesuwają nazwy.

### upd404 (v1.104, 15.12.2026) — ZASADA kafelka akcji na wszystkich ekranach
- [ZASADA, Artur 15.12] Każdy kafelek akcji (ikona + nazwa): ikona w lewym górnym rogu, klawisz w prawym górnym, nazwa Literata 18 px do lewej i do dołu, najwyżej 2 wiersze, ta sama linia bazowa; dopiski (np. „5 min”, „zdanie”, „.txt · .srt · .vtt”) tylko po najechaniu kursorem / fokusie, bez przesuwania nazwy. Dotyczy ćwiczenia, podsumowania, Wymowy, Par dźwięków, Moich błędów, Kroku po kroku (gdzie użyty), Statystyk (działy), Moich tekstów.

### upd405 (v1.105, 15.12.2026) — Czytnik w nowym designie (?ui=new)
- `renderReader`/`renderPanel` bez zmian; `nmod({ fn: 'reader' })` → `ExNew.reader`. ExNew.module: nowe opcje `home2` (domek + strzałka wstecz jak w Statystykach) i `titleW` (żółty tytuł 2×1).
- r1: domek + strzałka do Tekstów (Esc) · żółty tytuł tekstu 2×1 (statystyki tekstu w podpowiedzi) · Czytaj na głos (Spacja) · legenda: do nauki ciemna przerywana, w nauce żółta, opanowane ciemnozielona ciągła (wskazówka „kliknij słowo…” w podpowiedzi) · c8.
- Tekst c1–5 r2–4, Literata 19 px, przewijany w polu; bieżące zdanie jasnozielone, wybrany zwrot żółty. Panel c6–8 r2–4 (ten sam #rpanel): zwrot Literata 30 px, zdanie, Odsłuchaj S / Całe zdanie / Tłumacz zdanie T płaskie, wyjaśnienie AI, Znaczenie po polsku + Dodaj do nauki D (jasnozielony), Zapytaj AI Q; części oddzielone liniami, panel przewijany.
- Testy: K → teksty, C → czytnik, klik słowa → panel, Esc Esc → teksty; klasyczny bez błędów.

### upd406 (v1.106, 15.12.2026) — Tłumacz z AI w nowym designie (?ui=new)
- `renderTrx` bez zmian + `nmod({ fn: 'trx' })` → `ExNew.trx` — jeden układ dla 6 widoków: r1 domek + strzałka (Teksty, Esc) · żółty „Tłumacz z AI” · tytuł / „zdanie N z M · trudne” + pasek zdań (zrobione ciemne, bieżące żółte z obwódką, trudne ceglaste, łatwe pominięte jasne; klik = przejście) · Słowa z tekstu (W, liczba po najechaniu) · c8. r2–3 treść widoku (płaska, Literata dla zdań, przewijana w polu gdy dłuższa). r4 przyciski od prawej (Sprawdź / Dalej / Zakończ jasnozielone c8).
- Start: O czym jest tekst, liczby, Warto znać · r4 „Jak chcesz pracować?” + Tylko trudne (1) 2×1 jasnozielony + Wszystkie (2) 2×1 (opis trybu po najechaniu).
- Zdanie: duże zdanie (nie znam — ceglaste podkreślenie, domyślam się — jasnożółte tło), Posłuchaj S, pola tłumaczenia + mikrofon płaskie.
- Krótsze nazwy kafelków (max 2 wiersze), reszta w dopisku: Tłumaczę w głowie (pokaż tłumaczenie), Przeczytaj z lektorem (całość), Streszczenie (po angielsku), Wróć (do podsumowania), Słowa z tekstu.
- `.hx-plprim` (główny przycisk w r4) jasnozielony na wszystkich ekranach.
- Testy (bez internetu): start z danymi wprowadzenia, tryb Wszystkie → zdanie, oznaczanie słów, Esc → Teksty; klasyczny bez błędów. Widoki wynik/podsumowanie/streszczenie/wsteczne — do sprawdzenia przez Artura z AI.

### upd407 (v1.107, 15.12.2026) — Czasy w nowym designie (?ui=new)
- `renderTenses` / `renderTenseLesson` bez zmian + `nmod({ fn: 'tenses' | 'tense' })`.
- Lista: r1 domek · żółty „Czasy” · legenda (opanowane ciemnozielony, w nauce żółty, nowe jasny, % trafność) · c8. r2–4: 3 kolumny 2×3 wg grup A1–A2 / B1 / B2–C1 (wiersz: nazwa, ⇄ porównania, polska nazwa, pasek, trafność; klik = lekcja). Prawo: Ćwicz czasy z mojego poziomu (c7–8 r3) · Ćwicz otwarte czasy (Enter, jasnozielony, c7–8 r4).
- Lekcja: r1 domek + strzałka (Czasy / lekcja, z której przyszło porównanie) · żółty tytuł 2×1 z polską nazwą i poziomem · Ćwicz ten czas (Enter) bez koloru · r2 Oś czasu (TERAZ ceglaste, zdarzenia ciemnozielone) + opis · r3 Kiedy używamy, Budowa · r4 Słowa-sygnały, Uwaga dla Polaków (jasnozielone pole — zasada szachownicy) · prawo: Przykłady + opanowane/w nauce/nowe (+ Dobierz 10 z AI) · Porównaj z.
- Porównanie: r1 jak lekcja + Ćwicz oba czasy · r2 Jak odróżnić? · Para przykładów · r3–4 dwa czasy obok siebie (oś, Kiedy + Sygnały | Budowa).
- Testy: C → lista, lekcja, porównanie, Esc ×3 → dom; klasyczny bez błędów.

### upd408 (v1.108, 15.12.2026) — Rozmowa w nowym designie (?ui=new)
- `renderTalkPick` / `renderTalkChat` / `renderTalkSummary` bez zmian + `nmod({ fn: 'talk', mode })` → `ExNew.talk`.
- Wybór: r1 domek · żółty „Rozmowa” · Poziom rozmówcy A1–C1 (kółka, wybrany ciemny) · c8 · r2–3 c1–4 8 scenek 1×1 (1–8; tytuł, cel w podpowiedzi/po najechaniu) · r4 c1–4 Dowolny temat (pole + Rozmawiaj jasnozielony) + „Wysyłaj od razu po wypowiedzi” · c5–8 r2–4 Ostatnie rozmowy (wykres śr. słów ciemnozielony + lista z zrozumiałością). Komunikaty bez klucza / mikrofonu w polu r4.
- Czat: r1 żółty tytuł scenki 2×1 (poziom · Twoje wypowiedzi) · Cel (Cel osiągnięty ✓ zielony) · r2–3 czat c1–6 (rozmówca kremowy + głośnik + tłumaczenie, Ty jasnozielony, niezrozumiane z ceglastym paskiem) · Podpowiedź Alt+P c7–8 r2–3 (propozycje do wstawienia w tym polu) · r4 Mów (Spacja) · pole · Wyślij Enter (jasnozielony) · Powtórz wolniej Alt+S · Co powiedział? Alt+T · Zakończ Esc (jasnozielony c8).
- Podsumowanie: r1 żółty „Rozmowa zakończona” 2×1 (scenka · cel · XP · awans) · Nowa rozmowa Enter · Ta sama scenka R (· Wróć do tematu T) · r2 4 liczby · r3 Ocena AI | Poprawki · r4 Zwroty do nauki | Zapis rozmowy | Zakończ Esc (jasnozielony c8). Ekran „AI przygotowuje podsumowanie…” w klasycznym wyglądzie (chwilowy).
- Testy (bez internetu): R → wybór, 2 → czat (błąd AI z „Spróbuj ponownie”), Esc → wybór, Esc → dom; klasyczny bez błędów. Podsumowanie — do sprawdzenia z AI.

### upd409 (v1.109, 15.12.2026) — Audycja w nowym designie (?ui=new)
- `renderListenPick` / `renderListenMain` / `renderListenDone` bez zmian + `nmod({ fn: 'listen', mode })` → `ExNew.listen`; ekran „AI pisze audycję…” chwilowo w klasycznym wyglądzie.
- Wybór: r1 Poziom A1–C1 (kółka) + opis (tempo lektora, Twój poziom, język pytań, tekst na końcu) · r2–3 c1–3 6 tematów (1–6) · r4 Albo własny temat + Słuchaj (jasnozielony) · c4–8 r2–4 Ostatnie audycje (lista, kropki, X/4, średnio %).
- Słuchanie: r1 domek + strzałka (Przerwij) · żółty „Audycja” 2×1 (temat · poziom) · „Posłuchaj audycji…” + kropki 4 pytań · r2–3 duży ciemny przycisk odtwarzania, postęp zdań, odsłuchano N× (+ lista pytań c6–8 po P) · r4 Wolniej W, Pokaż pytania P (kreska gdy włączone), Przejdź do pytań Enter (jasnozielony c8, aktywne po odsłuchu).
- Pytanie: „Pytanie N z 4” + kropki w kolorach wyników · pytanie duże · 4 odpowiedzi 2×1 (1–4; szachownica; dobra mięta, zła biały + ceglasty pasek, reszta przygaszona) · r4 werdykt (Dobrze! zielone / Jeszcze nie. ceglaste + „W nagraniu: …”) · Odsłuchaj jeszcze raz Alt+S · Nie wiem Alt+W · Następne pytanie / Wynik Enter (jasnozielony).
- Wynik: żółty tytuł zależny od wyniku 2×1 + „X z 4 · XP · odsłuchano” (poziom i słowa w podpowiedzi) · Nowa audycja Enter · tekst z zaznaczonymi odpowiedziami (jasnożółte) · Pytania (Ty / poprawnie) · r4 Odsłuchaj z tekstem S · Do Moich tekstów / Otwórz w tekstach T · Zakończ Esc (jasnozielony c8).
- Testy (AI i lektor zastąpione w teście): wybór → słuchanie → pytania → wynik → Esc dom; klasyczny bez błędów.

### upd410 (v1.110, 15.12.2026) — Audycja: odpowiedzi jako wiersze
- Pytanie w Audycji: bez kafelków — pod pytaniem 4 wiersze z proponowanymi odpowiedziami (1–4, Literata 19 px, cienkie linie). Po odpowiedzi: dobra mięta, Twoja zła biała z ceglastym paskiem z lewej, reszta przygaszona.

### upd411 (v1.111, 15.12.2026) — Graj w nowym designie (?ui=new)
- `renderPlayMenu` bez zmian + `nmod({ fn: 'play' })` → `ExNew.play`.
- r1 domek · żółty „Graj” · c8. r2–3 c1–5: 10 gier 1×1 (2×5, klawisze 1–0), tylko linie modułów; ikona z łukiem dni bez gry (ceglasty), nazwa Literata na dole, „N twoje pary” pod ikoną Wymowy; opis i „kiedy ostatnio” w podpowiedzi; wyłączone przygaszone. r2 c6–8 Runda (opis + stan limitu; „wybierz klawiszem 1–0” w podpowiedzi) · r3 c6–8 Przegląd A1 (P, gdy zostały słowa). r4: Limit rundy (L wł./wył.) · Czas · Pytania · Wyścig (płaskie pigułki, wybrana ciemna).
- Testy: G → Graj, L przełącza limit, Wyścig 90 s zapisuje się, 1 → gra, Esc; klasyczny bez błędów.

### upd412 (v1.112) — Raport tygodnia w nowym designie
- ExNew.report: tytuł z nawigacją ‹ › (proxy #rPrev/#rNext), r1 wniosek c4–7, r2 4 KPI, r3–4 wykres c1–4, Umiejętności c5–8 r3, Wyróżnienia c5–6 r4 (przewijane), Szło najtrudniej c7–8 r4. CSS `.xrp`.

### upd413 (v1.113) — Test miesiąca / poziomu w nowym designie
- ExNew.test, tryb `q` (pytanie): tytuł 2 moduły (nazwa testu + część), r1 c4–7 licznik pytań + paski postępu (zrobione ciemne, bieżące żółte), r2–3 karta pytania (zdanie HnLit 34px, luka jako linia, pole odpowiedzi beżowe pełnej szerokości; gramatyka = 4 wersy odpowiedzi bez kafelków), r4: zasada testu c1–5, „Nie wiem” c7, „Dalej” c8 (zielony). Strzałka wstecz = Przerwij (Esc).
- Tryb `res` (wynik testu miesiąca): r1 komunikat, r2 trzy umiejętności + notka, r3–4 „Poziom w czasie” c1–7, „Gotowe” c8 r4. Przyciski „Obniż do” zachowują działanie (przeniesione oryginały).
- Klasyczny wygląd bez zmian.

### upd414 (v1.114) — Wynik Testu poziomu + poprawka raportu
- ExNew.placement: tytuł „Twój poziom” 2 moduły, r1 komunikat c4–7, r2–3 trzy umiejętności po 2×2 (bez koloru, kreski pionowe między nimi, duża litera poziomu HnLit 96px, płaski pasek), notka c7–8 r2–3, „Zacznij naukę” c7–8 r4 (zielony). W nowym wyglądzie Enter = start nauki. Przy błędzie wraca klasyczny ekran.
- Raport: pasek „na tle rekordu” w KPI Minuty jako płaska linia (bez kropek seg-row).

### upd415 (v1.115) — Ekran powitalny w nowym designie
- ExNew.welcome (wrap `.welcome`): r1 logo (iskra) zamiast domku, tytuł „Angielski codziennie” 2 moduły, opis c4–7; przyciski statystyk/ustawień ukryte (przed testem nie ma dokąd iść).
- r2 c1–4: „Jak masz na imię?” + pole 64px; ostrzeżenie o zapisie (jeśli jest) c5–8.
- r3: po „Pomiń test” — 5 kółek A1–C1 + opis poziomów w jednym wierszu.
- r4: „Wczytaj z Dysku Google” c3–4 (jeśli dostępne), „Pomiń test — wybiorę poziom sam” c5–6, „Zrób test poziomu” c7–8 (zielony). Enter w polu imienia = start testu.

### upd416 (v1.116) — Nowy wygląd domyślny
- `uiNew()` decyduje wszędzie (strona główna, nmod, ćwiczenie, podsumowanie, ustawienia, statystyki, mapa): `?ui=new` / `?ui=old` w adresie wygrywa; inaczej ustawienie `settings.ui` — domyślnie nowy.
- Jednorazowa migracja: przy pierwszym uruchomieniu 1.116 `settings.ui = 'new'` i znacznik `settings.uiDef = 1`; potem wybór użytkownika jest zapamiętany (Ustawienia → Wygląd: klasyczny / nowy). Przełączenie działa od razu, bez dopisków w adresie (usuwa `?ui=` z adresu).
- Statystyki i pozostałe ustawienia bez zmian (dochodzi tylko `uiDef`).

### upd417 (v1.117) — Ustawienia: 4 głosy Google bez ucinania
- Google · głos lektora HD i Azure · ocena wymowy: po 3×1 (c5–7, r3 i r4). W Google: klucz + Testuj po lewej, 4 głosy do przełączania (UK/US ♂♀) w siatce 2×2 po prawej.
- Dane 1×2 (c8, r3–4): 4 liczby jedna pod drugą, podpis w jednej linii, linki na dole.

### upd418 (v1.118) — Linia pod 1. rzędem w Ustawieniach, bez obrysów
- `hlinesAt(g, rows)` — wspólna funkcja ciągłych linii (moduły i Ustawienia); Ustawienia mają linię pod 1. rzędem (z pominięciem żółtego kafelka).
- Zasada: zaznaczone (ciemne) przyciski w nowym wyglądzie zawsze bez obrysu (A1–C1, US/UK, klasyczny/nowy itd.).

### upd419 (v1.119) — Suwaki i kółeczka w Ustawieniach
- Zasada: suwak = cienka kreska na dole kafelka z ciemną kropką (18px); nad nią opis (etykieta po lewej, wartość po prawej, HnLit). Tempo lektora i Głośność dźwięków na tej samej wysokości.
- Głośność: na górze „Akcent w filmach” z US / UK, pod nim suwak głośności.
- Zasada: przyciski wyboru = kółeczka (US / UK 46px, jak A1–C1).

### upd420 (v1.120) — Google i Azure tą samą kompozycją
- Oba kafelki 3×1: rząd 1 — „Klucz” (oczko) + pole na 2/3 szerokości, „Testuj” po prawej; rząd 2 — Google: 4 głosy w jednym wierszu (UK♂ UK♀ US♂ US♀), Azure: Region + Nagrania w tym miesiącu. Bez klucza — podpowiedź w rzędzie 2.
- Między Google a Azure pełna kreska (zamiast krótkiej).

### upd421 (v1.121) — Ustawienia: „Na start”, przyciski „Test”
- „Rozgrzewka (60 s)” w Ćwiczeniach w sesjach → „Na start (60 s)” (tylko ten napis).
- Wszystkie przyciski testu jednakowe: jasnozielone, napis „Test”; w Dźwięk i mówienie z większą ikoną (głośnik = test głosu, nutka = dźwięki), podpowiedź w dymku. Klucze: „Testuj” → „Test”.
- Bez kreski pod „Dźwięk i mówienie”. Dane 1×2 ciaśniej — 3 linki (Usuń dane, Znane zdania, Otwórz słownik) mieszczą się.

### upd422 (v1.122) — Poprawka: kontrolka Kopii w Ustawieniach
- Błąd: pasek stanu Kopii był zawsze szary, bo kolor czytano z zewnętrznego `#syncDot`, a stan (ok/bad) jest na wewnętrznym `.sn-st`. Teraz `:has(.sn-st.ok/.bad)` — zielony po zapisie, czerwony przy błędzie/potrzebnej zgodzie, jak na stronie głównej.

### upd423 (v1.123) — Wymowa: wykres 14 dni i kółko wyniku
- Mały wykres „Ostatnie 14 dni” był rozciągany (preserveAspectRatio=none): cyfra „80” szeroka, kółko testu jako elipsa, obcy font. W nowym wyglądzie rysowany 640×84 z zachowaniem proporcji (opcja `fit` w prLine), napisy HnMon, „7 dni” liczby HnLit. Klasyczny bez zmian.
- Kółko wyniku po nagraniu (pd-res) nie ściska się już w wierszu — stałe 70 px, liczba mieści się w środku.

### upd424 (v1.124) — Wyścig z czasem w nowym designie
- ExNew.race: r1 — strzałka = Pomiń/Zakończ (Esc), żółty tytuł 2×1 „Wyścig z czasem” (+ Graj / Rozgrzewka), Trafienia c4, zegar c5–6 (beżowe cyfry jak w ćwiczeniach, rekord pod spodem).
- r2–3 biały panel na całą szerokość: słowo po polsku (HnLit 46px), zdanie z luką, kropki poziomu słowa w prawym górnym rogu, wynik (zielony/ceglasty, do lewej), pole odpowiedzi.
- r4: podpowiedź klawiszy c1–5; „Umiem to” (Alt+U, ciemniejsza zieleń) albo po błędzie „Dalej” (Enter, jasna zieleń) c8. Okienko końca wyścigu — wspólny wygląd modali.

### upd425 (v1.125) — Ekran ćwiczenia wg makiety + zasady ogólne (15.12)
- **Ekran ćwiczenia:** tytuł żółty 2×1 (podtytuł nad nazwą), plakietka typu w osobnym module c4 (2 linie); biały panel c1–8 w rzędach 2–3 (także po odpowiedzi — kolor wyniku tylko w linijce wyniku); w prawym górnym rogu panelu duże ikony Filmy i Odsłuchaj bez opisu i skrótu (skrót w dymku). Rząd 4 — wszystko 1×1: skróty po lewej · Zgaduję · Podpowiedź · Nie wiem · Umiem to (bez koloru) · Sprawdź (jasna zieleń). Po odpowiedzi: Haczyk · Zdanie złe? · Usuń z nauki · Wyjaśnij · Uprość · Trudne · Umiem to · Dalej (jasna zieleń); brakujące kafelki — dosunięte do prawej, puste pola bez kresek.
- **Skala słowa** (wg projektu): 5 kropek + tydzień (2× wysokość) + miesiąc (3×); zaliczone ciemnozielone, oczekujący koszyk żółty; „znam” — wszystko wypełnione.
- **ZASADA kropek postępu** (Test miesiąca, Wymowa i podobne): jasnoszare, bieżąca żółta, zaliczona ciemnozielona, od lewej.
- **ZASADA luki w zdaniu:** przerywana linia na wysokości podstawy pisma.
- **ZASADA kafelków:** wszystko 1×1, napis do 2 wierszy; krótkie słowa (a, i, o, u, w, z, do, na, od, po, za, ze, we, ku, że) przechodzą do następnej linii razem z kolejnym słowem (twarda spacja, `ExNew.orph`) — na wszystkich ekranach nowego wyglądu.
- **Wymowa (ćwiczenie i test) i Test miesiąca:** biały panel na całą szerokość; Wymowa: „Wolno” jako ikona w prawym górnym rogu panelu, treść od lewej; Test: pole odpowiedzi jasnokremowe.

### upd426 (v1.126) — Luka dokładnie na podstawie pisma
- Przerywana linia luki stała za wysoko (pole miało w środku niewidoczny tekst, więc jego linia bazowa wypadała niżej niż dolna krawędź). Teraz `overflow:hidden` — dolna krawędź pola = linia bazowa zdania; kreska 2,5 px.

### upd427 (v1.127) — Ocena tłumaczenia bez powtórzeń, plakietka mieści się
- Po odpowiedzi (nowy wygląd): gdy w okienku oceny jest „Ty: …”, dolne pole z odpowiedzią znika (było drugie „Ty:”); „Ty:” znika całkiem, gdy odpowiedź = poprawne zdanie (bez wielkości liter i interpunkcji); zwykły licznik „Twój problem: dobrze — n/4 dni bez błędu” ukryty, bo ten sam stan pokazuje moduł Słowo/Twój problem w rzędzie 1 (komunikat „opanowany ✓” i dopiski zostają).
- Plakietka typu (c4): bez pigułki, mniejsze odstępy liter, bez „Twój problem” (jest w module obok) — np. „TŁUMACZENIE / PAST SIMPLE: SAW”; nic się nie ucina.

### upd428 (v1.128) — Tytuł ćwiczenia 1×1, ocena tłumaczenia, kafelek ikon
- Żółty tytuł ćwiczenia 1×1 (do 2 wierszy, font zmniejsza się, aż najdłuższe słowo się zmieści — bez dzielenia słów); podtytuł (Krok po kroku · krok n z m / Słowo dnia) + typ ćwiczenia w module obok (c3–4).
- Ocena tłumaczenia: „Dobrze!” na górze — duże (56px), beżowe (#CBBE97); potem zdanie angielskie; na końcu polskie zdanie drugim fontem (HnMon 17px).
- Ikony Filmy/Odsłuchaj w rogu panelu wyśrodkowane w kółkach.
- Po odpowiedzi: Zdanie złe? · Usuń z nauki · Wyjaśnij — same ikony (bez skrótów, skrót w dymku) w jednym kafelku 1×1 tuż przed „Dalej”.

### upd429 (v1.129) — Ocena tłumaczenia: mniejszy nagłówek, zdanie raz
- Nagłówek oceny („Dobrze — 1 do poprawy.”, „Jeszcze nie — 1 błąd.”) 30px zamiast 56px; dobrze = beż #B9AB7F, błąd = ceglasty.
- Gdy opis oceny zaczyna się od poprawnego zdania (pogrubione „I always go … — odpowiedź to…”), zdanie znika z opisu — zostaje samo wyjaśnienie; poprawne zdanie jest raz, dużą czcionką pod spodem.

### upd430–431 (v1.130–1.131) — Bez „Przerwij”, ocena w 4 stopniach (zatwierdzone 15.12)
- Ekran ćwiczenia: strzałka powrotu bez napisu „Przerwij” (nazwa w dymku, Esc).
- **ZASADA oceny odpowiedzi (wszystkie ćwiczenia):** słowo oceny — Montserrat kapitalikami, 32 px, pogrubione (obrys 0,9 px), bez ikony i bez skali:
  - **ŚWIETNIE!** jasnoniebieski #4A8CCB — bezbłędnie; inne poprawne słowo / wersja → etykieta „inne poprawne słowo”.
  - **DOBRZE** zielony #5E9670 — poprawnie, ale z uwagami, które się nie liczą (tłumaczenie: „n do poprawy · nie liczy się”).
  - **PRAWIE** miodowy #C98A12 — literówka w słowie z lekcji („literówka”), „zrozumiałe — da się lepiej”, zgadywane („zgadywane”), „pasuje, ale chodziło o inne słowo”, dyktando z drobnymi błędami.
  - **JESZCZE NIE** ceglasty #B5523B — błąd; liczba błędów w czerwonawej etykiecie, uwagi „nie liczy się” w szarej.
  - „Nie wiem” — bez zmian (Rozwiązanie / Nowe dla Ciebie).
- Liczby nie są już częścią nagłówka (było „Dobrze — 1 do poprawy.”) — są w etykietach pod słowem. Klasyczny wygląd dostaje te same słowa, bez nowego stylu.

### upd432 (v1.132) — Po odpowiedzi zdanie całe
- Luka po odpowiedzi wypełniona (wcześniej nowy styl luki chował tekst): przy ŚWIETNIE! Twoje wpisane słowo w kolorze oceny (niebieski), przy innych ocenach poprawne słowo (PRAWIE — miodowy, DOBRZE — zielony, JESZCZE NIE — ciemny); linijka „Ty:” znika, gdy powtarzałaby słowo, które już jest w zdaniu.

### upd433 (v1.133) — Skróty tylko w dymkach; strona główna — mniejsze nazwy
- **ZASADA:** w nowym wyglądzie żadnych plakietek ze skrótami na kafelkach i przyciskach (Esc, Enter, Alt+…, litery na stronie głównej) — skrót jest dopisany w dymku po najechaniu myszką. Opisowe podpowiedzi klawiszy (np. „Shift+Enter sprawdź jako…”) zostają.
- Strona główna: nazwy kafelków (8 modułów, Test miesiąca) o 20% mniejsze — 23 → 18,4 px.

### upd434 (v1.134) — Krok po kroku: biały pas
- Główny pas (rzędy 2–3, po zakończeniu 6×3) biały; kółko z ikoną jasnozielone, plakietka „n kart” beżowa; bez kresek pod 1. i 3. rzędem (stykają się z kolorowym polem).

### upd435 (v1.135) — Biały pas tam, gdzie się odpowiada
- **ZASADA:** białe tło = miejsce zadania/odpowiedzi (opcja `white` w ExNew.module; kolorowe pole bez kresek). Kremowe zostają ekrany przeglądu: strona główna, Statystyki, Ustawienia, Raport, Moje słówka/koszyki, Wymowa-start, listy Moich tekstów, lekcja Czasów (teoria — ćwiczenia Czasów idą przez ekran ćwiczenia, który jest biały).
- Białe: Pary dźwięków (pytanie, „Jak wymówić”, mówienie), Audycja (odtwarzanie + lista pytań, pytanie z 4 wersami), Rozmowa (okno czatu + podpowiedzi), Tłumacz z AI (karta tekstu/zdania), Krok po kroku (upd434), ćwiczenia, Wymowa-ćwiczenie, Test miesiąca, Wyścig.

### upd436 (v1.136) — Czytnik: tekst na białym
- Moje teksty → czytnik: pole tekstu (c1–5, r2–4) białe; panel „Jak czytać”/słowa obok kremowy, bez kreski przy białym polu.

### upd437 (v1.137) — Litery nie są ucinane
- Przyczyna: zdanie (.sentence) miało overflow:hidden przy wysokości linii 1,2 — ogonki liter (g, y, p, ę, ą) wychodziły poza linię i były obcinane. ZASADA: w nowym wyglądzie zdania, tytuły, nazwy kafelków i słowa oceny bez obcinania (overflow visible, wysokość linii 1,3, mały zapas u dołu). Usunięty podwójny odstęp wokół wypełnionej luki.

### upd438 (v1.138) — Strona główna: „Krok po kroku” na białym
- Kafelek 2×2 „Krok po kroku” biały zamiast fioletowego (#D6CDEB) — biały = wejście do zadania, jak ekran po „Start”. Fiolet zostaje tylko na przycisku AI.

### upd439 (v1.139) — Animacje „Krok po kroku” (strona główna)
- Najechanie kursorem: napis po okręgu obraca się powoli (24 s / obrót), po zjechaniu zatrzymuje się w miejscu.
- Kliknięcie / L / Enter: kółko „Start” powiększa się o 12% (sprężyście) i zostaje powiększone — po 180 ms otwiera się Krok po kroku.
- Przed dzisiejszą nauką (0 s nauki dziś) „Start” delikatnie pulsuje (co 2,6 s, lekka obwódka).
- „Ogranicz ruch” w systemie wyłącza obrót i puls; przejście bez opóźnienia.

### upd440 (v1.140) — „Start” po kliknięciu zmniejsza się (wciśnięcie)
- Zamiast powiększenia: kółko zapada się do 90% i tak zostaje do przejścia na Krok po kroku.

### upd441 (v1.141) — Wciśnięcie „Start”: szybki start, powolny koniec
- Zmniejszanie 0,42 s z krzywą „ease-out expo” (cubic-bezier(.16,1,.3,1)) — prawie cały ruch na początku, długie wyhamowanie; przejście na Krok po kroku po 0,3 s.

### upd442 (v1.142) — Statystyki: otwarty dział na białym
- Po wybraniu działu treść (rzędy 2–4) białe; kafelek z nazwą działu bez zmian (zielony); kreska nad białym polem znika, kreski działowe w środku zostają. Plansza wyboru działów — kremowa. Rozszerzona ZASADA: białe = to, czym się teraz zajmujesz (zadanie albo otwarta treść).

### upd443 (v1.143) — „Zrób test” 1×1, biała treść w Moich słówkach i Moich błędach
- Statystyki: „Zrób test” jako kafelek 1×1 w prawym dolnym rogu (jasna zieleń, ikona testu, P w dymku).
- Ta sama zasada co w Statystykach (whiteOpen): ekrany z wybraną zakładką — Moje słówka (Mój słownik, Moje własne, Koszyki, Przegląd) i Moje błędy — treść w rzędach 2–4 na białym; kolorowe panele (koszyki) zostają.

### upd444 (v1.144) — Zdanie bez zawijania, podpowiedzi klawiszy w liniach, polskie zdanie mniejsze
- Zdanie ćwiczenia bez limitu 900 px (klasyczny max-width) — zawija się dopiero na końcu białego panelu.
- Podpowiedzi klawiszy w rzędzie 4 — każda od nowej linii (Shift+Enter… / Enter Enter…).
- Po odpowiedzi polskie zdanie (.pl-sent) 40% mniejsze (30 → 18 px), Montserrat.

### upd445 (v1.145) — Definicja po angielsku w jednej kolumnie
- „Uzupełnij zdanie — podpowiedź po angielsku”: polecenie, definicja (Montserrat 22 px) i „zaczyna się na…” jedno pod drugim, od lewej.

### upd446 (v1.146) — Dyktando: czysty przycisk odtwarzania
- Duży przycisk w białym panelu: ciemne kółko 104 px z jasnym głośnikiem 36 px na środku; bez napisu lektora (UK/US — ciemny na ciemnym) i bez niebieskiej/różowej obwódki. Zmiana lektora jak dotąd: kliknij znowu (dymek).

### upd447 (v1.147) — Krok po kroku nie wraca do zrobionych zadań po odświeżeniu
- Przyczyna: kolejka kroku była zapisana w całości, a postęp w środku kroku tylko w pamięci — po odświeżeniu (np. nowa wersja) krok zaczynał się od początku i pytał o te same słowa. Teraz każde zadanie zrobione w kroku trafia od razu do zapisanego planu (steps[i].done); po odświeżeniu krok rusza tylko z pozostałymi. Same słowa i ich postęp (kropki, powtórki) zapisywały się już wcześniej po każdej odpowiedzi.

### upd448 (v1.148) — Filmy i Odsłuchaj w rogu działają po odpowiedzi
- Przyczyna: słowo oceny (ŚWIETNIE! itd.) jako blok na całą szerokość przykrywało ikony w prawym górnym rogu — kliknięcie trafiało w napis. Teraz ikony leżą nad treścią (z-index 50), a słowo oceny ma szerokość tekstu. Przed odpowiedzią głośnik działał.

### upd449 (v1.149) — Filmy w wyskakującym okienku
- YouGlish w nowym wyglądzie: okienko na środku ekranu (do 860 px, przyciemnione tło) zamiast panelu w karcie — bez przewijania planszy. Zamykanie: ×, Esc albo V; ← → inny film, R powtórz. W klasycznym wyglądzie dochodzi tylko przycisk ×.

### upd450 (v1.150) — Graj: środek biały
- Kafelki gier, opis rundy i Przegląd A1 (rzędy 2–3) na białym; bez kresek nad i pod białym polem; kreski działowe między grami zostają. Obwódki ikon = dni od ostatniego użycia (łuk rośnie do 12 dni: zielony ≤3, żółty ≤6, pomarańczowy ≤9, czerwony ≥10 / nigdy) — bez zmian.

### upd451 (v1.151) — Graj: łuk „dni bez ćwiczenia” znowu widoczny
- Błąd: reguła nowego wyglądu barwiła na ceglasto wszystkie kreski w ikonie, także tor łuku — każda gra miała pełne czerwone koło, niezależnie od liczby dni. Teraz tor beżowy, a łuk ma długość i kolor wg dni (zielony ≤3, żółty ≤6, pomarańczowy ≤9, różowo-czerwony ≥10 / nigdy); „dziś było” = sam tor.

### upd452 (v1.152) — „Powiedz to”: sprawdzenie, czy słowo z lekcji naprawdę padło
- Problem: ocena wymowy Azure dostaje tekst wzorcowy i dopasowuje do niego to, co słyszy — powiedziane „garbage” zamiast „rubbish” dawało ŚWIETNIE! (Azure „usłyszał” rubbish).
- Teraz to samo nagranie idzie równolegle do zwykłego rozpoznawania Azure bez wzorca (Pron.recognize). Jeśli słowa z lekcji (żadnej z dopuszczalnych odpowiedzi) nie ma w tym, co naprawdę rozpoznano (także w wersjach alternatywnych), ocena = JESZCZE NIE z etykietą „powiedziałeś: …”; „Azure usłyszał” pokazuje prawdziwe rozpoznanie. Wynik wymowy liczy się jak dotąd.
- Koszt: każde nagranie w „Powiedz to” liczy się podwójnie do miesięcznego limitu (licznik w Ustawieniach). Gdy rozpoznanie zawiedzie (sieć), zostaje sama ocena wymowy.

### upd453–454 (v1.153–1.154) — Sprawdzenie słowa: kolejno zamiast naraz
- Diagnostyka (1.153) pokazała „Azure: błąd 429” — darmowy Azure (F0) nie przyjmuje dwóch zapytań jednocześnie. Teraz: najpierw ocena wymowy, potem ślepe rozpoznanie; przy 429 jedna ponowna próba po 1,2 s. Dopisek obok „Azure usłyszał” zostaje („✓ sprawdzone bez wzorca” / „sprawdzenie słowa: błąd …”).
- Karta ćwiczenia: elementy nie ściskają się w pionie (zdanie nachodziło na ramkę „Próba · Wymowa”); przy dużej ilości treści karta się przewija.

### upd455 (v1.155) — Kolejka zapytań do Azure
- Wszystkie zapytania do Azure (ocena wymowy, sprawdzenie słowa, Wymowa, test klucza) idą po kolei przez jedną kolejkę; przy „za dużo zapytań” (429) program sam czeka 1,5 s, potem 3 s i ponawia.

### upd456 (v1.156) — Klik przy kafelkach
- Bardzo krótki dźwięk (ok. 25 ms, trójkątna fala 1900→900 Hz, cichy) przy kliknięciu kafelka w nowym wyglądzie: kafelki akcji, strona główna, Krok po kroku, gry, ikony w rogu panelu. Respektuje przełącznik dźwięków i głośność z Ustawień; nieaktywne kafelki bez dźwięku.

### upd457 (v1.157) — Klik drewniany (wariant A)
- Zamiast ostrego kliku: drewniany stuk „pałeczka o klocek” — 950 Hz + alikwot 2,76×, szum w paśmie 2,2 kHz, wygaszenie ok. 0,02 s.

### upd458 (v1.158) — Nowe dźwięki (1–5)
1. Nagrywanie (Powiedz to, Wymowa, każdy Pron.record): wysokie „pip” na start (mów), niższe na koniec.
2. Awans słowa na 5/5 (do koszyka „tydzień”): wznosząca melodyjka „level”.
3. Wyścig z czasem: ostatnie 5 s cichy tik (2 ostatnie wyżej), na 0 — sygnał końca.
4. Dzienny cel osiągnięty — „goal”; zdobyta tarcza ochrony serii — „shield” + komunikat (sprawdzane przy wejściu na stronę główną).
5. Przełącznik „Zgaduję” (także Alt+N) — tik: włączenie wyżej, wyłączenie niżej.
Wszystkie wg głośności i przełącznika dźwięków.

### upd459 (v1.159) — Najciemniejsza zieleń jaśniejsza (wariant A)
- #0F3B2E → #164A39 (kontrast z kremem 9,1:1) w całym nowym wyglądzie: napisy, przyciski, kółka, kropki, obwódki; przezroczyste odcienie rgba(15,59,46,…) → rgba(22,74,57,…).

### upd460 (v1.160) — Luka po odpowiedzi: pełne wyrażenie
- Gdy w luce jest kilka słów (phrasal verb „requires of”), a wpisana była tylko część (sama partykuła), zdanie pokazywało tylko „of”. Teraz wpisane słowo trafia do luki tylko, gdy ma tyle słów co luka; inaczej zostaje pełna poprawna wersja (w kolorze oceny).

## upd461 (1.161) — Krok po kroku: powrót do zrobionego kroku + kropki całego planu
- Klik w zrobiony krok na pasku planu uruchamia go jeszcze raz **bez przestawiania kolejności** (`GUIDE.redo`, `gIdx()`); czyści zapisane `done` tego kroku (wcześniej przez upd447 krok od razu „się kończył” i kroki tylko zamieniały się miejscami). Po skończeniu wraca do planu na ten sam bieżący krok.
- W ćwiczeniu planu moduł c5–6 pokazuje „Plan · X z N” i kropki wszystkich słów ze wszystkich kroków, grupami wg kroków (zrobione ciemnozielone, bieżące żółte, reszta jasnoszare; >36 — mniejsze kropki). Zastępuje czas bloku, który w planie nie obowiązuje.
- upd462 (1.162): kropki tylko bieżącego ćwiczenia (nie całego planu), napis „Postęp · X z N”.

## upd463 (1.163) — porządek górnego pasa ćwiczenia (wariant B)
- c3–4: moduły „etykieta + wartość” wyrównane do dołu: „Krok po kroku / 1 z 6” (poza planem: tryb z podtytułu, np. „Słowo dnia / dog”, „Blok / 3”) i „Poziom / A2” (+ flagi: nowe, jeszcze raz…). Wyrzucone: nazwa typu ćwiczenia (jest w tytule), „ZDANIE ŁATWE/ŚREDNIE/TRUDNE”, „ZDANIE Z POLSKIEGO”.
- Postęp i Słowo wyrównane do dołu. W module Słowo bez „1/5” — same kropki, liczba w dymku.
- „Najpierw z pamięci · podpowiedź: …” tylko w dymku kafelka Podpowiedź.
- Kółka ikon na beżu: #EAE4D0 (kolor suwaka Zgaduję); na zielonym kafelku głównym zostaje zielony odcień.
- „Umiem to”: podwójny ptaszek.


## upd464 (1.164)
- Statystyki (tablica): nazwa na żółtym kafelku 1×1 (c2), środek (rzędy 2–3) biały, kafelki działów oddzielone pionowymi kreskami, kółka ikon beżowe #EAE4D0.
- Moduł Słowo w ćwiczeniu: kropki i słupki tydzień/miesiąc bez obrysów — pełne jasnoszare pola.
- Dźwięk kliknięcia kafelka: niskie „tok” jak klawisz (240 Hz + 410 Hz, ok. 80 ms) zamiast drewnianego stuku.

## upd465 (1.165) — sprawozdanie po teście miesiąca
- Test zapisuje szczegóły każdej odpowiedzi (`rep` w wpisie historii poziomów: część, zdanie, Twoja odpowiedź, poprawna, tłumaczenie, dobrze/literówka/źle, id słowa).
- Ekran wyniku: po lewej wynik części, po prawej „Twoje odpowiedzi” — zakładki części z liczbą błędów, najpierw błędy (Ty: przekreślone · poprawnie · tłumaczenie), dobre zwinięte („✓ N dobrze — pokaż”).
- Przy błędnych słowach (nie w nauce) checkbox „do nauki”; kafelek „Dodaj do nauki (n)” dopisuje zaznaczone do `D().prioNew` — `newPool()` daje je jako pierwsze nowe słowa. Dodane mają „w nauce”, zapis w `addIds` wpisu testu.
- Kafelek „Poziom w czasie” przełącza prawy panel na wykres. Działa od następnego testu (starsze nie mają szczegółów).

## upd466 (1.166)
- Statystyki → Umiejętności: lista „Twoje testy” (data, poziomy części ze strzałką awansu, średnia trafność, znacznik „sprawozdanie”); klik otwiera pełny wynik testu. Usunięty przycisk „Ostatni wynik”.

## upd467 (1.167) — Archiwum testów + powtórka testu
- Statystyki → Umiejętności: kafelek „Archiwum testów” (c3, biały gdy otwarty; Esc wraca). Biały środek: 5 testów na stronę (data, poziomy części z ↑, wynik %, najlepsza powtórka: wynik · data · różnica pkt · ile razy), „Zobacz wynik”, „↻ Powtórz”. Dół: opis, „Nowsze” / „Starsze” z licznikiem, „Zrób test”. Zastępuje listę z upd466.
- Powtórka: te same pytania co w teście (z `rep`), bez zmiany poziomu; zapisuje `best` {pct, at, acc} i `tries` we wpisie testu. Ekran wyniku „Powtórka testu” z porównaniem do testu i najlepszej powtórki. Z wyniku wracamy do archiwum.
- Wynik testu = średnia trafności trzech części (`testPct`).

## upd468 (1.168)
- Okna (modal) w nowym wyglądzie także wtedy, gdy cała treść jest w jednym opakowaniu (np. „Ochrona uratowała Twoją serię”) i gdy okno pojawia się zaraz po starcie, zanim ekran ustawi nowy wygląd.

## upd469 (1.169)
- Błędna odpowiedź w „Słowo do zdania”, która jest prawdziwym angielskim słowem/wyrażeniem: AI (ta sama prośba co ocena, pole `own`) podaje co znaczy, kiedy się tego używa i przykład. Pokazane pod „Ty:” jako „Twoje: … — znaczenie / użycie / przykład”.

## upd470 (1.170) — gra Pary (memory)
- Graj: 6 gier w rzędzie (opis c7–8, Przegląd A1 c6 r3); nowa gra „Pary” (11. pozycja, bez klawisza cyfry).
- 12 par: 10 ze słów w nauce (losowo z 30 najdłużej czekających), 2 nowe z `newPool()` (oznaczone „nowe”, po grze → `prioNew`). Polskie znaczenie: pierwsze przed „ / ”.
- Plansza 8×3 kafelków na białym; obrót 3D; para zielona → znika, pomyłka czerwonawa → wraca po 1,1 s. Lektor czyta angielskie (wył.: kafelek Lektor / V). Podejrzyj: 1 s, +3 ruchy (P).
- Wynik: werdykt wg ruchów (≤ n+4 ŚWIETNIE, ≤2n DOBRZE, ≤3n PRAWIE, wyżej JESZCZE NIE), lista par, Enter = nowa gra.
- Statystyki osobno: `D().pairsH` (ostatnie 100: ruchy, czas, data), `D().pairsAll` (suma). Wykres na dole: słupki ruchów, linia czasu, średnia (przerywana), ideał 12; puste miejsca do 100.
- Czas: do nauki dnia (`secBy.pairs`) najwyżej 10 min dziennie; pełny czas tylko w statystykach Par.
- Plansza Par to własny układ `.pr-*` (position:fixed na pełne okno, zoom jak inne ekrany).

## upd471 — v1.171: gra Flight w programie
- Silnik w `js/flight.js` — generowany z makiety `mk/samolot.html` skryptem `t/mkflight.py` (CSS zawężony do `.flg`, logika w `Flight.mount(root, opts)` → `{stop, running, dbg}`); poprawki gry robimy w makiecie i przebudowujemy plik.
- Słowa: `flightPairs()` — do 20 par ze słów w nauce (najpierw najdłużej czekające) + każde dostaje „bliźniaka” o podobnej pisowni (odległość edycyjna ≤ ⅓ długości, inne znaczenie). Gdy par < 8 — zapasowy zestaw z makiety.
- Statystyki osobno: `D().flightH` (ostatnie 100 lotów: s = czas lotu, p = pary), `D().flightAll`; lot liczy się od 10 s. Wykres ostatnich lotów na ekranie końca (żółty = bieżący, niebieska przerywana = średnia).
- Czas do nauki dnia `secBy.flight` najwyżej 10 min dziennie. TIME_NAME: dodane Pary i Flight.
- Pomyłki tylko z quizu na lotnisku → `D().mistakes` („Słowa, których nie pamiętasz”); złe pary w locie nie są błędami.
- Dźwięki: silnik „śmigło” (szum pulsujący, niski zakres), kalimba z pogłosem, kropelka paliwa, 3 dzwoneczki przy małym paliwie, miękki gwizd bomby; bez wiatru.
- Graj: 12 gier (6 w rzędzie), opis rundy 2×1, Przegląd A1 pod nim.

## upd472 — v1.172: Flight — Del = nowa para
- Del (lub Backspace) w locie: porzuca zaznaczone słowo bez kary i od razu wpuszcza nową parę. Klawisz w pasku („nowa para”) i w zasadach; w zasadach doprecyzowane „usiądź łagodnie”.

## upd473 — v1.173: statystyki gier
- Statystyki → nowy dział „Gry” (kafelek na planszy w rzędzie 3; Poziom gracza zwężony do 1 kafelka): Flight i Pary — rekord, średnia, liczba gier, wykres ostatnich 100 (`flightChartHtml`, `pairsChartHtml`), przycisk Zagraj.
- Flight: wykres ostatnich lotów także na ekranie Start (`histChart` w flight.js, ze średnią i rekordem); rekord trzymany w `D().flightAll.best/bestP`, więc nie znika po 100 lotach.

## upd474 — v1.174: poprawki statystyk i planszy Flight
- Statystyki: poziome kreski między rzędami działów (`.hx-hsep::after`); dział gier nazywa się „Wyniki gier” (żeby nie mylił się z Graj).
- Flight: wykres ostatnich lotów przeniesiony z płótna na dolne kafelki (klawisze 3 · wykres 4 · Nowa gra 1×1); ekrany Start i końca znów bez wykresu.

## upd475 — v1.175: Flight — słowa tylko z nauki
- Słowo szukane zawsze z nauki (bez dobierania słów z poziomu, gdy w nauce mało — wtedy zapasowy zestaw). „Bliźniak” najpierw z nauki, potem z poznanych, na końcu ze słownika; znacznik e[3] (1 = z nauki, 0 = przynęta).
- Quiz na lotnisku pyta tylko o słowa z nauki; przynęty nie trafiają do Moich błędów.

## upd476 — v1.176: Flight — bliźniaki bez znanych słów
- Bliźniak tylko z nauki albo ze słów nieznanych (bez karty) z poziomu słownictwa i wyżej; słowa znane i łatwiejsze (np. A1, gdy jesteś wyżej) nie trafiają do gry. Słowo bez pasującego bliźniaka jest pomijane.

## upd477 — v1.177: Flight — reset wykresu
- Ikonka reset przy wykresie lotów (obok średniej i rekordu); pyta „Wyzerować wykres i rekord? Tak / Nie”. Tak czyści `D().flightH` i `D().flightAll` (z rekordem); Pary i czas nauki bez zmian.

## upd478 — v1.178: Flight — quiz na lotnisku w siatce
- Quiz zajmuje rzędy 2–3 (bez dolnego paska z klawiszami i wykresem): słowa w kolumnach siatki (polskie 1 kafelek, pole 2), wynik w c7–8 z kreską działową, stała wysokość wierszy.
- Zamiast „Nowa gra” kafelek „Dalej” 1×1 (c8 r3): pierwsze kliknięcie/Enter sprawdza, drugie wraca do samolotu; przycisk „Do samolotu” usunięty.

## upd479 — v1.179: Pary i Flight — tylko słowa w nauce
- Słowa w nauce = karta rozpoczęta, nie „umiem” i znajomość < 5/5 (opanowane wypadają). Dotyczy Par (10 słów + 2 nowe z puli nowych) i Flight (szukane słowa i bliźniaki z nauki).

## upd480 — v1.180: Pary — ocena względem własnych wyników
- Werdykt porównuje ruchy z Twoimi wcześniejszymi grami: rekord (≤ najlepsza) ŚWIETNIE, ≤ średnia DOBRZE, między średnią a najgorszą PRAWIE, najgorsza lub gorzej JESZCZE NIE; pierwsza gra: PIERWSZA GRA.
- Pod werdyktem: najlepsza · średnio · najgorsza z wcześniejszych gier (zamiast „najmniej możliwe 12”). Na wykresie linia „najlepsza” zamiast „ideał 12”.

## upd481 — v1.181: Pary — reset wyników
- Ikonka reset w legendzie wykresu Par (`pairsChartHtml(true)`); pyta „Wyzerować wykres, rekord i średnią Par? Tak / Nie”. Tak czyści `D().pairsH` i `D().pairsAll`; czas nauki i słowa bez zmian.

## upd482 — v1.182: ocena tłumaczeń — dni, liczby, znaczenie, czytelniejsze opisy
- AI (judgeTranslation): inny dzień/miesiąc/liczba/godzina/imię/osoba/czas = zawsze błąd; „poprawne, ale znaczy…” przy innym sensie; why opisuje poprawną formę; wielka litera w nazwach języków, narodowości, dni, miesięcy jako uwaga „style” (bez obniżania oceny).
- Program sam (`factMismatch`): inny dzień tygodnia, miesiąc albo liczba niż we wzorze → punkt błędu i najwyżej PRAWIE, niezależnie od AI (2 = two).
- Punkty oceny: „<s>błędny fragment</s> → poprawny — dlaczego” zamiast samego poprawnego fragmentu.
- Linia problemu: „Twój problem **on Tuesday**: dobrze — 3 z 4 dni bez błędu. Inne pomyłki w zdaniu się tu nie liczą.” (bez „licznika”).

## upd483 — v1.183: Ułóż zdanie — słowa jak zwykły tekst
- Ułożone słowa bez ciemnych „pigułek”: ten sam krój co wyświetlane potem zdanie (HnLit 800, 28px, #164A39), odstęp jak spacja; najechanie podkreśla słowo na czerwono (klik = cofnij). Kropka/znak zapytania w tym samym kroju.

## upd484 — v1.184: Przegląd A1/A2 w nowym układzie
- `ExNew.sweep`: siatka jak Wyścig — tytuł 2×1, u góry Znam · Przejrzane · Ta porcja, słowo i zdanie na białym (rzędy 2–3), w rzędzie 4 podpowiedź i kafelki akcji od prawej (Nie wiem / Sprawdź, Challenge / Dalej, Jeszcze poćwiczę / Umiem, Wróć / Kolejna porcja; zielone = Enter).

## upd485 — v1.185: AI w Krok po kroku po zmianie klucza; Ułóż zdanie — „please” na końcu
- Krok po kroku: błąd AI zapisywał się w planie dnia i wisiał do północy. Teraz plan pamięta, z jakim kluczem próbował (`aiKey`); po wpisaniu nowego klucza ekran sam ponawia AI zamiast pokazywać stary komunikat.
- Ułóż zdanie: „please” i słowa czasu (today, now, tomorrow, yesterday, then, again, sometimes, here) przeniesione na początek/koniec zdania = poprawnie, bez pytania AI (zapisane jako dobra kolejność). Ta sama zasada w instrukcji ORDER_TASK. „Poprawna kolejność — poniżej” zamiast „…jest wyżej”.

## upd486 — v1.186: Krok po kroku — nazwy i ikonka Pomiń
- Krok z najczęstszą grupą błędów nazywa się „Wracające błędy” (nie mylił się z „Moje błędy”); zapisany dzisiejszy plan przemianowany przy wczytaniu.
- Kafelek „Pomiń” ma ikonkę (podwójna strzałka) w tym samym miejscu co ikonka przy „Dalej”.

## upd487 — v1.187: okno „Cel dzienny” w nowym designie
- W nowym UI cel dzienny pokazuje się jako zwykłe okno nowego designu (`modal` → `modalNew`): żółte kółko z ptaszkiem, „CEL DZIENNY · 15 MIN”, „Zaliczony”, ile minut i seria dni z celem; kafelek Dalej (Enter/Esc/klik obok). Fanfara bez zmian; stary zielony panel tylko w starym UI.

## upd488 — v1.188: kamienie milowe w nowym designie
- W nowym UI kamień milowy = okno nowego designu: medal (żółty słowa / niebieski godziny / zielony dni) z liczbą, „KAMIEŃ MILOWY · SŁOWA”, tytuł, dlaczego to ważne, źródło, pasek do następnego progu; kafelek Dalej, ile kamieni jeszcze czeka — w dopisku po lewej. Kolejka (następny kamień → ochrona serii → cel dzienny) bez zmian.
- Stare panele `.gd-ov`/`.mi-ov` zostają tylko w starym UI — innych niestandardowych okien w programie już nie ma.

## upd489 — v1.189: Przegląd A1 — cofanie „Umiem”
- Po „Umiem” w Przeglądzie pojawia się „Cofnij” (Ctrl+Z, ok. 7 s): karta wraca do poprzedniego stanu (całą rodzinę słowa), licznik Znam −1, a słowo wraca na ekran do ponownej odpowiedzi.

## upd490 — v1.192: głos lektora z ElevenLabs
- Ustawienia → panel głosu HD: „Dostawca” Google / ElevenLabs. Dla ElevenLabs: klucz (`elKey`), głos (6 gotowych: George/Alice/Daniel/Charlotte UK, Brian/Rachel US, albo własny Voice ID), model (Flash — tańszy, domyślny; Multilingual v2 — ładniejszy), zużycie znaków w miesiącu (`elChars`, licznik lokalny, plan darmowy 10 000).
- Silnik (`Speech`): `prov()` wybiera dostawcę; `elAudio` → POST /v1/text-to-speech/{voice} (mp3 44,1 kHz 64 kb/s), nagranie zapisywane w tej samej pamięci przeglądarki co Google (`angielski-tts`), więc każde zdanie kosztuje tylko raz. Błąd → głos przeglądarki, jak przy Google. Klucz nie trafia do pliku kopii.

## upd491 — v1.193: Ustawienia — usługi z kluczem w zakładkach
- Klucze i usługi: jedno pole 5×2 z zakładkami Claude · Google · ElevenLabs · Azure (kropka stanu na zakładce: zielona działa, czerwona błąd, szara wyłączona/nieużywana); widać tylko jedną usługę, pola w 2 kolumnach, bez przewijania. Ostatnio otwarta zakładka zapamiętana (`settings.keyTab`).
- Google i ElevenLabs to osobne zakładki; o tym, kto czyta lektora, decyduje „Ten głos czyta lektora” (pierwszy wklejony klucz ElevenLabs włącza go od razu). Test każdego głosu odtwarza próbkę właśnie tego dostawcy.

## upd492 — v1.194: Ustawienia nie otwierały się po aktualizacji
- Przyczyna: przeglądarka trzymała stary `core.js` z pamięci podręcznej, a nowy `app.js` szukał listy głosów ElevenLabs, której w starym pliku nie było → błąd i brak reakcji na kliknięcie.
- Poprawka: zabezpieczenie (brak listy głosów nie wywraca Ustawień) + w `index.html` wszystkie pliki JS/CSS z `?v=<wersja>`, żeby po aktualizacji przeglądarka zawsze pobierała komplet nowych plików.
- ZASADA: przy każdej zmianie APP_VER podbić też `?v=` w index.html (wszystkie pliki naraz).

## upd493 — v1.195: ElevenLabs — zrozumiałe błędy
- Błędy ElevenLabs po polsku: 401 zły klucz/uprawnienia, 402 głos wymaga płatnego planu (głosy z Voice Library w planie darmowym nie działają przez API), 404 nie ma głosu o takim ID, 429/kredyty. Widać je pod Test i w komunikacie przy przejściu na głos przeglądarki.

## upd494 — v1.196: Ścieżka zdań (pilot: A1 etapy 1–3)
- Nowy moduł zamiast kafelka „Czasy” na stronie głównej (klawisz Z; Czasy nadal pod C i z poziomu ścieżki). Dane: `js/path.js` — 34 etapy wg British Council–EAQUALS Core Inventory (A1 11 drobnych, A2 8, B1 9, B2 6); zdania na razie w etapach 1–3 (24 wzory × 3 wersje).
- Tłumaczenie PL→EN; kontekst w jednej linijce; polskie zdanie Montserrat szarozielony, odpowiedź Literata ciemna zieleń.
- Ocena: zgodność z przygotowanym wariantem = 100% bez AI; inaczej zawsze Sonnet (`AI.pathGrade`) — sens 0–40, konstrukcja etapu 0–40, reszta 0–20; konstrukcja < 30 → najwyżej 79%. Bez AI: porównanie ze wzorem (literówka ≤2 znaki = 85%). Podpowiedź od 2. kropki → najwyżej 79%; przy 0–1 kropce pierwsze litery widać od razu.
- Kropki jak słowa: tylko 1. odpowiedź dnia; ≥80% i na czas → +1 (odstępy 1·1·3·7·14·30 dni); 60–79 bez zmian; <60 → −1 i zdanie wraca w tej porcji w innej wersji. Każde pokazanie = następna wersja wzoru.
- Etap zaliczony: 80% wzorów z ≥3 kropkami albo 8 pierwszych wzorów ≥95% za pierwszym razem. Porcja: powtórki + do 6 nowych dziennie, od 3. etapu ok. 30% mieszanki z poprzednich.
- Czas liczy się do nauki (`secBy.path`). Poziom gramatyki w profilu jeszcze NIE zmieniony (krok 5, po zgodzie).

## upd495 — v1.197: Ścieżka zdań — mini-lekcja, powrót z Czasów
- Po ocenie kafelek „Wyjaśnij” (E): AI (Sonnet, `AI.pathLesson`) robi mini-lekcję na Twoim zdaniu — Twoja wersja (co działa / czym różni się „też dobrze”), reguła na tym przykładzie, typowa pułapka Polaka, 3 nowe przykłady. „Wynik” wraca do oceny. Lekcja zapamiętana do końca zdania.
- Czasy otwarte ze ścieżki (kafelek Czasy, klawisz C, Wzory etapu bez reguły) → strzałka i Esc wracają na ścieżkę (`TZ_FROM`); z ekranu głównego jak dotąd do strony głównej.

## upd496 — v1.198: Ścieżka zdań — bez „końca na dziś”
- Gdy plan dnia zrobiony, kafelek „Dalej” (ścieżka i podsumowanie) daje dodatkową porcję (`ptBuildExtra`): kolejne nowe wzory z bieżącego etapu ponad dzienny limit + utrwalanie poznanych (najpierw niećwiczone dziś, najsłabsze, najwcześniej do powtórki).
- Podsumowanie: „Powtórz” (R) — te same wzory jeszcze raz, w kolejnych wersjach; „Dalej” (Enter) — reszta planu albo dodatkowa porcja.
- Kropki bez zmian zasad: rosną tylko za 1. odpowiedź dnia w powtórce na czas; dodatkowe ćwiczenie utrwala, ale ich nie nabija (zły wynik w 1. odpowiedzi dnia nadal obniża).

## upd497 — v1.199: Ścieżka zdań — nagrody dźwiękowe
- Kalimba z pogłosem (`Sound.kal`, nazwy kTop/kOk/kStreak/kDot w core.js): 95–100% trzy tony w górę; 80–94% jeden ciepły ton; poniżej 80% cisza.
- Seria: co 5 zdań z rzędu ≥95% (`PTS.streak`) melodyjka + toast „Seria 5!”.
- Kropka w górę: krótkie wysokie „pyk” po głównym dźwięku.
- Wyłącza je ogólny przełącznik dźwięków / głośność w Ustawieniach.

## upd498 — v1.200: Ścieżka zdań — podpowiedź w 3 poziomach
- Bez automatycznej podpowiedzi — najpierw zawsze samodzielnie. Ctrl+H / kafelek kolejno: 1 słowa konstrukcji („I'm … …”), 2 + pierwsze litery reszty, 3 całe zdanie na 3 s (`PTS.peek`), potem wraca widok poziomu 2.
- Kafelek pokazuje 3 kropki użytych poziomów i co da następne naciśnięcie.
- Z podpowiedzią to nauka: najwyżej 79% (poziom 3 — 60%), więc kropka wzoru nie rośnie; zaliczenie tylko bez podpowiedzi.

## upd499 — v1.201: Ścieżka zdań — krótsze dźwięki, lektor po dźwięku
- Kalimba krótsza (kTop ~0,3 s, kOk ~0,2 s, „pyk” 0,07 s, seria ~0,5 s); „pyk” zaraz po tonie.
- Lektor (speakAfter) startuje dopiero po dźwięku: `PTS.sndWait` 600 ms (+150 przy kropce), 900 ms przy serii; bez dźwięku od razu.

## upd500 — v1.202: gramatyka = Ścieżka zdań (zgoda Artura 29.12.2026)
- Jednorazowo `D().gramPath = dzień`: `hist().grammar = []`, `recordLevels('path')`. Historia dni (`days[].sk`) bez zmian.
- `levels().grammar` = poziom CEFR bieżącego etapu ścieżki; `promoteReady('grammar')` wyłączone.
- `skStat(type)`: Przetłumacz / Ułóż zdanie / Znajdź błąd / Czasy liczą się do `vocab` (pushHist i `t.sk`). Błędy nadal trafiają do Moje błędy.
- Do gramatyki (`pushHist('grammar')`, `t.sk.grammar`) liczy się tylko pierwsza odpowiedź dnia dla wzoru w ścieżce (zaliczona przy ≥80%).
- Statystyki: kafelek Gramatyka = postęp etapów poziomu (`ptGramInfo`), opis w „Skąd ten poziom?”; „Poziom zdań” → „Trudność zdań w ćwiczeniach”.
- Krok po kroku: krok „Ścieżka zdań” (mode 'path') zamiast ćwiczeń gramatycznych; koniec porcji / Esc wraca do planu.

## upd501 — v1.203: Ścieżka zdań — treść etapów 4–11 A1
- ps1, ps2, can, pc, was, past, going, like: reguła + 8 wzorów × 3 wersje (192 zdania), źródło /home/claude/mk/a1_4_11.py. Celowe pułapki PL→EN (by tram, I can see, there were, going to zamiast will, like vs I'd like).

## upd502 — v1.204: Ścieżka zdań — zdania-bliźniaki z błędów
- Pierwsza odpowiedź dnia < 80% (bez podpowiedzi, nie „Nie wiem”) → `AI.pathTwins` (Sonnet) dopisuje 1–2 zdania z tą samą konstrukcją i pułapką, inne słowa: `pd.tw[id] = [[pl, en, alts, {at, from, seen}]]`.
- Limity: 2 na wzór (`PT_TW_MAX`), 10 dziennie (`PT_TW_DAY`, `pd.twDay`).
- `ptVs(x)` = wersje z treści + bliźniaki; nowy bliźniak (bez `seen`) idzie jako pierwsza wersja przy następnym razie.
- Znaczek „z Twojego błędu” w kontekście i w „Ten wzór”; kafelek „Usuń” (Del) na ekranie oceny usuwa bliźniaka.

## upd503 — v1.205: Sprawdzian etapu
- Kafelek „Sprawdzian” (S) na ścieżce dla bieżącego etapu: 10 zdań (`ptBuildTest`: każdy wzór raz + 2 drugie wersje), wersje następne po ostatnio widzianej (`x.tv`), bez podpowiedzi i wzoru, bez kropek, bliźniaków i ponownego wstawiania.
- Każde zdanie ≥95% (`PT_TEST_MIN`) → `pd.pass[st]`, wzory lv ≥3 (due +7 dni). Raz dziennie na etap (`pd.test[st].d`, start też się liczy); można bez wcześniejszej nauki.
- Podsumowanie `ptTestSummary`. Egzamin poziomu (20 zdań) przemianowany z „Sprawdzian A1” na „Egzamin A1”. Dodatkowa porcja: „kropki — tylko w powtórkach na czas”.

## upd504 — v1.206: Egzamin poziomu
- Po zaliczeniu wszystkich etapów poziomu `ptExamDue()` → kafelek „Egzamin A1” (S) i aktywna karta w kolumnie poziomu; `ptCurIdx` nie wchodzi do kolejnego poziomu bez `pd.exam[lv].pass`.
- `ptBuildExam`: 20 świeżych zdań z `AI.pathExam` (Sonnet, ok. 4 „który czas?”, kontekst per zdanie), bez AI — kolejne wersje z etapów. Zaliczenie ≥16 z 20 na 80%. Raz dziennie (`pd.examTry`). Bez podpowiedzi, kropek i bliźniaków; nagłówek nie zdradza etapu.
- Wersja wzoru może mieć własny kontekst `v[4]` (`ptCtx`) — pod zdania „który czas?”.

## upd505 — v1.207: Ściąga etapu
- Kafelek „Wzory etapu” → „Ściąga etapu” (W): reguła + wszystkie wzory etapu (kontekst, PL, EN z 1. wersji) z kropkami; przycisk do Czasów. Tylko podgląd. Pełniejsza reguła etapu 1 (to be).

## upd506 — v1.208: etap 12 A1 „Który czas?”
- `whichA1` po `like`: 16 wzorów × 3 wersje, każda wersja z własnym kontekstem (`v[4]`); to samo polskie zdanie → inny czas zależnie od sytuacji. Źródło /home/claude/mk/which_a1.py.

## upd507 — v1.209: Czasy — układ planszy
- Kolumny czasów (A1–A2 / B1 / B2–C1) na białym środku: wiersze 2–3, szerokości 3/2/3. Na dole dwa kafelki 1×1: „Mój poziom” (kol. 7) i „Otwarte” (kol. 8, zielony).

## upd508 — v1.210: Ścieżka — 12 etapów A1 + egzamin mieszczą się w kolumnie (mniejsze odstępy .pt-st/.pt-lev)

## upd509 — v1.211: Czasy — strzałka powrotu i liczba odpowiedzi
- Lista Czasów z `home2`: domek + strzałka (Esc); z wejścia ze Ścieżki strzałka wraca na ścieżkę.
- Przy trafności czasu liczba odpowiedzi („7 odp.”, z ostatnich ≤20; trafność od 5 odpowiedzi) + podpowiedź w title.

## upd510 — v1.212: kafelek „Etapy” zamiast „Ścieżka” z domkiem
- Podsumowanie sprawdzianu/egzaminu: „Etapy” (ikona ścieżki, Esc) + zielony „Ćwicz dalej” (Enter — porcja; po zaliczonym etapie nowy etap). Podsumowanie porcji: „Etapy” zamiast „Ścieżka”. Domek tylko dla strony głównej.

## upd511 — v1.213: okienko etapu, historia sprawdzianów, Wyniki ścieżki
- Kliknięcie etapu (zaliczonego lub bieżącego) → okienko: reguła, historia sprawdzianów (`pd.testLog`, każde podejście osobno, migracja z `pd.test`/`pd.exam`), wzory z kropkami (przewijane), przycisk Sprawdzian / Sprawdzian kontrolny (raz dziennie na etap; kontrola nie odbiera zaliczenia ani daty).
- Lista etapów: przy zaliczonych ✓ i data zaliczenia.
- Statystyki: nowy dział „Wyniki ścieżki” (`ps`, rząd 3 kol. 4; Kamienie milowe 1×1): poziom, etapy, wzory, sprawdziany, egzaminy, paski poziomów, 14 ostatnich wyników.

## upd512 — v1.214: strona główna — paski gramatyki ze Ścieżki
- `skLvPct('grammar', i)` przy `gramPath` = część zaliczonych etapów poziomu `L[i]` (`ptLvPct`), zamiast starych odpowiedzi z ćwiczeń (skLv) — reset gramatyki widać też na pierwszej stronie.

## upd513 — v1.215: literówka nie zamienia się w błąd bez powodu
- Przypadek „necessery” → JESZCZE NIE: lokalnie to literówka, ale `AI.checkTypo` (słabszy model) uznał je za „inne słowo”. Teraz: checkTypo zawsze na mocniejszym modelu, prompt z przykładami błędów pisowni (necessery, recieve…), a „inne słowo” liczy się tylko z wyjaśnieniem (>8 znaków).

## upd514 — v1.216: jednorazowy przegląd literówek liczonych jako „inne słowo”
- `D().typoFix`: przy starcie wyszukuje w Moich błędach wpisy „Słownictwo — inne słowo niż trzeba”, gdzie odpowiedź to literówka (`isTypoOf`), i pokazuje listę do zaznaczenia; zaznaczone → kategoria „Pisownia”. Prawdziwe pomyłki słów (loose/lose) Artur zostawia odznaczone. Terminy powtórek bez zmian.

## upd515 — v1.217: „life style” → literówka bez pytania AI
- Różnica tylko w spacji/łączniku (life style, life-style → lifestyle) to pisownia: zostaje PRAWIE, checkTypo nie jest wołane (AI widziało dwa prawdziwe słowa i uznawało za błąd).

## upd516 — v1.218: zła forma słowa = PRAWIE z opisem
- Audyt sprawdzacza (1302 słowa × 11 typów błędów, /home/claude/t/audit.py): literówki ok (~98% PRAWIE, reszta to inne prawdziwe słowa — celowo błąd), wielka litera/kropka/UK-US ok; niespójność: -s raz PRAWIE, raz błąd.
- `formDiff`/`formStems`: -s/-es/-ies, -ed/-d/-ied/podwojenie, -ing (też -e, -ie→-ying). `matchAnswer` → 'typo'; cloze bez pytania AI. Ocena „Prawie — zła forma.” + linia „Zła forma: houses → house — dodana końcówka -s; w tym zdaniu potrzebna forma podstawowa.” Moje błędy: kategoria „Forma słowa (-s, -ed, -ing)”.

## upd517 — v1.219: Ścieżka zdań — zdania z Twoich słów
- Przy starcie porcji (nie sprawdzian/egzamin/„Powtórz”) `ptAddWordSents` w tle: `AI.pathWords` (Sonnet) układa 3 zdania z konstrukcją bieżącego/3 poprzednich etapów i 1–2 słowami w nauce (`ptWsWords`: wsc lv 1–4, nie w koszyku, nie ćwiczone dziś, każde raz dziennie — `pd.wsUsed`). Wstawiane na pozycje ~3/7/10, bez przerysowania ekranu.
- Pytanie: znaczek „zdanie z Twoich słów”, polskie słowa z kropkami w linii kontekstu, podkreślenie w zdaniu; kafelek „Słowa w zdaniu”.
- Ocena: zdanie jak zwykle (AI/lokalnie); `ptWordCheck` — słowo dokładnie → ok (kropka ▲ przez `scaleUpdate`, raz dziennie), literówka/zła forma → bez zmian (wraca wcześniej), brak przy zdaniu ≥80 → „inne słowo”, bez zmian; brak przy <80 → ▼. Kropki wzorów i bliźniaki — nie dotyczy; do trafności gramatyki liczy się.
- Naprawiony przy okazji błąd (wykryty testem): przypisanie `PTS.ph = 'a'` trafiło za komentarz.

## upd518 — v1.220: jedna zasada zapisu czasu
- Czas nauki: do 60 min „45 min”, potem „2 h 15 min” (`fmtHM`, zaokrągla) — strona główna (pierścień dnia: „1 h 15” + „min · cel 15 min”, Tydzień z deltą `cmpM`), Statystyki (tooltipy słupków, mapa dni, raporty tygodni, rekordy, średnie dzienne ≥60), podsumowania sesji/porcji, cel dzienny, Krok po kroku.
- Odstępy w dniach (`fmtDays`): do 6 dni dni, potem tygodnie, od ok. 30 dni miesiące („ostatnio 2 tygodnie temu”). Serie i liczniki dni bez zmian (to liczby dni, nie odstęp). Kafelek „czas nauki” od początku zostaje w samych godzinach. Wykresy zachowują swoje jednostki.

## upd519 — v1.221: strona główna — opisy w blokach Tydzień / Od początku łamią się na 2 linijki
- `.hn-nr span` z `white-space:normal`, mniejsza czcionka opisu (11px) i wartości w Tygodniu (19px) — „nowych / słów”, „pokonane / błędy” zamiast ucinania przy szerokim „3 h 36 / ▲ 1 h 7 min”. Sprawdzone 1280–1920 px.

## upd520 — v1.222: zegar dnia na stronie głównej = tarcza 60 minut
- Łuk = rzeczywiste minuty nauki (sec/3600), po 60 min pełne koło (bez drugiego pierścienia). Biała kropka = minimum dnia (DAY_MIN_SEC) na tarczy 60-min; trójkąt celu (wierzchołkiem do środka) zamiast kreski minutowej przy celu (cel ≥60 → na górze).
- Środek po godzinie: „1h15” z mniejszym „h” (.hn-hu, 0,5em, ciasne odstępy), cyfry 80px.
