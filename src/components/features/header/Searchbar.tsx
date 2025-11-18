import { useTranslation } from "react-i18next";
import { X, Search } from "lucide-react";
import { useSearchStore } from "../../../stores/searchStore";
import { useProducts } from "../../../hooks/useProducts";

const SearchBar = () => {
  const { t } = useTranslation();
  const { searchQuery, setSearchQuery } = useSearchStore();

  const { isFetching } = useProducts({ text: searchQuery });

  return (
    <div className="relative w-[500px]">
      <Search
        size={18}
        strokeWidth={2}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400"
      />

      <input
        type="text"
        placeholder={t("search.placeholder")}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className={`
          w-full rounded-md py-2 pl-10 pr-10 text-sm
          transition-all duration-300 ease-in-out
          bg-white text-zinc-900 placeholder:text-zinc-500
          border border-zinc-300
          focus:outline-none focus:ring-2 focus:ring-zinc-400
          dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-400
          dark:border-zinc-700 dark:focus:ring-zinc-600
          ${isFetching ? "opacity-80" : ""}
        `}
      />

      {searchQuery && (
        <button
          onClick={() => setSearchQuery("")}
          aria-label={t("search.clear")}
          className="
            cursor-pointer absolute right-3 top-1/2 -translate-y-1/2
            text-zinc-500 hover:text-zinc-700
            dark:text-zinc-400 dark:hover:text-zinc-200
            transition-colors
          "
        >
          <X size={18} strokeWidth={2} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
