# TV-Explorer

Erstes Next.js-Projekt (App Router): dateibasiertes Routing + eine eigene JSON-API
im selben Projekt. Datenquelle: die kostenlose TVMaze-API (kein API-Key nötig).

## Starten

```bash
npm install
npm run dev
```

Danach im Browser: `http://localhost:3000` (wird auf 3001 ausgewichen, falls
3000 bereits belegt ist — die Nummer steht in der Terminal-Zeile).

## Routen

| Route       | Datei                     | Was sie liefert                                    |
| ----------- | ------------------------- | ---------------------------------------------------- |
| `/`         | `app/page.tsx`            | Startseite mit Links                                 |
| `/shows`    | `app/shows/page.tsx`      | Serien-Liste (Karten-Grid) von der TVMaze-API        |
| `/shows/[id]` | `app/shows/[id]/page.tsx` | Serie im Detail (Bild, Genres, Premiered, Rating)  |
| `/api/shows` | `app/api/shows/route.ts` | JSON-API: alle Serienneamen der ersten Seite        |

Der gemeinsame Rahmen (Header über `{children}`) liegt in `app/layout.tsx`.

## Konzepte

- **Ordner = Route, Datei = Endpoint**: `app/shows/page.tsx` macht `/shows`
  erreichbar; eckige Klammern (`[id]`) machen ein Segment dynamisch.
- **Server Components laden Daten per `await fetch`** — kein `useEffect`,
  kein Loading-State; der Browser bekommt fertiges HTML.
- **`params` ist ein Promise** (App Router): `const { id } = await params`.
- **`page.tsx` = HTML-Seite, `route.ts` = API-Endpoint** — nie gemischt.
- **`export const instant = false`** auf den Daten-Routen: Next 16 startet mit
  Cache Components; diese Routen laden Live-Daten und dürfen deshalb blocken
  (sonst verweigert der Build das Prerendering).
