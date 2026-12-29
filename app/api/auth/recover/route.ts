import { NextResponse, type NextRequest } from "next/server";
import { isAuthEnabled } from "../../../lib/supabase/local-mode";
import { sessionCookies, sessionFingerprint } from "../../../lib/supabase/session-cookies";
import { readSmallJson } from "../../../lib/supabase/request-body";

/** Clear only the matching project's session cookies. No workspace data is touched. */
export async function POST(request:NextRequest) {
  const headers={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"};
  if(!isAuthEnabled(request.nextUrl.origin) || request.headers.get("origin")!==request.nextUrl.origin) return NextResponse.json({status:"unavailable"},{status:403,headers});
  try {
    const data=await readSmallJson(request);
    const fingerprint=(data && typeof data==="object") ? (data as {fingerprint?:unknown}).fingerprint : null;
    if(typeof fingerprint!=="string" || !/^[a-f0-9]{64}$/.test(fingerprint)) return NextResponse.json({status:"invalid"},{status:400,headers});
    const url=process.env.NEXT_PUBLIC_SUPABASE_URL;if(!url)throw Error("Authentication is not configured");
    const cookies=request.cookies.getAll();
    if(sessionFingerprint(cookies,url)!==fingerprint)return NextResponse.json({status:"session_changed"},{status:409,headers});
    const response=NextResponse.json({status:"cleared"},{headers});
    for(const cookie of sessionCookies(cookies,url))response.cookies.set(cookie.name,"",{path:"/",maxAge:0,sameSite:"lax",secure:request.nextUrl.protocol==="https:"});
    return response;
  }catch{return NextResponse.json({status:"unavailable"},{status:503,headers});}
}
