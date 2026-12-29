import { NextResponse, type NextRequest } from "next/server";
import { isAuthEnabled } from "../../../lib/supabase/local-mode";
export function GET(request: NextRequest) {
  return NextResponse.json({enabled:isAuthEnabled(request.nextUrl.origin)}, {headers:{"Cache-Control":"private, no-store", "X-Content-Type-Options":"nosniff"}});
}
