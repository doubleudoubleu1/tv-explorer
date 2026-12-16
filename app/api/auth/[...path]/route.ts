// Catch-all-Route-Handler: bedient alle /api/auth/*-Requests
// (Sign-in, Sign-up, Sign-out, Session) über die Server-Instanz.
// Ohne diese Datei laufen die Login-Requests ins Leere (404).
import { auth } from "@/lib/auth/server";

export const { GET, POST } = auth.handler();