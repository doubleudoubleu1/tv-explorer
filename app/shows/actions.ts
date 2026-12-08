"use server";

import { revalidatePath } from "next/cache";
import { likes, watchlist } from "./watchlist-store";

// Server Action: legt eine Serie auf die Watchlist — direkt aus dem
// <form action={...}> der Seite, ohne eigene API-Route und ohne fetch.
export async function addToWatchlist(name: string) {
  watchlist.push(name);
  revalidatePath("/shows"); // Seite nach der Änderung neu rendern lassen
}

// Server Action: zählt einen Like für eine Serie hoch (RAM-Speicher).
// Wird von der Client-Komponente LikeButton aus einem onClick aufgerufen.
export async function likeShow(name: string) {
  likes[name] = (likes[name] ?? 0) + 1;
  revalidatePath("/shows");
}