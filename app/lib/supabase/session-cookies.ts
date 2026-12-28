import { createHash } from "node:crypto";
import { authStorageKey, isSessionCookie } from "./session-recovery";

type Cookie = {name:string;value:string};
export function sessionCookies(cookies:Cookie[], url:string):Cookie[] {
  const key=authStorageKey(url);
  return cookies.filter(cookie=>isSessionCookie(cookie.name,key)).sort((a,b)=>a.name.localeCompare(b.name));
}
export function sessionFingerprint(cookies:Cookie[],url:string):string {
  return createHash("sha256").update(JSON.stringify(sessionCookies(cookies,url))).digest("hex");
}
