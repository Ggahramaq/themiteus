/** Only definitive Auth failures trigger credential removal. Network failures and
 * concurrent-refresh conflicts must retain the existing session. */
const invalidCodes = new Set(["user_not_found", "session_not_found", "session_expired", "refresh_token_not_found", "refresh_token_already_used", "bad_jwt", "jwt_expired"]);
export function isInvalidSessionError(error: unknown, hasSessionCookie = false): boolean {
  if (!error || typeof error !== "object") return false;
  const value=error as {name?:unknown;code?:unknown;status?:unknown};
  if (typeof value.status === "number" && (value.status === 429 || value.status >= 500)) return false;
  if (value.name === "AuthRetryableFetchError") return false;
  if (value.name === "AuthSessionMissingError") return hasSessionCookie;
  return typeof value.code === "string" && invalidCodes.has(value.code);
}
export function authStorageKey(projectUrl: string): string {
  const host=new URL(projectUrl).hostname;
  if (!host) throw new Error("Invalid project URL");
  return `sb-${host.split(".")[0]}-auth-token`;
}
export function isSessionCookie(name:string, base:string):boolean {
  return name===base || (name.startsWith(`${base}.`) && /^\d+$/.test(name.slice(base.length+1)));
}
export const priorSessionKey = "themiteus-auth-session-active-v1";
