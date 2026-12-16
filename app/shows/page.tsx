import { Suspense } from "react";
import Search from "./Search";
import ShowList from "./ShowList";
import { getWatchlist } from "./watchlist-store";
import { currentUserId } from "./actions";

// Live-Daten von TVMaze: diese Route darf blocken (kein Prerender-Zwang)
export const instant = false;

// Platzhalter-Komponente unten; Seite selbst bleibt schnell (Suchfeld sofort da)
export default async function ShowsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams; // ?q=breaking — searchParams ist ein Promise -> await
  // Footer zeigt die Watchlist des eingeloggten Nutzers (leer, wenn niemand eingeloggt ist).
  const wl = await getWatchlist(await currentUserId());

  return (
    <>
      <div className="flex items-center gap-3 px-6 pt-6">
        <Search />
      </div>
      {/* <Suspense> = React's Grundprinzip: der fallback steht sofort da,
          die async ShowList streamt nach. loading.tsx wäre derselbe
          Mechanismus, von Next pro Route automatisch verdrahtet. */}
      <Suspense fallback={<ListFallback />}>
        <ShowList q={q} />
      </Suspense>
      <p className="px-6 pb-6 text-sm text-neutral-600">
        Watchlist: {wl.map((e) => e.name).join(", ") || "empty"}
      </p>
    </>
  );
}

// Der Platzhalter: graue Karten, solange die Daten fehlen.
function ListFallback() {
  return (
    <div className="grid grid-cols-2 gap-4 p-6 md:grid-cols-4">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="h-40 animate-pulse rounded border bg-neutral-100" />
      ))}
    </div>
  );
}