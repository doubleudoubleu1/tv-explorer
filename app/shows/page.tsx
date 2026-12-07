import Link from "next/link";

type Show = {
  id: number;
  name: string;
  image: { medium: string } | null;
};

// Live-Daten von TVMaze: diese Route darf blocken (kein Prerender-Zwang)
export const instant = false;

export default async function ShowsPage() {
  const res = await fetch("https://api.tvmaze.com/shows?page=0");
  const shows: Show[] = await res.json();

  return (
    <ul className="grid grid-cols-2 gap-4 p-6 md:grid-cols-4">
      {shows.map((show) => (
        <li key={show.id} className="rounded border p-3">
          {show.image && (
            <img
              src={show.image.medium}
              alt={show.name}
              className="mb-2 w-full"
            />
          )}
          <Link href={`/shows/${show.id}`} className="font-medium underline">
            {show.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
