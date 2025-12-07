import { motion, AnimatePresence } from "framer-motion";
import Filters from "./Filters";
import { useTranslation } from "react-i18next";
import ProductCard from "./ProductCard";
import type { Product } from "../../../types/product";

interface ProductsGridProps {
  showFilters: boolean;
  filteredProducts: Product[];
}

const ProductsGrid = ({ showFilters, filteredProducts }: ProductsGridProps) => {
  const { t } = useTranslation();
  return (
    <div className="flex items-start relative">
      <div className="sticky z-10 top-10">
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
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <div key={index}>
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
