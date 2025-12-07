import PageWrapper from "../components/PageWrapper";
import { useTranslation } from "react-i18next";
import { useWishlistStore } from "../stores/wishlistStore";
import ProductCard from "../components/features/home/ProductCard";
import type { Product } from "../types/product";

const WishlistPage = () => {
  const { t } = useTranslation();
  const { items } = useWishlistStore();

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

          {items.length === 0 ? (
            <p className="text-center text-gray-600 dark:text-zinc-400 text-lg">
              {t("wishlist.empty")}
            </p>
          ) : (
            <section
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
                         gap-6 sm:gap-8"
            >
              {items.map((product: Product) => (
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
