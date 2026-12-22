# SPEC: Kuchenküche (Rezeptwebsite)

## 1. Ziel
Eine schlichte, farbenfrohe Rezeptwebsite für Kuchen. Besucher stöbern in Rezepten, rechnen die Mengen auf ihre Portionszahl um, öffnen ein Rezept und können es bewerten und kommentieren.

## 2. Wer nutzt die App
- **Hobbybäckerinnen und -bäcker** (Handy in der Küche oder Computer): wollen schnell ein passendes Kuchenrezept finden und nachbacken.
- **Gäste und Gastgeber:** backen für 4 oder 24 Personen und brauchen die Mengen passend dazu.
- **Besucher ohne Konto:** niemand muss sich anmelden. Es gibt keinen Admin-Bereich; Rezepte pflegt der Betreiber im Code.

## 3. Was sie damit tun
1. Rezepte in der Übersicht durchsehen und eins anklicken.
2. Oben nach Rezept oder Zutat suchen („Schoko“, „Mehl“).
3. Im Rezept die **Portionszahl** wählen (1–99, per − / + oder Eingabe). Die Zutaten passen sich automatisch an.
4. Zutaten und Schritte lesen und backen.
5. Unten eine **Bewertung** abgeben (Name, 1–5 Sterne, Kommentar) und die Bewertungen anderer lesen, mit Durchschnitt.

Nicht möglich: Rezepte hinzufügen, Bewertungen ändern oder löschen, Konto anlegen.

## 4. Welche Daten

**Rezepte** (fest in `recipes.js`, 7 Kuchen):
| Feld | Inhalt |
|---|---|
| `id`, `title`, `description` | Kennung für die URL, Titel, Kurztext |
| `emoji`, `color` | Bild der Karte (Emoji auf Pastellfläche) |
| `time` | Dauer |
| `servings` | Basisportionen `n` plus Einheit (`one`/`many`, z. B. Stück/Stücke) |
| `ingredients[]` | je `a` (Menge für die Basisportionen), `u` (Einheit), `n` (Name), optional `s`/`us` (Einzahl) |
| `steps[]` | Zubereitungsschritte, ohne feste Mengenangaben |

**Bewertungen** (Supabase, Tabelle `ratings`, von Besuchern geschrieben):
| Feld | Regel |
|---|---|
| `id` | automatisch |
| `recipe_id` | 1–60 Zeichen, Kennung des Rezepts |
| `name` | 1–50 Zeichen |
| `stars` | ganze Zahl 1–5 |
| `comment` | 1–500 Zeichen |
| `created_at` | automatisch |

Die Portionswahl wird nicht gespeichert. Es werden keine weiteren personenbezogenen Daten erhoben.

## 5. Funktionen im Detail
- **Startseite:** Rezeptkarten (Pastellfläche, Emoji, Titel, Beschreibung, Dauer), Klick öffnet das Rezept.
- **Suche:** Suchfeld oben auf jeder Seite, filtert live nach Titel, Beschreibung und Zutaten (alle Suchwörter müssen vorkommen). Auf einer Rezeptseite führt Tippen zur gefilterten Übersicht. Ohne Treffer: „Nichts gefunden“.
- **Portionen:** Menge = Basismenge × (gewählte Portionen ÷ Basisportionen). Gramm und Milliliter werden gerundet (ab 1000 als kg/l). Ganze Stücke (Eier, Äpfel, Bananen) in halben, Löffel und Prisen in Viertelschritten. Einzahl/Mehrzahl passt sich an („½ Ei“, „1 Ei“, „1½ Eier“). Backzeit und Form werden nicht umgerechnet; ein Hinweis weist darauf hin.
- **Bewertungen:** Alle Bewertungen eines Rezepts, neueste zuerst, mit Durchschnitt und Anzahl.

## 6. Design
Heller Hintergrund, Pastellfarben, eine kräftige Akzentfarbe (Himbeere), Serifen-Überschriften, gute Kontraste. Mobil ab 360 px ohne horizontales Scrollen, sichtbarer Fokus, bedienbar per Tastatur, Animationen aus bei `prefers-reduced-motion`.

## 7. Technik
- Reines HTML, CSS, JavaScript im Repo-Root: `index.html`, `style.css`, `script.js`, `recipes.js`. Kein Framework, kein Build-Schritt, läuft auf GitHub Pages.
- Eine Seite mit Hash-Routing: `#/` (Übersicht), `#/rezept/<id>` (Rezept).
- Bewertungen: Supabase REST-API per `fetch` mit dem Publishable key (öffentlich). Row Level Security erlaubt nur Lesen und Hinzufügen; die Datenbank prüft Sterne und Textlängen.
- Besuchereingaben werden nur mit `textContent` angezeigt.
- Einzige externe Anfragen gehen an `*.supabase.co`. Keine Cookies, kein Tracking.
- Alle Links und Bilder nutzen relative Pfade.

## 8. Drei Testfälle

**T1 – Suchen und Rezept öffnen**
1. Startseite öffnen: 7 Karten sind sichtbar.
2. „Schoko“ ins Suchfeld tippen: nur der Schokokuchen bleibt, Überschrift „Suchergebnisse“.
3. „xyz“ tippen: Hinweis „Nichts gefunden“.
4. Suchfeld leeren, „Mehl“ tippen: Rezepte mit Mehl erscheinen. Karte anklicken: Rezeptseite mit Titel, Dauer, Zutaten und Schritten.
- Erwartet: Filter reagiert beim Tippen, Klick führt zu `#/rezept/<id>`, Zurück-Link führt zur Übersicht.

**T2 – Portionen umrechnen**
1. Bananenbrot öffnen (Basis 10 Scheiben: 3 Bananen, 100 g Butter, 2 Eier, 1 Prise Salz).
2. Auf 20 stellen: 6 Bananen, 200 g Butter, 4 Eier, 2 Prisen Salz.
3. Auf 5 stellen: 1½ Bananen, 50 g Butter, 1 Ei, ½ Prise Salz.
4. Auf 1 stellen: Einheit heißt „Scheibe“, „½ Ei“, „½ sehr reife Banane“. Feld leeren oder 0 eingeben: Die Zutaten bleiben beim Tippen unverändert, beim Verlassen des Feldes springt es auf die Basisportionen (10) zurück.
- Erwartet: Mengen und Einheiten ändern sich sofort, die Seite lädt nicht neu, ein ausgefülltes Bewertungsformular bleibt erhalten.

**T3 – Bewerten**
1. Rezept öffnen, ohne Bewertungen: „Noch keine Bewertungen“.
2. Formular ohne Sterne absenden: Browser verlangt die Auswahl. Name „Anna“, 4 Sterne, Kommentar `Lecker <b>fett</b>` senden.
3. Die Bewertung erscheint sofort, der Kommentar als Text (die Zeichen `<b>` sind sichtbar, nichts ist fett), Durchschnitt 4,0 von 5 (1 Bewertung).
4. Seite neu laden: die Bewertung ist noch da. Anderes Rezept öffnen: dort ist sie nicht.
5. Per API Ändern oder Löschen versuchen: die Datenbank lehnt ab (401). 6 Sterne oder ein Name mit 60 Zeichen: abgelehnt (400).
- Erwartet: Besucher können lesen und hinzufügen, nie ändern oder löschen.
