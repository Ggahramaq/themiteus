import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { hasVerifiedGoogleIdentity } from "./identity-policy";
import { executeAuthorizedDeletion, type DeletionFlow, type DeletionIdentity } from "./deletion-policy";
import { signDeletionFlow, verifyDeletionFlow } from "./deletion-tokens";
export { sameIdentity } from "./deletion-policy";

const cookieName = "themiteus_delete_authorization";
export const deletionCookie = cookieName;
export const deletionCookieOptions = {httpOnly:true, sameSite:"lax" as const, secure:process.env.NODE_ENV==="production", path:"/api/account/delete", maxAge:300};
const googleKeys = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
const random = () => randomBytes(32).toString("base64url");

function configuration() {
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL, secret=process.env.SUPABASE_SECRET_KEY;
  const clientId=process.env.GOOGLE_REAUTH_CLIENT_ID, clientSecret=process.env.GOOGLE_REAUTH_CLIENT_SECRET;
  const stateSecret=process.env.DELETION_AUTH_SECRET;
  if(!url || !secret || !clientId || !clientSecret || !stateSecret || !/^[A-Za-z0-9_-]{43,}$/.test(stateSecret)) throw new Error("Deletion is not configured");
  return {url,secret,clientId,clientSecret,key:new TextEncoder().encode(stateSecret)};
}
export async function deletionIdentity():Promise<DeletionIdentity> {
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if(!url||!key)throw Error("Authentication is not configured");
  const store=await cookies();
  // Never overwrite a session that another tab may have switched during deletion.
  const client=createServerClient(url,key,{cookies:{getAll(){return store.getAll();},setAll(){/* Reauthentication must not mutate browser session cookies. */}}});
  const {data:{user},error}=await client.auth.getUser();
  if(error || !hasVerifiedGoogleIdentity(user)) throw new Error("Unauthorized");
  const {data:claims,error:claimsError}=await client.auth.getClaims();
  if(claimsError || !claims || claims.claims.sub!==user.id || typeof claims.claims.session_id!=="string") throw new Error("Unauthorized");
  const identities=user.identities?.filter(identity=>identity.provider==="google" && typeof identity.identity_data?.sub==="string") ?? [];
  if(identities.length!==1) throw new Error("Unable to verify Google identity");
  return {uid:user.id,session:claims.claims.session_id,googleSub:identities[0].identity_data!.sub as string};
}
export async function signFlow(flow:DeletionFlow) {return signDeletionFlow(flow,configuration().key);}
export async function readFlow(token:string):Promise<DeletionFlow> {
  return verifyDeletionFlow(token,configuration().key);
}
export async function createDeletionFlow(origin:string,identity:DeletionIdentity) {
  const {clientId}=configuration();const flow:DeletionFlow={...identity,stage:"start",nonce:random(),state:random(),verifier:random(),started:Math.floor(Date.now()/1000)};
  const url=new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.search=new URLSearchParams({client_id:clientId,redirect_uri:`${origin}/api/account/delete/callback`,response_type:"code",scope:"openid email",state:flow.state,nonce:flow.nonce,code_challenge:createHash("sha256").update(flow.verifier).digest("base64url"),code_challenge_method:"S256",claims:JSON.stringify({id_token:{auth_time:{essential:true}}}),max_age:"0"}).toString();
  return {url:url.toString(),token:await signFlow(flow)};
}
export async function verifyGoogleAndDelete(origin:string,flow:DeletionFlow,identity:DeletionIdentity) {
  const {url,secret,clientId,clientSecret}=configuration();
  await executeAuthorizedDeletion(flow,identity,{
    now:()=>Math.floor(Date.now()/1000), identity:deletionIdentity,
    async exchange(current){
      const tokenResponse=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({code:current.code!,client_id:clientId,client_secret:clientSecret,redirect_uri:`${origin}/api/account/delete/callback`,grant_type:"authorization_code",code_verifier:current.verifier}),cache:"no-store",signal:AbortSignal.timeout(10000)});
      if(!tokenResponse.ok) throw new Error("Reauthentication expired or already used");
      const token:unknown=await tokenResponse.json();
      if(!token || typeof token!=="object" || typeof (token as {id_token?:unknown}).id_token!=="string" || (token as {id_token:string}).id_token.length>16384) throw new Error("Invalid Google authentication");
      const {payload}=await jwtVerify((token as {id_token:string}).id_token,googleKeys,{issuer:["https://accounts.google.com","accounts.google.com"],audience:clientId,algorithms:["RS256"],requiredClaims:["sub","exp","iat","nonce","auth_time"],clockTolerance:15,maxTokenAge:"5m"});
      if((payload.azp!==undefined && payload.azp!==clientId) || (Array.isArray(payload.aud) && payload.azp!==clientId))throw Error("Invalid authorized party");
      return payload;
    },
    async remove(uid){const admin=createClient(url,secret,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});const {error}=await admin.auth.admin.deleteUser(uid,false);if(error)throw Error("Deletion could not be confirmed");},
  });
}
