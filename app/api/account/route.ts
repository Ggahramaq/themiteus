import { NextResponse, type NextRequest } from "next/server";
import { isAuthEnabled } from "../../lib/supabase/local-mode";
import { createServerSupabase } from "../../lib/supabase/server";
import { hasOAuthSessionClaims, hasVerifiedGoogleIdentity } from "../../lib/supabase/identity-policy";
import { isInvalidSessionError } from "../../lib/supabase/session-recovery";
import { sessionCookies, sessionFingerprint } from "../../lib/supabase/session-cookies";
import { readSmallJson } from "../../lib/supabase/request-body";

export async function GET(request: NextRequest) {
  const headers = { "Cache-Control": "private, no-store" };
  if (!isAuthEnabled(request.nextUrl.origin)) return NextResponse.json({ status: "disabled" }, { status: 503, headers });
  try {
    const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
    if(!url) throw Error("Authentication is not configured");
    const incoming=request.cookies.getAll();
    const fingerprint=sessionFingerprint(incoming,url);
    const hasCookie=sessionCookies(incoming,url).length>0;
    const client = await createServerSupabase();
    const { data: { user }, error } = await client.auth.getUser();
    if (error && isInvalidSessionError(error,hasCookie)) return NextResponse.json({ status: "invalid_session", fingerprint }, { status: 401, headers });
    if (error && error.name !== "AuthSessionMissingError") return NextResponse.json({ status: "unavailable" }, { status: 503, headers });
    if (!user) return NextResponse.json({ status: hasCookie ? "invalid_session" : "signed_out", fingerprint }, { status: 401, headers });
    if (!hasVerifiedGoogleIdentity(user)) return NextResponse.json({ status: "identity_not_allowed" }, { status: 403, headers });
    const verifiedClaims = await client.auth.getClaims();
    if (verifiedClaims.error) return NextResponse.json({ status: "unavailable" }, { status: 503, headers });
    if (!hasOAuthSessionClaims(verifiedClaims.data?.claims, user.id)) return NextResponse.json({ status: "identity_not_allowed" }, { status: 403, headers });
    const metadata = user.user_metadata;
    const name = [metadata?.themiteus_display_name, metadata?.full_name, metadata?.name, metadata?.user_name].find((value): value is string => typeof value === "string" && value.trim().length > 0) ?? "";
    return NextResponse.json({ status: "signed_in", id: user.id, name: name.slice(0, 100), email: user.email, providers: user.identities?.map((item) => item.provider) ?? [] }, { headers });
  } catch { return NextResponse.json({ status: "unavailable" }, { status: 503, headers }); }
}

/** Only a display name is accepted; credentials and identities cannot be edited here. */
export async function PATCH(request: NextRequest) {
  const headers = { "Cache-Control": "private, no-store" };
  if (!isAuthEnabled(request.nextUrl.origin) || request.headers.get("origin") !== request.nextUrl.origin) return NextResponse.json({status:"unavailable"},{status:403,headers});
  try {
    const body = await readSmallJson(request);
    if (!body || typeof body !== "object" || Array.isArray(body) || Object.keys(body).length !== 1 || typeof (body as {name?:unknown}).name !== "string") return NextResponse.json({status:"invalid"},{status:400,headers});
    const name=(body as {name:string}).name.trim();
    if (!name || name.length>100) return NextResponse.json({status:"invalid"},{status:400,headers});
    const client=await createServerSupabase();const {data:{user},error}=await client.auth.getUser();
    if(error || !hasVerifiedGoogleIdentity(user)) return NextResponse.json({status:"unauthorized"},{status:401,headers});
    const claims=await client.auth.getClaims();
    if(claims.error || !hasOAuthSessionClaims(claims.data?.claims,user.id))return NextResponse.json({status:"unauthorized"},{status:401,headers});
    const updated=await client.auth.updateUser({data:{themiteus_display_name:name}});
    if(updated.error) return NextResponse.json({status:"unavailable"},{status:503,headers});
    return NextResponse.json({status:"saved",name},{headers});
  } catch { return NextResponse.json({status:"unavailable"},{status:503,headers}); }
}
