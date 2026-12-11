"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

// Overlay für die Intercepting-Route: Klick auf den Hintergrund
// (oder Bonus: Escape) macht router.back() — die Historie bleibt
// erhalten (z. B. vorherige Suche), im Gegensatz zu push("/shows").
// starting: setzt den Startzustand (CSS @starting-style), von dem aus
// das neu eingefügte Overlay per Transition einblendet;
// motion-reduce: schaltet das für „weniger Bewegung“ ab.
// Die Sichtbarkeit hängt zusätzlich an der URL (usePathname): unter
// cacheComponents bleibt der @modal-Slot beim History-Zurück gemountet,
// daher gerendert wird nur, solange die Adresse /shows/<id> ist.
export default function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const intercepted = /^\/shows\/[^/]+$/.test(pathname);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") router.back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  if (!intercepted) return null;

  return (
    <div
      onClick={() => router.back()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 transition-opacity duration-300 ease-out starting:opacity-0 motion-reduce:transition-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[80vh] w-full max-w-md overflow-auto rounded-xl bg-white p-6 shadow-xl transition-[opacity,translate] duration-300 ease-out starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none"
      >
        {children}
      </div>
    </div>
  );
}