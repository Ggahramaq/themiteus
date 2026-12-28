"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "./i18n/language";
import { matchesScopedKey, scopedStorage } from "./lib/sync/scope";
import { persistThemeSelection } from "./lib/sync/theme-selection";

const themeEvent = "themiteus-theme-change";

function subscribe(callback: () => void) {
  function syncStoredTheme(event: StorageEvent) {
    if (matchesScopedKey(event.key, "themiteus-theme")) {
      document.documentElement.dataset.theme = event.newValue === "dark" ? "dark" : "light";
      callback();
    }
  }
  function syncScopeTheme() {
    try { document.documentElement.dataset.theme = scopedStorage.getItem("themiteus-theme") === "dark" ? "dark" : "light"; } catch { return; }
    callback();
  }
  window.addEventListener(themeEvent, callback);
  window.addEventListener("themiteus-data-scope", syncScopeTheme);
  window.addEventListener("storage", syncStoredTheme);
  return () => {
    window.removeEventListener(themeEvent, callback);
    window.removeEventListener("themiteus-data-scope", syncScopeTheme);
    window.removeEventListener("storage", syncStoredTheme);
  };
}

function isDark() {
  return document.documentElement.dataset.theme === "dark";
}

export function useIsDarkTheme() {
  return useSyncExternalStore(subscribe, isDark, () => false);
}

export default function ThemeToggle() {
  const { t } = useLanguage();
  const dark = useIsDarkTheme();

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.classList.add("theme-switching");
    root.dataset.theme = next;
    void persistThemeSelection(next).catch(() => window.dispatchEvent(new Event("themiteus-storage-failed")));
    window.dispatchEvent(new Event(themeEvent));
    window.setTimeout(() => root.classList.remove("theme-switching"), 300);
  }

  return <button className="theme-toggle" type="button" role="switch" aria-label={t("Dark mode")} aria-checked={dark} onClick={toggleTheme}>
    <span className="theme-toggle-track" aria-hidden="true"><span className="theme-toggle-thumb" /><Sun className="theme-toggle-sun" size={15} strokeWidth={1.8} /><Moon className="theme-toggle-moon" size={15} strokeWidth={1.8} /></span>
  </button>;
}
