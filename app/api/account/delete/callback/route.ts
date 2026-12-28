import {NextResponse, type NextRequest} from "next/server";
import {isLocalAuthTest} from "../../../../lib/supabase/local-mode";
import {deletionCookie, deletionCookieOptions, deletionIdentity, readFlow, sameIdentity, signFlow} from "../../../../lib/supabase/deletion-server";

export async function GET(request:NextRequest) {
  const origin=request.nextUrl.origin;
  const destination=new URL("/dashboard/account?deletion=failed",origin);
  if(!isLocalAuthTest(origin))return NextResponse.redirect(destination);
  try {
    const token=request.cookies.get(deletionCookie)?.value, code=request.nextUrl.searchParams.get("code"), state=request.nextUrl.searchParams.get("state");
    if(!token || !code || code.length>4096 || request.nextUrl.searchParams.get("iss")!=="https://accounts.google.com") throw Error("Invalid authorization");
    const flow=await readFlow(token);
    if(flow.stage!=="start" || state!==flow.state || !sameIdentity(flow,await deletionIdentity())) throw Error("Account changed");
    destination.search="?deletion=confirm";
    const response=NextResponse.redirect(destination);response.cookies.set(deletionCookie,await signFlow({...flow,stage:"ready",code}),deletionCookieOptions);response.headers.set("Cache-Control","private, no-store");return response;
  } catch {const response=NextResponse.redirect(destination);response.cookies.set(deletionCookie,"",{...deletionCookieOptions,maxAge:0});response.headers.set("Cache-Control","private, no-store");return response;}
}
