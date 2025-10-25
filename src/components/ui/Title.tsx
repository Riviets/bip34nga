import type { ReactNode } from "react";

const Title = ({ children }: { children: ReactNode }) => {
  return (
    <h1 className="text-4xl font-semibold mb-6 text-gray-900 dark:text-white">
      {children}
    </h1>
  );
};

export default Title;
