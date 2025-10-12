import { useNavigate } from "react-router";
import IconDust from "../../icons/header/dice";
import Navigation from "./Navigation";
import Searchbar from "./Searchbar";

const Header = () => {
  const navigate = useNavigate();
  return (
    <header className="bg-zinc-900 w-full py-4">
      <div className="max-w-[1220px] mx-auto px-[10px] flex justify-between items-center">
        <IconDust
          width={36}
          height={42}
          onClick={() => navigate("/")}
          className="cursor-pointer"
        />
        <Searchbar />
        <Navigation />
      </div>
    </header>
  );
};

export default Header;
