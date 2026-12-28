/** Authentication is deliberately restricted to the local development server. */
export function isLocalAuthTest(origin: string): boolean {
  return process.env.NODE_ENV === "development" && process.env.THEMITEUS_LOCAL_AUTH_TEST === "1" && origin === "http://localhost:3000";
}
