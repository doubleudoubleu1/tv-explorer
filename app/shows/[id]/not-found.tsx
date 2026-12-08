import Link from "next/link";

// Wird gerendert, wenn in app/shows/[id]/page.tsx notFound() aufgerufen wird
// (z. B. /shows/999999 → TVMaze antwortet 404).
export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-2xl font-semibold">Serie nicht gefunden</h1>
      <p>Für diese ID gibt es keine Serie bei TVMaze.</p>
      <Link href="/shows" className="underline">
        Zurück zur Liste
      </Link>
    </main>
  );
}