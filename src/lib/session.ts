import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// Server-side equivalent of an Express `requireAuth` middleware.
// Use it in server components / layouts:
//
//   const session = await requireAuth();
//   session.user.name // safe, always logged in here
//
// It returns the session, or redirects the visitor to /login.
export async function requireAuth() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/login");
  }

  return session;
}

// Same check without the redirect - for route handlers that
// should answer 401 instead of navigating.
export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

// JWT for server-side calls to the Express API (same token the client uses).
export async function getServerToken() {
  const { token } = await auth.api.getToken({ headers: await headers() });
  return token;
}
