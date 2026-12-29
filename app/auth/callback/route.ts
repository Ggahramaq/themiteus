import { NextResponse, type NextRequest } from "next/server";
import { createServerSupabase } from "../../lib/supabase/server";
import { safeReturnPath } from "../../lib/supabase/redirect";
import { isAuthEnabled } from "../../lib/supabase/local-mode";
import { hasOAuthSessionClaims, hasVerifiedGoogleIdentity } from "../../lib/supabase/identity-policy";

export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  if (origin !== "https://themiteus.study" && origin !== "https://staging.themiteus.study" && origin !== "http://localhost:3000") return new NextResponse("Invalid callback origin", { status: 400, headers: { "Cache-Control": "private, no-store" } });
  const failure = new URL("/auth?error=callback", origin);
  const fail = () => { const response=NextResponse.redirect(failure); response.headers.set("Cache-Control","private, no-store"); return response; };
  if (!isAuthEnabled(origin)) return fail();
  const code = request.nextUrl.searchParams.get("code");
  if (!code) return fail();
  try {
    const supabase = await createServerSupabase();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) return fail();
    const verified = await supabase.auth.getUser();
    if (verified.error || !hasVerifiedGoogleIdentity(verified.data.user)) { await supabase.auth.signOut({scope:"local"}); return fail(); }
    const claims=await supabase.auth.getClaims();
    if (claims.error || !hasOAuthSessionClaims(claims.data?.claims,verified.data.user.id)) { await supabase.auth.signOut({scope:"local"}); return fail(); }
    let destination = request.cookies.get("themiteus_auth_next")?.value ?? "/dashboard/account";
    try { destination = decodeURIComponent(destination); } catch { destination = "/dashboard/account"; }
    const response = NextResponse.redirect(new URL(safeReturnPath(destination), origin));
    response.cookies.set("themiteus_auth_next", "", { path: "/auth/callback", maxAge: 0, sameSite: "lax", httpOnly: true, secure: origin.startsWith("https://") });
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  } catch { return fail(); }
}
