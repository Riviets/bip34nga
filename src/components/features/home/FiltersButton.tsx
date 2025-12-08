import { SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";

interface FiltersButtonProps {
  showFilters: boolean;
  setShowFilters: (value: boolean) => void;
}

const FiltersButton = ({ showFilters, setShowFilters }: FiltersButtonProps) => {
  return (
    <button
      onClick={() => setShowFilters(!showFilters)}
      className={`flex items-center justify-center z-10 w-12 h-12 rounded-full shadow-lg cursor-pointer
                transition-all duration-300 ease-in-out
                ${
                  showFilters
                    ? "bg-green-700 hover:bg-green-600 text-white"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-700 dark:bg-zinc-900 dark:hover:bg-zinc-700 dark:text-white"
                }
                hover:scale-110 hover:shadow-xl active:scale-95`}
      aria-label="Toggle filters"
    >
      <motion.div
        animate={{ rotate: showFilters ? 0 : 180 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <SlidersHorizontal className="w-5 h-5" />
      </motion.div>
    </button>
  );
};

export default FiltersButton;
