import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('privacy notice covers the existing data flows in all supported languages',()=>{
 const page=readFileSync(new URL('../app/privacy/privacy-notice.tsx',import.meta.url),'utf8');
 for(const language of ['en','ru','az'])assert.match(page,new RegExp(`\\n ${language}:\\{`));
 for(const provider of ['Google','Supabase','Resend','Vercel'])assert.ok(page.split(provider).length>=4,provider);
 assert.match(page,/lang=\{language\}/);
 const footer=readFileSync(new URL('../app/landing-page.tsx',import.meta.url),'utf8');assert.match(footer,/href="\/privacy"/);
});
