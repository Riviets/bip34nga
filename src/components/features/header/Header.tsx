import Logo from "./Logo";
import Navigation from "./Navigation";
import Searchbar from "./Searchbar";

const Header = () => {
  return (
    <header className="bg-zinc-900 w-full py-4">
      <div className="max-w-[1220px] mx-auto px-[10px] flex justify-between items-center">
        <Logo />
        <Searchbar />
        <Navigation />
      </div>
    </header>
  );
};

export default Header;
