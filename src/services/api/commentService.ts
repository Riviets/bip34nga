import api from "./api";
import type {
  Comment,
  CommentPaginationDto,
  CreateCommentDto,
  UpdateCommentDto,
  PagedResult,
} from "../../types/comment";

export const commentService = {
  async getByProduct(
    productId: number,
    params?: CommentPaginationDto
  ): Promise<PagedResult<Comment>> {
    const res = await api.get(`/api/comments/product/${productId}`, { params });
    return res.data;
  },

  async create(productId: number, dto: CreateCommentDto): Promise<Comment> {
    const res = await api.post(`/api/comments/product/${productId}`, dto);
    return res.data;
  },

  async getAll(params?: CommentPaginationDto): Promise<PagedResult<Comment>> {
    const res = await api.get("/api/comments", { params });
    return res.data;
  },

  async getByUser(
    userId: string | number,
    params?: CommentPaginationDto
  ): Promise<PagedResult<Comment>> {
    const res = await api.get(`/api/comments/user/${userId}`, { params });
    return res.data;
  },

  async update(commentId: number, dto: UpdateCommentDto): Promise<void> {
    await api.put(`/api/comments/${commentId}`, dto);
  },

  async delete(commentId: number): Promise<void> {
    await api.delete(`/api/comments/${commentId}`);
  },
};
