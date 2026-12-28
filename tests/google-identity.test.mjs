import test from "node:test";
import assert from "node:assert/strict";
import { hasVerifiedGoogleIdentity } from "../app/lib/supabase/identity-policy.ts";

const user = () => ({ email:"student@example.com",email_confirmed_at:"2026-01-01T00:00:00Z",identities:[{provider:"google",identity_data:{email:"student@example.com",email_verified:true}}] });
test("accepts a confirmed email backed by a verified Google identity",()=>assert.equal(hasVerifiedGoogleIdentity(user()),true));
test("rejects anonymous, unverified, missing and mismatched identities",()=>{
  for(const value of [null,{...user(),is_anonymous:true},{...user(),email_confirmed_at:null},{...user(),identities:[]},{...user(),identities:[{provider:"github",identity_data:{email:"student@example.com",email_verified:true}}]},{...user(),identities:[{provider:"google",identity_data:{email:"student@example.com",email_verified:false}}]},{...user(),identities:[{provider:"google",identity_data:{email:"other@example.com",email_verified:true}}]}])assert.equal(hasVerifiedGoogleIdentity(value),false);
});
test("existing additional identities are not modified or deleted",()=>{const value=user();value.identities.push({provider:"github",identity_data:{email:"student@example.com",email_verified:true}});const before=JSON.stringify(value);assert.equal(hasVerifiedGoogleIdentity(value),true);assert.equal(JSON.stringify(value),before);});
