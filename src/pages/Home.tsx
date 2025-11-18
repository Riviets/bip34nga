import { useState, useMemo } from "react";
import PageWrapper from "../components/PageWrapper";
import FiltersButton from "../components/features/home/FiltersButton";
import { useSearchStore } from "../stores/searchStore";
import ProductsGrid from "../components/features/home/ProductsGrid";
import { useProducts } from "../hooks/useProducts";
import type { Product } from "../types/product";
import Filters from "../components/features/home/Filters";

const HomePage = () => {
  const [showFilters, setShowFilters] = useState(false);
  const { searchQuery } = useSearchStore();
  const { data, isLoading, isError } = useProducts();

  const filteredProducts = useMemo(() => {
    const allProducts = data?.products ?? [];
    const query = searchQuery.trim().toLowerCase();
    if (!query) return allProducts;

    return allProducts.filter(
      (product: Product) =>
        product.name.toLowerCase().includes(query) ||
        product.description?.toLowerCase().includes(query)
    );
  }, [searchQuery, data]);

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
          {/* {isLoading ? (
            <p className="text-center text-zinc-500 dark:text-zinc-400 py-10">
              Loading...
            </p>
          ) : isError ? (
            <p className="text-center text-red-500 py-10">
              Failed to load products.
            </p>
          ) : ( */}
          <ProductsGrid
            showFilters={showFilters}
            filteredProducts={filteredProducts}
          />
          {/* )} */}
        </div>
      </main>
    </PageWrapper>
  );
};

export default HomePage;
