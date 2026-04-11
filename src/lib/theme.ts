export type ThemeMode = "light" | "dark";

const THEME_STORAGE_KEY = "taskflow_theme";

export function getStoredTheme(): ThemeMode | null {
  if (typeof window === "undefined" || !window.localStorage) {
    return null;
  }

  const value = window.localStorage.getItem(THEME_STORAGE_KEY);
  return value === "dark" ? "dark" : value === "light" ? "light" : null;
}

export function persistTheme(theme: ThemeMode) {
  if (typeof window === "undefined" || !window.localStorage) {
    return;
  }

  window.localStorage.setItem(THEME_STORAGE_KEY, theme);
}

export function setDocumentTheme(theme: ThemeMode) {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function getPreferredTheme(): ThemeMode {
  if (typeof window === "undefined") {
    return "light";
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function loadInitialTheme(): ThemeMode {
  const theme = getStoredTheme() ?? getPreferredTheme();
  setDocumentTheme(theme);
  return theme;
}
