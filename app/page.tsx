import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <h1 className="text-3xl font-semibold">My TV Explorer 👋</h1>
      <p className="text-lg">
        <Link href="/shows" className="underline">
          Serien ansehen
        </Link>{" "}
        ·{" "}
        <Link href="/api/shows" className="underline">
          JSON-API
        </Link>
      </p>
    </main>
  );
}
