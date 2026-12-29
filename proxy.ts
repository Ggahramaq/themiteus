import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isAuthEnabled } from "./app/lib/supabase/local-mode";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!isAuthEnabled(request.nextUrl.origin) || !url || !key) return response;
  const client = createServerClient(url, key, { cookieOptions: {path:"/",sameSite:"lax",secure:request.nextUrl.protocol==="https:"}, cookies: {
    getAll() { return request.cookies.getAll(); },
    setAll(values, headers) {
      for (const {name, value} of values) request.cookies.set(name, value);
      response = NextResponse.next({ request });
      for (const {name, value, options} of values) response.cookies.set(name, value, options);
      if (headers) for (const [name, value] of Object.entries(headers)) response.headers.set(name, value);
    },
  } });
  await client.auth.getClaims();
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
// Route handlers refresh their own cookies. Avoid consuming an invalid session
// before /api/account can distinguish it from a first-time guest.
export const config = { matcher: ["/auth/:path*"] };
