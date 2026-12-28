export type DeletionIdentity = {uid:string;session:string;googleSub:string};
export type DeletionFlow = DeletionIdentity & {stage:"start"|"ready";nonce:string;state:string;verifier:string;started:number;code?:string};
export type GoogleClaims = {sub?:unknown;nonce?:unknown;auth_time?:unknown};
export function sameIdentity(a:DeletionIdentity,b:DeletionIdentity) {return a.uid===b.uid && a.session===b.session && a.googleSub===b.googleSub;}
export function validDeletionRequest(origin:string,headerOrigin:string|null,contentType:string|null,requireJson:boolean) {return headerOrigin===origin && (!requireJson || contentType==="application/json");}

/** The exchange function must redeem a single-use Google code and verify its ID token. */
export async function executeAuthorizedDeletion(flow:DeletionFlow,identity:DeletionIdentity,deps:{now:()=>number;exchange:(flow:DeletionFlow)=>Promise<GoogleClaims>;identity:()=>Promise<DeletionIdentity>;remove:(uid:string)=>Promise<void>}) {
  const fresh=()=>{const now=deps.now();return flow.started<=now+15 && now-flow.started<=300;};
  if(flow.stage!=="ready" || !flow.code || !sameIdentity(flow,identity) || !fresh())throw Error("Unauthorized or expired");
  const claims=await deps.exchange(flow),now=deps.now();
  if(!fresh() || claims.sub!==identity.googleSub || claims.nonce!==flow.nonce || typeof claims.auth_time!=="number" || !Number.isFinite(claims.auth_time) || claims.auth_time>now+15 || now-claims.auth_time>300)throw Error("Fresh Google authentication required");
  if(!sameIdentity(flow,await deps.identity()))throw Error("Account changed");
  await deps.remove(identity.uid);
}
