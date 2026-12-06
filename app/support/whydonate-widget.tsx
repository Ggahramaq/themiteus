"use client";

import { useEffect, useState } from "react";

type WidgetKind = "donation" | "donors";
const assets: Record<WidgetKind, { stylesheet: string; script: string }> = {
  donation: { stylesheet: "https://plugin.whydonate.com/wdplugin-style.css", script: "https://plugin.whydonate.com/wp_styling.js" },
  donors: { stylesheet: "https://plugin.whydonate.com/wp_styling_donor_list.css", script: "https://plugin.whydonate.com/wp_styling_donor_list.js" },
};

export default function WhyDonateWidget({ kind, title, loading, unavailable }: { kind: WidgetKind; title: string; loading: string; unavailable: string }) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  useEffect(() => {
    let active = true;
    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = assets[kind].stylesheet;
    const script = document.createElement("script");
    script.src = assets[kind].script;
    script.async = true;
    script.onload = () => { if (active) setStatus("loaded"); };
    script.onerror = () => { if (active) setStatus("error"); };
    document.head.appendChild(style);
    // The React-rendered target is present before the provider script executes.
    document.body.appendChild(script);
    return () => {
      active = false;
      script.onload = null;
      script.onerror = null;
      script.remove();
      style.remove();
    };
  }, [kind]);

  return <div className={`support-widget support-widget-${kind}`} role="region" aria-label={title}>
    {kind === "donation"
      ? <div><div id="widget-here-JkghT" className="widget-here" data-shortcode="JkghT" data-lang="auto" {...{ value: "donation-widget" }} /></div>
      : <div style={{ all: "unset" }}><div id="donor-list-widget-DnyNT" className="donor-list-widget-here" data-shortcode="DnyNT" /></div>}
    {status !== "loaded" && <p className="support-widget-status" role="status">{status === "loading" ? loading : unavailable}</p>}
  </div>;
}
