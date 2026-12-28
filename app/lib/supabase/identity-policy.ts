import type { User } from "@supabase/supabase-js";

/** Call only on a user returned by Auth's verified getUser endpoint. */
export function hasVerifiedGoogleIdentity(user: User | null | undefined): user is User {
  if (!user || user.is_anonymous || !user.email_confirmed_at || !user.email) return false;
  const email = user.email.trim().toLowerCase();
  return !!user.identities?.some(identity => {
    const data = identity.identity_data;
    return identity.provider === "google" && data?.email_verified === true &&
      typeof data.email === "string" && data.email.trim().toLowerCase() === email;
  });
}
