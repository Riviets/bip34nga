import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ThemeSwitcher from "../../ThemeSwithcer";
import LanguageSwitcher from "../i18n/LanguageSwitcher";
import Logo from "./Logo";
import Navigation from "./Navigation";
import Searchbar from "./Searchbar";

const Header = () => {
  const { t } = useTranslation();
  const isAuthenticated = !!localStorage.getItem("authToken");

  return (
    <header className="bg-white dark:bg-zinc-900 w-full py-4">
      <div className="max-w-[1300px] mx-auto px-2.5 flex justify-between items-center">
        <div className="flex items-center justify-between min-w-[180px]">
          <Logo />
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
        <Searchbar />
        <Navigation isAuthenticated={isAuthenticated} />
      </div>
    </header>
  );
};

export default Header;
