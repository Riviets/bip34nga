import * as Dialog from "@radix-ui/react-dialog";
import { X, Mail, CheckCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

interface EmailConfirmationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  email: string;
}

const EmailConfirmationModal = ({
  open,
  onOpenChange,
  email,
}: EmailConfirmationModalProps) => {
  const { t } = useTranslation();

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          className="z-50
            fixed inset-0 bg-black/50 backdrop-blur-sm
            data-[state=open]:animate-fadeIn
            data-[state=closed]:animate-fadeOut
          "
        />

        <Dialog.Content
          className="z-50
            fixed top-1/2 left-1/2 w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2
            bg-white dark:bg-zinc-900 rounded-2xl p-8 shadow-2xl
            outline-none border border-zinc-300 dark:border-zinc-700
            data-[state=open]:animate-modalIn
            data-[state=closed]:animate-modalOut
          "
        >
          <Dialog.Close asChild>
            <button
              aria-label="Close"
              className="
                absolute top-4 right-4
                text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200
                transition-colors
              "
            >
              <X size={20} />
            </button>
          </Dialog.Close>

          <div className="flex flex-col items-center text-center space-y-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Mail className="w-10 h-10 text-green-600 dark:text-green-400" />
              </div>
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center"
              >
                <CheckCircle className="w-5 h-5 text-white" />
              </motion.div>
            </motion.div>

            {/* Title */}
            <div className="space-y-2">
              <Dialog.Title className="text-2xl font-semibold text-gray-900 dark:text-white">
                {t("emailConfirmModal.title")}
              </Dialog.Title>
              <Dialog.Description className="text-gray-600 dark:text-zinc-400 text-sm">
                {t("emailConfirmModal.description")}
              </Dialog.Description>
            </div>

            <div className="w-full p-4 rounded-lg bg-gray-100 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700">
              <p className="text-sm text-gray-500 dark:text-zinc-500 mb-1">
                {t("emailConfirmModal.sentTo")}
              </p>
              <p className="text-base font-medium text-gray-900 dark:text-white break-all">
                {email}
              </p>
            </div>

            <div className="w-full space-y-3 text-left">
              <p className="text-sm text-gray-700 dark:text-zinc-300 font-medium">
                {t("emailConfirmModal.nextSteps")}
              </p>
              <ol className="space-y-2 text-sm text-gray-600 dark:text-zinc-400">
                <li className="flex items-start gap-2">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex items-center justify-center text-xs font-semibold">
                    1
                  </span>
                  <span>{t("emailConfirmModal.step1")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex items-center justify-center text-xs font-semibold">
                    2
                  </span>
                  <span>{t("emailConfirmModal.step2")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex items-center justify-center text-xs font-semibold">
                    3
                  </span>
                  <span>{t("emailConfirmModal.step3")}</span>
                </li>
              </ol>
            </div>

            <div className="w-full p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
              <p className="text-xs text-amber-800 dark:text-amber-300">
                {t("emailConfirmModal.warning")}
              </p>
            </div>

            <Dialog.Close asChild>
              <button
                className="
                  w-full py-3 px-4 rounded-lg
                  bg-green-400 hover:bg-green-500
                  text-white font-medium
                  transition-colors
                "
              >
                {t("emailConfirmModal.understood")}
              </button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default EmailConfirmationModal;
