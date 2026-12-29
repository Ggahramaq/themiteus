import {NextResponse,type NextRequest} from "next/server";
import {isLocalAuthTest} from "../../../lib/supabase/local-mode";
import {cancelDeletion,deletionIdentity,verifyCodeAndDelete} from "../../../lib/supabase/deletion-server";
import {sessionFingerprint} from "../../../lib/supabase/session-cookies";
import {validChallengeId,validCode,validDeletionRequest} from "../../../lib/supabase/deletion-policy";
import {readSmallJson} from "../../../lib/supabase/request-body";

const headers={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"};
function allowed(request:NextRequest){return isLocalAuthTest(request.nextUrl.origin)&&validDeletionRequest(request.nextUrl.origin,request.headers.get("origin"),request.headers.get("content-type"));}
async function parse(request:NextRequest){const body=await readSmallJson(request,1024);if(!body || typeof body!=="object" || Array.isArray(body))throw Error("Invalid request");return body as Record<string,unknown>;}
export async function POST(request:NextRequest) {
  if(!allowed(request))return NextResponse.json({status:"unavailable"},{status:403,headers});
  try {
    const body=await parse(request);
    if(Object.keys(body).length!==2 || !validChallengeId(body.challengeId) || !validCode(body.code))return NextResponse.json({status:"invalid"},{status:400,headers});
    const identity=await deletionIdentity();
    const url=process.env.NEXT_PUBLIC_SUPABASE_URL;if(!url)throw Error("Unavailable");
    const fingerprint=sessionFingerprint(request.cookies.getAll(),url);
    const result=await verifyCodeAndDelete(identity,body.challengeId,body.code);
    if(result!=="deleted")return NextResponse.json({status:["expired","locked"].includes(result)?result:"invalid"},{status:result==="locked"?429:400,headers});
    return NextResponse.json({status:"deleted",fingerprint,owner:identity.uid},{headers});
  }catch{return NextResponse.json({status:"not_confirmed"},{status:503,headers});}
}
export async function DELETE(request:NextRequest) {
  if(!allowed(request))return NextResponse.json({status:"unavailable"},{status:403,headers});
  try{const body=await parse(request);if(Object.keys(body).length!==1 || !validChallengeId(body.challengeId))return NextResponse.json({status:"invalid"},{status:400,headers});await cancelDeletion(await deletionIdentity(),body.challengeId);return NextResponse.json({status:"cancelled"},{headers});}catch{return NextResponse.json({status:"unavailable"},{status:503,headers});}
}
