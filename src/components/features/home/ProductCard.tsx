import type { Product } from "../../../types/product";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { imageUrl, name, description, price } = product;

  return (
    <div
      className="bg-white dark:bg-zinc-900 rounded-lg cursor-pointer hover:-translate-y-1 transition-transform duration-300 ease-in-out shadow-md hover:shadow-lg
                 overflow-hidden w-full h-[350px] flex flex-col"
    >
      <div className="h-48 w-full overflow-hidden bg-gray-100 dark:bg-zinc-800 shrink-0">
        <img
          src={imageUrl || "/placeholder.png"}
          alt={name}
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white line-clamp-1 mb-2">
          {name}
        </h3>

        <p className="text-sm text-gray-600 dark:text-zinc-400 line-clamp-2 flex-grow">
          {description || "No description available."}
        </p>

        <p className="text-base font-medium text-green-600 dark:text-green-400 mt-3 pt-3 border-t border-gray-200 dark:border-zinc-800">
          ${price.toFixed(2)}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
