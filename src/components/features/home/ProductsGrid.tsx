import { motion, AnimatePresence } from "framer-motion";
import Filters from "./Filters";
import { useTranslation } from "react-i18next";
import ProductCard from "./ProductCard";
import type { Product } from "../../../types/product";

interface ProductsGridProps {
  showFilters: boolean;
  filteredProducts: Product[];
  isLoading?: boolean;
}

const ProductSkeleton = () => (
  <div
    className="bg-white dark:bg-zinc-800 rounded-lg shadow-md overflow-hidden 
                w-full h-[350px] flex flex-col relative animate-pulse"
  >
    <div className="h-48 w-full bg-gray-200 dark:bg-zinc-700 shrink-0"></div>

    <div className="p-4 flex flex-col flex-grow">
      <div className="h-6 bg-gray-200 dark:bg-zinc-700 rounded w-3/4 mb-2" />

      <div className="space-y-1 flex-grow">
        <div className="h-4 bg-gray-200 dark:bg-zinc-700 rounded w-full" />
        <div className="h-4 bg-gray-200 dark:bg-zinc-700 rounded w-5/6" />
      </div>

      <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-200 dark:border-zinc-800">
        <div className="h-5 bg-gray-200 dark:bg-zinc-700 rounded w-1/4" />

        <div className="w-7 h-7 bg-gray-200 dark:bg-zinc-700 rounded-full" />
      </div>
    </div>
  </div>
);

const ProductsGrid = ({
  showFilters,
  filteredProducts,
  isLoading = false,
}: ProductsGridProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex items-start relative">
      <div className="sticky top-10">
        <AnimatePresence initial={false}>
          {showFilters && <Filters />}
        </AnimatePresence>
      </div>

      <motion.div
        className="w-full"
        animate={{
          paddingLeft: showFilters ? 332 : 0,
        }}
        transition={{
          duration: 0.5,
          ease: [0.4, 0, 0.2, 1],
        }}
      >
        <div className="grid gap-6 grid-cols-[repeat(auto-fill,minmax(280px,1fr))]">
          {isLoading ? (
            [...Array(8)].map((_, index) => (
              <div key={`skeleton-${index}`}>
                <ProductSkeleton />
              </div>
            ))
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-zinc-500 dark:text-zinc-400">
              <p className="text-lg">{t("home.noResults")}</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ProductsGrid;
