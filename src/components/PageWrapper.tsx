import type { FC, ReactNode } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./features/footer/Footer";
import Header from "./features/header/Header";
import ChatButton from "./features/chat/ChatButton";
import ChatModal from "./features/chat/ChatModal";
import { aiService } from "../services/api/aiService";
import { useMutation } from "@tanstack/react-query";

interface PageWrapperProps {
  children: ReactNode;
}

const PageWrapper: FC<PageWrapperProps> = ({ children }) => {
  const navigate = useNavigate();
  const [chatOpen, setChatOpen] = useState(false);
  const [prompt, setPrompt] = useState("");

  const searchMutation = useMutation({
    mutationFn: (query: string) => aiService.search({ query }),
    onSuccess: (data) => {
      if (data && data.length > 0) {
        const firstResult = data[0];
        navigate(`/product/${firstResult.product.id}`, {
          state: { aiSummary: firstResult.summary_text },
        });
        setChatOpen(false);
      }
    },
    onError: (error) => {
      console.error("AI search error:", error);
      alert("Failed to search. Please try again.");
    },
  });

  const handleSend = () => {
    if (!prompt.trim()) return;
    searchMutation.mutate(prompt);
    setPrompt("");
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
        isLoading={searchMutation.isPending}
      />
    </div>
  );
};

export default PageWrapper;
