import type { Product } from "../../../types/product";
import { Heart } from "lucide-react";
import { useWishlist } from "../../../hooks/useWishlist";
import { useNavigate } from "react-router-dom";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { imageUrl, name, description, price, id } = product;
  const navigate = useNavigate();

  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(id);

  const handleToggleWishlist = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await toggleWishlist(product);
    } catch (error) {
      console.error("Failed to toggle wishlist:", error);
    }
  };

  const placeholderImage =
    "https://placehold.co/400x400/e4e4e7/71717a?text=No+Image";

  return (
    <div
      onClick={() => navigate(`/product/${id}`)}
      className="bg-white dark:bg-zinc-900 rounded-lg cursor-pointer hover:-translate-y-1 transition-transform duration-300 ease-in-out shadow-md hover:shadow-lg
                 overflow-hidden w-full h-[350px] flex flex-col relative"
    >
      <div className="h-48 w-full overflow-hidden bg-gray-100 dark:bg-zinc-800 shrink-0">
        <img
          src={imageUrl || placeholderImage}
          alt={name}
          className="w-full h-full object-cover object-center"
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = placeholderImage;
          }}
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white line-clamp-1 mb-2">
          {name}
        </h3>

        <p className="text-sm text-gray-600 dark:text-zinc-400 line-clamp-2 flex-grow">
          {description || "No description available."}
        </p>

        <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-200 dark:border-zinc-800">
          <p className="text-base font-medium text-green-600 dark:text-green-400">
            ${price.toFixed(2)}
          </p>

          <button
            onClick={handleToggleWishlist}
            className="p-1 rounded-full cursor-pointer hover:scale-110 transition-transform duration-200"
          >
            <Heart
              className={
                inWishlist
                  ? "w-6 h-6 text-yellow-500 fill-yellow-500"
                  : "w-6 h-6 text-gray-500 dark:text-gray-300 hover:text-yellow-500"
              }
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
