import Link from "next/link";
import { notFound } from "next/navigation";
import Modal from "../../Modal";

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

// Intercepting-Route: (.)[id] fängt /shows/[id] auf GLEICHER Ebene
// ab — nur bei clientseitiger Navigation (<Link> aus der Liste).
// Direktaufruf/Reload landet auf der vollen Seite ([id]/page.tsx),
// weil Interception ein Client-seitiger Mechanismus ist.
export default async function ShowModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(`https://api.tvmaze.com/shows/${id}`);

  if (!res.ok) {
    notFound();
  }
  const show: Show = await res.json();

  return (
    <Modal>
      <h2 className="text-xl font-bold">{show.name}</h2>
      {show.image && (
        <img src={show.image.medium} alt={show.name} className="my-3 rounded" />
      )}
      <p className="text-sm text-neutral-600">
        Genres: {show.genres.join(", ") || "—"} · Premiered:{" "}
        {show.premiered ?? "—"} · Rating: {show.rating.average ?? "—"}
      </p>
      <p className="mt-3 text-xs text-neutral-500">
        Klick auf den Hintergrund oder Escape schließt —{" "}
        <Link href="/shows" className="underline">
          zur Liste
        </Link>
      </p>
    </Modal>
  );
}