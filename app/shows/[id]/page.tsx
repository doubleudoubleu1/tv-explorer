import Link from "next/link";

type Show = {
  id: number;
  name: string;
  genres: string[];
  premiered: string | null;
  rating: { average: number | null };
  image: { medium: string } | null;
};

// Live-Daten von TVMaze: diese Route darf blocken (kein Prerender-Zwang)
export const instant = false;

export default async function ShowDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(`https://api.tvmaze.com/shows/${id}`);

  if (!res.ok) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
        <h1 className="text-2xl font-semibold">Serie nicht gefunden</h1>
        <p>
          Für die ID <code className="font-mono">{id}</code> gibt es keine
          Serie (HTTP {res.status}).
        </p>
        <Link href="/shows" className="underline">
          Zurück zur Liste
        </Link>
      </main>
    );
  }

  const show: Show = await res.json();

  return (
    <article className="flex flex-1 flex-col items-center gap-4 p-8 text-center">
      <h1 className="text-3xl font-semibold">
        {show.name} (#{show.id})
      </h1>
      {show.image && (
        <img src={show.image.medium} alt={show.name} className="rounded" />
      )}
      <p>Genres: {show.genres.join(", ") || "—"}</p>
      <p>
        Premiered: {show.premiered ?? "—"} · Rating:{" "}
        {show.rating.average ?? "—"}
      </p>
      <Link href="/shows" className="underline">
        Zurück zur Liste
      </Link>
    </article>
  );
}
