import { useSearchStore } from "../../../stores/searchStore";
import { useTranslation } from "react-i18next";

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useSearchStore();
  const { t } = useTranslation();

  return (
    <input
      type="text"
      placeholder={t("search.placeholder")}
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      className="
        w-[500px]
        rounded-md
        py-2 px-4
        text-sm
        transition-all duration-300 ease-in-out
        bg-white text-zinc-900 placeholder:text-zinc-500
        border border-zinc-300
        focus:outline-none focus:ring-2 focus:ring-zinc-400
        dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-400
        dark:border-zinc-700 dark:focus:ring-zinc-600
      "
    />
  );
};

export default SearchBar;
