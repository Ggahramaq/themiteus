import { NextResponse, type NextRequest } from "next/server";
import { isAuthEnabled } from "../../../lib/supabase/local-mode";
import { createServerSupabase } from "../../../lib/supabase/server";
import { hasOAuthSessionClaims, hasVerifiedGoogleIdentity } from "../../../lib/supabase/identity-policy";
import { validDocument } from "../../../lib/sync/cloud";
import { normalizeDocumentHistory } from "../../../lib/sync/practice-history";

/** Export only the authenticated user's cloud document, with RLS applied. */
export async function GET(request: NextRequest) {
  const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
  if (!isAuthEnabled(request.nextUrl.origin)) return NextResponse.json({error:"unavailable"},{status:503,headers});
  try {
    const client = await createServerSupabase();
    const { data: { user }, error: authError } = await client.auth.getUser();
    if (authError && authError.name !== "AuthSessionMissingError") return NextResponse.json({error:"unavailable"},{status:503,headers});
    if (!hasVerifiedGoogleIdentity(user)) return NextResponse.json({error:"unauthorized"},{status:401,headers});
    const claims=await client.auth.getClaims();
    if(claims.error || !hasOAuthSessionClaims(claims.data?.claims,user.id))return NextResponse.json({error:"unauthorized"},{status:401,headers});
    const {data,error} = await client.from("learning_workspaces").select("revision,data").eq("user_id",user.id).maybeSingle();
    if (error) return NextResponse.json({error:"unavailable"},{status:503,headers});
    if (data && !validDocument(data.data)) return NextResponse.json({error:"invalid_workspace"},{status:503,headers});
    const metadata=user.user_metadata;
    const displayName=[metadata?.themiteus_display_name,metadata?.full_name,metadata?.name].find(value=>typeof value==="string" && value.trim()) ?? "";
    return NextResponse.json({exportVersion:2,exportedAt:new Date().toISOString(),profile:{id:user.id,email:user.email,displayName,providers:user.identities?.map(identity=>identity.provider) ?? []},cloud:data?{revision:data.revision,workspace:normalizeDocumentHistory(data.data)}:null}, {headers:{...headers,"Content-Disposition":'attachment; filename="themiteus-account-data.json"'}});
  } catch { return NextResponse.json({error:"unavailable"},{status:503,headers}); }
}
