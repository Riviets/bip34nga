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
      className="bg-white w-[500px] rounded-md text-black placeholder:text-zinc-600 py-2 px-4"
    />
  );
};

export default SearchBar;
