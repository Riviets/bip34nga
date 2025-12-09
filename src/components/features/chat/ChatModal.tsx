import * as Dialog from "@radix-ui/react-dialog";
import { X, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";

interface ChatModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  prompt: string;
  setPrompt: (value: string) => void;
  onSend: () => void;
  isLoading?: boolean;
}

const ChatModal = ({
  open,
  onOpenChange,
  prompt,
  setPrompt,
  onSend,
  isLoading = false,
}: ChatModalProps) => {
  const { t } = useTranslation();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          className="z-30
            fixed inset-0 bg-black/50 backdrop-blur-sm
            data-[state=open]:animate-fadeIn
            data-[state=closed]:animate-fadeOut
          "
        />

        <Dialog.Content
          className="z-40
            fixed top-1/2 left-1/2 w-[90%] max-w-lg -translate-x-1/2 -translate-y-1/2
            bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-2xl
            outline-none border border-zinc-300 dark:border-zinc-700
            data-[state=open]:animate-modalIn
            data-[state=closed]:animate-modalOut
          "
        >
          <div className="flex justify-between items-center mb-4">
            <Dialog.Title className="text-xl font-semibold text-black dark:text-white">
              {t("chat.title", "AI Assistant")}
            </Dialog.Title>

            <Dialog.Close asChild>
              <button
                aria-label="Close"
                disabled={isLoading}
                className="
                  text-zinc-800 dark:text-zinc-200 hover:text-red-500 
                  transition-colors disabled:opacity-50
                "
              >
                <X size={22} />
              </button>
            </Dialog.Close>
          </div>

          <textarea
            className="
              w-full h-32 p-3 rounded-lg bg-zinc-200 dark:bg-zinc-800
              text-black dark:text-white resize-none border border-zinc-300 dark:border-zinc-600
              focus:outline-none focus:ring-2 focus:ring-blue-500
              disabled:opacity-50 disabled:cursor-not-allowed
            "
            placeholder={t(
              "chat.placeholder",
              "Describe what kind of board game you want…"
            )}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
          />

          <button
            onClick={onSend}
            disabled={isLoading || !prompt.trim()}
            className="
              mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg
              transition-colors cursor-pointer flex items-center justify-center gap-2
              disabled:opacity-50 disabled:cursor-not-allowed
            "
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                {t("chat.searching", "Searching...")}
              </>
            ) : (
              t("chat.send", "Send")
            )}
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ChatModal;
