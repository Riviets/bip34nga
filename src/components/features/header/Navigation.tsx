import { Link } from "react-router";
import IconBonuses from "../../icons/bonuses";
import IconCart from "../../icons/header/cart";
import IconProfile from "../../icons/header/profile";

const Navigation = () => {
  return (
    <nav>
      <ul className="flex items-center gap-5 text-white">
        <li className="flex items-center gap-2 text-sm font-medium bg-zinc-700/60 px-3 py-1.5 rounded-full">
          <span>128</span>
          <IconBonuses className="w-5 h-5 text-yellow-400" />
        </li>

        <li>
          <Link
            to="/cart"
            className="size-10 flex items-center justify-center rounded-full border border-zinc-600 bg-zinc-700 hover:bg-zinc-600 transition-all hover:scale-108 duration-300 ease-in-out"
          >
            <IconCart />
          </Link>
        </li>

        <li>
          <Link
            to="/profile"
            className="size-10 flex items-center justify-center rounded-full border border-zinc-600 bg-zinc-700 hover:bg-zinc-600 transition-all hover:scale-108 duration-300 ease-in-out"
          >
            <IconProfile />
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
