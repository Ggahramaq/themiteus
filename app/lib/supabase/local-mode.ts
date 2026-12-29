/** Local development and staging may share one nonproduction project. */
function isolatedProjectConfigured(target: "production" | "nonproduction"): boolean {
  const prod=process.env.THEMITEUS_PRODUCTION_SUPABASE_PROJECT_REF;
  const nonprod=process.env.THEMITEUS_NONPRODUCTION_SUPABASE_PROJECT_REF;
  const ref=/^[a-z0-9]{20}$/;
  if (!prod || !nonprod || !ref.test(prod) || !ref.test(nonprod) || prod===nonprod) return false;
  const selected=target === "production" ? prod : nonprod;
  return process.env.NEXT_PUBLIC_SUPABASE_URL === `https://${selected}.supabase.co` && /^sb_publishable_[A-Za-z0-9_-]+$/.test(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "");
}

/** Local authentication must not reuse the promoted production project. */
export function isLocalAuthTest(origin: string): boolean {
  return process.env.NODE_ENV === "development" && process.env.THEMITEUS_LOCAL_AUTH_TEST === "1" && origin === "http://localhost:3000" && isolatedProjectConfigured("nonproduction");
}

function isolatedAuthConfigured(target: "production" | "nonproduction"): boolean {
  if (!isolatedProjectConfigured(target)) return false;
  if (!/^sb_secret_[A-Za-z0-9_-]+$/.test(process.env.SUPABASE_SECRET_KEY ?? "") || !/^[A-Za-z0-9_-]{43,}$/.test(process.env.DELETION_AUTH_SECRET ?? "")) return false;
  const from=process.env.RESEND_FROM_EMAIL;
  return !!process.env.RESEND_API_KEY && !!from && from.length<=254 && !/[\r\n]/.test(from) && process.env.RESEND_TRACKING_DISABLED === "1";
}
/** Neither preview nor production enables authentication without its own flag. */
export function isProductionAuthConfigured(): boolean {
  return process.env.NODE_ENV === "production" && process.env.VERCEL_ENV === "production" && process.env.THEMITEUS_PRODUCTION_AUTH_ENABLED === "1" && isolatedAuthConfigured("production");
}
export function isStagingAuthConfigured(): boolean {
  return process.env.NODE_ENV === "production" && process.env.VERCEL_ENV === "preview" && process.env.THEMITEUS_STAGING_AUTH_ENABLED === "1" && isolatedAuthConfigured("nonproduction");
}
export function isAuthEnabled(origin: string): boolean {
  return isLocalAuthTest(origin) || (origin === "https://themiteus.study" && isProductionAuthConfigured()) || (origin === "https://staging.themiteus.study" && isStagingAuthConfigured());
}
/** Safe for server-rendered shells: actual API requests still validate origin. */
export function authMayBeAvailable(): boolean {
  return isLocalAuthTest("http://localhost:3000") || isProductionAuthConfigured() || isStagingAuthConfigured();
}
