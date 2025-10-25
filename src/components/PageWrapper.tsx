import type { FC, ReactNode } from "react";
import Footer from "./features/footer/Footer";
import Header from "./features/header/Header";

interface PageWrapperProps {
  children: ReactNode;
}

const PageWrapper: FC<PageWrapperProps> = ({ children }) => {
  return (
    <div className="bg-zinc-200 dark:bg-zinc-800 flex flex-col min-h-screen text-white">
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
};

export default PageWrapper;
