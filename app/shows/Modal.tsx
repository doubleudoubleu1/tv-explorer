"use client";

import { usePathname, useRouter } from "next/navigation";

// Overlay für die Intercepting-Route: Klick auf den Hintergrund macht
// router.back() — die Historie bleibt erhalten (z. B. vorherige Suche),
// im Gegensatz zu push("/shows").
// Die Sichtbarkeit hängt an der URL (usePathname): unter cacheComponents
// bleibt der @modal-Slot beim History-Zurück gemountet, daher diese
// Absicherung — gerendert wird nur, solange die Adresse /shows/<id> ist.
export default function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const intercepted = /^\/shows\/[^/]+$/.test(pathname);

  if (!intercepted) return null;

  return (
    <div
      onClick={() => router.back()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[80vh] w-full max-w-md overflow-auto rounded-xl bg-white p-6 shadow-xl"
      >
        {children}
      </div>
    </div>
  );
}