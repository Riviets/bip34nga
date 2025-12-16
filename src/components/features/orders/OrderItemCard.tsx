import { useQuery } from "@tanstack/react-query";
import { productService } from "../../../services/api/productService";
import type { OrderItem } from "../../../types/orders";

interface OrderItemCardProps {
  item: OrderItem;
}

const OrderItemCard = ({ item }: OrderItemCardProps) => {
  const { data: product, isLoading } = useQuery({
    queryKey: ["product", item.productId],
    queryFn: () => productService.getById(item.productId),
    staleTime: 1000 * 60 * 5,
  });

  const imageUrl = product?.imageUrl?.[0] || "/placeholder-product.png";
  const productName =
    product?.name || item.productName || `Product #${item.productId}`;
  const price = item.price || product?.price || 0;
  const totalPrice = price * item.quantity;

  if (isLoading) {
    return (
      <div className="flex items-center justify-between p-3 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-lg animate-pulse">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-16 h-16 bg-gray-300 dark:bg-zinc-700 rounded-md" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 dark:bg-zinc-700 rounded w-3/4" />
            <div className="h-3 bg-gray-300 dark:bg-zinc-700 rounded w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between p-3 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-lg">
      <div className="flex items-center gap-3 flex-1">
        <div className="w-16 h-16 bg-gray-100 dark:bg-zinc-800 rounded-md overflow-hidden flex-shrink-0">
          <img
            src={imageUrl}
            alt={productName}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "/placeholder-product.png";
            }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
            {productName}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Quantity: {item.quantity}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500">
            ${price.toFixed(2)} × {item.quantity}
          </p>
        </div>
      </div>
      <div className="text-right ml-4">
        <p className="text-sm font-semibold text-gray-900 dark:text-white">
          ${totalPrice.toFixed(2)}
        </p>
      </div>
    </div>
  );
};

export default OrderItemCard;
