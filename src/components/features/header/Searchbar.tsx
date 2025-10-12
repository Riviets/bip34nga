import { useSearchStore } from "../../../stores/searchStore";

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useSearchStore();

  return (
    <input
      type="text"
      placeholder="Search..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      className="bg-white w-[500px] rounded-md text-black placeholder:text-zinc-600 py-2 px-4"
    />
  );
};

export default SearchBar;
