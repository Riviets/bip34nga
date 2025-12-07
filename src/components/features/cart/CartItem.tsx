import { Trash2, Minus, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { CartItemType } from "../../../types/cartItem";

interface CartItemProps {
  item: CartItemType;
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
}

const CartItem = ({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemProps) => {
  const { t } = useTranslation();

  return (
    <div
      className="
      bg-white dark:bg-zinc-900 
      border border-gray-200 dark:border-zinc-800 
      rounded-xl p-4 
      flex items-center gap-4 
      shadow-md"
    >
      <div className="w-24 h-24 overflow-hidden rounded-lg">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white line-clamp-1">
          {item.name}
        </h3>

        <p className="text-zinc-600 dark:text-zinc-400 text-sm line-clamp-1">
          {t("cart.price")}: ${item.price.toFixed(2)}
        </p>

        <div className="flex items-center mt-3 gap-3">
          <button
            onClick={() => onDecrease(item.id)}
            className="
              p-1 rounded-md border border-zinc-300 
              dark:border-zinc-700 hover:bg-zinc-100 
              dark:hover:bg-zinc-800 transition"
          >
            <Minus size={18} />
          </button>

          <span className="w-6 text-center font-medium text-gray-900 dark:text-white">
            {item.quantity}
          </span>

          <button
            onClick={() => onIncrease(item.id)}
            className="
              p-1 rounded-md border border-zinc-300 
              dark:border-zinc-700 hover:bg-zinc-100 
              dark:hover:bg-zinc-800 transition"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      <button
        onClick={() => onRemove(item.id)}
        className="
          p-2 rounded-md text-red-500 
          hover:bg-red-100 dark:hover:bg-red-900/30 
          transition"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
};

export default CartItem;
