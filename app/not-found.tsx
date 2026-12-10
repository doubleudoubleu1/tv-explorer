import Link from "next/link";

// Aufgabe 3, Teil A: globale not-found.tsx — Next rendert diese Datei
// für jede URL ohne passende Route, z. B. /gibtsnicht.
// Existiert zusätzlich eine not-found.tsx im Segment app/shows/[id],
// gewinnt die spezifischere (die der Detailroute) vor der globalen.
export default function GlobalNotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-2xl font-semibold">404 — Seite nicht gefunden</h1>
      <p>Für diese Adresse gibt es im TV-Explorer keine Route.</p>
      <Link href="/shows" className="underline">
        Zurück zur Serien-Liste
      </Link>
    </main>
  );
}