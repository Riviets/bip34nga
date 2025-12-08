import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";

interface ChatModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  prompt: string;
  setPrompt: (value: string) => void;
  onSend: () => void;
}

const ChatModal = ({
  open,
  onOpenChange,
  prompt,
  setPrompt,
  onSend,
}: ChatModalProps) => {
  const { t } = useTranslation();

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
                className="
                  text-zinc-800 dark:text-zinc-200 hover:text-red-500 
                  transition-colors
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
            "
            placeholder={t(
              "chat.placeholder",
              "Describe what kind of board game you want…"
            )}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <button
            onClick={onSend}
            className="
              mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg
              transition-colors cursor-pointer
            "
          >
            {t("chat.send", "Send")}
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ChatModal;
