import { useTranslation } from "react-i18next";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { commentService } from "../../../services/api/commentService";
import { commentReportService } from "../../../services/api/commentReportService";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { MoreVertical, Trash2, Flag, AlertCircle } from "lucide-react";
import type { Comment } from "../../../types/comment";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CommentItemProps {
  comment: Comment;
  currentUserId?: string;
  productId: number;
}

export const CommentItem = ({
  comment,
  currentUserId,
  productId,
}: CommentItemProps) => {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const [reportError, setReportError] = useState<string | null>(null);
  const [reportSuccess, setReportSuccess] = useState(false);

  const isOwner = currentUserId && currentUserId === comment.userId;

  const deleteCommentMutation = useMutation({
    mutationFn: () => commentService.delete(comment.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", productId] });
    },
  });

  const reportCommentMutation = useMutation({
    mutationFn: (reason: string) =>
      commentReportService.create(comment.id, { reason }),
    onSuccess: () => {
      setReportSuccess(true);
      setReportReason("");
      setTimeout(() => {
        setShowReportDialog(false);
        setReportSuccess(false);
      }, 2000);
    },
    onError: (error: any) => {
      if (error.response?.status === 409) {
        setReportError(t("comments.alreadyReported"));
      } else if (error.response?.status === 400) {
        setReportError(t("comments.invalidReport"));
      } else {
        setReportError(t("comments.reportError"));
      }
    },
  });

  const handleDelete = () => {
    if (confirm(t("comments.confirmDelete"))) {
      deleteCommentMutation.mutate();
    }
  };

  const handleReport = () => {
    setShowReportDialog(true);
    setReportError(null);
    setReportSuccess(false);
  };

  const handleSubmitReport = () => {
    if (!reportReason.trim()) {
      setReportError(t("comments.reasonRequired"));
      return;
    }

    reportCommentMutation.mutate(reportReason.trim());
  };

  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    comment.userName
  )}&background=random`;

  return (
    <div className="p-4 bg-zinc-100 dark:bg-zinc-900 rounded-lg">
      <div className="flex gap-3">
        <div className="flex-shrink-0">
          <img
            src={avatarUrl}
            alt={comment.userName}
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-2">
            <div>
              <span className="font-medium text-zinc-900 dark:text-white">
                {comment.userName}
              </span>
              <span className="text-sm text-zinc-500 dark:text-zinc-400 ml-2">
                {new Date(comment.createdAt).toLocaleDateString()}
              </span>
            </div>

            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button className="p-1 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded transition-colors">
                  <MoreVertical className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                </button>
              </DropdownMenu.Trigger>

              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  className="min-w-[180px] bg-white dark:bg-zinc-800 rounded-lg shadow-lg border border-zinc-200 dark:border-zinc-700 p-1 z-50"
                  sideOffset={5}
                >
                  {isOwner ? (
                    <DropdownMenu.Item
                      onClick={handleDelete}
                      disabled={deleteCommentMutation.isPending}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded cursor-pointer outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Trash2 className="w-4 h-4" />
                      {deleteCommentMutation.isPending
                        ? t("common.deleting")
                        : t("comments.delete")}
                    </DropdownMenu.Item>
                  ) : (
                    <DropdownMenu.Item
                      onClick={handleReport}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded cursor-pointer outline-none"
                    >
                      <Flag className="w-4 h-4" />
                      {t("comments.report")}
                    </DropdownMenu.Item>
                  )}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </div>

          <p className="text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap">
            {comment.content}
          </p>
        </div>
      </div>

      <AnimatePresence>
        {showReportDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={() => setShowReportDialog(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-zinc-800 rounded-lg p-6 max-w-md w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              {reportSuccess ? (
                <div className="text-center py-4">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-green-600 dark:text-green-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
                    {t("comments.reportSent")}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {t("comments.reportThankYou")}
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
                    {t("comments.reportComment")}
                  </h3>

                  <div className="h-12 mb-4">
                    <AnimatePresence mode="wait">
                      {reportError && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                          className="flex items-center gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
                        >
                          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
                          <p className="text-sm text-red-600 dark:text-red-400">
                            {reportError}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <textarea
                    value={reportReason}
                    onChange={(e) => {
                      setReportReason(e.target.value);
                      if (reportError) setReportError(null);
                    }}
                    placeholder={t("comments.reportPlaceholder")}
                    className="w-full h-32 px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
                    maxLength={500}
                  />
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 text-right">
                    {reportReason.length}/500
                  </p>

                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => setShowReportDialog(false)}
                      disabled={reportCommentMutation.isPending}
                      className="flex-1 px-4 py-2 bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-white rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors disabled:opacity-50"
                    >
                      {t("common.cancel")}
                    </button>
                    <button
                      onClick={handleSubmitReport}
                      disabled={reportCommentMutation.isPending}
                      className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {reportCommentMutation.isPending ? (
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 1,
                          }}
                          className="border-2 border-t-transparent border-white rounded-full w-4 h-4"
                        />
                      ) : (
                        <>
                          <Flag className="w-4 h-4" />
                          {t("comments.submitReport")}
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
