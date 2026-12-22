import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const readTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.body.dataset.theme = theme;
  try {
    localStorage.setItem("steward-theme", theme);
  } catch {
    // Storage can be blocked. The choice then lasts for this page only.
  }
}

export const toggleTheme = () => setTheme(readTheme() === "dark" ? "light" : "dark");

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/** The site's theme. Pages are prerendered in light. */
export const useTheme = () => useSyncExternalStore(subscribe, readTheme, (): Theme => "light");
