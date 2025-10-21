import { useNavigate } from "react-router";
import IconDice from "../../icons/header/dice";

const Logo = () => {
  const navigate = useNavigate();

  return (
    <IconDice
      width={36}
      height={42}
      onClick={() => navigate("/")}
      className="cursor-pointer hover:scale-105 transition-transform duration-300"
    />
  );
};

export default Logo;
