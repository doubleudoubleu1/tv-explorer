import Link from "next/link";
import { addToWatchlist } from "./actions";
import LikeButton from "./LikeButton";
import Search from "./Search";
import { likes, watchlist } from "./watchlist-store";

type Show = {
  id: number;
  name: string;
  image: { medium: string } | null;
};

// Live-Daten von TVMaze: diese Route darf blocken (kein Prerender-Zwang)
export const instant = false;

export default async function ShowsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams; // ?q=breaking — searchParams ist ein Promise -> await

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
      <div className="flex items-center gap-3 px-6 pt-6">
        <Search />
        {q && (
          <p className="text-sm text-neutral-600">
            Suche: „{q}“ — {shows.length} Treffer
          </p>
        )}
      </div>
      <ul className="grid grid-cols-2 gap-4 p-6 md:grid-cols-4">
        {shows.slice(0, 24).map((show) => (
          <li key={show.id} className="flex flex-col gap-2 rounded border p-3">
            {show.image && (
              <img
                src={show.image.medium}
                alt={show.name}
                className="w-full"
              />
            )}
            <Link href={`/shows/${show.id}`} className="font-medium underline">
              {show.name}
            </Link>
            <div className="mt-auto flex items-center gap-2">
              {/* Server Action direkt aus dem Formular — ohne eigene API-Route.
                  .bind(null, show.name) legt pro Karte den Serienneamen fest. */}
              <form action={addToWatchlist.bind(null, show.name)}>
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
      <p className="px-6 pb-6 text-sm text-neutral-600">
        Watchlist: {watchlist.join(", ") || "empty"}
      </p>
    </>
  );
}