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
    <div className="flex gap-8 items-start relative">
      <AnimatePresence initial={false}>
        {showFilters && <Filters />}
      </AnimatePresence>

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
        <motion.div
          layout
          transition={{
            duration: 0.5,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="grid gap-6 grid-cols-[repeat(auto-fill,minmax(280px,1fr))]"
        >
          <AnimatePresence mode="wait">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product, index) => (
                <motion.div
                  key={index}
                  layout
                  transition={{
                    layout: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
                  }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))
            ) : (
              <motion.div
                key="no-results"
                className="col-span-full text-center py-20 text-zinc-500 dark:text-zinc-400"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
              >
                <p className="text-lg">{t("home.noResults")}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ProductsGrid;
