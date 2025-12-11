import PageWrapper from "../components/PageWrapper";
import { useTranslation } from "react-i18next";
import { useWishlist } from "../hooks/useWishlist";
import ProductCard from "../components/features/home/ProductCard";
import type { Product } from "../types/product";

const WishlistPage = () => {
  const { t } = useTranslation();
  const { wishlist, isLoading } = useWishlist();

  return (
    <PageWrapper>
      <main className="py-16 px-4 text-gray-900 dark:text-white transition-colors duration-300">
        <div className="max-w-[1200px] mx-auto space-y-12">
          <section className="text-center space-y-4">
            <h1 className="text-4xl font-bold">{t("wishlist.title")}</h1>
            <p className="text-gray-600 dark:text-zinc-300 text-lg transition-colors">
              {t("wishlist.subtitle")}
            </p>
          </section>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
              {[...Array(4)].map((_, index) => (
                <div key={`skeleton-${index}`} className="animate-pulse">
                  <div className="bg-zinc-200 dark:bg-zinc-700 rounded-lg h-[350px]" />
                </div>
              ))}
            </div>
          ) : !wishlist?.items || wishlist.items.length === 0 ? (
            <p className="text-center text-gray-600 dark:text-zinc-400 text-lg">
              {t("wishlist.empty")}
            </p>
          ) : (
            <section
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
                         gap-6 sm:gap-8"
            >
              {wishlist.items.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </section>
          )}
        </div>
      </main>
    </PageWrapper>
  );
};

export default WishlistPage;
