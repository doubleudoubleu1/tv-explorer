// Diagnose-Route: sagt NUR, welche DB-bezogenen Env-Variablen in der
// aktuellen Runtime ankommen (Booleans, niemals Werte). Im eingeloggten
// Browser öffnen: /api/dbstatus — so zeigt Production und Preview
// getrennt, was die Neon-Integration jeweils injiziert.
import { connection } from "next/server";

// DB-Umgebung ist pro Request zu beurteilen → darf blocken (Konvention).
export const instant = false;

export async function GET() {
  await connection();
  const present = (v?: string) => Boolean(v && v.length > 0);
  return Response.json({
    vercelEnv: process.env.VERCEL_ENV ?? null,
    databaseUrl: present(process.env.DATABASE_URL),
    pgHost: present(process.env.PGHOST),
    pgUser: present(process.env.PGUSER),
    pgPassword: present(process.env.PGPASSWORD),
    pgDatabase: present(process.env.PGDATABASE),
    pgPort: present(process.env.PGPORT),
  });
}