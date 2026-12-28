/** Auth events are hints. Only an account change locks immediately; sign-out
 * is confirmed with the server before removing an already mounted workspace. */
export function authEventAction(event:string, verifiedOwner:string|null, eventOwner:string|null):"ignore"|"background"|"switch" {
  if(event==="INITIAL_SESSION" || event==="TOKEN_REFRESHED" || event==="USER_UPDATED")return "ignore";
  if(event==="SIGNED_IN")return verifiedOwner && (!eventOwner || eventOwner.toLowerCase()===verifiedOwner) ? "background" : "switch";
  if(event==="SIGNED_OUT")return verifiedOwner ? "background" : "ignore";
  return "ignore";
}
