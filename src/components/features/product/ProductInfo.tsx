import { Flag, Star, Gift, Percent, Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useWishlist } from "../../../hooks/useWishlist";
import type { Product } from "../../../types/product";

interface ProductInfoProps {
  product: {
    id: number;
    name: string;
    description: string | null;
    price: number;
    isInStock: boolean;
    rating: number;
    categories: string[];
    bonusRate: number;
    maxBonusPaymentPercent: number;
    imageUrl?: string;
    stockQuantity?: number;
  };
  quantity: number;
  bonusAmount: string;
  onReportClick: () => void;
}

export const ProductInfo = ({
  product,
  quantity,
  bonusAmount,
  onReportClick,
}: ProductInfoProps) => {
  const { t } = useTranslation();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  const handleToggleWishlist = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await toggleWishlist(product as Product);
    } catch (error) {
      console.error("Failed to toggle wishlist:", error);
    }
  };

  return (
    <div className="relative flex flex-col gap-6">
      <div className="absolute top-0 right-4 flex gap-2 z-10">
        <button
          onClick={handleToggleWishlist}
          title={
            inWishlist
              ? t("wishlist.removeFromWishlist")
              : t("wishlist.addToWishlist")
          }
          className="w-10 h-10 p-2 bg-white dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-lg hover:scale-110 transition-transform duration-200 flex items-center justify-center shadow-lg"
        >
          <Heart
            size={20}
            className={
              inWishlist
                ? "text-yellow-500 fill-yellow-500"
                : "text-zinc-600 dark:text-zinc-400"
            }
          />
        </button>

        <button
          onClick={onReportClick}
          title={t("report.button")}
          className="w-10 h-10 p-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition flex items-center justify-center shadow-lg"
        >
          <Flag size={20} />
        </button>
      </div>

      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white">
          {product.name}
        </h1>

        <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium">
          <div
            className={`w-2 h-2 rounded-full ${
              product.isInStock ? "bg-green-500" : "bg-red-500"
            }`}
          />
          <span
            className={
              product.isInStock
                ? "text-green-600 dark:text-green-400"
                : "text-red-600 dark:text-red-400"
            }
          >
            {product.isInStock ? t("product.inStock") : t("product.outOfStock")}
          </span>
        </div>
      </div>

      {product.rating > 0 && (
        <div className="flex items-center gap-2">
          <div className="flex items-center text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={20}
                fill={i < product.rating ? "currentColor" : "none"}
                className={
                  i < product.rating ? "" : "text-zinc-300 dark:text-zinc-600"
                }
              />
            ))}
          </div>
          <span className="text-sm text-zinc-600 dark:text-zinc-400">
            ({product.rating}/5)
          </span>
        </div>
      )}

      <p className="text-zinc-700 dark:text-zinc-300 text-base leading-relaxed">
        {product.description || t("product.noDescription")}
      </p>

      <div className="py-4 border-y border-zinc-200 dark:border-zinc-700">
        <p className="text-4xl font-bold text-zinc-900 dark:text-white">
          ${product.price.toFixed(2)}
        </p>
      </div>

      {product.categories && product.categories.length > 0 && (
        <div>
          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">
            {t("product.categories")}:
          </p>
          <div className="flex flex-wrap gap-2">
            {product.categories.map((category, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-zinc-100 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-full text-sm"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      )}

      {(product.bonusRate > 0 || product.maxBonusPaymentPercent > 0) && (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 space-y-2">
          {product.bonusRate > 0 && (
            <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
              <Gift size={18} />
              <span className="text-sm font-medium">
                {t("product.bonusEarn")}: {(product.bonusRate * 100).toFixed(0)}
                %
                {quantity > 0 && (
                  <span className="ml-2 font-bold">
                    (${bonusAmount} {t("product.forThisOrder")})
                  </span>
                )}
              </span>
            </div>
          )}
          {product.maxBonusPaymentPercent > 0 && (
            <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
              <Percent size={18} />
              <span className="text-sm font-medium">
                {t("product.maxBonusPayment")}:{" "}
                {product.maxBonusPaymentPercent.toFixed(0)}%
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
