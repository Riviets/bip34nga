import { Minus, Plus, ShoppingCart, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";

interface ProductActionsProps {
  isInStock: boolean;
  quantity: number;
  price: number;
  onDecrease: () => void;
  onIncrease: () => void;
  onAddToCart: () => void;
  isPending?: boolean;
}

export const ProductActions = ({
  isInStock,
  quantity,
  price,
  onDecrease,
  onIncrease,
  onAddToCart,
  isPending = false,
}: ProductActionsProps) => {
  const { t } = useTranslation();

  return (
    <>
      {isInStock && (
        <div>
          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">
            {t("product.quantity")}:
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={onDecrease}
              disabled={quantity <= 1 || isPending}
              className={`
                p-2 rounded-md border
                border-zinc-300 dark:border-zinc-600
                transition
                ${
                  quantity <= 1 || isPending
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
              disabled={isPending}
              className="p-2 rounded-md border border-zinc-300 dark:border-zinc-600 transition cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-800 dark:text-white disabled:opacity-50"
            >
              <Plus size={18} />
            </button>
          </div>
        </div>
      )}

      <button
        disabled={!isInStock || isPending}
        onClick={onAddToCart}
        className={`
          w-full mt-4 py-3 
          rounded-lg font-semibold text-base
          flex items-center justify-center gap-2
          transition 
          text-white
          ${
            isInStock && !isPending
              ? "bg-green-600 hover:bg-green-700 cursor-pointer shadow-md hover:shadow-lg"
              : "bg-zinc-400 cursor-not-allowed"
          }
        `}
      >
        {isPending ? (
          <Loader2 size={20} className="animate-spin" />
        ) : (
          <ShoppingCart size={20} />
        )}
        {isInStock ? t("product.addToCart") : t("product.outOfStock")}
      </button>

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
