import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import PageWrapper from "../components/PageWrapper";
import FiltersButton from "../components/features/home/FiltersButton";
import { useSearchStore } from "../stores/searchStore";
import ProductsGrid from "../components/features/home/ProductsGrid";
import { useFiltersStore } from "../stores/filtersStore";
import { productService } from "../services/api/productService";
import type { ProductFilterDto } from "../types/product";
import { useTranslation } from "react-i18next";

const HomePage = () => {
  const [showFilters, setShowFilters] = useState(false);
  const { t } = useTranslation();
  const { searchQuery } = useSearchStore();
  const { categories, minPrice, maxPrice, inStockOnly } = useFiltersStore();

  const filterParams: ProductFilterDto = {
    SearchText: searchQuery || undefined,
    Category: categories.length > 0 ? categories[0] : undefined,
    MinPrice: minPrice ?? undefined,
    MaxPrice: maxPrice ?? undefined,
    InStock: inStockOnly ? true : undefined,
    PageNumber: 1,
    PageSize: 20,
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", filterParams],
    queryFn: () => productService.getAll(filterParams),
    staleTime: 1000 * 60,
  });

  const products = data ?? [];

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
                filteredProducts={products}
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
