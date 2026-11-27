"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { setLanguage, useLanguage, type Language } from "./i18n/language";

const languages: { code: Language; name: string }[] = [
  { code: "en", name: "English" },
  { code: "ru", name: "Русский" },
  { code: "az", name: "Azərbaycan dili" },
];

export default function LanguageSelector() {
  const { language, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const options = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape" && open) { event.preventDefault(); event.stopPropagation(); setOpen(false); trigger.current?.focus(); return; }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const current = options.current.indexOf(document.activeElement as HTMLButtonElement);
    const next = event.key === "Home" ? 0 : event.key === "End" ? languages.length - 1 : event.key === "ArrowDown" ? (current + 1) % languages.length : (current <= 0 ? languages.length - 1 : current - 1);
    setOpen(true);
    requestAnimationFrame(() => options.current[next]?.focus());
  }

  return <div className="language-selector" ref={root} onKeyDown={onKeyDown} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <button ref={trigger} className="language-trigger" type="button" aria-label={`${t("Language")}: ${language.toUpperCase()}`} aria-expanded={open} aria-controls="language-options" onClick={() => setOpen(!open)}>
      <Globe size={17} aria-hidden="true" /><span>{language.toUpperCase()}</span><ChevronDown size={13} aria-hidden="true" />
    </button>
    {open && <div id="language-options" className="language-options" role="group" aria-label={t("Language")}>
      {languages.map(({ code, name }, index) => <button key={code} ref={(node) => { options.current[index] = node; }} type="button" className="language-option" aria-pressed={language === code} onClick={() => { setLanguage(code); setOpen(false); trigger.current?.focus(); }}>
        <span lang={code}>{name}</span><span className="language-option-code">{code.toUpperCase()}</span>{language === code && <Check size={16} aria-hidden="true" />}
      </button>)}
    </div>}
  </div>;
}
