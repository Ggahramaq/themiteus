import { safeReturnPath } from "./redirect";
/** Store only a validated local path; the callback URL stays an exact allowlist match. */
export function prepareAuthCallback(next: string): string {
  const destination = safeReturnPath(next.length <= 1024 ? next : null);
  const secure=window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `themiteus_auth_next=${encodeURIComponent(destination)}; Path=/auth/callback; Max-Age=600; SameSite=Lax${secure}`;
  return new URL("/auth/callback", window.location.origin).toString();
}
