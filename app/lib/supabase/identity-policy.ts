import type { User } from "@supabase/supabase-js";

/** Call only on a user returned by Auth's verified getUser endpoint. */
export function hasVerifiedGoogleIdentity(user: User | null | undefined): user is User {
  if (!user || user.is_anonymous || !user.email_confirmed_at || !user.email) return false;
  const email = user.email.trim().toLowerCase();
  // A linked alternative provider could otherwise authenticate the same user.
  // Refuse multi-identity accounts until their identities are reviewed separately.
  return user.identities?.length === 1 && user.identities.some(identity => {
    const data = identity.identity_data;
    return identity.provider === "google" && data?.email_verified === true &&
      typeof data.email === "string" && data.email.trim().toLowerCase() === email;
  });
}

/** Use only claims returned by Supabase getClaims(), never a decoded unverified JWT. */
export function hasOAuthSessionClaims(claims: unknown, owner: string): boolean {
  if (!claims || typeof claims !== "object") return false;
  const value = claims as {sub?: unknown; role?: unknown; session_id?: unknown; amr?: unknown};
  return value.sub === owner && value.role === "authenticated" &&
    typeof value.session_id === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value.session_id) &&
    Array.isArray(value.amr) && value.amr.some(item => item && typeof item === "object" && item.method === "oauth");
}
