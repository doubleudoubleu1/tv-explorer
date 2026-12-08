import Link from "next/link";
import { connection } from "next/server";
import { likes, watchlist } from "../watchlist-store";

// Konkrete Route preferred vor dynamischer: /shows/watchlist landet hier
// nicht in /shows/[id]/page.tsx.
//
// Die Seite liest den RAM-Speicher pro Request → darf blocken statt zu
// prerendern (gleiche Konvention wie auf /shows).
export const instant = false;

export default async function WatchlistPage() {
  // RAM-Inhalt ist pro Request anders → bei jedem Aufruf frisch rendern.
  await connection();

  return (
    <main className="flex flex-1 flex-col items-center gap-4 p-8 text-center">
      <h1 className="text-2xl font-semibold">Watchlist</h1>
      {watchlist.length ? (
        <ul className="w-full max-w-md space-y-2 text-left">
          {watchlist.map((name, i) => (
            <li
              key={`${name}-${i}`}
              className="flex items-center justify-between rounded border p-3"
            >
              <span>{name}</span>
              <span className="text-sm text-neutral-600">
                👍 {likes[name] ?? 0}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p>empty</p>
      )}
      <Link href="/shows" className="underline">
        Zurück zur Liste
      </Link>
    </main>
  );
}