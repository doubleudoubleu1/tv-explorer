import Link from "next/link";

export default function ShowsLayout({
  children,
}: {
  children: React.ReactNode;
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
    </section>
  );
}