
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  dictionaries,
  STORAGE_KEYS,
  type Dict,
  type Lang,
  type Theme,
} from "@/lib/i18n";

type Prefs = {
  theme: Theme;
  lang: Lang;
  t: Dict;
  toggleTheme: () => void;
  setLang: (lang: Lang) => void;
};

const PreferencesContext = createContext<Prefs | null>(null);

export function PreferencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<Theme>("light");
  const [lang, setLangState] = useState<Lang>("fr");

  // Synchronisation initiale avec les préférences enregistrées.
  useEffect(() => {
    const root = document.documentElement;

    try {
      const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
      const savedLang = localStorage.getItem(STORAGE_KEYS.lang);

      const initialTheme: Theme =
        savedTheme === "light" || savedTheme === "dark"
          ? savedTheme
          : "light";

      const initialLang: Lang =
        savedLang === "en" || savedLang === "fr"
          ? savedLang
          : root.lang === "en"
            ? "en"
            : "fr";

      setTheme(initialTheme);
      setLangState(initialLang);

      root.classList.toggle("dark", initialTheme === "dark");
      root.lang = initialLang;
    } catch {
      const initialTheme: Theme = root.classList.contains("dark")
        ? "dark"
        : "light";

      setTheme(initialTheme);
      setLangState(root.lang === "en" ? "en" : "fr");
    }
  }, []);

  // Changement de thème.
  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next: Theme =
        current === "dark" ? "light" : "dark";

      document.documentElement.classList.toggle(
        "dark",
        next === "dark"
      );

      try {
        localStorage.setItem(STORAGE_KEYS.theme, next);
      } catch {
        // Le thème reste utilisable même si le stockage est indisponible.
      }

      return next;
    });
  }, []);

  // Changement de langue.
  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;

    try {
      localStorage.setItem(STORAGE_KEYS.lang, next);
    } catch {
      // La traduction reste fonctionnelle sans stockage local.
    }
  }, []);

  const t = dictionaries[lang];

  const value = useMemo(
    () => ({
      theme,
      lang,
      t,
      toggleTheme,
      setLang,
    }),
    [theme, lang, t, toggleTheme, setLang]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePrefs() {
  const context = useContext(PreferencesContext);

  if (!context) {
    throw new Error(
      "usePrefs doit être utilisé dans PreferencesProvider."
    );
  }

  return context;
}
