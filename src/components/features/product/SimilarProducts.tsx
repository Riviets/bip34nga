import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { productService } from "../../../services/api/productService";
import ProductCard from "../home/ProductCard";

interface SimilarProductsProps {
  productId: number;
}

export const SimilarProducts = ({ productId }: SimilarProductsProps) => {
  const { t } = useTranslation();

  const { data: similarProducts, isLoading } = useQuery({
    queryKey: ["similarProducts", productId],
    queryFn: () => productService.getSimilar(productId, 4),
  });

  if (!similarProducts || similarProducts.length === 0) return null;

  return (
    <div className="mt-16 mb-12">
      <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-6">
        {t("product.similarProducts")}
      </h2>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zinc-900 dark:border-white"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {similarProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
