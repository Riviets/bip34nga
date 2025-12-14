import { Link } from "react-router-dom";
import { ShoppingCart, User, Coins, Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { useWishlist } from "../../../hooks/useWishlist";
import { useCart } from "../../../hooks/useCart";
import { authService } from "../../../services/api/authService";

interface NavigationProps {
  isAuthenticated: boolean;
}

const Navigation = ({ isAuthenticated }: NavigationProps) => {
  const { t } = useTranslation();
  const { wishlist } = useWishlist();
  const { totalItems: cartItemsCount } = useCart();

  const { data: user } = useQuery({
    queryKey: ["me"],
    queryFn: authService.getMe,
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 5,
  });

  const wishlistCount = wishlist?.items?.length ?? 0;

  const bonusBalance = user?.bonusBalance ?? 0;

  return (
    <nav>
      <ul className="flex items-center gap-5 text-gray-900 dark:text-white">
        {isAuthenticated && (
          <li className="flex items-center gap-2 text-sm font-medium bg-gray-200/60 dark:bg-zinc-700/60 px-3 py-1.5 rounded-full select-none animate-fadeIn">
            <span className="text-gray-900 dark:text-white font-bold">
              {bonusBalance}
            </span>
            <Coins className="w-5 h-5 text-yellow-400 fill-yellow-400/20" />
          </li>
        )}

        <li className="relative">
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
          {wishlistCount > 0 && (
            <span className="absolute -bottom-1 -right-1 size-5 flex items-center justify-center text-xs font-bold text-white bg-red-500 rounded-full border-2 border-white dark:border-zinc-800">
              {wishlistCount > 9 ? "9+" : wishlistCount}
            </span>
          )}
        </li>

        <li className="relative">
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
          {cartItemsCount > 0 && (
            <span className="absolute -bottom-1 -right-1 size-5 flex items-center justify-center text-xs font-bold text-white bg-red-500 rounded-full border-2 border-white dark:border-zinc-800">
              {cartItemsCount > 9 ? "9+" : cartItemsCount}
            </span>
          )}
        </li>

        {isAuthenticated ? (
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
        ) : (
          <li>
            <Link
              to="/login"
              className="px-5 py-2 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-medium hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors"
            >
              {t("login.logIn")}
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navigation;
