"use client";
import { Download, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "../../i18n/language";

export function DownloadPdf({ slug, title, subject = "Economics", directory = "economics-pdfs", qualification = "IGCSE", filename }: { slug: string; title: string; subject?: string; directory?: string; qualification?: string; filename?: string }) {
  const { t } = useLanguage();
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  async function download() {
    setState("loading");
    try {
      const response = await fetch(`/${directory}/${slug}.pdf`);
      if (!response.ok || !(response.headers.get("content-type") || "").includes("application/pdf")) throw new Error("PDF unavailable");
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download = filename ?? (qualification === "IGCSE" ? `Themiteus-Prep-IGCSE-${subject}-${title.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "")}.pdf` : `Themiteus-Prep-${qualification}-${subject}-${slug}.pdf`);
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      setState("idle");
    } catch { setState("error"); }
  }
  return <div className="economics-download-wrap"><button className="economics-download" type="button" onClick={download} disabled={state === "loading"}>{state === "loading" ? <LoaderCircle className="economics-download-spinner" size={16} aria-hidden="true" /> : <Download size={16} aria-hidden="true" />}{t(state === "loading" ? "Preparing PDF…" : "Download PDF")}</button><span className="economics-download-error" role="status">{state === "error" ? t("Could not download the PDF. Please try again.") : ""}</span></div>;
}
