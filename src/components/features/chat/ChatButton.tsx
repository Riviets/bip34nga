import { MessageSquare } from "lucide-react";

interface ChatButtonProps {
  onClick: () => void;
}

const ChatButton = ({ onClick }: ChatButtonProps) => {
  return (
    <button
      aria-label="Chat button"
      onClick={onClick}
      className="fixed bottom-6 left-6 z-50 bg-zinc-800 dark:bg-zinc-100 text-white dark:text-black p-4 rounded-full shadow-lg hover:scale-110 transition-transform cursor-pointer"
    >
      <MessageSquare size={24} />
    </button>
  );
};

export default ChatButton;
