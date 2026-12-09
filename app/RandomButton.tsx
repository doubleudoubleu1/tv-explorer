"use client";

import { useRouter } from "next/navigation";

// Client-Component: useRouter() navigiert programmatisch (router.push) —
// ohne Full-Reload. Import kommt aus next/navigation (nicht next/router,
// das wäre der alte Pages-Router).
// Bonus: Die zufällige ID kommt aus unserem eigenen Route-Handler
// /api/random statt aus Math.random() im Browser — so zeigt die ID
// immer auf eine echte Serie (die TVMaze-ID-Liste hat Lücken).
export default function RandomButton() {
  const router = useRouter();

  const go = async () => {
    const res = await fetch("/api/random");
    const { id } = await res.json();
    router.push(`/shows/${id}`);
  };

  return (
    <button
      type="button"
      onClick={go}
      className="rounded border px-2 py-1 text-sm hover:bg-neutral-100"
    >
      🎲 Random show
    </button>
  );
}