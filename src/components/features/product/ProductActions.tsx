import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useTranslation } from "react-i18next";

interface ProductActionsProps {
  isInStock: boolean;
  quantity: number;
  price: number;
  onDecrease: () => void;
  onIncrease: () => void;
  onAddToCart: () => void;
}

export const ProductActions = ({
  isInStock,
  quantity,
  price,
  onDecrease,
  onIncrease,
  onAddToCart,
}: ProductActionsProps) => {
  const { t } = useTranslation();

  return (
    <>
      {/* Quantity Selector */}
      {isInStock && (
        <div>
          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">
            {t("product.quantity")}:
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={onDecrease}
              disabled={quantity <= 1}
              className={`
                p-2 rounded-md border
                border-zinc-300 dark:border-zinc-600
                transition
                ${
                  quantity <= 1
                    ? "opacity-40 cursor-not-allowed"
                    : "cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-700"
                }
                text-zinc-800 dark:text-white
              `}
            >
              <Minus size={18} />
            </button>

            <span className="text-xl font-medium text-zinc-900 dark:text-white min-w-[3rem] text-center">
              {quantity}
            </span>

            <button
              onClick={onIncrease}
              className="p-2 rounded-md border border-zinc-300 dark:border-zinc-600 transition cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-800 dark:text-white"
            >
              <Plus size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Add to Cart Button */}
      <button
        disabled={!isInStock}
        onClick={onAddToCart}
        className={`
          w-full mt-4 py-3 
          rounded-lg font-semibold text-base
          flex items-center justify-center gap-2
          transition 
          text-white
          ${
            isInStock
              ? "bg-green-600 hover:bg-green-700 cursor-pointer shadow-md hover:shadow-lg"
              : "bg-zinc-400 cursor-not-allowed"
          }
        `}
      >
        <ShoppingCart size={20} />
        {isInStock ? t("product.addToCart") : t("product.outOfStock")}
      </button>

      {/* Total Price */}
      {isInStock && quantity > 1 && (
        <div className="text-center pt-2 border-t border-zinc-200 dark:border-zinc-700">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {t("product.total")}:{" "}
            <span className="text-lg font-bold text-zinc-900 dark:text-white">
              ${(price * quantity).toFixed(2)}
            </span>
          </p>
        </div>
      )}
    </>
  );
};
