import type { ReactNode } from "react";

const Title = ({ children }: { children: ReactNode }) => {
  return <h1 className="text-4xl font-semibold text-white mb-6">{children}</h1>;
};

export default Title;
