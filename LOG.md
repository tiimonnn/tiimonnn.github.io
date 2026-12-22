# LOG

## Zurückgenommene Änderung

- **Datum:** 2026-12-22
- **Was:** Das Schnellauswahl-Menü links (Liste aller Rezepte, ein Klick öffnet das Rezept).
- **Ursprünglicher Commit:** `94903aa` "Add left quick-select menu for recipes" (bereits gepusht)
- **Zurückgenommen mit:** `git revert 94903aa` → Commit `f056116` "Revert "Add left quick-select menu for recipes""
- **Warum `git revert`:** Der Commit war schon auf GitHub. Revert legt einen neuen Commit an, statt die Historie umzuschreiben. Der Verlauf bleibt vollständig, und die Änderung lässt sich bei Bedarf mit `git revert f056116` wiederherstellen.
- **Betroffene Dateien:** `index.html`, `script.js`, `style.css` (3 Dateien, 70 Zeilen entfernt, 3 hinzugefügt). Danach kommt "quick" im Code nicht mehr vor.
- **Auftrag von:** Timon
