import Link from "next/link";
import { auth } from "../../lib/auth/server";
import { logoutAction } from "../shows/actions";

// Header-Status: liest die Session serverseitig (cookies) und zeigt
// den eingeloggten Nutzer mit Logout — bzw. einen Login-Link, wenn
// niemand eingeloggt ist (Bonus: Name aus session.user).
export default async function AuthStatus() {
  let user: { name?: string; email?: string } | null = null;
  try {
    const s = await auth.getSession();
    const session = s as
      | { user?: { name?: string; email?: string }; data?: { user?: { name?: string; email?: string } } }
      | null;
    user = session?.user ?? session?.data?.user ?? null;
  } catch {
    // Auth nicht erreichbar/konfiguriert (z. B. Env fehlt): neutral
    // bleiben statt die Seite zu crashen.
    user = null;
  }

  if (!user) {
    return (
      <Link href="/login" className="text-sm font-normal underline">
        Login
      </Link>
    );
  }
  return (
    <form action={logoutAction} className="flex items-center gap-2 text-sm font-normal">
      <span>👤 {user.name ?? user.email}</span>
      <button type="submit" className="underline">
        Logout
      </button>
    </form>
  );
}