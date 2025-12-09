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
  <div className="flex flex-col gap-3 animate-pulse">
    <div className="w-full aspect-[3/4] bg-zinc-200 dark:bg-zinc-700 rounded-xl" />

    <div className="space-y-2">
      <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-3/4" />
      <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-1/2" />
    </div>

    <div className="h-10 bg-zinc-200 dark:bg-zinc-700 rounded-lg mt-2 w-full" />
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
