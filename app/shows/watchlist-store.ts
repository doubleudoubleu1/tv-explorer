import { neon } from "@neondatabase/serverless";
import { readFileSync } from "node:fs";

// Echte Datenbank: Neon, rohes SQL — pro Nutzer (user_id-Spalte,
// Migration: db/migration-watchlist-user.sql). ${...} wird
// parametrisiert eingesetzt (injection-sicher).
let client: ReturnType<typeof neon> | null = null;

// Verbindungs-String: primär DATABASE_URL; als Fallback .env.local
// (tsx-Skripte laden sie nicht selbst) bzw. PG*-Komponenten.
export function connectionString(): string {
  const raw = process.env.DATABASE_URL;
  if (raw && /^[a-z][a-z0-9+.-]*:\/\//.test(raw)) return raw;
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
    const enc = (s: string) => encodeURIComponent(s);
    return `postgresql://${enc(user)}:${enc(process.env.PGPASSWORD ?? "")}@${host}:${process.env.PGPORT ?? "5432"}/${enc(db)}?sslmode=require`;
  }
  throw new Error("DATABASE_URL/PG* fehlen — Verbindung nicht auflösbar");
}

function db() {
  if (!client) client = neon(connectionString());
  return client;
}

// Like-Zähler pro Serie bleibt RAM-Demo-Speicher (nicht Teil der
// Migration auf Auth).
export const likes: Record<string, number> = {};

export type WatchlistEntry = { name: string; showId: number | null };

// Lesen: nur die Zeilen des Nutzers (Guard der Seite liefert die id).
export async function getWatchlist(userId: string | null): Promise<WatchlistEntry[]> {
  if (!userId) return [];
  const rows = (await db()`SELECT name, show_id FROM watchlist WHERE user_id = ${userId} ORDER BY id`) as {
    name?: unknown;
    show_id?: unknown;
  }[];
  return rows.map((r) => ({
    name: r.name as string,
    showId: (r.show_id as number | null) ?? null,
  }));
}

// Schreiben: mit Besitzer; UNIQUE (user_id, name) + ON CONFLICT
// verhindert Duplikate pro Nutzer.
export async function addToWatchlist(name: string, showId: number | null, userId: string | null) {
  if (!userId) return;
  await db()`INSERT INTO watchlist (name, show_id, user_id) VALUES (${name}, ${showId}, ${userId}) ON CONFLICT (user_id, name) DO NOTHING`;
}

// Entfernen: nur die eigene Zeile.
export async function removeFromWatchlist(name: string, userId: string | null) {
  if (!userId) return;
  await db()`DELETE FROM watchlist WHERE name = ${name} AND user_id = ${userId}`;
}