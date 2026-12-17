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
| `/shows`    | `app/shows/page.tsx`      | Serien-Liste (Karten-Grid); mit `?q=` echte Suche     |
| `/shows/watchlist` | `app/shows/watchlist/page.tsx` | Watchlist (RAM-Speicher), sub-geteilt via `app/shows/layout.tsx` |
| `/shows/[id]` | `app/shows/[id]/page.tsx` | Serie im Detail (Bild, Genres, Premiered, Rating)  |
| `/api/shows` | `app/api/shows/route.ts` | JSON-API: alle Serienneamen der ersten Seite        |
| `/api/random` | `app/api/random/route.ts` | JSON-API: eine zufällige Serien-ID (für RandomButton) |

Der gemeinsame Rahmen (Header über `{children}`) liegt in `app/layout.tsx`;
die Sub-Navigation (All · Watchlist) in `app/shows/layout.tsx`.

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
- **Server vs. Client**: Default ist Server Component. `"use client"` (z. B.
  `LikeButton.tsx`) nur dort, wo `useState`/`onClick` braucht wird — und
  möglich klein halten (eine Insel pro Karte, Rest server-gerendert).
- **Server Actions** (`app/shows/actions.ts`, `"use server"`): Mutation direkt
  aus dem Formular (`<form action={addToWatchlist.bind(null, show.name)}>`),
  ohne eigene API-Route; `revalidatePath("/shows")` rendert die Seite frisch.
- **RAM-Speicher** (`watchlist-store.ts`) ist flüchtig: Nach Server-Neustart
  oder Hot-Reload ist die Watchlist wieder leer (echte Persistenz folgt später).
- **Spezielle Dateien im app/-Ordner**: `layout.tsx` (bleibt beim Navigieren
  stehen), `loading.tsx` (Suspense-Fallback der Route), `not-found.tsx`
  (wird via `notFound()` aus `next/navigation` getriggert).
- **Konkrete Route vor dynamischer**: `/shows/watchlist` matcht die konkrete
  Datei, nicht `/shows/[id]`.
- **Navigation**: interne Links immer `<Link>` (clientseitig, kein Full-Reload
  wie bei `<a>`); `usePathname()` (`NavLink.tsx`) hebt den aktiven Link hervor;
  `useRouter().push(...)` (`RandomButton.tsx`) navigiert aus dem Code.
  Alle drei Hooks sind **Client-only** (`"use client"`) und kommen aus
  `next/navigation` — nicht aus `next/router` (alter Pages-Router).
- **Routen-Parameter in zwei Sorten**: Pfad-Parameter (`[id]` → welche Seite)
  und Query-Parameter (`?q=` → Zustand wie Suche/Filter). Beides gehört in die
  URL, nicht in lokalen State — der Suchzustand ist dann teilbar und übersteht
  Reloads. `searchParams` ist ein **Promise** → `await`; der Such-Endpoint
  liefert `[{ score, show }]` → wir brauchen `d.show`. `useSearchParams()`
  im Client (`Search.tsx`) liefert ein URLSearchParams-Objekt → `.get("q")`;
  Suchbegriffe mit Leerzeichen werden per `encodeURIComponent` gesichert.
  Bonus: `router.replace()` statt `push()` — der Zurück-Button füllt sich
  nicht mit jedem Tastenschlag.

## Boundaries: Laden & Fehler (Aufgabe 4.4)

Drei „Grenzen" einer Route — Laden, Fehler, Nicht-found — werden über
dateibasierte Special Files bzw. React-Principle abgebildet:

- **Laden, Weg A (`<Suspense>` von Hand)**: Die Datenbeschaffung der
  `/shows`-Liste liegt in einer eigenen async Server Component
  (`app/shows/ShowList.tsx`, mit künstlicher 2-s-Verzögerung über ein
  `setTimeout`-Promise). `app/shows/page.tsx` bettet sie in
  `<Suspense fallback={...}>` ein: Navbar + Suchfeld + Fallback-Karten
  streamen sofort, die Liste folgt wenn sie fertig ist.
- **Laden, Weg B (`loading.tsx`)**: gleiche Mechanik, aber Next verdrahtet
  den Suspense-Fallback automatisch pro Route — Datei `loading.tsx` neben
  `page.tsx` genügt (so bei `/shows/[id]`). Weg A gibt mehr Kontrolle
  (mehrere Suspense-Grenzen pro Seite, Fallback-Platzierung frei), Weg B
  ist eine Zeile weniger Code.
- **Fehler (`error.tsx`)**: Error Boundaries sind immer Client Components
  (`"use client"`). Die Datei fängt Fehler, die im eigenen Segment geworfen
  werden (nicht die eines Geschwister-Layouts) und bekommt `error` und
  `reset` als Props gratis; `reset()` versucht das Segment neu. In
  `[id]/page.tsx` wird ehrlich unterschieden: HTTP 404 → `notFound()`,
  alles andere nicht-ok → `throw` → `error.tsx`.
- **Nicht gefunden (`not-found.tsx`)**: `notFound()` aus
  `next/navigation` rendert die nächstgelegene `not-found.tsx`. Die
  spezifischere (Segment `app/shows/[id]/not-found.tsx`) gewinnt vor der
  globalen (`app/not-found.tsx`); Letztere faengt alle URLs ohne
  passende Route, z. B. `/gibtsnicht`. Test-URLs: `/shows/999999`
  (404 von TVMaze) und `/gibtsnicht` (keine Route).
- **Parallel Routes / Intercepting Routes (Bonus 11.12.)**: der
  benannte Slot `app/shows/@modal/` wird vom `shows`-Layout als Prop
  `modal` bekommen; `@modal/default.tsx` rendert `null` (Direktaufruf/
  Reload = volle Seite), `@modal/(.)[id]/page.tsx` fängt
  `/shows/[id]` nur bei clientseitiger Navigation ab → Modal über der
  Liste. Schließen per `router.back()` (Historie bleibt erhalten); weil
  der Slot unter `cacheComponents` beim History-Zurück gemountet bleibt,
  hängt die Sichtbarkeit des Overlays zusätzlich an `usePathname()`.
  Einblenden via Tailwind-`starting:`-Variante + `motion-reduce:`;
  Escape schließt per `keydown`-Listener.
- **Echte Datenbank (Neon, Tag 20)**: `watchlist-store.ts` spricht rohes
  SQL über `@neondatabase/serverless` — keine ORM-Schicht. `${...}`-Werte
  werden parametrisiert eingesetzt (injection-sicher); `as string` ist eine
  Typescript-Zusage, keine Laufzeit-Transformation. `UNIQUE` auf `name` plus
  `ON CONFLICT DO NOTHING` verhindert Duplikate; `show_id` (Bonus) verlinkt
  Watchlist-Einträge direkt auf `/shows/[id]`; ein `removeFromWatchlist`
  (DELETE … WHERE name = ${name}) mit Button pro Eintrag entfernt sie wieder.
  `connection()` + `instant = false` halten die Route dynamisch, sonst
  prerendert der Build die DB-Seite und crasht.
- **Deployment (Vercel, Tag 20)**: `DATABASE_URL` liegt in `.env.local`
  (gitignoret, Secret) und muss als Environment Variable in Vercel gesetzt
  werden — derselbe String bedient lokal und deployte App; Vercel erreicht
  den Laptop nicht, darum keine lokale Docker-DB als Single Source.
- **Neon Branching & Preview pro PR (Tag 21)**: Mit der Neon-Vercel-
  Integration legt jeder Preview-Deploy einen eigenen Neon-Branch an; die
  Preview-`DATABASE_URL` zeigt darauf, Production (`main`) bleibt auf dem
  Prod-Branch. Lokale `.env.local` auf den Branch-String setzen und `npm run
  dev` läuft auf derselben isolierten DB wie die Preview. `scripts/seed.ts`
  (`npm run seed`, tsx) ist additiv (`ON CONFLICT DO NOTHING`) und guarded
  über `VERCEL_ENV === "production"`; Vercel-Build-Command:
  `npm run seed && next build`.
- **Login mit Neon Auth, Watchlist pro Nutzer (Tag 22)**: Managed Better
  Auth über `@neondatabase/auth`: Server-Instanz (`lib/auth/server.ts`,
  `createNeonAuth` mit `NEON_AUTH_BASE_URL` + `NEON_AUTH_COOKIE_SECRET`
  aus `.env.local`), Client same-origin (`lib/auth/client.ts`), Catch-all-
  Route `app/api/auth/[...path]/route.ts` (`auth.handler()`). Nutzer landen
  automatisch im `neon_auth`-Schema. Watchlist pro Nutzer: `user_id`-Spalte
  (Migration `db/migration-watchlist-user.sql`, einmalig von Hand), Lesen/
  Schreiben filtert über `session.user.id`; Guard leitet ohne Session auf
  `/login`. Header-Status zeigt Name + Logout.
