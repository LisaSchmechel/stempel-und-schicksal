# Stempel und Schicksal

Das Verwaltungstarot der [Technologiestiftung Berlin](https://www.technologiestiftung-berlin.de/). Zieh deine Tageskarte.

**[→ Zur Seite](https://lisaschmechel.github.io/stempel-und-schicksal/)**

Stempel und Schicksal übersetzt die 22 Karten der Großen Arkana in die Welt der Verwaltung. Jede Karte gehört zu einer von vier Kategorien — Akteure, Objekte, Prozessschritte, Prinzipien — und endet mit einer Frage im Sinne des Change Managements. Gedacht als Icebreaker in Workshops, Reflexionstool für Teams und Exponat auf Konferenzen.

## Funktionen

- Tageskarte ziehen vom verdeckten Stapel, mit 3D-Flip-Animation
- Die erste Karte des Tages wird gemerkt (localStorage) und bleibt beim erneuten Öffnen erhalten
- „Noch einmal ziehen" legt die Karte zurück auf den Stapel und zieht neu — nie zweimal hintereinander dieselbe
- Exponat-Modus (`?exponat`): speichert nichts und kehrt nach 90 Sekunden Leerlauf zum Startzustand zurück, für den unbeaufsichtigten Einsatz auf einem Ausstellungsbildschirm
- Helles und dunkles Theme, folgt der Systemeinstellung
- Barrierefrei: vollständig per Tastatur bedienbar, Ankündigung der gezogenen Karte per `aria-live`, reduzierte Bewegung wird respektiert

## Technik

Statische Seite, gebaut mit [Vite](https://vitejs.dev/) und Vanilla JavaScript, ohne Backend. Jede der 22 Karten ist eine handgezeichnete SVG-Illustration, die Kartenrahmen, Schraffuren und Ornamente teilen sich wiederverwendbare `<defs>`. Schriften (IM Fell English, Spectral, Courier Prime) sind lokal eingebunden, keine externen Anfragen, kein Tracking.

```bash
npm install
npm run dev      # lokaler Entwicklungsserver
npm run build    # Produktions-Build nach dist/
```

## Vibecoding

Diese Seite ist größtenteils mit Claude entstanden — von der Kartenstruktur über die SVG-Illustrationen bis zur Interaktionslogik. Ich habe das Konzept, die Kartentexte und die Art Direction vorgegeben und in mehreren Runden Feedback zu Motiven, Typografie und Verhalten gegeben, bis es so aussah und sich so anfühlte, wie ich es wollte.

*(Dieser Abschnitt ist ein Entwurf — bitte vor Veröffentlichung von Lisa gegengelesen und angepasst.)*
