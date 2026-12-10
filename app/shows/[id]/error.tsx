"use client";

// Aufgabe 2, Weg B: error.tsx ist die von Next automatisch verdrahte
// Error Boundary fuer app/shows/[id]/page.tsx — deshalb MUSS die Datei
// eine Client-Component sein ("use client").
// Die Props error und reset kommen gratis: reset() versucht das
// Segment neu; bei dauerhaft kaputter Ursache schlaegt es erwartungsgemaess
// wieder fehl.
export default function ShowError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-2xl font-semibold">Etwas ist schiefgelaufen</h1>
      <p className="text-neutral-600">{error.message}</p>
      <button
        onClick={reset}
        className="rounded border px-3 py-1 text-sm hover:bg-neutral-100"
      >
        Nochmal versuchen
      </button>
      <a href="/shows" className="underline">
        Zurueck zur Liste
      </a>
    </main>
  );
}