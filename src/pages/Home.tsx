import { useState, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import PageWrapper from "../components/PageWrapper";
import FiltersButton from "../components/features/home/FiltersButton";
import { useSearchStore } from "../stores/searchStore";
import ProductsGrid from "../components/features/home/ProductsGrid";
import { useFiltersStore } from "../stores/filtersStore";
import { productService } from "../services/api/productService";
import type { Product } from "../types/product";
import { useTranslation } from "react-i18next";

const HomePage = () => {
  const [showFilters, setShowFilters] = useState(false);
  const { t } = useTranslation();
  const { searchQuery } = useSearchStore();
  const { categories, minPrice, maxPrice, inStockOnly } = useFiltersStore();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["products"],
    queryFn: () => productService.getAll({ PageNumber: 1, PageSize: 100 }),
    staleTime: 1000 * 60,
  });

  const filteredProducts = useMemo(() => {
    if (!data) return [];

    let result: Product[] = data;

    if (categories.length > 0) {
      result = result.filter((product) =>
        product.categories.some((cat) => categories.includes(cat))
      );
    }

    if (minPrice !== null) {
      result = result.filter((product) => product.price >= minPrice);
    }

    if (maxPrice !== null) {
      result = result.filter((product) => product.price <= maxPrice);
    }

    if (inStockOnly) {
      result = result.filter((product) => product.isInStock);
    }

    if (searchQuery.trim()) {
      const searchLower = searchQuery.toLowerCase().trim();
      result = result.filter((product) =>
        product.name.toLowerCase().includes(searchLower)
      );
    }

    return result;
  }, [data, categories, minPrice, maxPrice, inStockOnly, searchQuery]);

  return (
    <PageWrapper>
      <main className="py-14 transition-colors duration-300 bg-white dark:bg-zinc-800 min-h-[100vh]">
        <div className="max-w-[1260px] px-2.5 mx-auto">
          <div className="mb-6 sticky top-10 z-20 -ml-5">
            <FiltersButton
              showFilters={showFilters}
              setShowFilters={setShowFilters}
            />
          </div>

          <div className="-mr-10 ml-10">
            {isError ? (
              <div className="text-red-500">{t("errors.noProducts")}</div>
            ) : (
              <ProductsGrid
                showFilters={showFilters}
                filteredProducts={filteredProducts}
                isLoading={isLoading}
              />
            )}
          </div>
        </div>
      </main>
    </PageWrapper>
  );
};

export default HomePage;
