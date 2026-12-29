import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";

// These user-provided materials have not been cleared for public distribution.
// The development server must also be bound to loopback (see the dev script).
export async function GET(request: NextRequest, context: { params: Promise<{ asset: string[] }> }) {
  const host = request.headers.get("host") || "";
  const localHost = /^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?$/i.test(host);
  if (process.env.NODE_ENV !== "development" || process.env.VERCEL || !localHost) {
    return new NextResponse(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  const { asset } = await context.params;
  const manifest = asset.length === 1 && asset[0] === "manifest.json";
  const image = asset.length === 2 && (asset[0] === "questions" || asset[0] === "mark-schemes") && /^(?:0[1-9]|[1-6]\d|7[0-8])\.png$/.test(asset[1]);
  if (!manifest && !image) return new NextResponse(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  try {
    const root = process.env.THEMITEUS_PRIVATE_TOPICAL_ROOT;
    if (!root || !path.isAbsolute(root)) throw new Error("Local content is unavailable");
    const file = await readFile(path.join(root, ...asset));
    return new NextResponse(file, { headers: { "Content-Type": manifest ? "application/json; charset=utf-8" : "image/png", "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff", "Cross-Origin-Resource-Policy": "same-origin" } });
  } catch {
    return new NextResponse(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  }
}
