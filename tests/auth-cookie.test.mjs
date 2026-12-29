import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";
if (!process.env.THEMITEUS_AUTH_BUILD) throw Error("Set THEMITEUS_AUTH_BUILD to the compiled auth module directory");
const { prepareAuthCallback } = (await import(pathToFileURL(path.join(process.env.THEMITEUS_AUTH_BUILD,"return-cookie.js")).href)).default;
test("uses exact allowed callback and stores only a local return path",()=>{globalThis.document={cookie:""};globalThis.window={location:{origin:"http://localhost:3000"}};try{assert.equal(prepareAuthCallback("/dashboard?tab=plan"),"http://localhost:3000/auth/callback");assert.match(document.cookie,/^themiteus_auth_next=%2Fdashboard%3Ftab%3Dplan;/);assert.equal(prepareAuthCallback("//evil.example"),"http://localhost:3000/auth/callback");assert.match(document.cookie,/^themiteus_auth_next=%2Fdashboard;/);}finally{delete globalThis.document;delete globalThis.window;}});
test("HTTPS return cookies are secure without breaking localhost",()=>{globalThis.document={cookie:""};globalThis.window={location:{origin:"https://themiteus.study",protocol:"https:"}};try{assert.equal(prepareAuthCallback("/dashboard"),"https://themiteus.study/auth/callback");assert.match(document.cookie,/; Secure$/);window.location={origin:"http://localhost:3000",protocol:"http:"};prepareAuthCallback("/dashboard");assert.doesNotMatch(document.cookie,/; Secure$/);}finally{delete globalThis.document;delete globalThis.window;}});
