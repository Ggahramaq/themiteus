import { NextResponse, type NextRequest } from "next/server";
import { createServerSupabase } from "../../lib/supabase/server";
import { safeReturnPath } from "../../lib/supabase/redirect";
import { isLocalAuthTest } from "../../lib/supabase/local-mode";
import { hasVerifiedGoogleIdentity } from "../../lib/supabase/identity-policy";

export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  if (origin !== "https://themiteus.study" && origin !== "http://localhost:3000") return new NextResponse("Invalid callback origin", { status: 400, headers: { "Cache-Control": "private, no-store" } });
  const failure = new URL("/auth?error=callback", origin);
  if (!isLocalAuthTest(origin)) return NextResponse.redirect(failure);
  const code = request.nextUrl.searchParams.get("code");
  if (!code) return NextResponse.redirect(failure);
  try {
    const supabase = await createServerSupabase();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) return NextResponse.redirect(failure);
    const verified = await supabase.auth.getUser();
    if (verified.error || !hasVerifiedGoogleIdentity(verified.data.user)) { await supabase.auth.signOut({scope:"local"}); return NextResponse.redirect(failure); }
    let destination = request.cookies.get("themiteus_auth_next")?.value ?? "/dashboard/account";
    try { destination = decodeURIComponent(destination); } catch { destination = "/dashboard/account"; }
    const response = NextResponse.redirect(new URL(safeReturnPath(destination), origin));
    response.cookies.set("themiteus_auth_next", "", { path: "/auth/callback", maxAge: 0, sameSite: "lax", httpOnly: true });
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  } catch { return NextResponse.redirect(failure); }
}
