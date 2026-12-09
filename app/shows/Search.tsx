"use client";

import { useRouter, useSearchParams } from "next/navigation";

// Client-Component: schreibt den Suchbegriff in die URL (?q=...) — der
// Suchzustand ist dadurch teilbar und übersteht einen Reload.
// (Bonus folgt: replace statt push + encodeURIComponent.)
export default function Search() {
  const router = useRouter();
  const q = useSearchParams().get("q") ?? "";

  return (
    <input
      defaultValue={q}
      onChange={(e) => router.push(`/shows?q=${e.target.value}`)}
      placeholder="Search…"
      className="rounded border px-2 py-1"
    />
  );
}