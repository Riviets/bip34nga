import { useTranslation } from "react-i18next";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { commentService } from "../../../services/api/commentService";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";

const commentSchema = z.object({
  content: z
    .string()
    .min(
      3,
      "The field Content must be a string with a minimum length of 3 and a maximum length of 1000."
    )
    .max(
      1000,
      "The field Content must be a string with a minimum length of 3 and a maximum length of 1000."
    ),
});

type CommentFormData = z.infer<typeof commentSchema>;

interface CommentFormProps {
  productId: number;
  onSuccess?: () => void;
}

export const CommentForm = ({ productId, onSuccess }: CommentFormProps) => {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const isAuthenticated = !!localStorage.getItem("authToken");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CommentFormData>({
    resolver: zodResolver(commentSchema),
  });

  const createCommentMutation = useMutation({
    mutationFn: (dto: { content: string }) =>
      commentService.create(productId, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", productId] });
      reset();
      onSuccess?.();
    },
  });

  const onSubmit = (data: CommentFormData) => {
    createCommentMutation.mutate({
      content: data.content,
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-700">
        <div className="flex flex-col items-center justify-center py-8 gap-4">
          <LogIn className="w-12 h-12 text-zinc-400 dark:text-zinc-600" />
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
            {t("comments.loginRequired")}
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 text-center">
            {t("comments.loginRequiredDescription")}
          </p>
          <button
            onClick={() => navigate("/login")}
            className="mt-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            {t("login.title")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-700">
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
        {t("comments.addComment")}
      </h3>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-4">
          <label
            htmlFor="comment-text"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2"
          >
            {t("comments.yourComment")}
          </label>
          <textarea
            id="comment-text"
            {...register("content")}
            placeholder={t("comments.placeholder")}
            rows={4}
            className={`w-full px-4 py-2 bg-white dark:bg-zinc-800 border rounded-lg text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 resize-none ${
              errors.content
                ? "border-red-500 focus:ring-red-500"
                : "border-zinc-300 dark:border-zinc-600 focus:ring-blue-500 dark:focus:ring-blue-400"
            }`}
          />
          {errors.content && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.content.message}
            </p>
          )}
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="px-4 py-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            {t("common.cancel")}
          </button>
          <button
            type="submit"
            disabled={createCommentMutation.isPending}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-300 dark:disabled:bg-zinc-700 text-white rounded-lg font-medium transition-colors disabled:cursor-not-allowed"
          >
            {createCommentMutation.isPending
              ? t("common.sending")
              : t("comments.submit")}
          </button>
        </div>

        {createCommentMutation.isError && (
          <div className="mt-3 text-sm text-red-600 dark:text-red-400">
            {t("comments.errorSubmitting")}
          </div>
        )}
      </form>
    </div>
  );
};
