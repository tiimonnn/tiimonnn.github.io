# SPEC: Kuchenliebe (Rezeptwebsite)

## Ziel
Eine schlichte, farbenfrohe Rezeptwebsite für Kuchen. Besucher stöbern in Rezepten, öffnen eins und können es bewerten und kommentieren.

## Funktionen
- **Startseite:** Rezeptkarten (Pastellfläche, Emoji, Titel, Beschreibung, Dauer). Ein Klick öffnet das Rezept.
- **Suche:** Suchfeld oben auf jeder Seite. Filtert live nach Titel, Beschreibung und Zutaten. Auf einer Rezeptseite führt Tippen zur gefilterten Übersicht.
- **Rezeptseite:** Dauer, Portionen, Zutaten, Schritte.
- **Bewertungen:** Unten im Rezept Sterne (1–5), Name und Kommentar. Alle sehen alle Bewertungen und den Durchschnitt. Bewertungen lassen sich nicht ändern oder löschen.

## Design
Heller Hintergrund, Pastellfarben, eine kräftige Akzentfarbe (Himbeere), Serifen-Überschriften, gute Kontraste. Mobil ab 360 px, sichtbarer Fokus, Animationen aus bei `prefers-reduced-motion`.

## Technik
- Reines HTML, CSS, JavaScript im Repo-Root: `index.html`, `style.css`, `script.js`, `recipes.js`. Kein Framework, kein Build-Schritt, läuft auf GitHub Pages.
- Eine Seite mit Hash-Routing: `#/` (Übersicht), `#/rezept/<id>` (Rezept).
- Rezepte stehen fest in `recipes.js`.
- Bewertungen liegen in Supabase (Tabelle `ratings`), Zugriff per `fetch` auf die REST-API mit dem Publishable key (öffentlich). Row Level Security erlaubt nur Lesen und Hinzufügen. Die Datenbank prüft Sterne 1–5 und Textlängen.
- Besuchereingaben werden nur mit `textContent` angezeigt.
- Einzige externe Anfragen gehen an `*.supabase.co`. Keine Cookies, kein Tracking.
- Alle Links und Bilder nutzen relative Pfade.
