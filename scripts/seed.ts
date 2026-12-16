// scripts/seed.ts — additiver Seed für Preview-Branches (idempotent).
//
// Lauf:  npm run seed   (tsx als Dev-Dependency)
// Vercel: Build-Command "npm run seed && next build"
//
// VERCEL_ENV setzt Vercel beim Build automatisch
// (production / preview / development). Der Guard unten verhindert,
// dass jemals Production geseedet wird.
//
// Additiv (ON CONFLICT DO NOTHING), kein TRUNCATE: ein erneuter Deploy
// räumt keine lokalen Testdaten vom geteilten Branch weg.
import { neon } from "@neondatabase/serverless";
import { connectionString } from "../app/shows/watchlist-store";

if (process.env.VERCEL_ENV === "production") process.exit(0); // nie auf Prod

const SEED: [string, number][] = [
  ["Breaking Bad", 1],
  ["Person of Interest", 2],
];

async function main() {
  const sql = neon(connectionString());
  for (const [name, showId] of SEED) {
    await sql`INSERT INTO watchlist (name, show_id) VALUES (${name}, ${showId}) ON CONFLICT (name) DO NOTHING`;
  }
  const rows = await sql`SELECT COUNT(*)::int AS n FROM watchlist`;
  console.log(`seed ok (additiv, ${SEED.length} Kandidaten) — Zeilen gesamt: ${(rows as any)[0].n}`);
}

main().catch((err) => {
  // Der Seed soll niemals einen Build töten (z. B. wenn auf Vercel noch
  // kein Preview-Branch existiert): laut warnen, Exit 0 — der nächste
  // Deploy versucht es erneut (idempotent genug dafür).
  console.warn("seed übersprungen:", err instanceof Error ? err.message : err);
  process.exit(0);
});