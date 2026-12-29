export type DeletionIdentity = {uid:string;session:string;email:string};
export type Language = "en" | "ru" | "az";
export const validChallengeId = (value:unknown):value is string => typeof value==="string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
export const validCode = (value:unknown):value is string => typeof value==="string" && /^\d{6}$/.test(value);
export function sameIdentity(a:DeletionIdentity,b:DeletionIdentity) {return a.uid===b.uid && a.session===b.session && a.email===b.email;}
export function validDeletionRequest(origin:string,headerOrigin:string|null,contentType:string|null) {return headerOrigin===origin && (contentType?.split(";",1)[0].trim().toLowerCase()??"")==="application/json";}
export function validDeletionEmailConfig(apiKey:string|undefined,from:string|undefined,trackingDisabled:string|undefined) {return !!apiKey && !!from && from.length<=254 && !/[\r\n]/.test(from) && trackingDisabled==="1";}

export type IssueDependencies = {reserve:()=>Promise<{status:string;retryAfter:number}>;send:()=>Promise<void>;finish:(delivered:boolean)=>Promise<boolean>};
export async function issueDeletionChallenge(deps:IssueDependencies) {
  const reservation=await deps.reserve();
  if(reservation.status==="limited")return {status:"limited" as const,retryAfter:reservation.retryAfter};
  if(reservation.status!=="reserved")throw Error("Challenge unavailable");
  try {await deps.send();}catch{try{await deps.finish(false);}catch{/* Pending challenges cannot be verified. */}throw Error("Delivery unavailable");}
  if(!await deps.finish(true))throw Error("Delivery unavailable");
  return {status:"sent" as const,retryAfter:reservation.retryAfter};
}
export async function executeVerifiedDeletion(identity:DeletionIdentity,deps:{consume:()=>Promise<string>;identity:()=>Promise<DeletionIdentity>;remove:(uid:string)=>Promise<void>}) {
  const status=await deps.consume();
  if(status!=="consumed"){if(["invalid","expired","locked"].includes(status))return status;throw Error("Challenge unavailable");}
  if(!sameIdentity(identity,await deps.identity()))throw Error("Account changed");
  await deps.remove(identity.uid);
  return "deleted";
}
