import api from "./api";
import type {
  CommentReport,
  CreateCommentReportDto,
  UpdateCommentReportReasonDto,
  UpdateCommentReportStatusDto,
} from "../../types/commentReport";

export const commentReportService = {
  async getAll(): Promise<CommentReport[]> {
    const res = await api.get("/api/comment-reports");
    return res.data;
  },

  async getByCommentId(commentId: number): Promise<CommentReport[]> {
    const res = await api.get(`/api/comment-reports/comment/${commentId}`);
    return res.data;
  },

  async getById(id: number): Promise<CommentReport> {
    const res = await api.get(`/api/comment-reports/${id}`);
    return res.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/api/comment-reports/${id}`);
  },

  async getByUserId(userId: string): Promise<CommentReport[]> {
    const res = await api.get(`/api/comment-reports/users/${userId}`);
    return res.data;
  },

  async getMyReports(): Promise<CommentReport[]> {
    const res = await api.get("/api/comment-reports/my");
    return res.data;
  },

  async create(
    commentId: number,
    dto: CreateCommentReportDto
  ): Promise<CommentReport> {
    const res = await api.post(`/api/comment-reports/${commentId}`, dto);
    return res.data;
  },

  async updateReason(
    id: number,
    dto: UpdateCommentReportReasonDto
  ): Promise<CommentReport> {
    const res = await api.patch(`/api/comment-reports/${id}/reason`, dto);
    return res.data;
  },

  async updateStatus(
    commentId: number,
    dto: UpdateCommentReportStatusDto
  ): Promise<CommentReport> {
    const res = await api.patch(
      `/api/comment-reports/comments/${commentId}`,
      dto
    );
    return res.data;
  },
};
