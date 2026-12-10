import Link from "next/link";
import { notFound } from "next/navigation";
import ParamId from "./ParamId";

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

  // Aufgabe 2+3: ehrliche Fehlerbehandlung in zwei Faechern:
  // Ein 404 von TVMaze heisst "gibt es nicht" -> notFound() rendert
  // app/shows/[id]/not-found.tsx.
  if (res.status === 404) {
    notFound();
  }
  // Alles andere, was nicht ok ist, ist ein echter Fehler ->
  // faengt app/shows/[id]/error.tsx (Error Boundary, Weg B).
  if (!res.ok) {
    throw new Error(`TVMaze antwortete mit ${res.status}`);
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
      {/* Bonus: dieselbe ID clientseitig über useParams() sehen —
          die Server-Seite bekommt sie über den params-Prop */}
      <ParamId />
      <Link href="/shows" className="underline">
        Zurück zur Liste
      </Link>
    </article>
  );
}
