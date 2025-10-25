import { create } from "zustand";
import i18n from "../services/i18n";

type Theme = "light" | "dark";
type Lang = "en" | "uk";

interface SettingsState {
  theme: Theme;
  lang: Lang;
  setTheme: (theme: Theme) => void;
  setLang: (lang: Lang) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  theme: (localStorage.getItem("theme") as Theme) || "dark",
  lang: (localStorage.getItem("lang") as Lang) || "en",

  setTheme: (theme) => {
    localStorage.setItem("theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    set({ theme });
  },

  setLang: (lang) => {
    localStorage.setItem("lang", lang);
    i18n.changeLanguage(lang);
    set({ lang });
  },
}));
