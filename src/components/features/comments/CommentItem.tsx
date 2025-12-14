import { useTranslation } from "react-i18next";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { commentService } from "../../../services/api/commentService";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { MoreVertical, Trash2, Flag } from "lucide-react";
import type { Comment } from "../../../types/comment";
import { useState } from "react";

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

  const isOwner = currentUserId && currentUserId === comment.userId;

  const deleteCommentMutation = useMutation({
    mutationFn: () => commentService.delete(comment.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", productId] });
    },
  });

  const handleDelete = () => {
    if (confirm(t("comments.confirmDelete"))) {
      deleteCommentMutation.mutate();
    }
  };

  const handleReport = () => {
    setShowReportDialog(true);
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

      {showReportDialog && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowReportDialog(false)}
        >
          <div
            className="bg-white dark:bg-zinc-800 rounded-lg p-6 max-w-md w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
              {t("comments.reportComment")}
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              {t("comments.reportComingSoon")}
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => setShowReportDialog(false)}
                className="px-4 py-2 bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-white rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors"
              >
                {t("common.close")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
