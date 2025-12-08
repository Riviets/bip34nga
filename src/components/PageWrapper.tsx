import type { FC, ReactNode } from "react";
import { useState } from "react";
import Footer from "./features/footer/Footer";
import Header from "./features/header/Header";
import ChatButton from "./features/chat/ChatButton";
import ChatModal from "./features/chat/ChatModal";

interface PageWrapperProps {
  children: ReactNode;
}

const PageWrapper: FC<PageWrapperProps> = ({ children }) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [prompt, setPrompt] = useState("");

  const handleSend = () => {
    console.log("Sending prompt:", prompt);
    setPrompt("");
    // setChatOpen(false);
  };

  return (
    <div className="bg-zinc-200 dark:bg-zinc-800 flex flex-col min-h-screen text-black dark:text-white">
      <Header />

      <div className="flex-1 relative">
        {children}

        <ChatButton onClick={() => setChatOpen(true)} />
      </div>

      <Footer />

      <ChatModal
        open={chatOpen}
        onOpenChange={setChatOpen}
        prompt={prompt}
        setPrompt={setPrompt}
        onSend={handleSend}
      />
    </div>
  );
};

export default PageWrapper;
