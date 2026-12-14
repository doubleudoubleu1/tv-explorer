"use server";

import { revalidatePath } from "next/cache";
import {
  addToWatchlist as addToWatchlistDb,
  likes,
  removeFromWatchlist as removeFromWatchlistDb,
} from "./watchlist-store";

// Server Action: legt eine Serie auf die Watchlist — jetzt in der
// Neon-Datenbank statt im RAM. Direkt aus dem <form action={...}>,
// ohne eigene API-Route und ohne fetch.
export async function addToWatchlist(name: string, showId: number | null) {
  await addToWatchlistDb(name, showId);
  revalidatePath("/shows");
  revalidatePath("/shows/watchlist");
}

// Bonus: nimmt einen Eintrag von der Watchlist.
export async function removeFromWatchlist(name: string) {
  await removeFromWatchlistDb(name);
  revalidatePath("/shows");
  revalidatePath("/shows/watchlist");
}

// Server Action: zählt einen Like für eine Serie hoch (RAM-Speicher).
// Wird von der Client-Komponente LikeButton aus einem onClick aufgerufen.
export async function likeShow(name: string) {
  likes[name] = (likes[name] ?? 0) + 1;
  revalidatePath("/shows");
}