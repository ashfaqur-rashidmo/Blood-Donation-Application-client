import { authClient } from "@/lib/auth-client";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

let cached: { token: string; expiresAt: number } | null = null;

// Reads "exp" from the JWT so the token is reused until it nearly expires.
// (Only for caching - the Express server verifies the signature.)
function readExpiry(token: string): number {
  const part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  const padded = part.padEnd(part.length + ((4 - (part.length % 4)) % 4), "=");
  const payload = JSON.parse(atob(padded));
  return (payload.exp ?? 0) * 1000;
}

// Returns a valid JWT for the logged-in user, asking Better Auth only when needed.
export async function getToken(): Promise<string> {
  if (cached && cached.expiresAt - 60_000 > Date.now()) {
    return cached.token;
  }

  const { data, error } = await authClient.token();
  if (error || !data?.token) {
    throw new Error("You need to log in again.");
  }

  cached = { token: data.token, expiresAt: readExpiry(data.token) };
  return data.token;
}

// fetch() for the Express API - always sends "Authorization: Bearer <token>".
export async function apiFetch(path: string, init: RequestInit = {}) {
  const token = await getToken();

  return fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
      Authorization: `Bearer ${token}`,
    },
  });
}
