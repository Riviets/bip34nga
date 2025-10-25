import { Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full border border-transparent
        bg-gray-200 hover:bg-gray-300 text-gray-900
        dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-white
        transition-all duration-200 shadow-sm cursor-pointer"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-yellow-400 transition-transform duration-300 hover:rotate-90" />
      ) : (
        <Moon className="w-5 h-5 text-blue-500 transition-transform duration-300 hover:-rotate-12" />
      )}
    </button>
  );
};

export default ThemeSwitcher;
