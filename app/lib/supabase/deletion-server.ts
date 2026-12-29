import "server-only";
import {randomInt, randomUUID} from "node:crypto";
import {createClient} from "@supabase/supabase-js";
import {createServerClient} from "@supabase/ssr";
import {cookies} from "next/headers";
import {hasOAuthSessionClaims,hasVerifiedGoogleIdentity} from "./identity-policy";
import {executeVerifiedDeletion, issueDeletionChallenge, validChallengeId, validCode, validDeletionEmailConfig, type DeletionIdentity, type Language} from "./deletion-policy";
import {hashDeletionValue} from "./deletion-hash";

function configuration() {
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL, secret=process.env.SUPABASE_SECRET_KEY, hashSecret=process.env.DELETION_AUTH_SECRET;
  if(!url || !secret || !hashSecret || !/^[A-Za-z0-9_-]{43,}$/.test(hashSecret))throw Error("Deletion is not configured");
  return {url,secret,hashSecret};
}
function adminClient(){const {url,secret}=configuration();return createClient(url,secret,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});}
function keyedHash(purpose:string,identity:DeletionIdentity,challengeId:string,code="") {
  const {hashSecret}=configuration();
  return hashDeletionValue(hashSecret,purpose,identity,challengeId,code);
}
export async function deletionIdentity():Promise<DeletionIdentity> {
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if(!url||!key)throw Error("Authentication is not configured");
  const store=await cookies();
  // Do not overwrite another tab's newly switched session.
  const client=createServerClient(url,key,{cookies:{getAll(){return store.getAll();},setAll(){}}});
  const {data:{user},error}=await client.auth.getUser();
  if(error || !hasVerifiedGoogleIdentity(user))throw Error("Unauthorized");
  const {data:claims,error:claimsError}=await client.auth.getClaims();
  const email=user.email!.trim().toLowerCase();
  if(claimsError || !claims || !hasOAuthSessionClaims(claims.claims,user.id) || !validChallengeId(user.id) || !validChallengeId(claims.claims.session_id) || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw Error("Unauthorized");
  return {uid:user.id.toLowerCase(),session:claims.claims.session_id.toLowerCase(),email};
}

const mailCopy:Record<Language,{subject:string;body:(code:string)=>string}>={
  en:{subject:"Your Themiteus Prep account deletion code",body:code=>`Themiteus Prep\n\nYour account deletion verification code is: ${code}\n\nThis code expires in 5 minutes. Enter it only on Themiteus Prep. If you did not request account deletion, you can ignore this email.\n`},
  ru:{subject:"Код удаления аккаунта Themiteus Prep",body:code=>`Themiteus Prep\n\nВаш код подтверждения удаления аккаунта: ${code}\n\nКод действует 5 минут. Вводите его только на сайте Themiteus Prep. Если вы не запрашивали удаление аккаунта, проигнорируйте это письмо.\n`},
  az:{subject:"Themiteus Prep hesabının silinməsi üçün kod",body:code=>`Themiteus Prep\n\nHesabınızın silinməsini təsdiqləmək üçün kod: ${code}\n\nKod 5 dəqiqə qüvvədədir. Onu yalnız Themiteus Prep saytında daxil edin. Hesabın silinməsini istəməmisinizsə, bu məktuba məhəl qoymayın.\n`},
};

/** The verified identity supplies both recipient and target; neither comes from the browser. */
export async function sendDeletionCode(identity:DeletionIdentity,language:Language) {
  const apiKey=process.env.RESEND_API_KEY,from=process.env.RESEND_FROM_EMAIL;
  // Tracking is configured at the Resend domain level, not per email. Require
  // an operator attestation after checking the domain settings; do not silently assume it.
  if(!validDeletionEmailConfig(apiKey,from,process.env.RESEND_TRACKING_DISABLED) || !apiKey || !from)throw Error("Email is not configured");
  const client=adminClient(),challengeId=randomUUID(),code=String(randomInt(0,1000000)).padStart(6,"0");
  const emailHash=keyedHash("deletion-email-v1",identity,challengeId),codeHash=keyedHash("deletion-code-v1",identity,challengeId,code);
  const result=await issueDeletionChallenge({
    async reserve(){const {data,error}=await client.rpc("reserve_account_deletion_challenge",{p_user_id:identity.uid,p_challenge_id:challengeId,p_session_id:identity.session,p_email_hash:emailHash,p_code_hash:codeHash});const row=Array.isArray(data)?data[0]:null;if(error || !row || typeof row.status!=="string" || !Number.isInteger(row.retry_after) || row.retry_after<0)throw Error("Challenge unavailable");return {status:row.status,retryAfter:row.retry_after};},
    async send(){const text=mailCopy[language];const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${apiKey}`,"Content-Type":"application/json","Idempotency-Key":`deletion/${challengeId}`},body:JSON.stringify({from,to:[identity.email],subject:text.subject,text:text.body(code)}),cache:"no-store",signal:AbortSignal.timeout(10000)});if(!response.ok)throw Error("Email unavailable");},
    async finish(delivered){const {data,error}=await client.rpc("finish_account_deletion_delivery",{p_user_id:identity.uid,p_challenge_id:challengeId,p_delivered:delivered});if(error)throw Error("Challenge unavailable");return data===true;},
  });
  return result.status==="sent"?{...result,challengeId,expiresIn:300}:result;
}

export async function verifyCodeAndDelete(identity:DeletionIdentity,challengeId:string,code:string) {
  if(!validChallengeId(challengeId)||!validCode(code))return "invalid";
  const client=adminClient();
  const emailHash=keyedHash("deletion-email-v1",identity,challengeId),codeHash=keyedHash("deletion-code-v1",identity,challengeId,code);
  return executeVerifiedDeletion(identity,{
    async consume(){const {data,error}=await client.rpc("consume_account_deletion_challenge",{p_user_id:identity.uid,p_challenge_id:challengeId,p_session_id:identity.session,p_email_hash:emailHash,p_code_hash:codeHash});if(error || typeof data!=="string")throw Error("Challenge unavailable");return data;},
    identity:deletionIdentity,
    async remove(uid){const {error}=await client.auth.admin.deleteUser(uid,false);if(error)throw Error("Deletion could not be confirmed");},
  });
}
export async function cancelDeletion(identity:DeletionIdentity,challengeId:string) {
  if(!validChallengeId(challengeId))throw Error("Invalid challenge");
  const {error}=await adminClient().rpc("cancel_account_deletion_challenge",{p_user_id:identity.uid,p_challenge_id:challengeId,p_session_id:identity.session});
  if(error)throw Error("Challenge unavailable");
}
