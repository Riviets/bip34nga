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
        <button className="flex items-center gap-2 px-3 py-1.5 bg-zinc-800 rounded-full text-white hover:bg-zinc-700 transition-colors duration-200 cursor-pointer">
          <Globe className="w-5 h-5" />
          <span>{flag}</span>
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="min-w-[120px] bg-zinc-800 border border-zinc-700 rounded-md shadow-lg p-2 space-y-1"
          sideOffset={8}
        >
          <DropdownMenu.Item
            onClick={() => changeLanguage("en")}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm cursor-pointer transition-colors duration-150
              ${
                currentLang === "en"
                  ? "bg-zinc-700 text-green-400"
                  : "hover:bg-zinc-700 text-white"
              }
            `}
          >
            en
          </DropdownMenu.Item>
          <DropdownMenu.Item
            onClick={() => changeLanguage("uk")}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm cursor-pointer transition-colors duration-150
              ${
                currentLang === "uk"
                  ? "bg-zinc-700 text-green-400"
                  : "hover:bg-zinc-700 text-white"
              }
            `}
          >
            ua
          </DropdownMenu.Item>

          <DropdownMenu.Arrow className="fill-zinc-800" />
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};

export default LanguageSwitcher;
