// Disposable development only. Never log environment values, responses or SDK errors.
import {createClient} from '@supabase/supabase-js';
import {pathToFileURL} from 'node:url';

const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const fail=message=>{throw new Error(message)};
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

export async function runWorkspaceApiTest(env, transport=fetch, clientFactory=createClient) {
  const names=['SUPABASE_TEST_URL','SUPABASE_TEST_ALLOWED_HOST','SUPABASE_TEST_KEY','SUPABASE_TEST_JWT_A','SUPABASE_TEST_JWT_B','SUPABASE_TEST_JWT_REVOKED','SUPABASE_TEST_USER_A','SUPABASE_TEST_USER_B'];
  if(env.THEMITEUS_DISPOSABLE_TESTS!=='1'||names.some(name=>!env[name]))fail('Disposable test configuration is incomplete');
  let url;try{url=new URL(env.SUPABASE_TEST_URL)}catch{fail('Invalid development project URL')}
  if(url.protocol!=='https:'||url.host!==env.SUPABASE_TEST_ALLOWED_HOST||!/^([a-z0-9-]+)\.supabase\.co$/i.test(url.host)||url.pathname!=='/'||url.username||url.password||url.search||url.hash)fail('Development project host does not match');
  if(!/^sb_publishable_[A-Za-z0-9_-]+$/.test(env.SUPABASE_TEST_KEY))fail('A Supabase publishable key is required');
  const a=env.SUPABASE_TEST_USER_A.toLowerCase(),b=env.SUPABASE_TEST_USER_B.toLowerCase();
  if(!uuid.test(a)||!uuid.test(b)||a===b)fail('Two different disposable user IDs are required');
  const safeFetch=(input,options={})=>{
    const target=new URL(typeof input==='string'||input instanceof URL?input:input.url);
    if(target.origin!==url.origin)fail('Unexpected request origin');
    return transport(input,{...options,redirect:'error',signal:AbortSignal.timeout(15000)});
  };
  const auth=clientFactory(url.origin,env.SUPABASE_TEST_KEY,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false},global:{fetch:safeFetch}}).auth;
  async function verified(token,owner){
    // HS tokens would make getClaims fall back to getUser, which cannot prove
    // the signature of a revoked session independently. Fail closed instead.
    let header;try{header=JSON.parse(Buffer.from(token.split('.')[0],'base64url').toString('utf8'))}catch{fail('Token header is invalid')}
    if(!['ES256','RS256'].includes(header.alg)||typeof header.kid!=='string'||!header.kid)fail('Asymmetrically signed JWT with key ID required');
    const result=await auth.getClaims(token);
    const c=result.data?.claims;
    if(result.error||!c||c.sub?.toLowerCase()!==owner||c.iss!==`${url.origin}/auth/v1`||!(c.aud==='authenticated'||(Array.isArray(c.aud)&&c.aud.includes('authenticated')))||c.role!=='authenticated'||typeof c.exp!=='number'||c.exp<=Date.now()/1000||typeof c.session_id!=='string'||!uuid.test(c.session_id)||!Array.isArray(c.amr)||!c.amr.some(x=>x?.method==='oauth'))fail('JWT validation failed');
    return c;
  }
  const tokenA=env.SUPABASE_TEST_JWT_A,tokenB=env.SUPABASE_TEST_JWT_B,revoked=env.SUPABASE_TEST_JWT_REVOKED;
  const [ca,,cr]=await Promise.all([verified(tokenA,a),verified(tokenB,b),verified(revoked,a)]);
  if(ca.session_id.toLowerCase()===cr.session_id.toLowerCase())fail('Revoked token must belong to a different session of account A');
  const [ua,ub,ur]=await Promise.all([auth.getUser(tokenA),auth.getUser(tokenB),auth.getUser(revoked)]);
  if(ua.error||ua.data.user?.id?.toLowerCase()!==a||ub.error||ub.data.user?.id?.toLowerCase()!==b)fail('Active account verification failed');
  if(!ur.error||ur.data.user||ur.error.code!=='session_not_found')fail('Revoked session was not confirmed by Supabase Auth');

  const headers=token=>({apikey:env.SUPABASE_TEST_KEY,Authorization:`Bearer ${token}`});
  const get=(id,token,extra={})=>safeFetch(new URL(`/rest/v1/learning_workspaces?user_id=eq.${id}&select=user_id,revision,data`,url),{headers:{...headers(token),...extra}});
  const object=value=>!!value&&typeof value==='object'&&!Array.isArray(value);
  async function ownRow(id,token){const res=await get(id,token);if(!res.ok)fail('Own workspace request failed');const rows=await res.json();if(!Array.isArray(rows)||rows.length!==1||typeof rows[0].user_id!=='string'||rows[0].user_id.toLowerCase()!==id||!Number.isSafeInteger(rows[0].revision)||rows[0].revision<0||!object(rows[0].data)||rows[0].data.schemaVersion!==1||!['workspace','insights','preferences','tester'].every(key=>object(rows[0].data[key]))||Buffer.byteLength(JSON.stringify(rows[0].data),'utf8')>450000)fail('Both accounts require existing, valid, small workspaces');return rows[0];}
  const rowA=await ownRow(a,tokenA),rowB=await ownRow(b,tokenB);
  for(const [id,token] of [[b,tokenA],[a,tokenB]]){const res=await get(id,token);if(!res.ok)fail('Cross-account read failed');const rows=await res.json();if(!Array.isArray(rows)||rows.length!==0)fail('Cross-account data was accessible');}
  const staleRead=await get(a,revoked);if(staleRead.ok){const rows=await staleRead.json();if(!Array.isArray(rows)||rows.length!==0)fail('Revoked session read data')}else if(![401,403].includes(staleRead.status))fail('Revoked read was inconclusive');

  // A normal CAS can mutate if the guard is missing. Verify rollback support
  // on a read-only request first and demand it strictly on every CAS request.
  const preference='tx=rollback, handling=strict';
  const probe=await get(a,tokenA,{Prefer:preference});
  if(!probe.ok||!/(?:^|,)\s*tx=rollback\s*(?:,|$)/i.test(probe.headers.get('preference-applied')??''))fail('PostgREST rollback override is unavailable; CAS tests were not sent');
  let casFailed=false;
  try {
    for(const revision of [rowA.revision,rowA.revision===0?-1:rowA.revision-1]){
      const res=await safeFetch(new URL('/rest/v1/rpc/compare_and_set_learning_workspace',url),{method:'POST',headers:{...headers(revoked),'Content-Type':'application/json',Prefer:preference},body:JSON.stringify({expected_user:a,expected_revision:revision,document:rowA.data})});
      const denial=await res.json();
      if(res.status!==403||denial?.code!=='42501')casFailed=true;
    }
  } catch {casFailed=true;}
  const [afterA,afterB]=await Promise.all([ownRow(a,tokenA),ownRow(b,tokenB)]);
  if(!equal(rowA,afterA)||!equal(rowB,afterB))fail('Workspace changed during testing; investigate concurrent activity');
  if(casFailed)fail('Revoked CAS did not return the expected database authorization denial');
  const schema=await safeFetch(new URL('/rest/v1/rpc/workspace_session_allowed',url),{method:'POST',headers:{...headers(tokenA),'Content-Type':'application/json','Content-Profile':'themiteus_private'},body:'{}'});
  let body;try{body=await schema.json()}catch{fail('Private schema response was inconclusive')}
  if(schema.status!==406||body?.code!=='PGRST106')fail('Private schema is exposed or schema denial was inconclusive');
  return 'Disposable API checks passed; no workspace changes detected.';
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  runWorkspaceApiTest(process.env).then(message=>console.log(message)).catch(()=>{console.error('Security test failed or was inconclusive. Check the documented prerequisites; no credentials were printed.');process.exitCode=1;});
}
