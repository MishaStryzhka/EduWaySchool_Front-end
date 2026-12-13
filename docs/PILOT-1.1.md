# EduWaySchool · Pilot 1.1 a další vývoj

Pracovní plán z 13. 12. 2026. Výchozí revize [c56ecf9](https://github.com/MishaStryzhka/EduWaySchool_Front-end/commit/c56ecf927c81d4e346c01efee3ca05485b8fc17e). [Strategie školy](../ROADMAP.md) · [Průběh ověřování](E1-CHECKS.md)

## Co už máme

PR #1 a #2 zavedly Next.js a přepracovaly úvod. PR #3 přidal první lekci a plán. PR #4 rozšířil kurz na šest situací (termín, kolega, cesta, školka, závada, zákazník). K 13. 12. bylo otevřeno 0 issues a 0 PR. Původní etapy 1 a 3 jsou implementované, výsledky etapy 2 zatím nejsou doložené.

Next.js App Router načítá app/data/lessons.json přes app/course.ts. Úvod a /uroky sdílejí app/lesson-list.tsx. Stránka app/uroky/[slug]/page.tsx generuje statické adresy. app/uroky/lesson-player.tsx přehrává MP3 z public/audio, ukazuje přepis a překlad, dvě otázky s vysvětlením a psaní se vzorem. Student hodnotí vlastní text sám. Původní localStorage obsahuje jen krok 0–3. Opakování přepisuje dokončení. V datech chybí stabilní ID a verze, samostatná závěrečná fráze je jen jedna. Publikace vyžaduje build.

## E1 · 14.–27. prosince 2026

Cílem je samostatný návrat ke studiu a použití češtiny v nové situaci. Odhad 44–75 hodin včetně redakce a pozorování, bez čekání na účastníky. Termíny jsou orientační. Položku uzavřít po doložení všech kritérií v protokolu.

| ID | Priorita | Odhad | Předpoklad | Zadání a kritéria přijetí |
|---|---|---|---|---|
| EWS-001 | P0 | 3–5 h | — | Čisté npm ci, lint a build uspějí. Otevřít šest URL, přehrát všechna audia, ověřit obnovu, konzoli a 404. U chyb uvést prioritu a reprodukci. |
| EWS-002 | P0 | 3–6 h | Zdroj Django | Dohledat původní projekt nebo potvrdit nedostupnost. Zjistit Python, Django, lokální start, migrace, modely, API, administraci a přihlášení. Sepsat použitelné části, mezery, rozhodnutí o pokračování a návrh API. |
| EWS-003 | P1 | 3–5 h | 001 | Přidat stabilní ID, verzi, kurz, modul a pořadí. Odmítnout duplicitní ID a slug. Změna názvu ani pořadí nezmění identitu. Zachovat šest URL. |
| EWS-004 | P1 | 5–8 h | 003 | Oddělit úložiště a logiku. Ukládat ID, verzi, krok, stav, pokusy, dokončení a poslední aktivitu. Migrovat eduway:{slug}:v1 včetně 3. Opakování zachová historii. Ověřit obnovu, izolaci lekcí a práci bez úložiště. Neukládat osobní text. |
| EWS-005 | P1 | 4–6 h | 004 | Na kartách zobrazit textový stav, krok a akci. Součet a procenta po návratu odpovídají dokončeným lekcím. Všechny lze otevřít a zopakovat. |
| EWS-006 | P1 | 3–5 h | 004 | Úvod nabízí začátek, poslední rozpracovanou lekci, další nedokončenou nebo opakování kurzu. Bez účtu, chyb hydratace a posunu rozložení. |
| EWS-007 | P1 | 3–5 h | 004 | /uroky/rezultat po dokončení v libovolném pořadí ukáže 6 frází s překlady a odkazy na opakování. Přímý vstup ověří pokrok. Čtení výsledek nemění. Žádné tvrzení o certifikaci. |
| EWS-008 | P0 | 4–8 h | Lektor | Zkontrolovat 6 dialogů a překladů, výslovnost, pauzy a rychlost 6 MP3, 12 otázek s vysvětlením a 6 úkolů. Navrhnout 3–5 frází pro každou lekci. Zapsat verdikt po lekcích a opravit závažné chyby. |
| EWS-009 | P1 | 4–6 h | 005–007 | Ověřit 320, 360–412, 390, 768, 1366 a 1920 px, iOS Safari a Android Chrome. Bez přetečení, přístupné audio a psaní s klávesnicí, viditelný fokus, čtečka oznámí odpověď, správný jazyk a zvětšení. |
| EWS-010 | P1 | 5–8 h | 003–007 | Automatizovat T01–T12, lokální spuštění a GitHub Actions pro PR s lintem, buildem a pojmenovanými chybami. Doporučené nástroje Vitest a Playwright. |
| EWS-011 | P0 | 5–10 h | Dobrovolníci | Pozorovat 5–10 dospělých začátečníků, alespoň jednoho i ve druhé lekci. Zapsat počty, překážky a návrat po 2–3 dnech podle scénáře níže. |
| EWS-012 | P1 | 2–3 h | Výsledky E1 | Seřadit problémy podle dopadu a četnosti, shrnout backend, vybrat tři úkoly, aktualizovat roadmapu a vymezit E2. |

### Pořadí práce

14. 12. audit a zahájení hledání backendu. 15. 12. identita lekcí a lektor. 16.–17. 12. pokrok. 18. 12. katalog. 19.–20. 12. návrat a výsledek. 21.–22. 12. mobil a testy. Souběžně 14.–23. 12. pilot. 24.–26. 12. návraty a rezerva. 27. 12. vyhodnocení. Každou změnu ověřit v PR a náhledu před sloučením.

### Regrese

T01 katalog má 6 karet · T02 chyba ukáže vysvětlení · T03 oprava umožní pokračovat · T04 obnovení zachová krok · T05 mezery neodemknou vzor · T06 dokončení aktualizuje katalog · T07 opakování zachová historii · T08 celý kurz otevře výsledek · T09 bez úložiště lze dokončit lekci · T10 neznámý slug vrací 404 · T11 migrace zachová pokrok · T12 neplatná data jsou odmítnuta.

### Pilot

Účastník vyjde z úvodu bez pomoci, projde první lekci a bez vzoru řeší novou situaci.

> Ви домовилися з клієнтом на понеділок о 14:00, але не можете прийти. Запропонуйте середу о 9:00 чеською мовою.

U každého anonymního kódu S01–S10 evidovat zahájení, dokončení, samostatné odmítnutí původního termínu a správný nový den i čas, překážku a zopakování po 2–3 dnech. Do GitHubu dávat jen souhrny bez jmen a odpovědí. Orientační cíle ze všech účastníků jsou 90 % samostatných zahájení, 80 % dokončení, 70 % přenosu a nula technických blokací. Uvést i absolutní počty. Pokud studenti tápou, upravit rozhraní. Pokud dokončí bez přenosu, změnit cvičení. Po úspěchu vybírat další témata.

## E2 · Django, PostgreSQL a redakce (2–4 týdny)

| Úkol | Výsledek | Navazuje na |
|---|---|---|
| BE-001 | Spustitelný Django projekt | EWS-002 |
| BE-002 | PostgreSQL a migrace | BE-001 |
| BE-003 | Course, Module, Lesson, LessonVersion | BE-002 |
| BE-004 | DialogueLine, Phrase, Exercise, AnswerOption, WritingTask | BE-003 |
| BE-005 | Nahrávání AudioAsset | BE-003 |
| BE-006 | Django Admin | BE-004, 005 |
| BE-007 | Autor, editor a správce s oddělenými právy | BE-006 |
| BE-008 | Koncept, neveřejný náhled a publikace | BE-007 |
| BE-009 | DRF seznam a detail zveřejněných lekcí, testy skrytých konceptů | BE-008 |
| BE-010 | Opakovatelný import šesti lekcí bez duplicit | BE-009 |
| BE-011 | Záloha a ověřená obnova testovací kopie | BE-002 |
| BE-012 | Testovací nasazení | BE-009 až 011 |

Editor připraví sedmou lekci včetně audia, otázek a náhledu. Po publikaci ji vrátí API. Host nesmí vidět koncept ani přes přímou URL.

## Navazující etapy

| Etapa | Předpoklad a měřitelný výsledek |
|---|---|
| E3 · API (1–2 týdny) | Po E2 změnit statické generování a dynamicParams, řešit invalidaci cache. Sedmá lekce se objeví bez úpravy frontendu, původní URL i pokrok zůstanou. |
| E4 · Účet (2–3 týdny) | Po E3 přidat User, LessonProgress a LessonAttempt. Dobrovolný účet převezme hosta bez duplicit. Ověřit druhé zařízení, izolaci účtů a zachování hosta. |
| E5 · Opakování (2–3 týdny) | Po E4 SavedPhrase, poslech a opakování obtížných replik další den. |
| E6 · První modul A1 (3–5 týdnů) | Metodiku začít po pilotu. Po E5 ověřit výstupní situaci, čtyři dovednosti a shodu s CEFR s metodikem. |
| E7 · A1 a A2 | Po E6 postupně doplnit moduly, vstupní doporučení a závěrečné scénáře. |
| E8 · Profese a zkoušky | Ověřit poptávku. Pilot pro instalatéry pokryje zadání, materiál, termín, závadu a předání. U zkoušek oddělit automatickou kontrolu od práce lektora. |
| E9 · Lektoři a platby | Po ověření ochoty platit vyzkoušet jednu službu s cenou, termínem a ověřeným dodáním. |
| E10 · B1–B2 a AI | Po metodické kontrole přidávat pokročilé scénáře. U jedné AI úlohy změřit chybné opravy a náklady. |
