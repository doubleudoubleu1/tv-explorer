"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "../../lib/auth/client";

// Login-Formular: authClient.signIn.email bzw. signUp.email (wenn ein
// Name mitgegeben wird); nach Erfolg Weiterleitung auf die Watchlist.
export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = name
        ? await authClient.signUp.email({ email, password, name })
        : await authClient.signIn.email({ email, password });
      if (res?.error) {
        setError(res.error.message ?? "Anmeldung fehlgeschlagen");
        return;
      }
      router.push("/shows/watchlist");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unbekannter Fehler");
    } finally {
      setBusy(false);
    }
  }

  const input = "rounded border p-2";
  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-sm flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm">
        Name (nur für Registrierung)
        <input className={input} value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="leer lassen = nur einloggen" />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        E-Mail
        <input className={input} type="email" value={email}
          onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Passwort
        <input className={input} type="password" value={password}
          onChange={(e) => setPassword(e.target.value)} required />
      </label>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={busy}
        className="rounded border px-3 py-2 text-sm font-medium hover:bg-neutral-100">
        {busy ? "…" : name ? "Registrieren & einloggen" : "Einloggen"}
      </button>
    </form>
  );
}