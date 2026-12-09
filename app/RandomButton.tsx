"use client";

import { useRouter } from "next/navigation";

// Client-Component: useRouter() navigiert programmatisch per router.push() —
// die URL springt, ohne dass ein Full-Reload passiert.
// Wichtig: Import aus next/navigation (nicht next/router = alter Pages-Router).
export default function RandomButton() {
  const router = useRouter();

  const go = () => {
    const id = Math.floor(Math.random() * 250) + 1;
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