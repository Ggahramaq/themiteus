import { createBrowserSupabase } from "./browser";
import { prepareAuthCallback } from "./return-cookie";

/** GitHub remains available for future reviewed use; only Google is offered by the UI. */
export async function startOAuth(provider: "google" | "github", next: string) {
  const redirectTo = prepareAuthCallback(next);
  return createBrowserSupabase().auth.signInWithOAuth({provider,options:{redirectTo,...(provider === "google" ? {queryParams:{prompt:"select_account"}} : {})}});
}
