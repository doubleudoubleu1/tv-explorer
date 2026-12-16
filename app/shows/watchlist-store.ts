import { neon } from "@neondatabase/serverless";
import { readFileSync } from "node:fs";

// Echte Datenbank: Neon (Serverless-Postgres), rohes SQL über den
// Treiber — kein ORM. Der Connection-String steht in .env.local
// (DATABASE_URL); er ist ein Secret: nie committen, nie posten.
// Lazy-Init, damit Build/Dev ohne gesetzte DATABASE_URL nicht beim
// Import crasht: der Fehler soll beim ersten DB-Zugriff fallen.
let client: ReturnType<typeof neon> | null = null;

// Verbindungs-String: primär DATABASE_URL; fehlt sie in der Runtime
// (Vercel hat sie bei uns leer/ungültig geliefert — NeonDbError
// "Wrong URL scheme"), wird sie aus den Komponenten gebaut, die die
// Neon-Integration ebenfalls injiziert (PGHOST/PGUSER/PGPASSWORD/
// PGDATABASE/PGPORT).
export function connectionString(): string {
  const raw = process.env.DATABASE_URL;
  if (raw && /^[a-z][a-z0-9+.-]*:\/\//.test(raw)) return raw;
  // tsx-Skripte laden .env.local nicht selbst — als Datei lesen
  try {
    const m = readFileSync(`${process.cwd()}/.env.local`, "utf8")
      .match(/DATABASE_URL="?([^"\n]+)"?/);
    if (m && /^[a-z][a-z0-9+.-]*:\/\//.test(m[1])) return m[1];
  } catch {
    /* keine Datei */
  }
  const host = process.env.PGHOST;
  const user = process.env.PGUSER;
  const db = process.env.PGDATABASE;
  if (host && user && db) {
    const pass = process.env.PGPASSWORD ?? "";
    const port = process.env.PGPORT ?? "5432";
    const enc = (s: string) => encodeURIComponent(s);
    return `postgresql://${enc(user)}:${enc(pass)}@${host}:${port}/${enc(db)}?sslmode=require`;
  }
  throw new Error("DATABASE_URL/PG* fehlen — Verbindung nicht auflösbar");
}

function db() {
  if (!client) client = neon(connectionString());
  return client;
}

// Like-Zähler pro Serie, Key = Serienname: bleibt RAM-Demo-Speicher
// (nicht Teil dieser Migration) — siehe Entwicklerhandbuch.
export const likes: Record<string, number> = {};

export type WatchlistEntry = { name: string; showId: number | null };

// Lesen: der Neon-Driver kennt das Schema nicht — Zeilen sind lose
// typisiert, r.name ist unknown. `as string` ist eine Zusage an
// TypeScript; zur Laufzeit passiert nichts.
export async function getWatchlist(): Promise<WatchlistEntry[]> {
  // Der Treiber typisiert das Ergebnis als Union (any[][] | Record[] |
  // FullQueryResults); für uns ist es eine Zeilenliste — der Cast hier
  // ersetzt, was sonst das ORM-Schema lieferte.
  const rows = (await db()`SELECT name, show_id FROM watchlist ORDER BY id`) as {
    name?: unknown;
    show_id?: unknown;
  }[];
  return rows.map((r) => ({
    name: r.name as string,
    showId: (r.show_id as number | null) ?? null,
  }));
}

// Schreiben: ${...} wird parametrisiert eingesetzt → injection-sicher.
// UNIQUE(name) + ON CONFLICT DO NOTHING: keine Duplikate, auch nicht
// beim Doppelklick auf den Watchlist-Button.
export async function addToWatchlist(name: string, showId: number | null) {
  await db()`INSERT INTO watchlist (name, show_id) VALUES (${name}, ${showId}) ON CONFLICT (name) DO NOTHING`;
}

// Bonus: Entfernen pro Eintrag.
export async function removeFromWatchlist(name: string) {
  await db()`DELETE FROM watchlist WHERE name = ${name}`;
}