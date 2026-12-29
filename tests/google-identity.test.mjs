import test from "node:test";
import assert from "node:assert/strict";
import { hasOAuthSessionClaims, hasVerifiedGoogleIdentity } from "../app/lib/supabase/identity-policy.ts";

const user = () => ({ email:"student@example.com",email_confirmed_at:"2026-01-01T00:00:00Z",identities:[{provider:"google",identity_data:{email:"student@example.com",email_verified:true}}] });
test("accepts a confirmed email backed by a verified Google identity",()=>assert.equal(hasVerifiedGoogleIdentity(user()),true));
test("rejects anonymous, unverified, missing and mismatched identities",()=>{
  for(const value of [null,{...user(),is_anonymous:true},{...user(),email_confirmed_at:null},{...user(),identities:[]},{...user(),identities:[{provider:"github",identity_data:{email:"student@example.com",email_verified:true}}]},{...user(),identities:[{provider:"google",identity_data:{email:"student@example.com",email_verified:false}}]},{...user(),identities:[{provider:"google",identity_data:{email:"other@example.com",email_verified:true}}]}])assert.equal(hasVerifiedGoogleIdentity(value),false);
});
test("linked alternative identities are refused without modifying them",()=>{const value=user();value.identities.push({provider:"github",identity_data:{email:"student@example.com",email_verified:true}});const before=JSON.stringify(value);assert.equal(hasVerifiedGoogleIdentity(value),false);assert.equal(JSON.stringify(value),before);});
test("only verified claims for an OAuth session and matching owner are accepted",()=>{
 const id="11111111-1111-4111-8111-111111111111", claims={sub:id,role:"authenticated",session_id:"aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",amr:[{method:"oauth"}]};
 assert.equal(hasOAuthSessionClaims(claims,id),true);
 for(const bad of [null,{...claims,sub:"other"},{...claims,role:"anon"},{...claims,session_id:"bad"},{...claims,amr:[{method:"password"}]},{...claims,amr:null}])assert.equal(hasOAuthSessionClaims(bad,id),false);
});
