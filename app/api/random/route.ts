// Route Handler: liefert eine zufällige Serien-ID als JSON.
// Quelle ist die echte TVMaze-Liste — dadurch zeigt die ID immer auf
// eine vorhandene Serie (bei Math.random() über 1..250 gäbe es 404er,
// weil die IDs der API eine Lücke haben).
export async function GET() {
  const res = await fetch("https://api.tvmaze.com/shows?page=0");
  const shows: { id: number }[] = await res.json();
  const show = shows[Math.floor(Math.random() * shows.length)];
  return Response.json({ id: show.id });
}