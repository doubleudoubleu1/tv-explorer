"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "../../lib/auth/server";
import {
  addToWatchlist as addToWatchlistDb,
  likes,
  removeFromWatchlist as removeFromWatchlistDb,
} from "./watchlist-store";

// Server Action: meldet den Nutzer ab (Cookie löschen) und geht zurück
// auf die Login-Seite.
export async function logoutAction() {
  await auth.signOut();
  redirect("/login");
}

// Server Action: legt eine Serie auf die Watchlist — jetzt pro Nutzer
// (user_id aus der Session); ohne Login geht es zur Login-Seite.
export async function addToWatchlist(name: string, showId: number | null) {
  const userId = await currentUserId();
  if (!userId) redirect("/login");
  await addToWatchlistDb(name, showId, userId);
  revalidatePath("/shows");
  revalidatePath("/shows/watchlist");
}

// Bonus: nimmt einen Eintrag von der Watchlist (nur die eigene Zeile).
export async function removeFromWatchlist(name: string) {
  const userId = await currentUserId();
  if (!userId) redirect("/login");
  await removeFromWatchlistDb(name, userId);
  revalidatePath("/shows");
  revalidatePath("/shows/watchlist");
}

// Session des eingeloggten Nutzers (id) — null, wenn niemand eingeloggt ist.
export async function currentUserId(): Promise<string | null> {
  try {
    const s = await auth.getSession();
    const session = s as
      | { user?: { id?: string }; data?: { user?: { id?: string } } }
      | null;
    return session?.user?.id ?? session?.data?.user?.id ?? null;
  } catch {
    return null;
  }
}

// Server Action: zählt einen Like für eine Serie hoch (RAM-Speicher).
// Wird von der Client-Komponente LikeButton aus einem onClick aufgerufen.
export async function likeShow(name: string) {
  likes[name] = (likes[name] ?? 0) + 1;
  revalidatePath("/shows");
}