"use client";

import { Moon, Sun } from "lucide-react";
import { usePrefs } from "@/components/Preferences";

export default function Controls() {
  const { theme, lang, setLang, toggleTheme } = usePrefs();
  const isDark = theme === "dark";

  return (
    <div className="flex items-center gap-3">
      <div
        className="flex items-center rounded-full border border-line bg-surface p-1"
        role="group"
        aria-label="Choisir la langue"
      >
        {(["fr", "en"] as const).map((language) => {
          const isActive = lang === language;

          return (
            <button
              key={language}
              type="button"
              onClick={() => setLang(language)}
              aria-pressed={isActive}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold uppercase transition-all duration-200 ${
                isActive
                  ? "bg-[var(--brand)] text-white shadow-sm"
                  : "text-muted-ink hover:text-ink"
              }`}
            >
              {language}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Activer le thème clair" : "Activer le thème sombre"}
        title={isDark ? "Thème clair" : "Thème sombre"}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-muted-ink hover:text-[var(--brand)]"
      >
        {isDark ? <Sun size={16} /> : <Moon size={16} />}
      </button>
    </div>
  );
}
