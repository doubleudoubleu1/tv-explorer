"use client";

import { useRouter, useSearchParams } from "next/navigation";

// Client-Component: schreibt den Suchbegriff in die URL (?q=...) — der
// Suchzustand ist dadurch teilbar und übersteht einen Reload.
// Bonus 1: router.replace() statt push() — Tippen füllt den
// Browser-Zurück-Button nicht mit jedem Tastenschlag.
// Bonus 2: encodeURIComponent — Suchbegriffe mit Leerzeichen
// (z. B. "breaking bad") brechen die URL nicht mehr.
export default function Search() {
  const router = useRouter();
  const q = useSearchParams().get("q") ?? "";

  return (
    <input
      defaultValue={q}
      onChange={(e) =>
        router.replace(`/shows?q=${encodeURIComponent(e.target.value)}`)
      }
      placeholder="Search…"
      className="rounded border px-2 py-1"
    />
  );
}