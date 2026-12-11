import Link from "next/link";

// Parallele Route: der @modal-Slot liegt im selben Segment wie
// page.tsx; das Layout bekommt ihn als zusätzliche Prop und rendert
// ihn N benben den Seiteninhalt (Overlay darüber).
export default function ShowsLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <section className="flex flex-1 flex-col">
      <nav className="border-b px-6 py-3 text-sm">
        <Link href="/shows" className="font-medium underline">
          All
        </Link>{" "}
        ·{" "}
        <Link href="/shows/watchlist" className="font-medium underline">
          Watchlist
        </Link>
      </nav>
      {children}
      {modal}
    </section>
  );
}