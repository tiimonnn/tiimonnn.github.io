# Kuchenküche

Eine kleine Rezeptwebsite für Kuchen. Du kannst Rezepte durchsuchen, die Zutaten auf deine Portionszahl umrechnen und Rezepte bewerten. Die Seite ist auf Deutsch.

**Live ansehen:** https://tiimonnn.github.io/

## Benutzen

1. **Rezept finden:** Auf der Startseite siehst du alle Rezepte als Karten. Ein Klick öffnet das Rezept. Über **Kuchenküche** oben links oder den Link „Alle Rezepte“ kommst du zurück.
2. **Suchen:** Tippe oben ins Suchfeld ein Wort, z. B. `Schoko` oder `Mehl`. Die Karten werden beim Tippen gefiltert. Gesucht wird in Titel, Beschreibung und Zutaten.
3. **Portionen wählen:** Im Rezept stellst du über **−** und **+** (oder durch Tippen einer Zahl von 1 bis 99) ein, für wie viele Personen oder Stücke du backst. Die Zutatenliste rechnet sich sofort um. Backzeit und Form werden nicht umgerechnet, darauf weist die Seite hin.
4. **Bewerten:** Unten im Rezept gibst du Name, Sterne (1 bis 5) und einen Kommentar ab und klickst auf „Bewertung abschicken“. Alle Besucher sehen alle Bewertungen und den Durchschnitt. Bewertungen können nicht geändert oder gelöscht werden.

Ein Konto brauchst du nicht.

## Lokal ausprobieren

Lade das Repository herunter und öffne `index.html` mit einem Doppelklick im Browser. Du brauchst keinen Server, keine Installation und kein Build-Programm. Für das Bewerten braucht die Seite Internet.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Gerüst der Seite mit Kopfzeile und Suchfeld |
| `style.css` | Aussehen |
| `recipes.js` | Alle Rezepte als Daten |
| `script.js` | Ansichten, Suche, Portionsrechner, Bewertungen |
| `SPEC.md` | Was die Seite können soll, welche Daten sie nutzt, drei Testfälle |
| `LOG.md` | Verlauf der Änderungen und eine zurückgenommene Änderung |

Technik: reines HTML, CSS und JavaScript, ohne Framework. Die Seite läuft auf GitHub Pages.

## Ein Rezept hinzufügen

Öffne `recipes.js` und kopiere einen vorhandenen Eintrag. Ändere `id` (kleingeschrieben, ohne Leerzeichen, einmalig), `title`, `emoji`, `color`, `description`, `time`, `servings`, `ingredients` und `steps`. Eine Zutat besteht aus Menge `a` (für die Grundportionen), Einheit `u` und Name `n`, z. B. `{ a: 200, u: 'g', n: 'Mehl' }`. Schreibe in die Schritte keine festen Mengen, damit sie zur umgerechneten Zutatenliste passen. Die Seite zeigt das neue Rezept danach von selbst an.

## Bewertungen: Datenbank

Die Bewertungen speichert [Supabase](https://supabase.com) in der Tabelle `ratings`. Die Seite spricht die Datenbank direkt aus dem Browser an. Dafür stehen `SB_URL` und `SB_KEY` oben in `script.js`. Der Schlüssel (`sb_publishable_…`) ist öffentlich gedacht. Die Datenbankregeln erlauben Besuchern nur Lesen und Hinzufügen.

Wenn du eine eigene Kopie mit eigener Datenbank betreiben willst, lege ein Supabase-Projekt an, führe dieses SQL im SQL Editor aus und trage deine URL und deinen Publishable key in `script.js` ein:

```sql
create table public.ratings (
  id bigint generated always as identity primary key,
  recipe_id text not null check (char_length(recipe_id) between 1 and 60),
  name text not null check (char_length(name) between 1 and 50),
  stars int not null check (stars between 1 and 5),
  comment text not null check (char_length(comment) between 1 and 500),
  created_at timestamptz not null default now()
);
alter table public.ratings enable row level security;
create policy "Anyone can read ratings" on public.ratings for select to anon using (true);
create policy "Anyone can add ratings" on public.ratings for insert to anon with check (true);
grant select, insert on public.ratings to anon;
```

Gib niemals den Secret Key (`sb_secret_…`) in den Code oder ins Repository.

## Datenschutz

Es gibt keine Cookies und kein Tracking. Name und Kommentar einer Bewertung sind für alle sichtbar. Schreibe dort keine privaten Daten hinein.
