import { useQuery } from "@tanstack/react-query";
import { commentService } from "../../../services/api/commentService";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface CommentsSectionProps {
  productId: number;
}

export const CommentsSection = ({ productId }: CommentsSectionProps) => {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["comments", productId, page],
    queryFn: () =>
      commentService.getByProduct(productId, {
        PageNumber: page,
        PageSize: pageSize,
      }),
  });

  if (isLoading) {
    return (
      <div className="mt-10 text-center text-zinc-600 dark:text-zinc-400">
        {t("common.loading")}...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mt-10 text-center text-red-600">
        {t("comments.errorLoading")}
      </div>
    );
  }

  const comments = data?.items || [];
  const totalPages = data?.totalPages || 1;

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
        {t("comments.title")}
      </h2>

      {comments.length === 0 ? (
        <p className="text-zinc-600 dark:text-zinc-400">
          {t("comments.noComments")}
        </p>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="p-4 bg-zinc-100 dark:bg-zinc-900 rounded-lg"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="font-medium text-zinc-900 dark:text-white">
                  {comment.userName}
                </span>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                  {new Date(comment.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-zinc-700 dark:text-zinc-300">{comment.text}</p>
              {comment.rating && (
                <div className="mt-2 text-yellow-500">
                  {"★".repeat(comment.rating)}
                  {"☆".repeat(5 - comment.rating)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 bg-zinc-200 dark:bg-zinc-700 rounded disabled:opacity-50"
          >
            {t("common.previous")}
          </button>
          <span className="px-4 py-2 text-zinc-900 dark:text-white">
            {page} / {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 bg-zinc-200 dark:bg-zinc-700 rounded disabled:opacity-50"
          >
            {t("common.next")}
          </button>
        </div>
      )}
    </div>
  );
};
