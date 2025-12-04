import { useState, useMemo } from "react";
import PageWrapper from "../components/PageWrapper";
import FiltersButton from "../components/features/home/FiltersButton";
import { useSearchStore } from "../stores/searchStore";
import ProductsGrid from "../components/features/home/ProductsGrid";
import { useFiltersStore } from "../stores/filtersStore";
import { useQuery } from "@tanstack/react-query";
import { productService } from "../services/api/productService";
import type { Product } from "../types/product";

const HomePage = () => {
  const [showFilters, setShowFilters] = useState(false);

  const { searchQuery } = useSearchStore();
  const { categories, minPrice, maxPrice, inStockOnly } = useFiltersStore();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["products-all"],
    queryFn: productService.getAll,
    staleTime: 1000 * 60,
  });

  const allProducts = data ?? [];

  const filteredProducts = useMemo(() => {
    let items: Product[] = [...allProducts];

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q)
      );
    }

    if (categories.length > 0) {
      items = items.filter((p) => categories.includes(p.category ?? ""));
    }

    if (minPrice !== null) {
      items = items.filter((p) => p.price >= minPrice);
    }
    if (maxPrice !== null) {
      items = items.filter((p) => p.price <= maxPrice);
    }

    if (inStockOnly) {
      items = items.filter((p) => p.stock > 0);
    }

    return items;
  }, [allProducts, searchQuery, categories, minPrice, maxPrice, inStockOnly]);

  return (
    <PageWrapper>
      <main className="py-14 transition-colors duration-300 bg-white dark:bg-zinc-800 min-h-[100vh]">
        <div className="max-w-[1260px] px-2.5 mx-auto">
          <div className="mb-6">
            <FiltersButton
              showFilters={showFilters}
              setShowFilters={setShowFilters}
            />
          </div>

          <ProductsGrid
            showFilters={showFilters}
            filteredProducts={filteredProducts}
          />
        </div>
      </main>
    </PageWrapper>
  );
};

export default HomePage;
