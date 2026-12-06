"use client";

import { useEffect, useRef, useState } from "react";

type WidgetKind = "donation" | "donors";
const widgets: Record<WidgetKind, { id: string; stylesheet: string; script: string; markup: string; minimum: number }> = {
  donation: { id: "widget-here-JkghT", stylesheet: "https://plugin.whydonate.com/wdplugin-style.css", script: "https://plugin.whydonate.com/wp_styling.js", markup: '<div id="widget-here-JkghT" class="widget-here" data-shortcode="JkghT" data-lang="auto" value="donation-widget"></div>', minimum: 520 },
  donors: { id: "donor-list-widget-DnyNT", stylesheet: "https://plugin.whydonate.com/wp_styling_donor_list.css", script: "https://plugin.whydonate.com/wp_styling_donor_list.js", markup: '<div style="all: unset;"><div id="donor-list-widget-DnyNT" class="donor-list-widget-here" data-shortcode="DnyNT"></div></div>', minimum: 220 },
};

// Each frame owns a fresh document, so the official scripts run after their target
// exists on every mount. Provider CSS is contained within that document.
function documentFor(kind: WidgetKind) {
  const widget = widgets[kind];
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="${widget.stylesheet}"><style>html,body{margin:0;padding:0;width:100%;background:#fff}body{overflow-x:hidden}</style></head><body>${widget.markup}<script src="${widget.script}"></script></body></html>`;
}

export default function WhyDonateWidget({ kind, title, loading, unavailable }: { kind: WidgetKind; title: string; loading: string; unavailable: string }) {
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");
  const [height, setHeight] = useState(widgets[kind].minimum);
  const cleanup = useRef<(() => void) | null>(null);
  useEffect(() => {
    const timeout = window.setTimeout(() => setStatus(previous => previous === "ready" ? previous : "unavailable"), 20000);
    return () => { window.clearTimeout(timeout); cleanup.current?.(); };
  }, []);

  function onLoad(event: React.SyntheticEvent<HTMLIFrameElement>) {
    cleanup.current?.();
    const frame = event.currentTarget;
    let doc: Document | null;
    try { doc = frame.contentDocument; } catch { return; }
    if (!doc?.body) return;
    const target = doc.getElementById(widgets[kind].id);
    if (!target) return;
    const body = doc.body;
    const refresh = () => {
      // A late provider response can replace the neutral fallback.
      if (target.childElementCount > 0) setStatus("ready");
      const bounds = body.getBoundingClientRect();
      setHeight(Math.max(widgets[kind].minimum, Math.ceil(bounds.height), target.scrollHeight));
    };
    const observer = new MutationObserver(refresh);
    observer.observe(body, { childList: true, subtree: true, attributes: true });
    const resize = new ResizeObserver(refresh);
    resize.observe(body);
    resize.observe(target);
    refresh();
    cleanup.current = () => { observer.disconnect(); resize.disconnect(); };
  }

  return <div className={`support-widget support-widget-${kind}`}>
    <iframe title={title} srcDoc={documentFor(kind)} onLoad={onLoad} style={{ height }} />
    {status !== "ready" && <p className="support-widget-status" role="status">{status === "loading" ? loading : unavailable}</p>}
  </div>;
}
