# LOG

Nachträglich geschrieben am 2026-12-22 aus dem Verlauf der Sitzung und aus `git log`. Pro Schritt eine Zeile: was Timon verlangt hat, was geprüft wurde, was danach entschieden wurde. Wo nichts überliefert ist, steht das so da.

## Schritte

| # | Datum | Commit | Was verlangt wurde | Was geprüft wurde | Was als Nächstes entschieden wurde |
|---|---|---|---|---|---|
| 0 | 2026-12-03 | `97feb85` Build personal website | Erste Version der persönlichen Website | Nicht überliefert (vor dieser Sitzung) | Nicht überliefert |
| 1 | 2026-12-03 | `88c3d3d` Add SPEC.md | Spezifikation der Website | Nicht überliefert (vor dieser Sitzung) | Nicht überliefert |
| 2 | 2026-12-03 | `0a6cb83` Use invented example name and hobbies; pink Comic Sans theme | Erfundener Beispielname und Hobbys, rosa Comic-Sans-Theme | Nicht überliefert (vor dieser Sitzung) | Nicht überliefert |
| 3 | 2026-12-10 | `b21a295` Add like button with persistent counter; black dark theme | Like-Button mit Zähler, der nach dem Neuladen bleibt. Danach: Theme schwarz | Dateien gelesen (`index.html`, `script.js`, `style.css`, `SPEC.md`). Seite im Browser und im Inkognito-Fenster geöffnet. Nicht automatisch getestet, Klicken und Neuladen hat Timon selbst gemacht | Zähler in `localStorage`, weil die Spec ein Backend ausschließt. Timon darauf hingewiesen, dass die Zahl nur pro Browser gilt. Nur das dunkle Theme schwarz gemacht, das helle bleibt rosa (nachgefragt) |
| 4 | 2026-12-10 | `e5c91e8` Add guestbook backed by Supabase | Gästebuch mit Supabase. Besucher lesen und schreiben, nie ändern oder löschen. Schritt für Schritt anleiten, nach URL und Publishable key fragen, nie nach dem Secret key | Per `curl` gegen die echte Datenbank: Lesen 200, Hinzufügen 201, Ändern und Löschen 401, Name mit 60 Zeichen 400. Testeintrag mit `<b>` als Text. `node --check` auf `script.js`. Formular im Browser nicht selbst angeklickt | Einfaches `fetch` statt Supabase-Bibliothek, damit kein CDN nötig ist. Project URL aus der angegebenen Adresse gekürzt. Testeintrag bleibt, Timon löscht ihn im Dashboard. `SPEC.md` ("kein Backend") nur angeboten anzupassen |
| 5 | 2026-12-10 | `130fd17` Use the name Timon instead of Mara | Name "Mara" durch "Timon" ersetzen, und pushen | `grep` nach allen Vorkommen vor und nach der Ersetzung | Auch das Logo klein (`timon_`) geändert. Text unter "Über mich" und Interessen unverändert gelassen und Timon gefragt |
| 6 | 2026-12-21 | `9243673` Rebuild site as cake recipe website with search and ratings | Komplett neue Rezeptseite für Kuchen mit Suche, Karten und Bewertungen. Erst ein SPEC-Prompt, dann Plan Mode | Im Plan Mode vier Rückfragen gestellt und beantworten lassen. Bewertungs-API per `curl`: Lesen 200, Hinzufügen 201, Ändern und Löschen 401, 6 Sterne 400. `node --check`. Kein Verweis auf fremde Hosts außer Supabase. Seite im Inkognito-Fenster geöffnet, aber nicht durchgeklickt | Eine Seite mit Hash-Routing, Live-Suche, neue Tabelle `ratings` im selben Projekt, Karten mit Pastellfläche und Emoji. Alte Tabelle `guestbook` bleibt ungenutzt. Testeintrag beim Schokokuchen bleibt, Timon löscht ihn im Dashboard |
| 7 | 2026-12-22 | `09d4bb2` Rename site to Kuchenküche | Name "Kuchenliebe" durch "Kuchenküche" ersetzen | `grep` nach "Kuchenliebe" vorher und nach "Kuchenküche" nachher: Titel, Logo, Footer, `SPEC.md`, `README.md` | Nur umbenannt, committet erst auf Wunsch |
| 8 | 2026-12-22 | `9851946` Add portion scaling for ingredients; expand SPEC with users, data and test cases | Portionsgröße wählbar, Zutaten rechnen sich um. Danach: Spec zuerst mit Nutzern, Nutzung, Daten und drei Testfällen | Rechenlogik in Node für drei Rezepte bei mehreren Portionen ausgegeben. Dabei zwei Fehler gefunden ("¼ Eier", krumme Eier) und behoben. Erwartete Werte der Testfälle gegen die Formeln geprüft, dabei das Verhalten bei leerem Feld oder 0 korrigiert. Browser geöffnet, nicht selbst angeklickt | Zutaten als Mengen und Einheiten gespeichert. Feste Mengen aus den Schritten entfernt. Eier und Obst in Halben, Löffel und Prisen in Vierteln. Backzeit und Form werden nicht umgerechnet, mit Hinweis |
| 9 | 2026-12-22 | `94903aa` Add left quick-select menu for recipes | Kleines Schnellauswahl-Menü links, ein Klick öffnet das Rezept | `node --check`. Seite im Inkognito-Fenster geöffnet, nicht angeklickt | Seitenleiste am Computer, waagerechte Leiste am Handy. `SPEC.md` nicht angepasst. Danach von Timon wieder zurückgenommen (siehe Zeile 10) |
| 10 | 2026-12-22 | `f056116` Revert "Add left quick-select menu for recipes", `a3d31a0` Add LOG.md | Menü links mit Git zurücknehmen und in `LOG.md` aufschreiben | Arbeitsverzeichnis war sauber. Revert ohne Konflikte. Danach `grep`: "quick" kommt in keiner Datei mehr vor. Aussehen im Browser nicht geprüft | `git revert` statt `reset`, weil der Commit schon gepusht war und die Historie erhalten bleiben soll. Gepusht erst auf Wunsch |

## Zurückgenommene Änderung

- **Datum:** 2026-12-22
- **Was:** Das Schnellauswahl-Menü links (Liste aller Rezepte, ein Klick öffnet das Rezept).
- **Ursprünglicher Commit:** `94903aa` "Add left quick-select menu for recipes" (bereits gepusht)
- **Zurückgenommen mit:** `git revert 94903aa` → Commit `f056116` "Revert "Add left quick-select menu for recipes""
- **Warum `git revert`:** Der Commit war schon auf GitHub. Revert legt einen neuen Commit an, statt die Historie umzuschreiben. Der Verlauf bleibt vollständig, und die Änderung lässt sich bei Bedarf mit `git revert f056116` wiederherstellen.
- **Betroffene Dateien:** `index.html`, `script.js`, `style.css` (3 Dateien, 70 Zeilen entfernt, 3 hinzugefügt). Danach kommt "quick" im Code nicht mehr vor.
- **Auftrag von:** Timon
