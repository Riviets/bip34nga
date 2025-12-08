import { useState } from "react";
import { ThumbsUp, ThumbsDown, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

interface Comment {
  id: number;
  author: string;
  text: string;
  likes: number;
  dislikes: number;
  createdAt: string;
  likedByUser?: boolean;
  dislikedByUser?: boolean;
}

export function CommentsSection() {
  const { t } = useTranslation();

  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      author: "User123",
      text: t("comments.mockText"),
      likes: 12,
      dislikes: 1,
      createdAt: "2025-01-10",
      likedByUser: false,
      dislikedByUser: false,
    },
  ]);

  const [newComment, setNewComment] = useState("");

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now(),
      author: "You",
      text: newComment.trim(),
      likes: 0,
      dislikes: 0,
      likedByUser: false,
      dislikedByUser: false,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setComments([comment, ...comments]);
    setNewComment("");
  };

  const handleLike = (id: number) => {
    setComments((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;

        if (c.likedByUser) {
          return {
            ...c,
            likedByUser: false,
            likes: c.likes - 1,
          };
        }

        return {
          ...c,
          likedByUser: true,
          dislikedByUser: false,
          likes: c.likes + 1,
          dislikes: c.dislikedByUser ? c.dislikes - 1 : c.dislikes,
        };
      })
    );
  };

  const handleDislike = (id: number) => {
    setComments((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;

        if (c.dislikedByUser) {
          return {
            ...c,
            dislikedByUser: false,
            dislikes: c.dislikes - 1,
          };
        }

        return {
          ...c,
          dislikedByUser: true,
          likedByUser: false,
          dislikes: c.dislikes + 1,
          likes: c.likedByUser ? c.likes - 1 : c.likes,
        };
      })
    );
  };

  const handleDelete = (id: number) => {
    setComments((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="mt-10 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
        {t("comments.title")}
      </h2>

      <div className="mb-6">
        <textarea
          className="
            w-full min-h-[100px] p-3 rounded-lg 
            border border-gray-300 dark:border-gray-700 
            bg-gray-50 dark:bg-gray-900 
            text-gray-900 dark:text-gray-100
            focus:outline-none focus:ring-2 
            focus:ring-green-500 focus:border-green-500
          "
          placeholder={t("comments.placeholder")}
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />

        <button
          onClick={handleAddComment}
          className="
            mt-3 px-5 py-2 
            bg-green-600 text-white 
            rounded-md font-medium
            hover:bg-green-700 transition
            disabled:bg-gray-300 disabled:text-gray-500 
            dark:disabled:bg-gray-700 dark:disabled:text-gray-400
          "
          disabled={!newComment.trim()}
        >
          {t("comments.submit")}
        </button>
      </div>

      <div className="space-y-4">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900"
          >
            <div className="flex justify-between items-center">
              <p className="font-semibold text-gray-800 dark:text-gray-200">
                {comment.author}
              </p>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">
                  {comment.createdAt}
                </span>

                {comment.author === "You" && (
                  <button
                    onClick={() => handleDelete(comment.id)}
                    className="text-red-500 hover:text-red-600 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            </div>

            <p className="mt-2 text-gray-700 dark:text-gray-300">
              {comment.text}
            </p>

            <div className="flex items-center gap-6 mt-3">
              <button
                onClick={() => handleLike(comment.id)}
                className={`flex items-center gap-1 cursor-pointer transition ${
                  comment.likedByUser
                    ? "text-green-700 dark:text-green-300"
                    : "text-green-600 dark:text-green-400"
                } hover:opacity-80`}
              >
                <ThumbsUp size={20} />
                <span>{comment.likes}</span>
              </button>

              <button
                onClick={() => handleDislike(comment.id)}
                className={`flex items-center gap-1 cursor-pointer transition ${
                  comment.dislikedByUser
                    ? "text-red-700 dark:text-red-300"
                    : "text-red-600 dark:text-red-400"
                } hover:opacity-80`}
              >
                <ThumbsDown size={20} />
                <span>{comment.dislikes}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
