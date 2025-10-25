import Socials from "./Socials";
import FooterInfo from "./FooterInfo";
import FooterLinks from "./FooterLinks";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-100 dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 py-10 border-t border-gray-300 dark:border-zinc-800 transition-colors duration-300">
      <div className="max-w-[1220px] mx-auto px-4 gap-8 flex flex-wrap justify-between items-start">
        <FooterInfo />
        <FooterLinks />
        <div className="flex flex-col justify-between">
          <Socials />
        </div>
      </div>

      <div className="mt-8 h-[1px] bg-gradient-to-r from-transparent via-gray-400 dark:via-zinc-700 to-transparent transition-colors duration-300" />
    </footer>
  );
};

export default Footer;
