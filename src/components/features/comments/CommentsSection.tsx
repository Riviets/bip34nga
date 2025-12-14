import { useQuery } from "@tanstack/react-query";
import { commentService } from "../../../services/api/commentService";
import { authService } from "../../../services/api/authService";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CommentForm } from "./CommentForm";
import { CommentsList } from "./CommentsList";

interface CommentsSectionProps {
  productId: number;
}

export const CommentsSection = ({ productId }: CommentsSectionProps) => {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const { data: currentUser } = useQuery({
    queryKey: ["currentUser"],
    queryFn: () => authService.getMe(),
    retry: false,
  });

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

      <div className="mb-8">
        <CommentForm productId={productId} onSuccess={() => setPage(1)} />
      </div>

      <CommentsList
        comments={comments}
        currentUserId={currentUser?.id}
        productId={productId}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
};
