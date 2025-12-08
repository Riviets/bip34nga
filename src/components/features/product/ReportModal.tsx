import { useState } from "react";
import { useTranslation } from "react-i18next";

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  productId: number;
  userId: string | null;
}

export function ReportModal({
  isOpen,
  onClose,
  productId,
  userId,
}: ReportModalProps) {
  const { t } = useTranslation();

  const [reason, setReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    if (!reason.trim()) return;

    setIsSubmitting(true);

    // 🔥 Тут ти потім підключиш API:
    //
    // await api.post("/api/ProductReport/create", {
    //   userId,
    //   productId,
    //   reason,
    //   status: "new",
    // });
    //
    // Наприклад через react-query mutation
    //
    // mutation.mutate({ userId, productId, reason, status: "new" });

    setTimeout(() => {
      setIsSubmitting(false);
      setReason("");
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 bg-black/40 dark:bg-black/60 flex items-center justify-center z-50">
      <div
        className="
          bg-white dark:bg-gray-900 
          rounded-xl shadow-lg w-[95%] max-w-md p-6
          border border-gray-200 dark:border-gray-700
        "
      >
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          {t("report.title")}
        </h2>

        <textarea
          className="
            w-full min-h-[120px] p-3 rounded-lg 
            border border-gray-300 dark:border-gray-700 
            bg-gray-50 dark:bg-gray-800
            text-gray-900 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-red-500
          "
          placeholder={t("report.placeholder")}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        <div className="flex justify-end gap-3 mt-5">
          <button
            onClick={onClose}
            className="
              px-4 py-2 rounded-md
              bg-gray-200 text-gray-800
              dark:bg-gray-700 dark:text-gray-200
              hover:bg-gray-300 dark:hover:bg-gray-600
              transition
            "
          >
            {t("report.cancel")}
          </button>

          <button
            onClick={handleSubmit}
            disabled={!reason.trim() || isSubmitting}
            className="
              px-5 py-2 rounded-md font-medium
              bg-red-600 text-white
              hover:bg-red-700 transition
              disabled:bg-gray-300 disabled:text-gray-500
              dark:disabled:bg-gray-800 dark:disabled:text-gray-500
            "
          >
            {isSubmitting ? t("report.sending") : t("report.submit")}
          </button>
        </div>
      </div>
    </div>
  );
}
