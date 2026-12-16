// Server-Instanz der Neon-Auth (Better-Auth-kompatibel).
// NEON_AUTH_BASE_URL und NEON_AUTH_COOKIE_SECRET stehen in .env.local
// (nicht committet); in Vercel als Environment Variables gesetzt.
import { createNeonAuth } from "@neondatabase/auth/next/server";

export const auth = createNeonAuth({
  baseUrl: process.env.NEON_AUTH_BASE_URL ?? "https://placeholder.invalid-neon-auth",
  cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET ?? "placeholder-secret-nur-für-build-ohne-env" },
});