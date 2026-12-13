# E1 · 13. 12. 2026

## EWS-001 · technická kontrola

Výchozí commit c56ecf9, lokální kopie zdrojů a médií z GitHubu, Node 24.24.0, npm 11.21.3. README doporučuje Node 22, ten zatím nebyl ověřen.

**P0 · reprodukce** Spustit npm ci v čistém adresáři s původním lockfilem. Výchozí npm ci s npm 11.21.3 selhalo kvůli chybějícím volitelným závislostem resolveru.

**Oprava** npm install --package-lock-only doplnilo chybějící vazby @unrs. Verze přímých závislostí zůstaly stejné. Následné npm ci, npm run lint a npm run build prošly. npm upozorňuje na peer dependency ESLint 8.56 a zastaralý next lint. Řešit samostatně před aktualizací Next.js.

**Lokální produkční build** Chromium přes Playwright, 390 × 844. Úvod a katalog vracejí 200, katalog má šest karet. U všech šesti URL se rozběhlo audio, chybná volba zobrazila vysvětlení, oprava umožnila postup, obnovení zachovalo druhý krok, mezery neodemkly vzor a po napsání textu šlo dokončit lekci. Žádné chyby konzole ve validních scénářích. /uroky/not-a-lesson vrací 404. FFprobe přečetl všech šest MP3. Tato kontrola nezahrnuje výslovnost, skutečný telefon ani produkční doménu.

## EWS-003 · identita obsahu

Zavedeno šest pevných ID lesson-001 až lesson-006, verze 1, kurz daily-conversations, modul module-001 a pořadí. Při editaci zachovat ID i při změně pořadí. Lokální test prepareLessons odmítl duplicitní ID, slug a pořadí, změna názvu a přesun první lekce na konec zachovaly ID. Úložiště zatím stále používá slug. Do migrace v EWS-004 neměnit URL.

## Další práce

Nejbližší vývoj je EWS-004. Při migraci nejdřív načíst nový záznam podle ID, starý krok převést pouze při jeho absenci. Ověřit opakované načtení bez ztráty dokončení.

EWS-002 čeká na identifikaci zdroje Django. V dostupných repozitářích vlastníka pod názvem EduWaySchool byl nalezen pouze frontend. EWS-008 a 011 vyžadují lektora a dobrovolníky.
