import {NextResponse, type NextRequest} from "next/server";
import {isLocalAuthTest} from "../../../lib/supabase/local-mode";
import {deletionCookie, deletionCookieOptions, deletionIdentity, readFlow, verifyGoogleAndDelete} from "../../../lib/supabase/deletion-server";
import {sessionFingerprint} from "../../../lib/supabase/session-cookies";
import {validDeletionRequest} from "../../../lib/supabase/deletion-policy";

export async function POST(request:NextRequest) {
  const headers={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"};
  if(!isLocalAuthTest(request.nextUrl.origin) || !validDeletionRequest(request.nextUrl.origin,request.headers.get("origin"),request.headers.get("content-type"),true)) return NextResponse.json({status:"unavailable"},{status:403,headers});
  try {
    const body:unknown=await request.json();
    if(!body || typeof body!=="object" || Array.isArray(body) || Object.keys(body).length!==1 || (body as {confirmation?:unknown}).confirmation!=="DELETE") return NextResponse.json({status:"invalid"},{status:400,headers});
    const token=request.cookies.get(deletionCookie)?.value;if(!token)throw Error("Authorization missing");
    const identity=await deletionIdentity(), flow=await readFlow(token);
    const url=process.env.NEXT_PUBLIC_SUPABASE_URL;if(!url)throw Error("Unavailable");
    const fingerprint=sessionFingerprint(request.cookies.getAll(),url);
    await verifyGoogleAndDelete(request.nextUrl.origin,flow,identity);
    const response=NextResponse.json({status:"deleted",fingerprint},{headers});response.cookies.set(deletionCookie,"",{...deletionCookieOptions,maxAge:0});return response;
  } catch {const response=NextResponse.json({status:"not_confirmed"},{status:409,headers});response.cookies.set(deletionCookie,"",{...deletionCookieOptions,maxAge:0});return response;}
}
export function DELETE(request:NextRequest) {
  const headers={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"};
  if(!isLocalAuthTest(request.nextUrl.origin) || !validDeletionRequest(request.nextUrl.origin,request.headers.get("origin"),request.headers.get("content-type"),false)) return NextResponse.json({status:"unavailable"},{status:403,headers});
  const response=NextResponse.json({status:"cancelled"},{headers});response.cookies.set(deletionCookie,"",{...deletionCookieOptions,maxAge:0});return response;
}
