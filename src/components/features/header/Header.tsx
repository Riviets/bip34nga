import IconDust from "../../icons/header/dice";
import Navigation from "./Navigation";
import Searchbar from "./Searchbar";

const Header = () => {
  return (
    <header className="bg-zinc-800 w-full py-4">
      <div className="max-w-[1220px] mx-auto px-[10px] flex justify-between items-center">
        <IconDust width={36} height={42} />
        <Searchbar />
        <Navigation />
      </div>
    </header>
  );
};

export default Header;
