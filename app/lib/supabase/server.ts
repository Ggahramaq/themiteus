import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createServerSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Authentication is not configured.");
  const store = await cookies();
  return createServerClient(url, key, { cookieOptions: { path: "/", sameSite: "lax", secure: process.env.NODE_ENV === "production" }, cookies: {
    getAll() { return store.getAll(); },
    setAll(values) { for (const { name, value, options } of values) store.set(name, value, options); },
  } });
}
