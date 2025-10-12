import { Github, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router";
import { cn } from "../../../lib/cn";

const Footer = () => {
  return (
    <footer className="w-full bg-zinc-900 text-zinc-300 py-10 border-t border-zinc-800">
      <div className="max-w-[1220px] mx-auto px-4  gap-8 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Information</h3>
          <ul className="space-y-2">
            <li>
              <Link
                to="/about"
                className="hover:text-green-400 transition-colors duration-200"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/faq"
                className="hover:text-green-400 transition-colors duration-200"
              >
                FAQ
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contacts</h3>
          <ul className="space-y-2">
            <li>
              <a
                href="mailto:support@example.com"
                className="hover:text-green-400 transition-colors duration-200"
              >
                support@gamesstore.com
              </a>
            </li>
            <li>
              <a
                href="tel:+380991234567"
                className="hover:text-green-400 transition-colors duration-200"
              >
                +38 (044) 444-44-44
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col justify-between">
          <div className="flex gap-4">
            {[
              { icon: Github, link: "https://github.com" },
              { icon: Linkedin, link: "https://linkedin.com" },
              { icon: Instagram, link: "https://instagram.com" },
            ].map(({ icon: Icon, link }) => (
              <a
                key={link}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "p-2 rounded-full bg-zinc-800 text-white transition-all duration-300",
                  "hover:bg-green-500/10 hover:text-green-400 hover:scale-105"
                )}
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 h-[1px] bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />
    </footer>
  );
};

export default Footer;
