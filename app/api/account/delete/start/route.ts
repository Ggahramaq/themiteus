import {NextResponse,type NextRequest} from "next/server";
import {isLocalAuthTest} from "../../../../lib/supabase/local-mode";
import {deletionIdentity,sendDeletionCode} from "../../../../lib/supabase/deletion-server";
import {validDeletionRequest,type Language} from "../../../../lib/supabase/deletion-policy";
import {readSmallJson} from "../../../../lib/supabase/request-body";

export async function POST(request:NextRequest) {
  const headers={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"};
  if(!isLocalAuthTest(request.nextUrl.origin) || !validDeletionRequest(request.nextUrl.origin,request.headers.get("origin"),request.headers.get("content-type")))return NextResponse.json({status:"unavailable"},{status:403,headers});
  try {
    const body=await readSmallJson(request,1024);
    if(!body || typeof body!=="object" || Array.isArray(body) || Object.keys(body).length!==1 || !["en","ru","az"].includes((body as {language?:string}).language??""))return NextResponse.json({status:"invalid"},{status:400,headers});
    const identity=await deletionIdentity();const result=await sendDeletionCode(identity,(body as {language:Language}).language);
    if(result.status==="limited")return NextResponse.json(result,{status:429,headers:{...headers,"Retry-After":String(result.retryAfter)}});
    return NextResponse.json({...result,owner:identity.uid},{headers});
  }catch{return NextResponse.json({status:"unavailable"},{status:503,headers});}
}
