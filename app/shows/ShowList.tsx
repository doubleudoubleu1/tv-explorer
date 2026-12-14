import Link from "next/link";
import { addToWatchlist } from "./actions";
import LikeButton from "./LikeButton";
import { likes } from "./watchlist-store";

type Show = {
  id: number;
  name: string;
  image: { medium: string } | null;
};

// Aufgabe 1: künstliche Verlangsamung, damit der Ladezustand überhaupt
// sichtbar ist — ein await auf einem setTimeout-Promise (serverseitig).
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Diese async Server Component ist die Datenbeschaffung der Liste.
// page.tsx umschließt sie mit <Suspense> — bis sie aufgelöst ist,
// zeigt React den fallback.
export default async function ShowList({ q }: { q?: string }) {
  await sleep(2000);

  let shows: Show[];
  if (q) {
    // Such-Endpoint: liefert [{ score, show }, ...] — wir brauchen d.show
    const res = await fetch(
      `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(q)}`
    );
    const data: { show: Show }[] = await res.json();
    shows = data.map((d) => d.show);
  } else {
    const res = await fetch("https://api.tvmaze.com/shows?page=0");
    shows = ((await res.json()) as Show[]).slice(0, 24);
  }

  return (
    <>
      {q && (
        <p className="px-6 pt-3 text-sm text-neutral-600">
          Suche: „{q}“ — {shows.length} Treffer
        </p>
      )}
      <ul className="grid grid-cols-2 gap-4 p-6 md:grid-cols-4">
        {shows.slice(0, 24).map((show) => (
          <li key={show.id} className="flex flex-col gap-2 rounded border p-3">
            {show.image && (
              <img src={show.image.medium} alt={show.name} className="w-full" />
            )}
            <Link href={`/shows/${show.id}`} className="font-medium underline">
              {show.name}
            </Link>
            <div className="mt-auto flex items-center gap-2">
              {/* Server Action direkt aus dem Formular — ohne eigene API-Route.
                  .bind(null, show.name, show.id) legt pro Karte den
                  Serienneamen und die ID fest. */}
              <form action={addToWatchlist.bind(null, show.name, show.id)}>
                <button
                  type="submit"
                  className="rounded border px-2 py-1 text-sm hover:bg-neutral-100"
                >
                  ＋ Watchlist
                </button>
              </form>
              {/* Kleine Client-Insel pro Karte; der Rest bleibt Server-gerendert */}
              <LikeButton
                showName={show.name}
                initialLikes={likes[show.name] ?? 0}
              />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}