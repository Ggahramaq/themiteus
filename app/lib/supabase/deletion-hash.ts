import {createHmac} from "node:crypto";
import type {DeletionIdentity} from "./deletion-policy";

/** Domain-separated keyed digests bind every code to its owner, session and challenge. */
export function hashDeletionValue(secret:string,purpose:string,identity:DeletionIdentity,challengeId:string,code="") {
  return createHmac("sha256",secret).update(JSON.stringify([purpose,identity.uid,identity.session,identity.email,challengeId,code])).digest("hex");
}
