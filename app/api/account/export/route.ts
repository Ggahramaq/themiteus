import { NextResponse, type NextRequest } from "next/server";
import { isLocalAuthTest } from "../../../lib/supabase/local-mode";
import { createServerSupabase } from "../../../lib/supabase/server";
import { hasVerifiedGoogleIdentity } from "../../../lib/supabase/identity-policy";

/** Export only the authenticated user's cloud document, with RLS applied. */
export async function GET(request: NextRequest) {
  const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
  if (!isLocalAuthTest(request.nextUrl.origin)) return NextResponse.json({error:"unavailable"},{status:503,headers});
  try {
    const client = await createServerSupabase();
    const { data: { user }, error: authError } = await client.auth.getUser();
    if (authError && authError.name !== "AuthSessionMissingError") return NextResponse.json({error:"unavailable"},{status:503,headers});
    if (!hasVerifiedGoogleIdentity(user)) return NextResponse.json({error:"unauthorized"},{status:401,headers});
    const {data,error} = await client.from("learning_workspaces").select("revision,data").eq("user_id",user.id).maybeSingle();
    if (error) return NextResponse.json({error:"unavailable"},{status:503,headers});
    if (!data) return NextResponse.json({error:"no_cloud_data"},{status:404,headers});
    return NextResponse.json({exportVersion:1,exportedAt:new Date().toISOString(),workspace:data.data}, {headers:{...headers,"Content-Disposition":'attachment; filename="themiteus-account-data.json"'}});
  } catch { return NextResponse.json({error:"unavailable"},{status:503,headers}); }
}
