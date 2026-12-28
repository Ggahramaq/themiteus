import test from "node:test";
import assert from "node:assert/strict";
import {randomBytes} from "node:crypto";
import {SignJWT} from "jose";
import {signDeletionFlow,verifyDeletionFlow} from "../app/lib/supabase/deletion-tokens.ts";
const key=randomBytes(32),flow={uid:"user",session:"session",googleSub:"google",stage:"ready",nonce:"nonce",state:"state",verifier:"verifier",started:1,code:"single-use"};
test("signed deletion authorization rejects tampering, wrong keys, expired tokens and wrong audience",async()=>{
 const token=await signDeletionFlow(flow,key);assert.equal((await verifyDeletionFlow(token,key)).uid,"user");
 const parts=token.split(".");parts[1]=Buffer.from(JSON.stringify({...flow,uid:"other"})).toString("base64url");await assert.rejects(verifyDeletionFlow(parts.join("."),key));
 await assert.rejects(verifyDeletionFlow(token,randomBytes(32)));
 const expired=await new SignJWT({...flow}).setProtectedHeader({alg:"HS256"}).setAudience("themiteus-account-deletion").setIssuedAt(Math.floor(Date.now()/1000)-500).setExpirationTime(Math.floor(Date.now()/1000)-1).sign(key);await assert.rejects(verifyDeletionFlow(expired,key));
 const wrong=await new SignJWT({...flow}).setProtectedHeader({alg:"HS256"}).setAudience("other").setIssuedAt().setExpirationTime("5m").sign(key);await assert.rejects(verifyDeletionFlow(wrong,key));
});
