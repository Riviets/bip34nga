import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lang: "en" | "uk") => {
    i18n.changeLanguage(lang);
    localStorage.setItem("language", lang);
  };

  const currentLang = i18n.language || "en";
  const flag = currentLang === "uk" ? "ua" : "en";

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          className="relative flex items-center gap-2 px-3 py-1.5 rounded-full
          bg-gray-200 text-gray-900 hover:bg-gray-300
          dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700
          transition-colors duration-200 cursor-pointer border border-transparent dark:border-zinc-700"
        >
          <Globe className="w-5 h-5" />
          <span className="text-sm">{flag}</span>
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="min-w-[120px] rounded-md shadow-lg p-2 space-y-1
          bg-white border border-gray-200
          dark:bg-zinc-800 dark:border-zinc-700 z-50"
          sideOffset={8}
        >
          <DropdownMenu.Item
            onClick={() => changeLanguage("en")}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm cursor-pointer transition-colors duration-150
              ${
                currentLang === "en"
                  ? "bg-gray-100 dark:bg-zinc-700 text-green-500"
                  : "hover:bg-gray-100 dark:hover:bg-zinc-700 text-gray-900 dark:text-white"
              }`}
          >
            English
          </DropdownMenu.Item>

          <DropdownMenu.Item
            onClick={() => changeLanguage("uk")}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm cursor-pointer transition-colors duration-150
              ${
                currentLang === "uk"
                  ? "bg-gray-100 dark:bg-zinc-700 text-green-500"
                  : "hover:bg-gray-100 dark:hover:bg-zinc-700 text-gray-900 dark:text-white"
              }`}
          >
            Українська
          </DropdownMenu.Item>

          <DropdownMenu.Arrow className="fill-white dark:fill-zinc-800" />
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};

export default LanguageSwitcher;
