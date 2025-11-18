import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ChevronDown } from "lucide-react";

const Filters = () => {
  const { t } = useTranslation();

  return (
    <motion.aside
      initial={{ x: -320, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -320, opacity: 0 }}
      transition={{
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1],
      }}
      className="flex-shrink-0 absolute left-0 top-0"
      style={{ width: 300 }}
    >
      <div className="w-[300px] bg-white dark:bg-zinc-900 h-[500px] rounded-2xl shadow-xl border border-gray-200 dark:border-zinc-800 p-5 flex flex-col gap-6 overflow-y-auto">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          {t("filters.title")}
        </h3>

        <div>
          <div className="flex items-center justify-between cursor-pointer group">
            <h4 className="text-base font-medium text-gray-800 dark:text-gray-100">
              {t("filters.category")}
            </h4>
            <ChevronDown
              size={18}
              className="text-gray-500 dark:text-zinc-400 transition-transform group-hover:rotate-180"
            />
          </div>
          <ul className="mt-3 space-y-2">
            {["Strategy", "Family", "Party"].map((cat) => (
              <li key={cat} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id={cat}
                  className="accent-green-500 cursor-pointer"
                />
                <label
                  htmlFor={cat}
                  className="text-sm text-gray-700 dark:text-zinc-300 cursor-pointer"
                >
                  {cat}
                </label>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-base font-medium text-gray-800 dark:text-gray-100 mb-3">
            {t("filters.price")}
          </h4>
          <div className="flex items-center gap-3">
            <input
              type="number"
              placeholder="Min"
              className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-md px-2 py-1 text-sm text-gray-700 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <span className="text-gray-500 dark:text-zinc-400">—</span>
            <input
              type="number"
              placeholder="Max"
              className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-md px-2 py-1 text-sm text-gray-700 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        <div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="accent-green-500" />
            <span className="text-sm text-gray-700 dark:text-zinc-300">
              {t("filters.inStockOnly")}
            </span>
          </label>
        </div>

        <button className="mt-auto w-full bg-green-500 hover:bg-green-400 text-white font-medium py-2.5 rounded-lg transition-all duration-300">
          {t("filters.apply")}
        </button>
      </div>
    </motion.aside>
  );
};

export default Filters;
