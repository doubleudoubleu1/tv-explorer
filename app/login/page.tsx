import Link from "next/link";
import LoginForm from "./LoginForm";

// Der Header liest pro Request die Session (AuthStatus) → Seite darf
// blocken statt zu prerendern (Konvention des Projekts).
export const instant = false;

// Login-Seite: Formular (Client) nutzt authClient; Erfolg leitet auf
// /shows/watchlist weiter (dort greift der Guard der Aufgabe 3).
export default function LoginPage() {
  return (
    <main className="flex flex-1 flex-col items-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">Login</h1>
      <LoginForm />
      <Link href="/shows" className="text-sm underline">
        Zurück zur Serien-Liste
      </Link>
    </main>
  );
}