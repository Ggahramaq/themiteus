"use client";
import { createBrowserSupabase } from "../supabase/browser";
import { accountAdapter } from "./workspace-adapter";
import { createSupabaseGateway, syncAccount } from "./cloud";
import { scopedStorage, scopeIdentity } from "./scope";

let selection = 0;
let queue: Promise<void> = Promise.resolve();

/** Persist an explicit choice on public pages, where the workspace boundary is not mounted. */
export function persistThemeSelection(theme: "light" | "dark"): Promise<void> {
  const serial = ++selection;
  const initialScope = scopeIdentity();
  queue = queue.catch(() => {}).then(async () => {
    if (serial !== selection) return;
    let scope = scopeIdentity();
    if (initialScope.startsWith("account:") && scope !== initialScope) return;
    if (scope === "locked") throw new Error("Account is being verified");
    if (scope.startsWith("account:")) { scopedStorage.setItem("themiteus-theme", theme); return; }

    const config = await fetch("/api/auth/config", { cache:"no-store" });
    if (!config.ok) throw new Error("Unable to verify account");
    const enabled = (await config.json()).enabled === true;
    if (serial !== selection) return;
    if (!enabled) { if (scopeIdentity() === "guest") scopedStorage.setItem("themiteus-theme", theme); return; }

    const response = await fetch("/api/account", { cache:"no-store" });
    const account = await response.json() as {status?:string; id?:string};
    if (serial !== selection) return;
    if (response.status === 401 && account.status === "signed_out") {
      if (scopeIdentity() === "guest") scopedStorage.setItem("themiteus-theme", theme);
      return;
    }
    if (!response.ok || account.status !== "signed_in" || typeof account.id !== "string") throw new Error("Unable to verify account");
    const owner = account.id.toLowerCase();
    scope = scopeIdentity();
    if (scope === `account:${owner}`) { scopedStorage.setItem("themiteus-theme", theme); return; }
    if (scope !== "guest" || !navigator.locks) throw new Error("Account changed or locking unavailable");

    // Give this public-page write its own recoverable queue. The normal workspace
    // synchronization drains it later if a network failure or conflict occurs.
    const slot = crypto.randomUUID();
    await navigator.locks.request(`themiteus-sync:${owner}:${slot}`, async () => {
      const gateway = createSupabaseGateway(createBrowserSupabase());
      const adapter = accountAdapter(localStorage, () => {}, slot);
      await adapter.initialize(owner, gateway);
      const verified = await fetch("/api/account", {cache:"no-store"});
      const latest = await verified.json() as {status?:string; id?:string};
      if (serial !== selection) return;
      if (!verified.ok || latest.status !== "signed_in" || latest.id?.toLowerCase() !== owner) throw new Error("Account changed");
      scope = scopeIdentity();
      if (scope === `account:${owner}`) { scopedStorage.setItem("themiteus-theme", theme); return; }
      if (scope !== "guest") throw new Error("Account changed");
      adapter.set(owner, "themiteus-theme", theme);
      await syncAccount(owner, adapter.copies, gateway);
    });
  });
  return queue;
}
