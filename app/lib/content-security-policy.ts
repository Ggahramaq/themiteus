// Enforce restrictions that do not require per-render script nonces. Script and
// style enforcement remains report-only pending a nonce/caching redesign.
export const enforcedBaselineContentSecurityPolicy = [
  "base-uri 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
].join('; ');

// Report-only until production-like browser testing validates every integration.
// Next.js currently needs inline scripts/styles; a nonce-based enforced policy
// requires a separate rendering and caching review.
export const reportOnlyContentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://plugin.whydonate.com",
  "style-src 'self' 'unsafe-inline' https://plugin.whydonate.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://*.whydonate.com",
  "frame-src 'self' blob: https://*.whydonate.com https://pastpapers.papacambridge.com https://www.cambridgeinternational.org",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://*.supabase.co https://accounts.google.com",
  "frame-ancestors 'self'",
].join('; ');
