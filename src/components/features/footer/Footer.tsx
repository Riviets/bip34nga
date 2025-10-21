import { Link } from "react-router";
import Socials from "./Socials";
import FooterInfo from "./FooterInfo";
import FooterLinks from "./FooterLinks";

const Footer = () => {
  return (
    <footer className="w-full bg-zinc-900 text-zinc-300 py-10 border-t border-zinc-800">
      <div className="max-w-[1220px] mx-auto px-4  gap-8 flex justify-between items-center">
        <FooterInfo />
        <FooterLinks />
        <div className="flex flex-col justify-between">
          <Socials />
        </div>
      </div>

      <div className="mt-8 h-[1px] bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />
    </footer>
  );
};

export default Footer;
