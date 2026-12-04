"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { LocalizedText } from "@/types/project";

export type Language = "en" | "vi";

const LANG_STORAGE_KEY = "portfolio-lang";
const LANG_EVENT = "portfolio:lang-change";

interface I18nContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const I18nContext = createContext<I18nContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
});

function getClientLangSnapshot(): Language {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "vi" ? "vi" : "en";
  } catch {
    return "en";
  }
}

function getServerLangSnapshot(): Language {
  return "en";
}

function subscribeLang(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(LANG_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(LANG_EVENT, handler);
  };
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLang,
    getClientLangSnapshot,
    getServerLangSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((nextLang: Language) => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = nextLang;
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(LANG_EVENT));
    }
  }, []);

  const toggleLang = useCallback(() => {
    const nextLang: Language = getClientLangSnapshot() === "en" ? "vi" : "en";
    setLang(nextLang);
  }, [setLang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}

export function pickLocalized(text: LocalizedText, lang: Language): string {
  return lang === "vi" ? text.vi : text.en;
}
