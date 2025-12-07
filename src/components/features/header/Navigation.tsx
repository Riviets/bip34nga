import { Link } from "react-router-dom";
import { ShoppingCart, User, Coins, Heart } from "lucide-react";

const Navigation = () => {
  return (
    <nav>
      <ul className="flex items-center gap-5 text-gray-900 dark:text-white">
        <li className="flex items-center gap-2 text-sm font-medium bg-gray-200/60 dark:bg-zinc-700/60 px-3 py-1.5 rounded-full select-none">
          <span className="text-gray-900 dark:text-white">128</span>
          <Coins className="w-5 h-5 text-yellow-400" />
        </li>

        <li>
          <Link
            to="/wishlist"
            className="size-10 flex items-center justify-center rounded-full 
              border border-gray-300 dark:border-zinc-600 
              bg-gray-200 dark:bg-zinc-700 
              hover:bg-gray-100 dark:hover:bg-zinc-600 
              transition-all hover:scale-110 duration-300 ease-in-out"
          >
            <Heart className="w-5 h-5 text-gray-900 dark:text-white" />
          </Link>
        </li>

        <li>
          <Link
            to="/cart"
            className="size-10 flex items-center justify-center rounded-full 
              border border-gray-300 dark:border-zinc-600 
              bg-gray-200 dark:bg-zinc-700 
              hover:bg-gray-100 dark:hover:bg-zinc-600 
              transition-all hover:scale-110 duration-300 ease-in-out"
          >
            <ShoppingCart className="w-5 h-5 text-gray-900 dark:text-white" />
          </Link>
        </li>

        <li>
          <Link
            to="/profile"
            className="size-10 flex items-center justify-center rounded-full 
              border border-gray-300 dark:border-zinc-600 
              bg-gray-200 dark:bg-zinc-700 
              hover:bg-gray-100 dark:hover:bg-zinc-600 
              transition-all hover:scale-110 duration-300 ease-in-out"
          >
            <User className="w-5 h-5 text-gray-900 dark:text-white" />
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
