// Client des Auth-SDKs. createAuthClient() braucht keine baseUrl:
// der Browser spricht same-origin unsere eigene API-Route
// app/api/auth/[...path]/route.ts, die auth.handler() bedient.
"use client";

import { createAuthClient } from "@neondatabase/auth/next";

export const authClient = createAuthClient();