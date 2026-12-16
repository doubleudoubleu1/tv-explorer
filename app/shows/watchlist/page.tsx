import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { currentUserId, removeFromWatchlist } from "../actions";
import { getWatchlist, likes } from "../watchlist-store";

// Konkrete Route gewinnt vor dynamischer: /shows/watchlist landet hier.
//
// Die Seite liest pro Request aus der Neon-Datenbank → darf blocken
// statt zu prerendern (gleiche Konvention wie auf /shows):
// export const instant = false. Ohne das Flag meckert der Build über
// dynamische Daten; die Alternative wäre eine <Suspense>-Grenze
// (wie Tag 18 bei /shows) oder dynamic = "force-dynamic".
export const instant = false;

export default async function WatchlistPage() {
  // Guard der Aufgabe 3: ohne Login geht es zur Login-Seite.
  const userId = await currentUserId();
  if (!userId) redirect("/login");

  // connection() sagt Next: bei jedem Request rendern, nicht prerendern
  // (das Signal fehlte, als die Seite noch den RAM-Speicher las und der
  // Build die Seite statisch zu prerenderen versuchte).
  await connection();
  const entries = await getWatchlist(userId);

  return (
    <main className="flex flex-1 flex-col items-center gap-4 p-8 text-center">
      <h1 className="text-2xl font-semibold">Watchlist</h1>
      {/* Feature-Branch: sichtbarer Zähler; die Zeilen kommen aus Neon */}
      <p className="text-sm text-neutral-500">
        {entries.length} {entries.length === 1 ? "Eintrag" : "Einträge"} · live aus Neon
      </p>
      {entries.length ? (
        <ul className="w-full max-w-md space-y-2 text-left">
          {entries.map((entry) => (
            <li
              key={entry.name}
              className="flex items-center justify-between rounded border p-3"
            >
              <span>
                {/* Bonus: show_id verlinkt direkt auf die Detailseite */}
                {entry.showId != null ? (
                  <Link href={`/shows/${entry.showId}`} className="underline">
                    {entry.name}
                  </Link>
                ) : (
                  entry.name
                )}
              </span>
              <span className="flex items-center gap-2 text-sm text-neutral-600">
                👍 {likes[entry.name] ?? 0}
                {/* Bonus: Entfernen pro Eintrag — Server Action per Formular */}
                <form action={removeFromWatchlist.bind(null, entry.name)}>
                  <button
                    type="submit"
                    className="rounded border px-2 py-1 text-xs hover:bg-neutral-100"
                  >
                    entfernen
                  </button>
                </form>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p>Noch nichts auf der Watchlist — auf /shows das ＋ klicken.</p>
      )}
      <Link href="/shows" className="underline">
        Zurück zur Liste
      </Link>
    </main>
  );
}