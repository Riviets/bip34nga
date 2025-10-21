import { Github, Instagram, Linkedin } from "lucide-react";
import { cn } from "../../../lib/cn";

const Socials = () => {
  return (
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
  );
};

export default Socials;
