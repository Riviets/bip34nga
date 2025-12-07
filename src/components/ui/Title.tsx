import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

const cn = twMerge;

type TitleProps = {
  children: ReactNode;
  className?: string;
};

const Title = ({ children, className }: TitleProps) => {
  return (
    <h1
      className={cn(
        "text-4xl font-semibold mb-6 text-gray-900 dark:text-white **text-center**", // Додано text-center
        className
      )}
    >
      {children}
    </h1>
  );
};
export default Title;
