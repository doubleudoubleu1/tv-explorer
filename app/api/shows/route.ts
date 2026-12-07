export async function GET() {
  const res = await fetch("https://api.tvmaze.com/shows?page=0");
  const shows: { name: string }[] = await res.json();
  return Response.json({ shows: shows.map((show) => show.name) });
}
