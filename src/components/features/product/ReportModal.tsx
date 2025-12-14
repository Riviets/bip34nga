import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useMutation } from "@tanstack/react-query";
import { productReportService } from "../../../services/api/productreportService";

interface ReportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productId: number;
  userId: string | null;
}

const ReportModal = ({
  open,
  onOpenChange,
  productId,
  userId,
}: ReportModalProps) => {
  const { t } = useTranslation();
  const [reason, setReason] = useState("");

  const reportMutation = useMutation({
    mutationFn: async () => {
      if (!userId) {
        throw new Error("User must be logged in");
      }

      return await productReportService.create({
        productId,
        reason,
      });
    },
    onSuccess: () => {
      setReason("");
      onOpenChange(false);
    },
    onError: (error) => {
      console.error("Failed to send report", error);
    },
  });

  const handleSubmit = () => {
    if (!reason.trim()) return;
    reportMutation.mutate();
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          className="
            fixed inset-0 bg-black/40 dark:bg-black/60
            data-[state=open]:animate-fadeIn
            data-[state=closed]:animate-fadeOut
            z-50
          "
        />

        <Dialog.Content
          className="
            fixed top-1/2 left-1/2 w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2
            bg-white dark:bg-gray-900 rounded-xl p-6 shadow-2xl
            outline-none border border-gray-200 dark:border-gray-700
            data-[state=open]:animate-modalIn
            data-[state=closed]:animate-modalOut
            z-50
          "
        >
          <div className="flex justify-between items-center mb-4">
            <Dialog.Title className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              {t("report.title", "Report a product")}
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                aria-label="Close"
                className="text-zinc-800 dark:text-zinc-200 hover:text-red-500 transition-colors"
              >
                <X size={22} />
              </button>
            </Dialog.Close>
          </div>

          <textarea
            className="
              w-full min-h-[120px] p-3 rounded-lg
              border border-gray-300 dark:border-gray-700
              bg-gray-50 dark:bg-gray-800
              text-gray-900 dark:text-gray-100
              focus:outline-none focus:ring-2 focus:ring-red-500
              resize-none
            "
            placeholder={t(
              "report.placeholder",
              "Describe the problem with this product…"
            )}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />

          {!userId && (
            <p className="text-red-500 text-sm mt-2">
              {t(
                "report.loginRequired",
                "You need to login to report a product."
              )}
            </p>
          )}

          <div className="flex justify-end gap-3 mt-5">
            <Dialog.Close asChild>
              <button
                className="
                  px-4 py-2 rounded-md
                  bg-gray-200 text-gray-800
                  dark:bg-gray-700 dark:text-gray-200
                  hover:bg-gray-300 dark:hover:bg-gray-600
                  transition
                "
              >
                {t("report.cancel", "Cancel")}
              </button>
            </Dialog.Close>

            <button
              onClick={handleSubmit}
              disabled={!reason.trim() || reportMutation.isPending || !userId}
              className="
                px-5 py-2 rounded-md font-medium
                bg-red-600 text-white
                hover:bg-red-700 transition
                disabled:bg-gray-300 disabled:text-gray-500
                dark:disabled:bg-gray-800 dark:disabled:text-gray-500
                cursor-pointer
              "
            >
              {reportMutation.isPending
                ? t("report.sending", "Sending…")
                : t("report.submit", "Submit")}
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ReportModal;
