import { useTranslation } from "react-i18next";
import { CommentItem } from "./CommentItem";
import type { Comment } from "../../../types/comment";

interface CommentsListProps {
  comments: Comment[];
  currentUserId?: string;
  productId: number;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const CommentsList = ({
  comments,
  currentUserId,
  productId,
  page,
  totalPages,
  onPageChange,
}: CommentsListProps) => {
  const { t } = useTranslation();

  if (comments.length === 0) {
    return (
      <p className="text-zinc-600 dark:text-zinc-400">
        {t("comments.noComments")}
      </p>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            currentUserId={currentUserId}
            productId={productId}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page === 1}
            className="px-4 py-2 bg-zinc-200 dark:bg-zinc-700 rounded disabled:opacity-50 text-zinc-900 dark:text-white"
          >
            {t("common.previous")}
          </button>
          <span className="px-4 py-2 text-zinc-900 dark:text-white">
            {page} / {totalPages}
          </span>
          <button
            onClick={() => onPageChange(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 bg-zinc-200 dark:bg-zinc-700 rounded disabled:opacity-50 text-zinc-900 dark:text-white"
          >
            {t("common.next")}
          </button>
        </div>
      )}
    </>
  );
};
