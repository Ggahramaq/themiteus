import test from 'node:test';
import assert from 'node:assert/strict';
import {runWorkspaceApiTest} from '../supabase/tests/manual_workspace_api.mjs';

const a='11111111-1111-4111-8111-111111111111',b='22222222-2222-4222-8222-222222222222';
const sa='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',sb='bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',sr='cccccccc-cccc-4ccc-8ccc-cccccccccccc';
const token=n=>`${Buffer.from(JSON.stringify({alg:'ES256',kid:'test'})).toString('base64url')}.${n}.signature`;
function fixture(){
 const env={THEMITEUS_DISPOSABLE_TESTS:'1',SUPABASE_TEST_URL:'https://test-project.supabase.co',SUPABASE_TEST_ALLOWED_HOST:'test-project.supabase.co',SUPABASE_TEST_KEY:'sb_publishable_example',SUPABASE_TEST_JWT_A:token('a'),SUPABASE_TEST_JWT_B:token('b'),SUPABASE_TEST_JWT_REVOKED:token('revoked'),SUPABASE_TEST_USER_A:a,SUPABASE_TEST_USER_B:b};
 const claims=(sub,session_id)=>({sub,session_id,iss:'https://test-project.supabase.co/auth/v1',aud:'authenticated',role:'authenticated',exp:Math.floor(Date.now()/1000)+3600,amr:[{method:'oauth'}]});
 const values={[token('a')]:claims(a,sa),[token('b')]:claims(b,sb),[token('revoked')]:claims(a,sr)};
 const state={rollback:true,revoked:true,schema:true,missingB:false,mutateAfter:false,reads:0,cas:0,casBodies:[],redirects:[]};
 const client=()=>({auth:{getClaims:async(t)=>({data:{claims:values[t]},error:null}),getUser:async(t)=>t===token('revoked')&&state.revoked?{data:{user:null},error:{code:'session_not_found'}}:{data:{user:{id:values[t]?.sub}},error:null}}});
 const request=async(input,opts)=>{state.redirects.push(opts.redirect);const u=new URL(input);const auth=opts.headers.Authorization.slice(7);let rows;
  if(u.pathname.endsWith('/learning_workspaces')){state.reads++;const id=u.searchParams.get('user_id').slice(3);const owner=values[auth].sub;rows=id===owner&&auth!==token('revoked')&&!(state.missingB&&id===b)?[{user_id:id,revision:id===a?2:4,data:{schemaVersion:1,workspace:{},insights:{},preferences:{},tester:{}}}]:[];if(state.mutateAfter&&state.cas===2&&id===a&&rows.length)rows[0].revision++;return Response.json(rows,{headers:opts.headers.Prefer&&state.rollback?{'Preference-Applied':'tx=rollback'}:{}});}
  if(opts.headers['Content-Profile']==='themiteus_private')return Response.json({code:state.schema?'PGRST106':'OTHER'},{status:406});
  state.cas++;state.casBodies.push(JSON.parse(opts.body));assert.equal(opts.headers.Prefer,'tx=rollback, handling=strict');return Response.json({code:'42501'},{status:403});
 };
 return {env,state,values,client,request};
}
test('checks two workspaces and denies revoked CAS without forwarding redirects',async()=>{const f=fixture();await runWorkspaceApiTest(f.env,f.request,f.client);assert.equal(f.state.cas,2);assert.deepEqual(f.state.casBodies.map(x=>x.expected_revision),[2,1]);assert.ok(f.state.casBodies.every(x=>x.expected_user===a&&x.document.schemaVersion===1));assert.ok(f.state.redirects.every(x=>x==='error'));});
test('rejects secret keys and unconfirmed revoked sessions',async()=>{const f=fixture();f.env.SUPABASE_TEST_KEY='sb_secret_no';await assert.rejects(runWorkspaceApiTest(f.env,f.request,f.client));f.env.SUPABASE_TEST_KEY='sb_publishable_example';f.state.revoked=false;await assert.rejects(runWorkspaceApiTest(f.env,f.request,f.client));assert.equal(f.state.cas,0);});
test('rejects wrong owners, same session, expired tokens and missing rollback support',async()=>{for(const change of [f=>f.values[token('revoked')].sub=b,f=>f.values[token('revoked')].session_id=sa,f=>f.values[token('revoked')].exp=1,f=>f.state.rollback=false]){const f=fixture();change(f);await assert.rejects(runWorkspaceApiTest(f.env,f.request,f.client));assert.equal(f.state.cas,0);}});
test('requires existing rows, explicit schema denial and unchanged data',async()=>{for(const change of [f=>f.state.schema=false,f=>f.state.missingB=true,f=>f.state.mutateAfter=true]){const f=fixture();change(f);await assert.rejects(runWorkspaceApiTest(f.env,f.request,f.client));}});
