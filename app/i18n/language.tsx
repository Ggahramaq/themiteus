"use client";

import { useEffect, useSyncExternalStore } from "react";
import en from "./en";
import ru from "./ru";
import az from "./az";

export type Language = "en" | "ru" | "az";
const dictionaries: Record<Language, Record<string, string>> = { en, ru, az };
const key = "themiteus-language";
const eventName = "themiteus-language-change";
let sessionLanguage: Language = "en";

function valid(value: string | null): value is Language {
  return value === "en" || value === "ru" || value === "az";
}

function getLanguage(): Language {
  try {
    const saved = localStorage.getItem(key);
    return valid(saved) ? saved : sessionLanguage;
  } catch { return sessionLanguage; }
}

function subscribe(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === key || event.key === null) {
      sessionLanguage = valid(event.newValue) ? event.newValue : "en";
      callback();
    }
  };
  window.addEventListener(eventName, callback);
  window.addEventListener("storage", onStorage);
  return () => { window.removeEventListener(eventName, callback); window.removeEventListener("storage", onStorage); };
}

export function setLanguage(language: Language) {
  sessionLanguage = language;
  try { localStorage.setItem(key, language); } catch { /* Retain the preference for this session. */ }
  document.documentElement.lang = language;
  window.dispatchEvent(new Event(eventName));
}

export function useLanguage() {
  const language = useSyncExternalStore(subscribe, getLanguage, () => "en" as Language);
  return { language, t: (text: string) => dictionaries[language][text] ?? text };
}

export function Translate({ text }: { text: string }) {
  const { t } = useLanguage();
  return t(text);
}

export function LanguageDocument() {
  const { language } = useLanguage();
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  return null;
}
