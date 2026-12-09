"use client";

import { useParams } from "next/navigation";

// Bonus: Routen-Parameter clientseitig lesen, mit useParams().
// Vergleich: Die Server-Seite ([id]/page.tsx) bekommt dieselbe ID
// über den params-Prop (const { id } = await params).
export default function ParamId() {
  const params = useParams();
  return (
    <p className="text-xs text-neutral-500">
      useParams() (Client): id = {String(params.id)}
    </p>
  );
}