import { SignJWT, jwtVerify } from "jose";
import type { DeletionFlow } from "./deletion-policy";

export async function signDeletionFlow(flow:DeletionFlow,key:Uint8Array) {
  return new SignJWT({...flow}).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime("5m").setAudience("themiteus-account-deletion").sign(key);
}
export async function verifyDeletionFlow(token:string,key:Uint8Array):Promise<DeletionFlow> {
  const {payload}=await jwtVerify(token,key,{algorithms:["HS256"],audience:"themiteus-account-deletion",maxTokenAge:"5m"});
  if((payload.stage!=="start" && payload.stage!=="ready") || typeof payload.uid!=="string" || typeof payload.session!=="string" || typeof payload.googleSub!=="string" || typeof payload.nonce!=="string" || typeof payload.state!=="string" || typeof payload.verifier!=="string" || typeof payload.started!=="number" || (payload.stage==="ready" && typeof payload.code!=="string"))throw Error("Invalid deletion authorization");
  return payload as DeletionFlow;
}
