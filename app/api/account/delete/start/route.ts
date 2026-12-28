import {NextResponse, type NextRequest} from "next/server";
import {isLocalAuthTest} from "../../../../lib/supabase/local-mode";
import {createDeletionFlow, deletionCookie, deletionCookieOptions, deletionIdentity} from "../../../../lib/supabase/deletion-server";
import {validDeletionRequest} from "../../../../lib/supabase/deletion-policy";

export async function POST(request:NextRequest) {
  const headers={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"};
  if(!isLocalAuthTest(request.nextUrl.origin) || !validDeletionRequest(request.nextUrl.origin,request.headers.get("origin"),request.headers.get("content-type"),false)) return NextResponse.json({status:"unavailable"},{status:403,headers});
  try {
    const flow=await createDeletionFlow(request.nextUrl.origin,await deletionIdentity());
    const response=NextResponse.json({status:"reauthenticate",url:flow.url},{headers});
    response.cookies.set(deletionCookie,flow.token,deletionCookieOptions);return response;
  } catch {return NextResponse.json({status:"unavailable"},{status:503,headers});}
}
