"use client";

import { useState } from "react";
import { likeShow } from "./actions";

// Client Component (kleine "Insel" pro Karte): zählt Likes pro Serie hoch.
// Der Zähler wird über die Server Action likeShow dauerhaft (RAM) gespeichert
// und ist nicht nur lokaler Browser-State.
export default function LikeButton({
  showName,
  initialLikes,
}: {
  showName: string;
  initialLikes: number;
}) {
  const [likes, setLikes] = useState(initialLikes);

  return (
    <button
      type="button"
      className="rounded border px-2 py-1 text-sm hover:bg-neutral-100"
      onClick={async () => {
        await likeShow(showName); // Server Action läuft auf dem Server
        setLikes((n) => n + 1);
      }}
    >
      👍 {likes}
    </button>
  );
}