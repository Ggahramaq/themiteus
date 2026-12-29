import test from "node:test";
import assert from "node:assert/strict";
import {readSmallJson} from "../app/lib/supabase/request-body.ts";

test("accepts small JSON and rejects non-JSON or oversized declared bodies", async () => {
  assert.deepEqual(await readSmallJson(new Request("http://localhost", {method:"POST",headers:{"content-type":"application/json; charset=utf-8"},body:'{"name":"Student"}'})), {name:"Student"});
  await assert.rejects(readSmallJson(new Request("http://localhost", {method:"POST",headers:{"content-type":"text/plain"},body:'{}'})));
  await assert.rejects(readSmallJson(new Request("http://localhost", {method:"POST",headers:{"content-type":"application/json","content-length":"99999"},body:'{}'})));
});

test("bounds streaming requests without a content length and rejects invalid UTF-8", async () => {
  const stream = new ReadableStream({start(controller) {controller.enqueue(new Uint8Array(2000));controller.enqueue(new Uint8Array(2000));controller.close();}});
  await assert.rejects(readSmallJson(new Request("http://localhost", {method:"POST",headers:{"content-type":"application/json"},body:stream,duplex:"half"}),2048));
  await assert.rejects(readSmallJson(new Request("http://localhost", {method:"POST",headers:{"content-type":"application/json"},body:new Uint8Array([0xff])})));
});
